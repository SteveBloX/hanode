var TE = Object.defineProperty;
var wy = (e) => {
  throw TypeError(e);
};
var DE = (e, t, r) => t in e ? TE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var yc = (e, t, r) => DE(e, typeof t != "symbol" ? t + "" : t, r), by = (e, t, r) => t.has(e) || wy("Cannot " + r);
var Dt = (e, t, r) => (by(e, t, "read from private field"), r ? r.call(e) : t.get(e)), ky = (e, t, r) => t.has(e) ? wy("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Xf = (e, t, r, i) => (by(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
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
function $x(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var qf = { exports: {} }, pa = {}, Kf = { exports: {} }, $e = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var _y;
function zE() {
  if (_y) return $e;
  _y = 1;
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
  function _(T, A, ee) {
    this.props = T, this.context = A, this.refs = k, this.updater = ee || v;
  }
  _.prototype.isReactComponent = {}, _.prototype.setState = function(T, A) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, A, "setState");
  }, _.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function C() {
  }
  C.prototype = _.prototype;
  function M(T, A, ee) {
    this.props = T, this.context = A, this.refs = k, this.updater = ee || v;
  }
  var E = M.prototype = new C();
  E.constructor = M, b(E, _.prototype), E.isPureReactComponent = !0;
  var N = Array.isArray, D = Object.prototype.hasOwnProperty, j = { current: null }, z = { key: !0, ref: !0, __self: !0, __source: !0 };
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
    return { $$typeof: e, type: T, key: J, ref: le, props: te, _owner: j.current };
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
    if (le) return le = T, te = te(le), T = ie === "" ? "." + Y(le, 0) : ie, N(te) ? (ee = "", T != null && (ee = T.replace(Q, "$&/") + "/"), I(te, A, ee, "", function(K) {
      return K;
    })) : te != null && (X(te) && (te = H(te, ee + (!te.key || le && le.key === te.key ? "" : ("" + te.key).replace(Q, "$&/") + "/") + T)), A.push(te)), 1;
    if (le = 0, ie = ie === "" ? "." : ie + ":", N(T)) for (var q = 0; q < T.length; q++) {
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
  var F = { current: null }, R = { transition: null }, $ = { ReactCurrentDispatcher: F, ReactCurrentBatchConfig: R, ReactCurrentOwner: j };
  function O() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return $e.Children = { map: W, forEach: function(T, A, ee) {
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
  } }, $e.Component = _, $e.Fragment = r, $e.Profiler = s, $e.PureComponent = M, $e.StrictMode = i, $e.Suspense = p, $e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $, $e.act = O, $e.cloneElement = function(T, A, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var ie = b({}, T.props), te = T.key, J = T.ref, le = T._owner;
    if (A != null) {
      if (A.ref !== void 0 && (J = A.ref, le = j.current), A.key !== void 0 && (te = "" + A.key), T.type && T.type.defaultProps) var q = T.type.defaultProps;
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
  }, $e.createContext = function(T) {
    return T = { $$typeof: c, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: a, _context: T }, T.Consumer = T;
  }, $e.createElement = L, $e.createFactory = function(T) {
    var A = L.bind(null, T);
    return A.type = T, A;
  }, $e.createRef = function() {
    return { current: null };
  }, $e.forwardRef = function(T) {
    return { $$typeof: u, render: T };
  }, $e.isValidElement = X, $e.lazy = function(T) {
    return { $$typeof: h, _payload: { _status: -1, _result: T }, _init: V };
  }, $e.memo = function(T, A) {
    return { $$typeof: f, type: T, compare: A === void 0 ? null : A };
  }, $e.startTransition = function(T) {
    var A = R.transition;
    R.transition = {};
    try {
      T();
    } finally {
      R.transition = A;
    }
  }, $e.unstable_act = O, $e.useCallback = function(T, A) {
    return F.current.useCallback(T, A);
  }, $e.useContext = function(T) {
    return F.current.useContext(T);
  }, $e.useDebugValue = function() {
  }, $e.useDeferredValue = function(T) {
    return F.current.useDeferredValue(T);
  }, $e.useEffect = function(T, A) {
    return F.current.useEffect(T, A);
  }, $e.useId = function() {
    return F.current.useId();
  }, $e.useImperativeHandle = function(T, A, ee) {
    return F.current.useImperativeHandle(T, A, ee);
  }, $e.useInsertionEffect = function(T, A) {
    return F.current.useInsertionEffect(T, A);
  }, $e.useLayoutEffect = function(T, A) {
    return F.current.useLayoutEffect(T, A);
  }, $e.useMemo = function(T, A) {
    return F.current.useMemo(T, A);
  }, $e.useReducer = function(T, A, ee) {
    return F.current.useReducer(T, A, ee);
  }, $e.useRef = function(T) {
    return F.current.useRef(T);
  }, $e.useState = function(T) {
    return F.current.useState(T);
  }, $e.useSyncExternalStore = function(T, A, ee) {
    return F.current.useSyncExternalStore(T, A, ee);
  }, $e.useTransition = function() {
    return F.current.useTransition();
  }, $e.version = "18.3.1", $e;
}
var Sy;
function Va() {
  return Sy || (Sy = 1, Kf.exports = zE()), Kf.exports;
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
var Cy;
function OE() {
  if (Cy) return pa;
  Cy = 1;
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
var Ey;
function LE() {
  return Ey || (Ey = 1, qf.exports = OE()), qf.exports;
}
var g = LE();
const $E = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var vc = {}, Qf = { exports: {} }, en = {}, Zf = { exports: {} }, Jf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ny;
function FE() {
  return Ny || (Ny = 1, (function(e) {
    function t(R, $) {
      var O = R.length;
      R.push($);
      e: for (; 0 < O; ) {
        var T = O - 1 >>> 1, A = R[T];
        if (0 < s(A, $)) R[T] = $, R[O] = A, O = T;
        else break e;
      }
    }
    function r(R) {
      return R.length === 0 ? null : R[0];
    }
    function i(R) {
      if (R.length === 0) return null;
      var $ = R[0], O = R.pop();
      if (O !== $) {
        R[0] = O;
        e: for (var T = 0, A = R.length, ee = A >>> 1; T < ee; ) {
          var ie = 2 * (T + 1) - 1, te = R[ie], J = ie + 1, le = R[J];
          if (0 > s(te, O)) J < A && 0 > s(le, te) ? (R[T] = le, R[J] = O, T = J) : (R[T] = te, R[ie] = O, T = ie);
          else if (J < A && 0 > s(le, O)) R[T] = le, R[J] = O, T = J;
          else break e;
        }
      }
      return $;
    }
    function s(R, $) {
      var O = R.sortIndex - $.sortIndex;
      return O !== 0 ? O : R.id - $.id;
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
    var p = [], f = [], h = 1, m = null, y = 3, v = !1, b = !1, k = !1, _ = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, M = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(R) {
      for (var $ = r(f); $ !== null; ) {
        if ($.callback === null) i(f);
        else if ($.startTime <= R) i(f), $.sortIndex = $.expirationTime, t(p, $);
        else break;
        $ = r(f);
      }
    }
    function N(R) {
      if (k = !1, E(R), !b) if (r(p) !== null) b = !0, V(D);
      else {
        var $ = r(f);
        $ !== null && F(N, $.startTime - R);
      }
    }
    function D(R, $) {
      b = !1, k && (k = !1, C(L), L = -1), v = !0;
      var O = y;
      try {
        for (E($), m = r(p); m !== null && (!(m.expirationTime > $) || R && !U()); ) {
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
          ie !== null && F(N, ie.startTime - $), ee = !1;
        }
        return ee;
      } finally {
        m = null, y = O, v = !1;
      }
    }
    var j = !1, z = null, L = -1, H = 5, X = -1;
    function U() {
      return !(e.unstable_now() - X < H);
    }
    function Q() {
      if (z !== null) {
        var R = e.unstable_now();
        X = R;
        var $ = !0;
        try {
          $ = z(!0, R);
        } finally {
          $ ? Y() : (j = !1, z = null);
        }
      } else j = !1;
    }
    var Y;
    if (typeof M == "function") Y = function() {
      M(Q);
    };
    else if (typeof MessageChannel < "u") {
      var I = new MessageChannel(), W = I.port2;
      I.port1.onmessage = Q, Y = function() {
        W.postMessage(null);
      };
    } else Y = function() {
      _(Q, 0);
    };
    function V(R) {
      z = R, j || (j = !0, Y());
    }
    function F(R, $) {
      L = _(function() {
        R(e.unstable_now());
      }, $);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(R) {
      R.callback = null;
    }, e.unstable_continueExecution = function() {
      b || v || (b = !0, V(D));
    }, e.unstable_forceFrameRate = function(R) {
      0 > R || 125 < R ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < R ? Math.floor(1e3 / R) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(p);
    }, e.unstable_next = function(R) {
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
        return R();
      } finally {
        y = O;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(R, $) {
      switch (R) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          R = 3;
      }
      var O = y;
      y = R;
      try {
        return $();
      } finally {
        y = O;
      }
    }, e.unstable_scheduleCallback = function(R, $, O) {
      var T = e.unstable_now();
      switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? T + O : T) : O = T, R) {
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
      return A = O + A, R = { id: h++, callback: $, priorityLevel: R, startTime: O, expirationTime: A, sortIndex: -1 }, O > T ? (R.sortIndex = O, t(f, R), r(p) === null && R === r(f) && (k ? (C(L), L = -1) : k = !0, F(N, O - T))) : (R.sortIndex = A, t(p, R), b || v || (b = !0, V(D))), R;
    }, e.unstable_shouldYield = U, e.unstable_wrapCallback = function(R) {
      var $ = y;
      return function() {
        var O = y;
        y = $;
        try {
          return R.apply(this, arguments);
        } finally {
          y = O;
        }
      };
    };
  })(Jf)), Jf;
}
var My;
function HE() {
  return My || (My = 1, Zf.exports = FE()), Zf.exports;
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
var Py;
function VE() {
  if (Py) return en;
  Py = 1;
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
  function k(n, o, l, d, x, S, P) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = x, this.mustUseProperty = l, this.propertyName = n, this.type = o, this.sanitizeURL = S, this.removeEmptyString = P;
  }
  var _ = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    _[n] = new k(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var o = n[0];
    _[o] = new k(o, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    _[n] = new k(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    _[n] = new k(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    _[n] = new k(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    _[n] = new k(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    _[n] = new k(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    _[n] = new k(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    _[n] = new k(n, 5, !1, n.toLowerCase(), null, !1, !1);
  });
  var C = /[\-:]([a-z])/g;
  function M(n) {
    return n[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
    var o = n.replace(
      C,
      M
    );
    _[o] = new k(o, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var o = n.replace(C, M);
    _[o] = new k(o, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var o = n.replace(C, M);
    _[o] = new k(o, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    _[n] = new k(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), _.xlinkHref = new k("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    _[n] = new k(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function E(n, o, l, d) {
    var x = _.hasOwnProperty(o) ? _[o] : null;
    (x !== null ? x.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (b(o, l, x, d) && (l = null), d || x === null ? y(o) && (l === null ? n.removeAttribute(o) : n.setAttribute(o, "" + l)) : x.mustUseProperty ? n[x.propertyName] = l === null ? x.type === 3 ? !1 : "" : l : (o = x.attributeName, d = x.attributeNamespace, l === null ? n.removeAttribute(o) : (x = x.type, l = x === 3 || x === 4 && l === !0 ? "" : "" + l, d ? n.setAttributeNS(d, o, l) : n.setAttribute(o, l))));
  }
  var N = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, D = Symbol.for("react.element"), j = Symbol.for("react.portal"), z = Symbol.for("react.fragment"), L = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), X = Symbol.for("react.provider"), U = Symbol.for("react.context"), Q = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), W = Symbol.for("react.memo"), V = Symbol.for("react.lazy"), F = Symbol.for("react.offscreen"), R = Symbol.iterator;
  function $(n) {
    return n === null || typeof n != "object" ? null : (n = R && n[R] || n["@@iterator"], typeof n == "function" ? n : null);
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
      case j:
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
  function xe(n, o) {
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
  function _t(n, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return O({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function nn(n, o) {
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
  function rn(n, o) {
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
  var Bt, Br = (function(n) {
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
  var gr = {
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
  Object.keys(gr).forEach(function(n) {
    Ro.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), gr[o] = gr[n];
    });
  });
  function wi(n, o, l) {
    return o == null || typeof o == "boolean" || o === "" ? "" : l || typeof o != "number" || o === 0 || gr.hasOwnProperty(n) && gr[n] ? ("" + o).trim() : o + "px";
  }
  function Io(n, o) {
    n = n.style;
    for (var l in o) if (o.hasOwnProperty(l)) {
      var d = l.indexOf("--") === 0, x = wi(l, o[l], d);
      l === "float" && (l = "cssFloat"), d ? n.setProperty(l, x) : n[l] = x;
    }
  }
  var yr = O({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function In(n, o) {
    if (o) {
      if (yr[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function Wr(n, o) {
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
  var Ur = null;
  function Yr(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var fe = null, ye = null, we = null;
  function Pe(n) {
    if (n = Zs(n)) {
      if (typeof fe != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = Il(o), fe(n.stateNode, n.type, o));
    }
  }
  function ze(n) {
    ye ? we ? we.push(n) : we = [n] : ye = n;
  }
  function He() {
    if (ye) {
      var n = ye, o = we;
      if (we = ye = null, Pe(n), o) for (n = 0; n < o.length; n++) Pe(o[n]);
    }
  }
  function Wt(n, o) {
    return n(o);
  }
  function gn() {
  }
  var yn = !1;
  function vn(n, o, l) {
    if (yn) return n(o, l);
    yn = !0;
    try {
      return Wt(n, o, l);
    } finally {
      yn = !1, (ye !== null || we !== null) && (gn(), He());
    }
  }
  function Gt(n, o) {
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
  var Rt = !1;
  if (u) try {
    var Xt = {};
    Object.defineProperty(Xt, "passive", { get: function() {
      Rt = !0;
    } }), window.addEventListener("test", Xt, Xt), window.removeEventListener("test", Xt, Xt);
  } catch {
    Rt = !1;
  }
  function bi(n, o, l, d, x, S, P, B, G) {
    var ae = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(l, ae);
    } catch (me) {
      this.onError(me);
    }
  }
  var Qn = !1, St = null, Gr = !1, Rs = null, od = { onError: function(n) {
    Qn = !0, St = n;
  } };
  function id(n, o, l, d, x, S, P, B, G) {
    Qn = !1, St = null, bi.apply(od, arguments);
  }
  function sd(n, o, l, d, x, S, P, B, G) {
    if (id.apply(this, arguments), Qn) {
      if (Qn) {
        var ae = St;
        Qn = !1, St = null;
      } else throw Error(r(198));
      Gr || (Gr = !0, Rs = ae);
    }
  }
  function Zn(n) {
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
    if (Zn(n) !== n) throw Error(r(188));
  }
  function ad(n) {
    var o = n.alternate;
    if (!o) {
      if (o = Zn(n), o === null) throw Error(r(188));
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
          if (S === l) return Ts(x), n;
          if (S === d) return Ts(x), o;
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
  function ll(n) {
    return n = ad(n), n !== null ? cl(n) : null;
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
  var ul = t.unstable_scheduleCallback, dl = t.unstable_cancelCallback, ld = t.unstable_shouldYield, fl = t.unstable_requestPaint, it = t.unstable_now, cd = t.unstable_getCurrentPriorityLevel, Ds = t.unstable_ImmediatePriority, pl = t.unstable_UserBlockingPriority, ki = t.unstable_NormalPriority, ud = t.unstable_LowPriority, hl = t.unstable_IdlePriority, _i = null, on = null;
  function dd(n) {
    if (on && typeof on.onCommitFiberRoot == "function") try {
      on.onCommitFiberRoot(_i, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var sn = Math.clz32 ? Math.clz32 : hd, fd = Math.log, pd = Math.LN2;
  function hd(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (fd(n) / pd | 0) | 0;
  }
  var Si = 64, Ci = 4194304;
  function To(n) {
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
  function vr(n, o) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var d = 0, x = n.suspendedLanes, S = n.pingedLanes, P = l & 268435455;
    if (P !== 0) {
      var B = P & ~x;
      B !== 0 ? d = To(B) : (S &= P, S !== 0 && (d = To(S)));
    } else P = l & ~x, P !== 0 ? d = To(P) : S !== 0 && (d = To(S));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & x) === 0 && (x = d & -d, S = o & -o, x >= S || x === 16 && (S & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= l & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) l = 31 - sn(o), x = 1 << l, d |= n[l], o &= ~x;
    return d;
  }
  function md(n, o) {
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
    for (var l = n.suspendedLanes, d = n.pingedLanes, x = n.expirationTimes, S = n.pendingLanes; 0 < S; ) {
      var P = 31 - sn(S), B = 1 << P, G = x[P];
      G === -1 ? ((B & l) === 0 || (B & d) !== 0) && (x[P] = md(B, o)) : G <= o && (n.expiredLanes |= B), S &= ~B;
    }
  }
  function As(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function gl() {
    var n = Si;
    return Si <<= 1, (Si & 4194240) === 0 && (Si = 64), n;
  }
  function Do(n) {
    for (var o = [], l = 0; 31 > l; l++) o.push(n);
    return o;
  }
  function Ao(n, o, l) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - sn(o), n[o] = l;
  }
  function gd(n, o) {
    var l = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var x = 31 - sn(l), S = 1 << x;
      o[x] = 0, d[x] = -1, n[x] = -1, l &= ~S;
    }
  }
  function Ei(n, o) {
    var l = n.entangledLanes |= o;
    for (n = n.entanglements; l; ) {
      var d = 31 - sn(l), x = 1 << d;
      x & o | n[d] & o && (n[d] |= o), l &= ~x;
    }
  }
  var Ge = 0;
  function Zm(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Jm, yd, eg, tg, ng, vd = !1, yl = [], Xr = null, qr = null, Kr = null, zs = /* @__PURE__ */ new Map(), Os = /* @__PURE__ */ new Map(), Qr = [], tC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function rg(n, o) {
    switch (n) {
      case "focusin":
      case "focusout":
        Xr = null;
        break;
      case "dragenter":
      case "dragleave":
        qr = null;
        break;
      case "mouseover":
      case "mouseout":
        Kr = null;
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
  function Ls(n, o, l, d, x, S) {
    return n === null || n.nativeEvent !== S ? (n = { blockedOn: o, domEventName: l, eventSystemFlags: d, nativeEvent: S, targetContainers: [x] }, o !== null && (o = Zs(o), o !== null && yd(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, x !== null && o.indexOf(x) === -1 && o.push(x), n);
  }
  function nC(n, o, l, d, x) {
    switch (o) {
      case "focusin":
        return Xr = Ls(Xr, n, o, l, d, x), !0;
      case "dragenter":
        return qr = Ls(qr, n, o, l, d, x), !0;
      case "mouseover":
        return Kr = Ls(Kr, n, o, l, d, x), !0;
      case "pointerover":
        var S = x.pointerId;
        return zs.set(S, Ls(zs.get(S) || null, n, o, l, d, x)), !0;
      case "gotpointercapture":
        return S = x.pointerId, Os.set(S, Ls(Os.get(S) || null, n, o, l, d, x)), !0;
    }
    return !1;
  }
  function og(n) {
    var o = zo(n.target);
    if (o !== null) {
      var l = Zn(o);
      if (l !== null) {
        if (o = l.tag, o === 13) {
          if (o = Is(l), o !== null) {
            n.blockedOn = o, ng(n.priority, function() {
              eg(l);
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
      var l = wd(n.domEventName, n.eventSystemFlags, o[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var d = new l.constructor(l.type, l);
        Ur = d, l.target.dispatchEvent(d), Ur = null;
      } else return o = Zs(l), o !== null && yd(o), n.blockedOn = l, !1;
      o.shift();
    }
    return !0;
  }
  function ig(n, o, l) {
    vl(n) && l.delete(o);
  }
  function rC() {
    vd = !1, Xr !== null && vl(Xr) && (Xr = null), qr !== null && vl(qr) && (qr = null), Kr !== null && vl(Kr) && (Kr = null), zs.forEach(ig), Os.forEach(ig);
  }
  function $s(n, o) {
    n.blockedOn === o && (n.blockedOn = null, vd || (vd = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, rC)));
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
    for (Xr !== null && $s(Xr, n), qr !== null && $s(qr, n), Kr !== null && $s(Kr, n), zs.forEach(o), Os.forEach(o), l = 0; l < Qr.length; l++) d = Qr[l], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < Qr.length && (l = Qr[0], l.blockedOn === null); ) og(l), l.blockedOn === null && Qr.shift();
  }
  var Ni = N.ReactCurrentBatchConfig, xl = !0;
  function oC(n, o, l, d) {
    var x = Ge, S = Ni.transition;
    Ni.transition = null;
    try {
      Ge = 1, xd(n, o, l, d);
    } finally {
      Ge = x, Ni.transition = S;
    }
  }
  function iC(n, o, l, d) {
    var x = Ge, S = Ni.transition;
    Ni.transition = null;
    try {
      Ge = 4, xd(n, o, l, d);
    } finally {
      Ge = x, Ni.transition = S;
    }
  }
  function xd(n, o, l, d) {
    if (xl) {
      var x = wd(n, o, l, d);
      if (x === null) Od(n, o, d, wl, l), rg(n, d);
      else if (nC(x, n, o, l, d)) d.stopPropagation();
      else if (rg(n, d), o & 4 && -1 < tC.indexOf(n)) {
        for (; x !== null; ) {
          var S = Zs(x);
          if (S !== null && Jm(S), S = wd(n, o, l, d), S === null && Od(n, o, d, wl, l), S === x) break;
          x = S;
        }
        x !== null && d.stopPropagation();
      } else Od(n, o, d, null, l);
    }
  }
  var wl = null;
  function wd(n, o, l, d) {
    if (wl = null, n = Yr(d), n = zo(n), n !== null) if (o = Zn(n), o === null) n = null;
    else if (l = o.tag, l === 13) {
      if (n = Is(o), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return wl = n, null;
  }
  function sg(n) {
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
        switch (cd()) {
          case Ds:
            return 1;
          case pl:
            return 4;
          case ki:
          case ud:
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
  var Zr = null, bd = null, bl = null;
  function ag() {
    if (bl) return bl;
    var n, o = bd, l = o.length, d, x = "value" in Zr ? Zr.value : Zr.textContent, S = x.length;
    for (n = 0; n < l && o[n] === x[n]; n++) ;
    var P = l - n;
    for (d = 1; d <= P && o[l - d] === x[S - d]; d++) ;
    return bl = x.slice(n, 1 < d ? 1 - d : void 0);
  }
  function kl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function _l() {
    return !0;
  }
  function lg() {
    return !1;
  }
  function an(n) {
    function o(l, d, x, S, P) {
      this._reactName = l, this._targetInst = x, this.type = d, this.nativeEvent = S, this.target = P, this.currentTarget = null;
      for (var B in n) n.hasOwnProperty(B) && (l = n[B], this[B] = l ? l(S) : S[B]);
      return this.isDefaultPrevented = (S.defaultPrevented != null ? S.defaultPrevented : S.returnValue === !1) ? _l : lg, this.isPropagationStopped = lg, this;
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
  var Mi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, kd = an(Mi), Hs = O({}, Mi, { view: 0, detail: 0 }), sC = an(Hs), _d, Sd, Vs, Sl = O({}, Hs, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Ed, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Vs && (Vs && n.type === "mousemove" ? (_d = n.screenX - Vs.screenX, Sd = n.screenY - Vs.screenY) : Sd = _d = 0, Vs = n), _d);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : Sd;
  } }), cg = an(Sl), aC = O({}, Sl, { dataTransfer: 0 }), lC = an(aC), cC = O({}, Hs, { relatedTarget: 0 }), Cd = an(cC), uC = O({}, Mi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), dC = an(uC), fC = O({}, Mi, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), pC = an(fC), hC = O({}, Mi, { data: 0 }), ug = an(hC), mC = {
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
  function Ed() {
    return vC;
  }
  var xC = O({}, Hs, { key: function(n) {
    if (n.key) {
      var o = mC[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = kl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? gC[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Ed, charCode: function(n) {
    return n.type === "keypress" ? kl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? kl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), wC = an(xC), bC = O({}, Sl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), dg = an(bC), kC = O({}, Hs, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Ed }), _C = an(kC), SC = O({}, Mi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), CC = an(SC), EC = O({}, Sl, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), NC = an(EC), MC = [9, 13, 27, 32], Nd = u && "CompositionEvent" in window, Bs = null;
  u && "documentMode" in document && (Bs = document.documentMode);
  var PC = u && "TextEvent" in window && !Bs, fg = u && (!Nd || Bs && 8 < Bs && 11 >= Bs), pg = " ", hg = !1;
  function mg(n, o) {
    switch (n) {
      case "keyup":
        return MC.indexOf(o.keyCode) !== -1;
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
  function gg(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Pi = !1;
  function jC(n, o) {
    switch (n) {
      case "compositionend":
        return gg(o);
      case "keypress":
        return o.which !== 32 ? null : (hg = !0, pg);
      case "textInput":
        return n = o.data, n === pg && hg ? null : n;
      default:
        return null;
    }
  }
  function RC(n, o) {
    if (Pi) return n === "compositionend" || !Nd && mg(n, o) ? (n = ag(), bl = bd = Zr = null, Pi = !1, n) : null;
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
        return fg && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var IC = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function yg(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!IC[n.type] : o === "textarea";
  }
  function vg(n, o, l, d) {
    ze(d), o = Pl(o, "onChange"), 0 < o.length && (l = new kd("onChange", "change", null, l, d), n.push({ event: l, listeners: o }));
  }
  var Ws = null, Us = null;
  function TC(n) {
    zg(n, 0);
  }
  function Cl(n) {
    var o = Di(n);
    if (ue(o)) return n;
  }
  function DC(n, o) {
    if (n === "change") return o;
  }
  var xg = !1;
  if (u) {
    var Md;
    if (u) {
      var Pd = "oninput" in document;
      if (!Pd) {
        var wg = document.createElement("div");
        wg.setAttribute("oninput", "return;"), Pd = typeof wg.oninput == "function";
      }
      Md = Pd;
    } else Md = !1;
    xg = Md && (!document.documentMode || 9 < document.documentMode);
  }
  function bg() {
    Ws && (Ws.detachEvent("onpropertychange", kg), Us = Ws = null);
  }
  function kg(n) {
    if (n.propertyName === "value" && Cl(Us)) {
      var o = [];
      vg(o, Us, n, Yr(n)), vn(TC, o);
    }
  }
  function AC(n, o, l) {
    n === "focusin" ? (bg(), Ws = o, Us = l, Ws.attachEvent("onpropertychange", kg)) : n === "focusout" && bg();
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
  function _g(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function Sg(n, o) {
    var l = _g(n);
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
      l = _g(l);
    }
  }
  function Cg(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? Cg(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function Eg() {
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
  function jd(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o && (o === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || o === "textarea" || n.contentEditable === "true");
  }
  function FC(n) {
    var o = Eg(), l = n.focusedElem, d = n.selectionRange;
    if (o !== l && l && l.ownerDocument && Cg(l.ownerDocument.documentElement, l)) {
      if (d !== null && jd(l)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in l) l.selectionStart = o, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (o = l.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var x = l.textContent.length, S = Math.min(d.start, x);
          d = d.end === void 0 ? S : Math.min(d.end, x), !n.extend && S > d && (x = d, d = S, S = x), x = Sg(l, S);
          var P = Sg(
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
  var HC = u && "documentMode" in document && 11 >= document.documentMode, ji = null, Rd = null, Gs = null, Id = !1;
  function Ng(n, o, l) {
    var d = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Id || ji == null || ji !== ce(d) || (d = ji, "selectionStart" in d && jd(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Gs && Ys(Gs, d) || (Gs = d, d = Pl(Rd, "onSelect"), 0 < d.length && (o = new kd("onSelect", "select", null, o, l), n.push({ event: o, listeners: d }), o.target = ji)));
  }
  function El(n, o) {
    var l = {};
    return l[n.toLowerCase()] = o.toLowerCase(), l["Webkit" + n] = "webkit" + o, l["Moz" + n] = "moz" + o, l;
  }
  var Ri = { animationend: El("Animation", "AnimationEnd"), animationiteration: El("Animation", "AnimationIteration"), animationstart: El("Animation", "AnimationStart"), transitionend: El("Transition", "TransitionEnd") }, Td = {}, Mg = {};
  u && (Mg = document.createElement("div").style, "AnimationEvent" in window || (delete Ri.animationend.animation, delete Ri.animationiteration.animation, delete Ri.animationstart.animation), "TransitionEvent" in window || delete Ri.transitionend.transition);
  function Nl(n) {
    if (Td[n]) return Td[n];
    if (!Ri[n]) return n;
    var o = Ri[n], l;
    for (l in o) if (o.hasOwnProperty(l) && l in Mg) return Td[n] = o[l];
    return n;
  }
  var Pg = Nl("animationend"), jg = Nl("animationiteration"), Rg = Nl("animationstart"), Ig = Nl("transitionend"), Tg = /* @__PURE__ */ new Map(), Dg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Jr(n, o) {
    Tg.set(n, o), a(o, [n]);
  }
  for (var Dd = 0; Dd < Dg.length; Dd++) {
    var Ad = Dg[Dd], VC = Ad.toLowerCase(), BC = Ad[0].toUpperCase() + Ad.slice(1);
    Jr(VC, "on" + BC);
  }
  Jr(Pg, "onAnimationEnd"), Jr(jg, "onAnimationIteration"), Jr(Rg, "onAnimationStart"), Jr("dblclick", "onDoubleClick"), Jr("focusin", "onFocus"), Jr("focusout", "onBlur"), Jr(Ig, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Xs = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), WC = new Set("cancel close invalid load scroll toggle".split(" ").concat(Xs));
  function Ag(n, o, l) {
    var d = n.type || "unknown-event";
    n.currentTarget = l, sd(d, o, void 0, n), n.currentTarget = null;
  }
  function zg(n, o) {
    o = (o & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var d = n[l], x = d.event;
      d = d.listeners;
      e: {
        var S = void 0;
        if (o) for (var P = d.length - 1; 0 <= P; P--) {
          var B = d[P], G = B.instance, ae = B.currentTarget;
          if (B = B.listener, G !== S && x.isPropagationStopped()) break e;
          Ag(x, B, ae), S = G;
        }
        else for (P = 0; P < d.length; P++) {
          if (B = d[P], G = B.instance, ae = B.currentTarget, B = B.listener, G !== S && x.isPropagationStopped()) break e;
          Ag(x, B, ae), S = G;
        }
      }
    }
    if (Gr) throw n = Rs, Gr = !1, Rs = null, n;
  }
  function et(n, o) {
    var l = o[Bd];
    l === void 0 && (l = o[Bd] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    l.has(d) || (Og(o, n, 2, !1), l.add(d));
  }
  function zd(n, o, l) {
    var d = 0;
    o && (d |= 4), Og(l, n, d, o);
  }
  var Ml = "_reactListening" + Math.random().toString(36).slice(2);
  function qs(n) {
    if (!n[Ml]) {
      n[Ml] = !0, i.forEach(function(l) {
        l !== "selectionchange" && (WC.has(l) || zd(l, !1, n), zd(l, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[Ml] || (o[Ml] = !0, zd("selectionchange", !1, o));
    }
  }
  function Og(n, o, l, d) {
    switch (sg(o)) {
      case 1:
        var x = oC;
        break;
      case 4:
        x = iC;
        break;
      default:
        x = xd;
    }
    l = x.bind(null, o, l, n), x = void 0, !Rt || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (x = !0), d ? x !== void 0 ? n.addEventListener(o, l, { capture: !0, passive: x }) : n.addEventListener(o, l, !0) : x !== void 0 ? n.addEventListener(o, l, { passive: x }) : n.addEventListener(o, l, !1);
  }
  function Od(n, o, l, d, x) {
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
          if (P = zo(B), P === null) return;
          if (G = P.tag, G === 5 || G === 6) {
            d = S = P;
            continue e;
          }
          B = B.parentNode;
        }
      }
      d = d.return;
    }
    vn(function() {
      var ae = S, me = Yr(l), ge = [];
      e: {
        var he = Tg.get(n);
        if (he !== void 0) {
          var be = kd, Ce = n;
          switch (n) {
            case "keypress":
              if (kl(l) === 0) break e;
            case "keydown":
            case "keyup":
              be = wC;
              break;
            case "focusin":
              Ce = "focus", be = Cd;
              break;
            case "focusout":
              Ce = "blur", be = Cd;
              break;
            case "beforeblur":
            case "afterblur":
              be = Cd;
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
              be = cg;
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
            case Pg:
            case jg:
            case Rg:
              be = dC;
              break;
            case Ig:
              be = CC;
              break;
            case "scroll":
              be = sC;
              break;
            case "wheel":
              be = NC;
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
              be = dg;
          }
          var Ne = (o & 4) !== 0, ut = !Ne && n === "scroll", ne = Ne ? he !== null ? he + "Capture" : null : he;
          Ne = [];
          for (var Z = ae, re; Z !== null; ) {
            re = Z;
            var ve = re.stateNode;
            if (re.tag === 5 && ve !== null && (re = ve, ne !== null && (ve = Gt(Z, ne), ve != null && Ne.push(Ks(Z, ve, re)))), ut) break;
            Z = Z.return;
          }
          0 < Ne.length && (he = new be(he, Ce, null, l, me), ge.push({ event: he, listeners: Ne }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (he = n === "mouseover" || n === "pointerover", be = n === "mouseout" || n === "pointerout", he && l !== Ur && (Ce = l.relatedTarget || l.fromElement) && (zo(Ce) || Ce[xr])) break e;
          if ((be || he) && (he = me.window === me ? me : (he = me.ownerDocument) ? he.defaultView || he.parentWindow : window, be ? (Ce = l.relatedTarget || l.toElement, be = ae, Ce = Ce ? zo(Ce) : null, Ce !== null && (ut = Zn(Ce), Ce !== ut || Ce.tag !== 5 && Ce.tag !== 6) && (Ce = null)) : (be = null, Ce = ae), be !== Ce)) {
            if (Ne = cg, ve = "onMouseLeave", ne = "onMouseEnter", Z = "mouse", (n === "pointerout" || n === "pointerover") && (Ne = dg, ve = "onPointerLeave", ne = "onPointerEnter", Z = "pointer"), ut = be == null ? he : Di(be), re = Ce == null ? he : Di(Ce), he = new Ne(ve, Z + "leave", be, l, me), he.target = ut, he.relatedTarget = re, ve = null, zo(me) === ae && (Ne = new Ne(ne, Z + "enter", Ce, l, me), Ne.target = re, Ne.relatedTarget = ut, ve = Ne), ut = ve, be && Ce) t: {
              for (Ne = be, ne = Ce, Z = 0, re = Ne; re; re = Ii(re)) Z++;
              for (re = 0, ve = ne; ve; ve = Ii(ve)) re++;
              for (; 0 < Z - re; ) Ne = Ii(Ne), Z--;
              for (; 0 < re - Z; ) ne = Ii(ne), re--;
              for (; Z--; ) {
                if (Ne === ne || ne !== null && Ne === ne.alternate) break t;
                Ne = Ii(Ne), ne = Ii(ne);
              }
              Ne = null;
            }
            else Ne = null;
            be !== null && Lg(ge, he, be, Ne, !1), Ce !== null && ut !== null && Lg(ge, ut, Ce, Ne, !0);
          }
        }
        e: {
          if (he = ae ? Di(ae) : window, be = he.nodeName && he.nodeName.toLowerCase(), be === "select" || be === "input" && he.type === "file") var Me = DC;
          else if (yg(he)) if (xg) Me = LC;
          else {
            Me = zC;
            var Te = AC;
          }
          else (be = he.nodeName) && be.toLowerCase() === "input" && (he.type === "checkbox" || he.type === "radio") && (Me = OC);
          if (Me && (Me = Me(n, ae))) {
            vg(ge, Me, l, me);
            break e;
          }
          Te && Te(n, he, ae), n === "focusout" && (Te = he._wrapperState) && Te.controlled && he.type === "number" && Xe(he, "number", he.value);
        }
        switch (Te = ae ? Di(ae) : window, n) {
          case "focusin":
            (yg(Te) || Te.contentEditable === "true") && (ji = Te, Rd = ae, Gs = null);
            break;
          case "focusout":
            Gs = Rd = ji = null;
            break;
          case "mousedown":
            Id = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Id = !1, Ng(ge, l, me);
            break;
          case "selectionchange":
            if (HC) break;
          case "keydown":
          case "keyup":
            Ng(ge, l, me);
        }
        var De;
        if (Nd) e: {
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
        else Pi ? mg(n, l) && (Ae = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (fg && l.locale !== "ko" && (Pi || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && Pi && (De = ag()) : (Zr = me, bd = "value" in Zr ? Zr.value : Zr.textContent, Pi = !0)), Te = Pl(ae, Ae), 0 < Te.length && (Ae = new ug(Ae, n, null, l, me), ge.push({ event: Ae, listeners: Te }), De ? Ae.data = De : (De = gg(l), De !== null && (Ae.data = De)))), (De = PC ? jC(n, l) : RC(n, l)) && (ae = Pl(ae, "onBeforeInput"), 0 < ae.length && (me = new ug("onBeforeInput", "beforeinput", null, l, me), ge.push({ event: me, listeners: ae }), me.data = De));
      }
      zg(ge, o);
    });
  }
  function Ks(n, o, l) {
    return { instance: n, listener: o, currentTarget: l };
  }
  function Pl(n, o) {
    for (var l = o + "Capture", d = []; n !== null; ) {
      var x = n, S = x.stateNode;
      x.tag === 5 && S !== null && (x = S, S = Gt(n, l), S != null && d.unshift(Ks(n, S, x)), S = Gt(n, o), S != null && d.push(Ks(n, S, x))), n = n.return;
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
  function Lg(n, o, l, d, x) {
    for (var S = o._reactName, P = []; l !== null && l !== d; ) {
      var B = l, G = B.alternate, ae = B.stateNode;
      if (G !== null && G === d) break;
      B.tag === 5 && ae !== null && (B = ae, x ? (G = Gt(l, S), G != null && P.unshift(Ks(l, G, B))) : x || (G = Gt(l, S), G != null && P.push(Ks(l, G, B)))), l = l.return;
    }
    P.length !== 0 && n.push({ event: o, listeners: P });
  }
  var UC = /\r\n?/g, YC = /\u0000|\uFFFD/g;
  function $g(n) {
    return (typeof n == "string" ? n : "" + n).replace(UC, `
`).replace(YC, "");
  }
  function jl(n, o, l) {
    if (o = $g(o), $g(n) !== o && l) throw Error(r(425));
  }
  function Rl() {
  }
  var Ld = null, $d = null;
  function Fd(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Hd = typeof setTimeout == "function" ? setTimeout : void 0, GC = typeof clearTimeout == "function" ? clearTimeout : void 0, Fg = typeof Promise == "function" ? Promise : void 0, XC = typeof queueMicrotask == "function" ? queueMicrotask : typeof Fg < "u" ? function(n) {
    return Fg.resolve(null).then(n).catch(qC);
  } : Hd;
  function qC(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function Vd(n, o) {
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
  function eo(n) {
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
  function Hg(n) {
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
  var Ti = Math.random().toString(36).slice(2), Jn = "__reactFiber$" + Ti, Qs = "__reactProps$" + Ti, xr = "__reactContainer$" + Ti, Bd = "__reactEvents$" + Ti, KC = "__reactListeners$" + Ti, QC = "__reactHandles$" + Ti;
  function zo(n) {
    var o = n[Jn];
    if (o) return o;
    for (var l = n.parentNode; l; ) {
      if (o = l[xr] || l[Jn]) {
        if (l = o.alternate, o.child !== null || l !== null && l.child !== null) for (n = Hg(n); n !== null; ) {
          if (l = n[Jn]) return l;
          n = Hg(n);
        }
        return o;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function Zs(n) {
    return n = n[Jn] || n[xr], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Di(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function Il(n) {
    return n[Qs] || null;
  }
  var Wd = [], Ai = -1;
  function to(n) {
    return { current: n };
  }
  function tt(n) {
    0 > Ai || (n.current = Wd[Ai], Wd[Ai] = null, Ai--);
  }
  function Qe(n, o) {
    Ai++, Wd[Ai] = n.current, n.current = o;
  }
  var no = {}, Ot = to(no), qt = to(!1), Oo = no;
  function zi(n, o) {
    var l = n.type.contextTypes;
    if (!l) return no;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var x = {}, S;
    for (S in l) x[S] = o[S];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = x), x;
  }
  function Kt(n) {
    return n = n.childContextTypes, n != null;
  }
  function Tl() {
    tt(qt), tt(Ot);
  }
  function Vg(n, o, l) {
    if (Ot.current !== no) throw Error(r(168));
    Qe(Ot, o), Qe(qt, l);
  }
  function Bg(n, o, l) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return l;
    d = d.getChildContext();
    for (var x in d) if (!(x in o)) throw Error(r(108, le(n) || "Unknown", x));
    return O({}, l, d);
  }
  function Dl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || no, Oo = Ot.current, Qe(Ot, n), Qe(qt, qt.current), !0;
  }
  function Wg(n, o, l) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    l ? (n = Bg(n, o, Oo), d.__reactInternalMemoizedMergedChildContext = n, tt(qt), tt(Ot), Qe(Ot, n)) : tt(qt), Qe(qt, l);
  }
  var wr = null, Al = !1, Ud = !1;
  function Ug(n) {
    wr === null ? wr = [n] : wr.push(n);
  }
  function ZC(n) {
    Al = !0, Ug(n);
  }
  function ro() {
    if (!Ud && wr !== null) {
      Ud = !0;
      var n = 0, o = Ge;
      try {
        var l = wr;
        for (Ge = 1; n < l.length; n++) {
          var d = l[n];
          do
            d = d(!0);
          while (d !== null);
        }
        wr = null, Al = !1;
      } catch (x) {
        throw wr !== null && (wr = wr.slice(n + 1)), ul(Ds, ro), x;
      } finally {
        Ge = o, Ud = !1;
      }
    }
    return null;
  }
  var Oi = [], Li = 0, zl = null, Ol = 0, xn = [], wn = 0, Lo = null, br = 1, kr = "";
  function $o(n, o) {
    Oi[Li++] = Ol, Oi[Li++] = zl, zl = n, Ol = o;
  }
  function Yg(n, o, l) {
    xn[wn++] = br, xn[wn++] = kr, xn[wn++] = Lo, Lo = n;
    var d = br;
    n = kr;
    var x = 32 - sn(d) - 1;
    d &= ~(1 << x), l += 1;
    var S = 32 - sn(o) + x;
    if (30 < S) {
      var P = x - x % 5;
      S = (d & (1 << P) - 1).toString(32), d >>= P, x -= P, br = 1 << 32 - sn(o) + x | l << x | d, kr = S + n;
    } else br = 1 << S | l << x | d, kr = n;
  }
  function Yd(n) {
    n.return !== null && ($o(n, 1), Yg(n, 1, 0));
  }
  function Gd(n) {
    for (; n === zl; ) zl = Oi[--Li], Oi[Li] = null, Ol = Oi[--Li], Oi[Li] = null;
    for (; n === Lo; ) Lo = xn[--wn], xn[wn] = null, kr = xn[--wn], xn[wn] = null, br = xn[--wn], xn[wn] = null;
  }
  var ln = null, cn = null, ot = !1, Dn = null;
  function Gg(n, o) {
    var l = Sn(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = o, l.return = n, o = n.deletions, o === null ? (n.deletions = [l], n.flags |= 16) : o.push(l);
  }
  function Xg(n, o) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return o = o.nodeType !== 1 || l.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (n.stateNode = o, ln = n, cn = eo(o.firstChild), !0) : !1;
      case 6:
        return o = n.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (n.stateNode = o, ln = n, cn = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (l = Lo !== null ? { id: br, overflow: kr } : null, n.memoizedState = { dehydrated: o, treeContext: l, retryLane: 1073741824 }, l = Sn(18, null, null, 0), l.stateNode = o, l.return = n, n.child = l, ln = n, cn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Xd(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function qd(n) {
    if (ot) {
      var o = cn;
      if (o) {
        var l = o;
        if (!Xg(n, o)) {
          if (Xd(n)) throw Error(r(418));
          o = eo(l.nextSibling);
          var d = ln;
          o && Xg(n, o) ? Gg(d, l) : (n.flags = n.flags & -4097 | 2, ot = !1, ln = n);
        }
      } else {
        if (Xd(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, ot = !1, ln = n;
      }
    }
  }
  function qg(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    ln = n;
  }
  function Ll(n) {
    if (n !== ln) return !1;
    if (!ot) return qg(n), ot = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !Fd(n.type, n.memoizedProps)), o && (o = cn)) {
      if (Xd(n)) throw Kg(), Error(r(418));
      for (; o; ) Gg(n, o), o = eo(o.nextSibling);
    }
    if (qg(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
      e: {
        for (n = n.nextSibling, o = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (o === 0) {
                cn = eo(n.nextSibling);
                break e;
              }
              o--;
            } else l !== "$" && l !== "$!" && l !== "$?" || o++;
          }
          n = n.nextSibling;
        }
        cn = null;
      }
    } else cn = ln ? eo(n.stateNode.nextSibling) : null;
    return !0;
  }
  function Kg() {
    for (var n = cn; n; ) n = eo(n.nextSibling);
  }
  function $i() {
    cn = ln = null, ot = !1;
  }
  function Kd(n) {
    Dn === null ? Dn = [n] : Dn.push(n);
  }
  var JC = N.ReactCurrentBatchConfig;
  function Js(n, o, l) {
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
  function $l(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function Qg(n) {
    var o = n._init;
    return o(n._payload);
  }
  function Zg(n) {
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
      return ne = fo(ne, Z), ne.index = 0, ne.sibling = null, ne;
    }
    function S(ne, Z, re) {
      return ne.index = re, n ? (re = ne.alternate, re !== null ? (re = re.index, re < Z ? (ne.flags |= 2, Z) : re) : (ne.flags |= 2, Z)) : (ne.flags |= 1048576, Z);
    }
    function P(ne) {
      return n && ne.alternate === null && (ne.flags |= 2), ne;
    }
    function B(ne, Z, re, ve) {
      return Z === null || Z.tag !== 6 ? (Z = Vf(re, ne.mode, ve), Z.return = ne, Z) : (Z = x(Z, re), Z.return = ne, Z);
    }
    function G(ne, Z, re, ve) {
      var Me = re.type;
      return Me === z ? me(ne, Z, re.props.children, ve, re.key) : Z !== null && (Z.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === V && Qg(Me) === Z.type) ? (ve = x(Z, re.props), ve.ref = Js(ne, Z, re), ve.return = ne, ve) : (ve = cc(re.type, re.key, re.props, null, ne.mode, ve), ve.ref = Js(ne, Z, re), ve.return = ne, ve);
    }
    function ae(ne, Z, re, ve) {
      return Z === null || Z.tag !== 4 || Z.stateNode.containerInfo !== re.containerInfo || Z.stateNode.implementation !== re.implementation ? (Z = Bf(re, ne.mode, ve), Z.return = ne, Z) : (Z = x(Z, re.children || []), Z.return = ne, Z);
    }
    function me(ne, Z, re, ve, Me) {
      return Z === null || Z.tag !== 7 ? (Z = Go(re, ne.mode, ve, Me), Z.return = ne, Z) : (Z = x(Z, re), Z.return = ne, Z);
    }
    function ge(ne, Z, re) {
      if (typeof Z == "string" && Z !== "" || typeof Z == "number") return Z = Vf("" + Z, ne.mode, re), Z.return = ne, Z;
      if (typeof Z == "object" && Z !== null) {
        switch (Z.$$typeof) {
          case D:
            return re = cc(Z.type, Z.key, Z.props, null, ne.mode, re), re.ref = Js(ne, null, Z), re.return = ne, re;
          case j:
            return Z = Bf(Z, ne.mode, re), Z.return = ne, Z;
          case V:
            var ve = Z._init;
            return ge(ne, ve(Z._payload), re);
        }
        if (rt(Z) || $(Z)) return Z = Go(Z, ne.mode, re, null), Z.return = ne, Z;
        $l(ne, Z);
      }
      return null;
    }
    function he(ne, Z, re, ve) {
      var Me = Z !== null ? Z.key : null;
      if (typeof re == "string" && re !== "" || typeof re == "number") return Me !== null ? null : B(ne, Z, "" + re, ve);
      if (typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case D:
            return re.key === Me ? G(ne, Z, re, ve) : null;
          case j:
            return re.key === Me ? ae(ne, Z, re, ve) : null;
          case V:
            return Me = re._init, he(
              ne,
              Z,
              Me(re._payload),
              ve
            );
        }
        if (rt(re) || $(re)) return Me !== null ? null : me(ne, Z, re, ve, null);
        $l(ne, re);
      }
      return null;
    }
    function be(ne, Z, re, ve, Me) {
      if (typeof ve == "string" && ve !== "" || typeof ve == "number") return ne = ne.get(re) || null, B(Z, ne, "" + ve, Me);
      if (typeof ve == "object" && ve !== null) {
        switch (ve.$$typeof) {
          case D:
            return ne = ne.get(ve.key === null ? re : ve.key) || null, G(Z, ne, ve, Me);
          case j:
            return ne = ne.get(ve.key === null ? re : ve.key) || null, ae(Z, ne, ve, Me);
          case V:
            var Te = ve._init;
            return be(ne, Z, re, Te(ve._payload), Me);
        }
        if (rt(ve) || $(ve)) return ne = ne.get(re) || null, me(Z, ne, ve, Me, null);
        $l(Z, ve);
      }
      return null;
    }
    function Ce(ne, Z, re, ve) {
      for (var Me = null, Te = null, De = Z, Ae = Z = 0, Nt = null; De !== null && Ae < re.length; Ae++) {
        De.index > Ae ? (Nt = De, De = null) : Nt = De.sibling;
        var Ye = he(ne, De, re[Ae], ve);
        if (Ye === null) {
          De === null && (De = Nt);
          break;
        }
        n && De && Ye.alternate === null && o(ne, De), Z = S(Ye, Z, Ae), Te === null ? Me = Ye : Te.sibling = Ye, Te = Ye, De = Nt;
      }
      if (Ae === re.length) return l(ne, De), ot && $o(ne, Ae), Me;
      if (De === null) {
        for (; Ae < re.length; Ae++) De = ge(ne, re[Ae], ve), De !== null && (Z = S(De, Z, Ae), Te === null ? Me = De : Te.sibling = De, Te = De);
        return ot && $o(ne, Ae), Me;
      }
      for (De = d(ne, De); Ae < re.length; Ae++) Nt = be(De, ne, Ae, re[Ae], ve), Nt !== null && (n && Nt.alternate !== null && De.delete(Nt.key === null ? Ae : Nt.key), Z = S(Nt, Z, Ae), Te === null ? Me = Nt : Te.sibling = Nt, Te = Nt);
      return n && De.forEach(function(po) {
        return o(ne, po);
      }), ot && $o(ne, Ae), Me;
    }
    function Ne(ne, Z, re, ve) {
      var Me = $(re);
      if (typeof Me != "function") throw Error(r(150));
      if (re = Me.call(re), re == null) throw Error(r(151));
      for (var Te = Me = null, De = Z, Ae = Z = 0, Nt = null, Ye = re.next(); De !== null && !Ye.done; Ae++, Ye = re.next()) {
        De.index > Ae ? (Nt = De, De = null) : Nt = De.sibling;
        var po = he(ne, De, Ye.value, ve);
        if (po === null) {
          De === null && (De = Nt);
          break;
        }
        n && De && po.alternate === null && o(ne, De), Z = S(po, Z, Ae), Te === null ? Me = po : Te.sibling = po, Te = po, De = Nt;
      }
      if (Ye.done) return l(
        ne,
        De
      ), ot && $o(ne, Ae), Me;
      if (De === null) {
        for (; !Ye.done; Ae++, Ye = re.next()) Ye = ge(ne, Ye.value, ve), Ye !== null && (Z = S(Ye, Z, Ae), Te === null ? Me = Ye : Te.sibling = Ye, Te = Ye);
        return ot && $o(ne, Ae), Me;
      }
      for (De = d(ne, De); !Ye.done; Ae++, Ye = re.next()) Ye = be(De, ne, Ae, Ye.value, ve), Ye !== null && (n && Ye.alternate !== null && De.delete(Ye.key === null ? Ae : Ye.key), Z = S(Ye, Z, Ae), Te === null ? Me = Ye : Te.sibling = Ye, Te = Ye);
      return n && De.forEach(function(IE) {
        return o(ne, IE);
      }), ot && $o(ne, Ae), Me;
    }
    function ut(ne, Z, re, ve) {
      if (typeof re == "object" && re !== null && re.type === z && re.key === null && (re = re.props.children), typeof re == "object" && re !== null) {
        switch (re.$$typeof) {
          case D:
            e: {
              for (var Me = re.key, Te = Z; Te !== null; ) {
                if (Te.key === Me) {
                  if (Me = re.type, Me === z) {
                    if (Te.tag === 7) {
                      l(ne, Te.sibling), Z = x(Te, re.props.children), Z.return = ne, ne = Z;
                      break e;
                    }
                  } else if (Te.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === V && Qg(Me) === Te.type) {
                    l(ne, Te.sibling), Z = x(Te, re.props), Z.ref = Js(ne, Te, re), Z.return = ne, ne = Z;
                    break e;
                  }
                  l(ne, Te);
                  break;
                } else o(ne, Te);
                Te = Te.sibling;
              }
              re.type === z ? (Z = Go(re.props.children, ne.mode, ve, re.key), Z.return = ne, ne = Z) : (ve = cc(re.type, re.key, re.props, null, ne.mode, ve), ve.ref = Js(ne, Z, re), ve.return = ne, ne = ve);
            }
            return P(ne);
          case j:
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
              Z = Bf(re, ne.mode, ve), Z.return = ne, ne = Z;
            }
            return P(ne);
          case V:
            return Te = re._init, ut(ne, Z, Te(re._payload), ve);
        }
        if (rt(re)) return Ce(ne, Z, re, ve);
        if ($(re)) return Ne(ne, Z, re, ve);
        $l(ne, re);
      }
      return typeof re == "string" && re !== "" || typeof re == "number" ? (re = "" + re, Z !== null && Z.tag === 6 ? (l(ne, Z.sibling), Z = x(Z, re), Z.return = ne, ne = Z) : (l(ne, Z), Z = Vf(re, ne.mode, ve), Z.return = ne, ne = Z), P(ne)) : l(ne, Z);
    }
    return ut;
  }
  var Fi = Zg(!0), Jg = Zg(!1), Fl = to(null), Hl = null, Hi = null, Qd = null;
  function Zd() {
    Qd = Hi = Hl = null;
  }
  function Jd(n) {
    var o = Fl.current;
    tt(Fl), n._currentValue = o;
  }
  function ef(n, o, l) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === l) break;
      n = n.return;
    }
  }
  function Vi(n, o) {
    Hl = n, Qd = Hi = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (Qt = !0), n.firstContext = null);
  }
  function bn(n) {
    var o = n._currentValue;
    if (Qd !== n) if (n = { context: n, memoizedValue: o, next: null }, Hi === null) {
      if (Hl === null) throw Error(r(308));
      Hi = n, Hl.dependencies = { lanes: 0, firstContext: n };
    } else Hi = Hi.next = n;
    return o;
  }
  var Fo = null;
  function tf(n) {
    Fo === null ? Fo = [n] : Fo.push(n);
  }
  function e0(n, o, l, d) {
    var x = o.interleaved;
    return x === null ? (l.next = l, tf(o)) : (l.next = x.next, x.next = l), o.interleaved = l, _r(n, d);
  }
  function _r(n, o) {
    n.lanes |= o;
    var l = n.alternate;
    for (l !== null && (l.lanes |= o), l = n, n = n.return; n !== null; ) n.childLanes |= o, l = n.alternate, l !== null && (l.childLanes |= o), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var oo = !1;
  function nf(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function t0(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function Sr(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function io(n, o, l) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (Ue & 2) !== 0) {
      var x = d.pending;
      return x === null ? o.next = o : (o.next = x.next, x.next = o), d.pending = o, _r(n, l);
    }
    return x = d.interleaved, x === null ? (o.next = o, tf(d)) : (o.next = x.next, x.next = o), d.interleaved = o, _r(n, l);
  }
  function Vl(n, o, l) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (l & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, Ei(n, l);
    }
  }
  function n0(n, o) {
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
  function Bl(n, o, l, d) {
    var x = n.updateQueue;
    oo = !1;
    var S = x.firstBaseUpdate, P = x.lastBaseUpdate, B = x.shared.pending;
    if (B !== null) {
      x.shared.pending = null;
      var G = B, ae = G.next;
      G.next = null, P === null ? S = ae : P.next = ae, P = G;
      var me = n.alternate;
      me !== null && (me = me.updateQueue, B = me.lastBaseUpdate, B !== P && (B === null ? me.firstBaseUpdate = ae : B.next = ae, me.lastBaseUpdate = G));
    }
    if (S !== null) {
      var ge = x.baseState;
      P = 0, me = ae = G = null, B = S;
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
            var Ce = n, Ne = B;
            switch (he = o, be = l, Ne.tag) {
              case 1:
                if (Ce = Ne.payload, typeof Ce == "function") {
                  ge = Ce.call(be, ge, he);
                  break e;
                }
                ge = Ce;
                break e;
              case 3:
                Ce.flags = Ce.flags & -65537 | 128;
              case 0:
                if (Ce = Ne.payload, he = typeof Ce == "function" ? Ce.call(be, ge, he) : Ce, he == null) break e;
                ge = O({}, ge, he);
                break e;
              case 2:
                oo = !0;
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
      } else S === null && (x.shared.lanes = 0);
      Bo |= P, n.lanes = P, n.memoizedState = ge;
    }
  }
  function r0(n, o, l) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], x = d.callback;
      if (x !== null) {
        if (d.callback = null, d = l, typeof x != "function") throw Error(r(191, x));
        x.call(d);
      }
    }
  }
  var ea = {}, er = to(ea), ta = to(ea), na = to(ea);
  function Ho(n) {
    if (n === ea) throw Error(r(174));
    return n;
  }
  function rf(n, o) {
    switch (Qe(na, o), Qe(ta, n), Qe(er, ea), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : zt(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = zt(o, n);
    }
    tt(er), Qe(er, o);
  }
  function Bi() {
    tt(er), tt(ta), tt(na);
  }
  function o0(n) {
    Ho(na.current);
    var o = Ho(er.current), l = zt(o, n.type);
    o !== l && (Qe(ta, n), Qe(er, l));
  }
  function of(n) {
    ta.current === n && (tt(er), tt(ta));
  }
  var st = to(0);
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
  var sf = [];
  function af() {
    for (var n = 0; n < sf.length; n++) sf[n]._workInProgressVersionPrimary = null;
    sf.length = 0;
  }
  var Ul = N.ReactCurrentDispatcher, lf = N.ReactCurrentBatchConfig, Vo = 0, at = null, gt = null, Ct = null, Yl = !1, ra = !1, oa = 0, eE = 0;
  function Lt() {
    throw Error(r(321));
  }
  function cf(n, o) {
    if (o === null) return !1;
    for (var l = 0; l < o.length && l < n.length; l++) if (!Tn(n[l], o[l])) return !1;
    return !0;
  }
  function uf(n, o, l, d, x, S) {
    if (Vo = S, at = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, Ul.current = n === null || n.memoizedState === null ? oE : iE, n = l(d, x), ra) {
      S = 0;
      do {
        if (ra = !1, oa = 0, 25 <= S) throw Error(r(301));
        S += 1, Ct = gt = null, o.updateQueue = null, Ul.current = sE, n = l(d, x);
      } while (ra);
    }
    if (Ul.current = ql, o = gt !== null && gt.next !== null, Vo = 0, Ct = gt = at = null, Yl = !1, o) throw Error(r(300));
    return n;
  }
  function df() {
    var n = oa !== 0;
    return oa = 0, n;
  }
  function tr() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ct === null ? at.memoizedState = Ct = n : Ct = Ct.next = n, Ct;
  }
  function kn() {
    if (gt === null) {
      var n = at.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = gt.next;
    var o = Ct === null ? at.memoizedState : Ct.next;
    if (o !== null) Ct = o, gt = n;
    else {
      if (n === null) throw Error(r(310));
      gt = n, n = { memoizedState: gt.memoizedState, baseState: gt.baseState, baseQueue: gt.baseQueue, queue: gt.queue, next: null }, Ct === null ? at.memoizedState = Ct = n : Ct = Ct.next = n;
    }
    return Ct;
  }
  function ia(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function ff(n) {
    var o = kn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = gt, x = d.baseQueue, S = l.pending;
    if (S !== null) {
      if (x !== null) {
        var P = x.next;
        x.next = S.next, S.next = P;
      }
      d.baseQueue = x = S, l.pending = null;
    }
    if (x !== null) {
      S = x.next, d = d.baseState;
      var B = P = null, G = null, ae = S;
      do {
        var me = ae.lane;
        if ((Vo & me) === me) G !== null && (G = G.next = { lane: 0, action: ae.action, hasEagerState: ae.hasEagerState, eagerState: ae.eagerState, next: null }), d = ae.hasEagerState ? ae.eagerState : n(d, ae.action);
        else {
          var ge = {
            lane: me,
            action: ae.action,
            hasEagerState: ae.hasEagerState,
            eagerState: ae.eagerState,
            next: null
          };
          G === null ? (B = G = ge, P = d) : G = G.next = ge, at.lanes |= me, Bo |= me;
        }
        ae = ae.next;
      } while (ae !== null && ae !== S);
      G === null ? P = d : G.next = B, Tn(d, o.memoizedState) || (Qt = !0), o.memoizedState = d, o.baseState = P, o.baseQueue = G, l.lastRenderedState = d;
    }
    if (n = l.interleaved, n !== null) {
      x = n;
      do
        S = x.lane, at.lanes |= S, Bo |= S, x = x.next;
      while (x !== n);
    } else x === null && (l.lanes = 0);
    return [o.memoizedState, l.dispatch];
  }
  function pf(n) {
    var o = kn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = l.dispatch, x = l.pending, S = o.memoizedState;
    if (x !== null) {
      l.pending = null;
      var P = x = x.next;
      do
        S = n(S, P.action), P = P.next;
      while (P !== x);
      Tn(S, o.memoizedState) || (Qt = !0), o.memoizedState = S, o.baseQueue === null && (o.baseState = S), l.lastRenderedState = S;
    }
    return [S, d];
  }
  function i0() {
  }
  function s0(n, o) {
    var l = at, d = kn(), x = o(), S = !Tn(d.memoizedState, x);
    if (S && (d.memoizedState = x, Qt = !0), d = d.queue, hf(c0.bind(null, l, d, n), [n]), d.getSnapshot !== o || S || Ct !== null && Ct.memoizedState.tag & 1) {
      if (l.flags |= 2048, sa(9, l0.bind(null, l, d, x, o), void 0, null), Et === null) throw Error(r(349));
      (Vo & 30) !== 0 || a0(l, o, x);
    }
    return x;
  }
  function a0(n, o, l) {
    n.flags |= 16384, n = { getSnapshot: o, value: l }, o = at.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, at.updateQueue = o, o.stores = [n]) : (l = o.stores, l === null ? o.stores = [n] : l.push(n));
  }
  function l0(n, o, l, d) {
    o.value = l, o.getSnapshot = d, u0(o) && d0(n);
  }
  function c0(n, o, l) {
    return l(function() {
      u0(o) && d0(n);
    });
  }
  function u0(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var l = o();
      return !Tn(n, l);
    } catch {
      return !0;
    }
  }
  function d0(n) {
    var o = _r(n, 1);
    o !== null && Ln(o, n, 1, -1);
  }
  function f0(n) {
    var o = tr();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ia, lastRenderedState: n }, o.queue = n, n = n.dispatch = rE.bind(null, at, n), [o.memoizedState, n];
  }
  function sa(n, o, l, d) {
    return n = { tag: n, create: o, destroy: l, deps: d, next: null }, o = at.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, at.updateQueue = o, o.lastEffect = n.next = n) : (l = o.lastEffect, l === null ? o.lastEffect = n.next = n : (d = l.next, l.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function p0() {
    return kn().memoizedState;
  }
  function Gl(n, o, l, d) {
    var x = tr();
    at.flags |= n, x.memoizedState = sa(1 | o, l, void 0, d === void 0 ? null : d);
  }
  function Xl(n, o, l, d) {
    var x = kn();
    d = d === void 0 ? null : d;
    var S = void 0;
    if (gt !== null) {
      var P = gt.memoizedState;
      if (S = P.destroy, d !== null && cf(d, P.deps)) {
        x.memoizedState = sa(o, l, S, d);
        return;
      }
    }
    at.flags |= n, x.memoizedState = sa(1 | o, l, S, d);
  }
  function h0(n, o) {
    return Gl(8390656, 8, n, o);
  }
  function hf(n, o) {
    return Xl(2048, 8, n, o);
  }
  function m0(n, o) {
    return Xl(4, 2, n, o);
  }
  function g0(n, o) {
    return Xl(4, 4, n, o);
  }
  function y0(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function v0(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Xl(4, 4, y0.bind(null, o, n), l);
  }
  function mf() {
  }
  function x0(n, o) {
    var l = kn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && cf(o, d[1]) ? d[0] : (l.memoizedState = [n, o], n);
  }
  function w0(n, o) {
    var l = kn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && cf(o, d[1]) ? d[0] : (n = n(), l.memoizedState = [n, o], n);
  }
  function b0(n, o, l) {
    return (Vo & 21) === 0 ? (n.baseState && (n.baseState = !1, Qt = !0), n.memoizedState = l) : (Tn(l, o) || (l = gl(), at.lanes |= l, Bo |= l, n.baseState = !0), o);
  }
  function tE(n, o) {
    var l = Ge;
    Ge = l !== 0 && 4 > l ? l : 4, n(!0);
    var d = lf.transition;
    lf.transition = {};
    try {
      n(!1), o();
    } finally {
      Ge = l, lf.transition = d;
    }
  }
  function k0() {
    return kn().memoizedState;
  }
  function nE(n, o, l) {
    var d = co(n);
    if (l = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null }, _0(n)) S0(o, l);
    else if (l = e0(n, o, l, d), l !== null) {
      var x = Yt();
      Ln(l, n, d, x), C0(l, o, d);
    }
  }
  function rE(n, o, l) {
    var d = co(n), x = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (_0(n)) S0(o, x);
    else {
      var S = n.alternate;
      if (n.lanes === 0 && (S === null || S.lanes === 0) && (S = o.lastRenderedReducer, S !== null)) try {
        var P = o.lastRenderedState, B = S(P, l);
        if (x.hasEagerState = !0, x.eagerState = B, Tn(B, P)) {
          var G = o.interleaved;
          G === null ? (x.next = x, tf(o)) : (x.next = G.next, G.next = x), o.interleaved = x;
          return;
        }
      } catch {
      } finally {
      }
      l = e0(n, o, x, d), l !== null && (x = Yt(), Ln(l, n, d, x), C0(l, o, d));
    }
  }
  function _0(n) {
    var o = n.alternate;
    return n === at || o !== null && o === at;
  }
  function S0(n, o) {
    ra = Yl = !0;
    var l = n.pending;
    l === null ? o.next = o : (o.next = l.next, l.next = o), n.pending = o;
  }
  function C0(n, o, l) {
    if ((l & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, Ei(n, l);
    }
  }
  var ql = { readContext: bn, useCallback: Lt, useContext: Lt, useEffect: Lt, useImperativeHandle: Lt, useInsertionEffect: Lt, useLayoutEffect: Lt, useMemo: Lt, useReducer: Lt, useRef: Lt, useState: Lt, useDebugValue: Lt, useDeferredValue: Lt, useTransition: Lt, useMutableSource: Lt, useSyncExternalStore: Lt, useId: Lt, unstable_isNewReconciler: !1 }, oE = { readContext: bn, useCallback: function(n, o) {
    return tr().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: bn, useEffect: h0, useImperativeHandle: function(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Gl(
      4194308,
      4,
      y0.bind(null, o, n),
      l
    );
  }, useLayoutEffect: function(n, o) {
    return Gl(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return Gl(4, 2, n, o);
  }, useMemo: function(n, o) {
    var l = tr();
    return o = o === void 0 ? null : o, n = n(), l.memoizedState = [n, o], n;
  }, useReducer: function(n, o, l) {
    var d = tr();
    return o = l !== void 0 ? l(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = nE.bind(null, at, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = tr();
    return n = { current: n }, o.memoizedState = n;
  }, useState: f0, useDebugValue: mf, useDeferredValue: function(n) {
    return tr().memoizedState = n;
  }, useTransition: function() {
    var n = f0(!1), o = n[0];
    return n = tE.bind(null, n[1]), tr().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, l) {
    var d = at, x = tr();
    if (ot) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else {
      if (l = o(), Et === null) throw Error(r(349));
      (Vo & 30) !== 0 || a0(d, o, l);
    }
    x.memoizedState = l;
    var S = { value: l, getSnapshot: o };
    return x.queue = S, h0(c0.bind(
      null,
      d,
      S,
      n
    ), [n]), d.flags |= 2048, sa(9, l0.bind(null, d, S, l, o), void 0, null), l;
  }, useId: function() {
    var n = tr(), o = Et.identifierPrefix;
    if (ot) {
      var l = kr, d = br;
      l = (d & ~(1 << 32 - sn(d) - 1)).toString(32) + l, o = ":" + o + "R" + l, l = oa++, 0 < l && (o += "H" + l.toString(32)), o += ":";
    } else l = eE++, o = ":" + o + "r" + l.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, iE = {
    readContext: bn,
    useCallback: x0,
    useContext: bn,
    useEffect: hf,
    useImperativeHandle: v0,
    useInsertionEffect: m0,
    useLayoutEffect: g0,
    useMemo: w0,
    useReducer: ff,
    useRef: p0,
    useState: function() {
      return ff(ia);
    },
    useDebugValue: mf,
    useDeferredValue: function(n) {
      var o = kn();
      return b0(o, gt.memoizedState, n);
    },
    useTransition: function() {
      var n = ff(ia)[0], o = kn().memoizedState;
      return [n, o];
    },
    useMutableSource: i0,
    useSyncExternalStore: s0,
    useId: k0,
    unstable_isNewReconciler: !1
  }, sE = { readContext: bn, useCallback: x0, useContext: bn, useEffect: hf, useImperativeHandle: v0, useInsertionEffect: m0, useLayoutEffect: g0, useMemo: w0, useReducer: pf, useRef: p0, useState: function() {
    return pf(ia);
  }, useDebugValue: mf, useDeferredValue: function(n) {
    var o = kn();
    return gt === null ? o.memoizedState = n : b0(o, gt.memoizedState, n);
  }, useTransition: function() {
    var n = pf(ia)[0], o = kn().memoizedState;
    return [n, o];
  }, useMutableSource: i0, useSyncExternalStore: s0, useId: k0, unstable_isNewReconciler: !1 };
  function An(n, o) {
    if (n && n.defaultProps) {
      o = O({}, o), n = n.defaultProps;
      for (var l in n) o[l] === void 0 && (o[l] = n[l]);
      return o;
    }
    return o;
  }
  function gf(n, o, l, d) {
    o = n.memoizedState, l = l(d, o), l = l == null ? o : O({}, o, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var Kl = { isMounted: function(n) {
    return (n = n._reactInternals) ? Zn(n) === n : !1;
  }, enqueueSetState: function(n, o, l) {
    n = n._reactInternals;
    var d = Yt(), x = co(n), S = Sr(d, x);
    S.payload = o, l != null && (S.callback = l), o = io(n, S, x), o !== null && (Ln(o, n, x, d), Vl(o, n, x));
  }, enqueueReplaceState: function(n, o, l) {
    n = n._reactInternals;
    var d = Yt(), x = co(n), S = Sr(d, x);
    S.tag = 1, S.payload = o, l != null && (S.callback = l), o = io(n, S, x), o !== null && (Ln(o, n, x, d), Vl(o, n, x));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var l = Yt(), d = co(n), x = Sr(l, d);
    x.tag = 2, o != null && (x.callback = o), o = io(n, x, d), o !== null && (Ln(o, n, d, l), Vl(o, n, d));
  } };
  function E0(n, o, l, d, x, S, P) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, S, P) : o.prototype && o.prototype.isPureReactComponent ? !Ys(l, d) || !Ys(x, S) : !0;
  }
  function N0(n, o, l) {
    var d = !1, x = no, S = o.contextType;
    return typeof S == "object" && S !== null ? S = bn(S) : (x = Kt(o) ? Oo : Ot.current, d = o.contextTypes, S = (d = d != null) ? zi(n, x) : no), o = new o(l, S), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Kl, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = x, n.__reactInternalMemoizedMaskedChildContext = S), o;
  }
  function M0(n, o, l, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(l, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(l, d), o.state !== n && Kl.enqueueReplaceState(o, o.state, null);
  }
  function yf(n, o, l, d) {
    var x = n.stateNode;
    x.props = l, x.state = n.memoizedState, x.refs = {}, nf(n);
    var S = o.contextType;
    typeof S == "object" && S !== null ? x.context = bn(S) : (S = Kt(o) ? Oo : Ot.current, x.context = zi(n, S)), x.state = n.memoizedState, S = o.getDerivedStateFromProps, typeof S == "function" && (gf(n, o, S, l), x.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof x.getSnapshotBeforeUpdate == "function" || typeof x.UNSAFE_componentWillMount != "function" && typeof x.componentWillMount != "function" || (o = x.state, typeof x.componentWillMount == "function" && x.componentWillMount(), typeof x.UNSAFE_componentWillMount == "function" && x.UNSAFE_componentWillMount(), o !== x.state && Kl.enqueueReplaceState(x, x.state, null), Bl(n, l, x, d), x.state = n.memoizedState), typeof x.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function Wi(n, o) {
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
  function vf(n, o, l) {
    return { value: n, source: null, stack: l ?? null, digest: o ?? null };
  }
  function xf(n, o) {
    try {
      console.error(o.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var aE = typeof WeakMap == "function" ? WeakMap : Map;
  function P0(n, o, l) {
    l = Sr(-1, l), l.tag = 3, l.payload = { element: null };
    var d = o.value;
    return l.callback = function() {
      rc || (rc = !0, Df = d), xf(n, o);
    }, l;
  }
  function j0(n, o, l) {
    l = Sr(-1, l), l.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var x = o.value;
      l.payload = function() {
        return d(x);
      }, l.callback = function() {
        xf(n, o);
      };
    }
    var S = n.stateNode;
    return S !== null && typeof S.componentDidCatch == "function" && (l.callback = function() {
      xf(n, o), typeof d != "function" && (ao === null ? ao = /* @__PURE__ */ new Set([this]) : ao.add(this));
      var P = o.stack;
      this.componentDidCatch(o.value, { componentStack: P !== null ? P : "" });
    }), l;
  }
  function R0(n, o, l) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new aE();
      var x = /* @__PURE__ */ new Set();
      d.set(o, x);
    } else x = d.get(o), x === void 0 && (x = /* @__PURE__ */ new Set(), d.set(o, x));
    x.has(l) || (x.add(l), n = bE.bind(null, n, o, l), o.then(n, n));
  }
  function I0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function T0(n, o, l, d, x) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (o = Sr(-1, 1), o.tag = 2, io(l, o, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = x, n);
  }
  var lE = N.ReactCurrentOwner, Qt = !1;
  function Ut(n, o, l, d) {
    o.child = n === null ? Jg(o, null, l, d) : Fi(o, n.child, l, d);
  }
  function D0(n, o, l, d, x) {
    l = l.render;
    var S = o.ref;
    return Vi(o, x), d = uf(n, o, l, d, S, x), l = df(), n !== null && !Qt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, Cr(n, o, x)) : (ot && l && Yd(o), o.flags |= 1, Ut(n, o, d, x), o.child);
  }
  function A0(n, o, l, d, x) {
    if (n === null) {
      var S = l.type;
      return typeof S == "function" && !Hf(S) && S.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (o.tag = 15, o.type = S, z0(n, o, S, d, x)) : (n = cc(l.type, null, d, o, o.mode, x), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (S = n.child, (n.lanes & x) === 0) {
      var P = S.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ys, l(P, d) && n.ref === o.ref) return Cr(n, o, x);
    }
    return o.flags |= 1, n = fo(S, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function z0(n, o, l, d, x) {
    if (n !== null) {
      var S = n.memoizedProps;
      if (Ys(S, d) && n.ref === o.ref) if (Qt = !1, o.pendingProps = d = S, (n.lanes & x) !== 0) (n.flags & 131072) !== 0 && (Qt = !0);
      else return o.lanes = n.lanes, Cr(n, o, x);
    }
    return wf(n, o, l, d, x);
  }
  function O0(n, o, l) {
    var d = o.pendingProps, x = d.children, S = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Qe(Yi, un), un |= l;
    else {
      if ((l & 1073741824) === 0) return n = S !== null ? S.baseLanes | l : l, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, Qe(Yi, un), un |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = S !== null ? S.baseLanes : l, Qe(Yi, un), un |= d;
    }
    else S !== null ? (d = S.baseLanes | l, o.memoizedState = null) : d = l, Qe(Yi, un), un |= d;
    return Ut(n, o, x, l), o.child;
  }
  function L0(n, o) {
    var l = o.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (o.flags |= 512, o.flags |= 2097152);
  }
  function wf(n, o, l, d, x) {
    var S = Kt(l) ? Oo : Ot.current;
    return S = zi(o, S), Vi(o, x), l = uf(n, o, l, d, S, x), d = df(), n !== null && !Qt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, Cr(n, o, x)) : (ot && d && Yd(o), o.flags |= 1, Ut(n, o, l, x), o.child);
  }
  function $0(n, o, l, d, x) {
    if (Kt(l)) {
      var S = !0;
      Dl(o);
    } else S = !1;
    if (Vi(o, x), o.stateNode === null) Zl(n, o), N0(o, l, d), yf(o, l, d, x), d = !0;
    else if (n === null) {
      var P = o.stateNode, B = o.memoizedProps;
      P.props = B;
      var G = P.context, ae = l.contextType;
      typeof ae == "object" && ae !== null ? ae = bn(ae) : (ae = Kt(l) ? Oo : Ot.current, ae = zi(o, ae));
      var me = l.getDerivedStateFromProps, ge = typeof me == "function" || typeof P.getSnapshotBeforeUpdate == "function";
      ge || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (B !== d || G !== ae) && M0(o, P, d, ae), oo = !1;
      var he = o.memoizedState;
      P.state = he, Bl(o, d, P, x), G = o.memoizedState, B !== d || he !== G || qt.current || oo ? (typeof me == "function" && (gf(o, l, me, d), G = o.memoizedState), (B = oo || E0(o, l, B, d, he, G, ae)) ? (ge || typeof P.UNSAFE_componentWillMount != "function" && typeof P.componentWillMount != "function" || (typeof P.componentWillMount == "function" && P.componentWillMount(), typeof P.UNSAFE_componentWillMount == "function" && P.UNSAFE_componentWillMount()), typeof P.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = G), P.props = d, P.state = G, P.context = ae, d = B) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      P = o.stateNode, t0(n, o), B = o.memoizedProps, ae = o.type === o.elementType ? B : An(o.type, B), P.props = ae, ge = o.pendingProps, he = P.context, G = l.contextType, typeof G == "object" && G !== null ? G = bn(G) : (G = Kt(l) ? Oo : Ot.current, G = zi(o, G));
      var be = l.getDerivedStateFromProps;
      (me = typeof be == "function" || typeof P.getSnapshotBeforeUpdate == "function") || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (B !== ge || he !== G) && M0(o, P, d, G), oo = !1, he = o.memoizedState, P.state = he, Bl(o, d, P, x);
      var Ce = o.memoizedState;
      B !== ge || he !== Ce || qt.current || oo ? (typeof be == "function" && (gf(o, l, be, d), Ce = o.memoizedState), (ae = oo || E0(o, l, ae, d, he, Ce, G) || !1) ? (me || typeof P.UNSAFE_componentWillUpdate != "function" && typeof P.componentWillUpdate != "function" || (typeof P.componentWillUpdate == "function" && P.componentWillUpdate(d, Ce, G), typeof P.UNSAFE_componentWillUpdate == "function" && P.UNSAFE_componentWillUpdate(d, Ce, G)), typeof P.componentDidUpdate == "function" && (o.flags |= 4), typeof P.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof P.componentDidUpdate != "function" || B === n.memoizedProps && he === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || B === n.memoizedProps && he === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Ce), P.props = d, P.state = Ce, P.context = G, d = ae) : (typeof P.componentDidUpdate != "function" || B === n.memoizedProps && he === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || B === n.memoizedProps && he === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return bf(n, o, l, d, S, x);
  }
  function bf(n, o, l, d, x, S) {
    L0(n, o);
    var P = (o.flags & 128) !== 0;
    if (!d && !P) return x && Wg(o, l, !1), Cr(n, o, S);
    d = o.stateNode, lE.current = o;
    var B = P && typeof l.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && P ? (o.child = Fi(o, n.child, null, S), o.child = Fi(o, null, B, S)) : Ut(n, o, B, S), o.memoizedState = d.state, x && Wg(o, l, !0), o.child;
  }
  function F0(n) {
    var o = n.stateNode;
    o.pendingContext ? Vg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && Vg(n, o.context, !1), rf(n, o.containerInfo);
  }
  function H0(n, o, l, d, x) {
    return $i(), Kd(x), o.flags |= 256, Ut(n, o, l, d), o.child;
  }
  var kf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function _f(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function V0(n, o, l) {
    var d = o.pendingProps, x = st.current, S = !1, P = (o.flags & 128) !== 0, B;
    if ((B = P) || (B = n !== null && n.memoizedState === null ? !1 : (x & 2) !== 0), B ? (S = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (x |= 1), Qe(st, x & 1), n === null)
      return qd(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (P = d.children, n = d.fallback, S ? (d = o.mode, S = o.child, P = { mode: "hidden", children: P }, (d & 1) === 0 && S !== null ? (S.childLanes = 0, S.pendingProps = P) : S = uc(P, d, 0, null), n = Go(n, d, l, null), S.return = o, n.return = o, S.sibling = n, o.child = S, o.child.memoizedState = _f(l), o.memoizedState = kf, n) : Sf(o, P));
    if (x = n.memoizedState, x !== null && (B = x.dehydrated, B !== null)) return cE(n, o, P, d, B, x, l);
    if (S) {
      S = d.fallback, P = o.mode, x = n.child, B = x.sibling;
      var G = { mode: "hidden", children: d.children };
      return (P & 1) === 0 && o.child !== x ? (d = o.child, d.childLanes = 0, d.pendingProps = G, o.deletions = null) : (d = fo(x, G), d.subtreeFlags = x.subtreeFlags & 14680064), B !== null ? S = fo(B, S) : (S = Go(S, P, l, null), S.flags |= 2), S.return = o, d.return = o, d.sibling = S, o.child = d, d = S, S = o.child, P = n.child.memoizedState, P = P === null ? _f(l) : { baseLanes: P.baseLanes | l, cachePool: null, transitions: P.transitions }, S.memoizedState = P, S.childLanes = n.childLanes & ~l, o.memoizedState = kf, d;
    }
    return S = n.child, n = S.sibling, d = fo(S, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = l), d.return = o, d.sibling = null, n !== null && (l = o.deletions, l === null ? (o.deletions = [n], o.flags |= 16) : l.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function Sf(n, o) {
    return o = uc({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function Ql(n, o, l, d) {
    return d !== null && Kd(d), Fi(o, n.child, null, l), n = Sf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function cE(n, o, l, d, x, S, P) {
    if (l)
      return o.flags & 256 ? (o.flags &= -257, d = vf(Error(r(422))), Ql(n, o, P, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (S = d.fallback, x = o.mode, d = uc({ mode: "visible", children: d.children }, x, 0, null), S = Go(S, x, P, null), S.flags |= 2, d.return = o, S.return = o, d.sibling = S, o.child = d, (o.mode & 1) !== 0 && Fi(o, n.child, null, P), o.child.memoizedState = _f(P), o.memoizedState = kf, S);
    if ((o.mode & 1) === 0) return Ql(n, o, P, null);
    if (x.data === "$!") {
      if (d = x.nextSibling && x.nextSibling.dataset, d) var B = d.dgst;
      return d = B, S = Error(r(419)), d = vf(S, d, void 0), Ql(n, o, P, d);
    }
    if (B = (P & n.childLanes) !== 0, Qt || B) {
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
        x = (x & (d.suspendedLanes | P)) !== 0 ? 0 : x, x !== 0 && x !== S.retryLane && (S.retryLane = x, _r(n, x), Ln(d, n, x, -1));
      }
      return Ff(), d = vf(Error(r(421))), Ql(n, o, P, d);
    }
    return x.data === "$?" ? (o.flags |= 128, o.child = n.child, o = kE.bind(null, n), x._reactRetry = o, null) : (n = S.treeContext, cn = eo(x.nextSibling), ln = o, ot = !0, Dn = null, n !== null && (xn[wn++] = br, xn[wn++] = kr, xn[wn++] = Lo, br = n.id, kr = n.overflow, Lo = o), o = Sf(o, d.children), o.flags |= 4096, o);
  }
  function B0(n, o, l) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), ef(n.return, o, l);
  }
  function Cf(n, o, l, d, x) {
    var S = n.memoizedState;
    S === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: l, tailMode: x } : (S.isBackwards = o, S.rendering = null, S.renderingStartTime = 0, S.last = d, S.tail = l, S.tailMode = x);
  }
  function W0(n, o, l) {
    var d = o.pendingProps, x = d.revealOrder, S = d.tail;
    if (Ut(n, o, d.children, l), d = st.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && B0(n, l, o);
        else if (n.tag === 19) B0(n, l, o);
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
        l = x, l === null ? (x = o.child, o.child = null) : (x = l.sibling, l.sibling = null), Cf(o, !1, x, l, S);
        break;
      case "backwards":
        for (l = null, x = o.child, o.child = null; x !== null; ) {
          if (n = x.alternate, n !== null && Wl(n) === null) {
            o.child = x;
            break;
          }
          n = x.sibling, x.sibling = l, l = x, x = n;
        }
        Cf(o, !0, l, null, S);
        break;
      case "together":
        Cf(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function Zl(n, o) {
    (o.mode & 1) === 0 && n !== null && (n.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function Cr(n, o, l) {
    if (n !== null && (o.dependencies = n.dependencies), Bo |= o.lanes, (l & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, l = fo(n, n.pendingProps), o.child = l, l.return = o; n.sibling !== null; ) n = n.sibling, l = l.sibling = fo(n, n.pendingProps), l.return = o;
      l.sibling = null;
    }
    return o.child;
  }
  function uE(n, o, l) {
    switch (o.tag) {
      case 3:
        F0(o), $i();
        break;
      case 5:
        o0(o);
        break;
      case 1:
        Kt(o.type) && Dl(o);
        break;
      case 4:
        rf(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, x = o.memoizedProps.value;
        Qe(Fl, d._currentValue), d._currentValue = x;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (Qe(st, st.current & 1), o.flags |= 128, null) : (l & o.child.childLanes) !== 0 ? V0(n, o, l) : (Qe(st, st.current & 1), n = Cr(n, o, l), n !== null ? n.sibling : null);
        Qe(st, st.current & 1);
        break;
      case 19:
        if (d = (l & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return W0(n, o, l);
          o.flags |= 128;
        }
        if (x = o.memoizedState, x !== null && (x.rendering = null, x.tail = null, x.lastEffect = null), Qe(st, st.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, O0(n, o, l);
    }
    return Cr(n, o, l);
  }
  var U0, Ef, Y0, G0;
  U0 = function(n, o) {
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
  }, Ef = function() {
  }, Y0 = function(n, o, l, d) {
    var x = n.memoizedProps;
    if (x !== d) {
      n = o.stateNode, Ho(er.current);
      var S = null;
      switch (l) {
        case "input":
          x = se(n, x), d = se(n, d), S = [];
          break;
        case "select":
          x = O({}, x, { value: void 0 }), d = O({}, d, { value: void 0 }), S = [];
          break;
        case "textarea":
          x = _t(n, x), d = _t(n, d), S = [];
          break;
        default:
          typeof x.onClick != "function" && typeof d.onClick == "function" && (n.onclick = Rl);
      }
      In(l, d);
      var P;
      l = null;
      for (ae in x) if (!d.hasOwnProperty(ae) && x.hasOwnProperty(ae) && x[ae] != null) if (ae === "style") {
        var B = x[ae];
        for (P in B) B.hasOwnProperty(P) && (l || (l = {}), l[P] = "");
      } else ae !== "dangerouslySetInnerHTML" && ae !== "children" && ae !== "suppressContentEditableWarning" && ae !== "suppressHydrationWarning" && ae !== "autoFocus" && (s.hasOwnProperty(ae) ? S || (S = []) : (S = S || []).push(ae, null));
      for (ae in d) {
        var G = d[ae];
        if (B = x != null ? x[ae] : void 0, d.hasOwnProperty(ae) && G !== B && (G != null || B != null)) if (ae === "style") if (B) {
          for (P in B) !B.hasOwnProperty(P) || G && G.hasOwnProperty(P) || (l || (l = {}), l[P] = "");
          for (P in G) G.hasOwnProperty(P) && B[P] !== G[P] && (l || (l = {}), l[P] = G[P]);
        } else l || (S || (S = []), S.push(
          ae,
          l
        )), l = G;
        else ae === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, B = B ? B.__html : void 0, G != null && B !== G && (S = S || []).push(ae, G)) : ae === "children" ? typeof G != "string" && typeof G != "number" || (S = S || []).push(ae, "" + G) : ae !== "suppressContentEditableWarning" && ae !== "suppressHydrationWarning" && (s.hasOwnProperty(ae) ? (G != null && ae === "onScroll" && et("scroll", n), S || B === G || (S = [])) : (S = S || []).push(ae, G));
      }
      l && (S = S || []).push("style", l);
      var ae = S;
      (o.updateQueue = ae) && (o.flags |= 4);
    }
  }, G0 = function(n, o, l, d) {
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
    switch (Gd(o), o.tag) {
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
        return Kt(o.type) && Tl(), $t(o), null;
      case 3:
        return d = o.stateNode, Bi(), tt(qt), tt(Ot), af(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Ll(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, Dn !== null && (Of(Dn), Dn = null))), Ef(n, o), $t(o), null;
      case 5:
        of(o);
        var x = Ho(na.current);
        if (l = o.type, n !== null && o.stateNode != null) Y0(n, o, l, d, x), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return $t(o), null;
          }
          if (n = Ho(er.current), Ll(o)) {
            d = o.stateNode, l = o.type;
            var S = o.memoizedProps;
            switch (d[Jn] = o, d[Qs] = S, n = (o.mode & 1) !== 0, l) {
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
                xe(d, S), et("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!S.multiple }, et("invalid", d);
                break;
              case "textarea":
                nn(d, S), et("invalid", d);
            }
            In(l, S), x = null;
            for (var P in S) if (S.hasOwnProperty(P)) {
              var B = S[P];
              P === "children" ? typeof B == "string" ? d.textContent !== B && (S.suppressHydrationWarning !== !0 && jl(d.textContent, B, n), x = ["children", B]) : typeof B == "number" && d.textContent !== "" + B && (S.suppressHydrationWarning !== !0 && jl(
                d.textContent,
                B,
                n
              ), x = ["children", "" + B]) : s.hasOwnProperty(P) && B != null && P === "onScroll" && et("scroll", d);
            }
            switch (l) {
              case "input":
                de(d), Je(d, S, !0);
                break;
              case "textarea":
                de(d), At(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof S.onClick == "function" && (d.onclick = Rl);
            }
            d = x, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            P = x.nodeType === 9 ? x : x.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = Vt(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = P.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = P.createElement(l, { is: d.is }) : (n = P.createElement(l), l === "select" && (P = n, d.multiple ? P.multiple = !0 : d.size && (P.size = d.size))) : n = P.createElementNS(n, l), n[Jn] = o, n[Qs] = d, U0(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (P = Wr(l, d), l) {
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
                  xe(n, d), x = se(n, d), et("invalid", n);
                  break;
                case "option":
                  x = d;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!d.multiple }, x = O({}, d, { value: void 0 }), et("invalid", n);
                  break;
                case "textarea":
                  nn(n, d), x = _t(n, d), et("invalid", n);
                  break;
                default:
                  x = d;
              }
              In(l, x), B = x;
              for (S in B) if (B.hasOwnProperty(S)) {
                var G = B[S];
                S === "style" ? Io(n, G) : S === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, G != null && Br(n, G)) : S === "children" ? typeof G == "string" ? (l !== "textarea" || G !== "") && Rn(n, G) : typeof G == "number" && Rn(n, "" + G) : S !== "suppressContentEditableWarning" && S !== "suppressHydrationWarning" && S !== "autoFocus" && (s.hasOwnProperty(S) ? G != null && S === "onScroll" && et("scroll", n) : G != null && E(n, S, G, P));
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
                  n.multiple = !!d.multiple, S = d.value, S != null ? qe(n, !!d.multiple, S, !1) : d.defaultValue != null && qe(
                    n,
                    !!d.multiple,
                    d.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof x.onClick == "function" && (n.onclick = Rl);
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
        if (n && o.stateNode != null) G0(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (l = Ho(na.current), Ho(er.current), Ll(o)) {
            if (d = o.stateNode, l = o.memoizedProps, d[Jn] = o, (S = d.nodeValue !== l) && (n = ln, n !== null)) switch (n.tag) {
              case 3:
                jl(d.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && jl(d.nodeValue, l, (n.mode & 1) !== 0);
            }
            S && (o.flags |= 4);
          } else d = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(d), d[Jn] = o, o.stateNode = d;
        }
        return $t(o), null;
      case 13:
        if (tt(st), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (ot && cn !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) Kg(), $i(), o.flags |= 98560, S = !1;
          else if (S = Ll(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!S) throw Error(r(318));
              if (S = o.memoizedState, S = S !== null ? S.dehydrated : null, !S) throw Error(r(317));
              S[Jn] = o;
            } else $i(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            $t(o), S = !1;
          } else Dn !== null && (Of(Dn), Dn = null), S = !0;
          if (!S) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = l, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (st.current & 1) !== 0 ? yt === 0 && (yt = 3) : Ff())), o.updateQueue !== null && (o.flags |= 4), $t(o), null);
      case 4:
        return Bi(), Ef(n, o), n === null && qs(o.stateNode.containerInfo), $t(o), null;
      case 10:
        return Jd(o.type._context), $t(o), null;
      case 17:
        return Kt(o.type) && Tl(), $t(o), null;
      case 19:
        if (tt(st), S = o.memoizedState, S === null) return $t(o), null;
        if (d = (o.flags & 128) !== 0, P = S.rendering, P === null) if (d) aa(S, !1);
        else {
          if (yt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (P = Wl(n), P !== null) {
              for (o.flags |= 128, aa(S, !1), d = P.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = l, l = o.child; l !== null; ) S = l, n = d, S.flags &= 14680066, P = S.alternate, P === null ? (S.childLanes = 0, S.lanes = n, S.child = null, S.subtreeFlags = 0, S.memoizedProps = null, S.memoizedState = null, S.updateQueue = null, S.dependencies = null, S.stateNode = null) : (S.childLanes = P.childLanes, S.lanes = P.lanes, S.child = P.child, S.subtreeFlags = 0, S.deletions = null, S.memoizedProps = P.memoizedProps, S.memoizedState = P.memoizedState, S.updateQueue = P.updateQueue, S.type = P.type, n = P.dependencies, S.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return Qe(st, st.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          S.tail !== null && it() > Gi && (o.flags |= 128, d = !0, aa(S, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = Wl(P), n !== null) {
            if (o.flags |= 128, d = !0, l = n.updateQueue, l !== null && (o.updateQueue = l, o.flags |= 4), aa(S, !0), S.tail === null && S.tailMode === "hidden" && !P.alternate && !ot) return $t(o), null;
          } else 2 * it() - S.renderingStartTime > Gi && l !== 1073741824 && (o.flags |= 128, d = !0, aa(S, !1), o.lanes = 4194304);
          S.isBackwards ? (P.sibling = o.child, o.child = P) : (l = S.last, l !== null ? l.sibling = P : o.child = P, S.last = P);
        }
        return S.tail !== null ? (o = S.tail, S.rendering = o, S.tail = o.sibling, S.renderingStartTime = it(), o.sibling = null, l = st.current, Qe(st, d ? l & 1 | 2 : l & 1), o) : ($t(o), null);
      case 22:
      case 23:
        return $f(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (un & 1073741824) !== 0 && ($t(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : $t(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function fE(n, o) {
    switch (Gd(o), o.tag) {
      case 1:
        return Kt(o.type) && Tl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return Bi(), tt(qt), tt(Ot), af(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return of(o), null;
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
        return Jd(o.type._context), null;
      case 22:
      case 23:
        return $f(), null;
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
  function Nf(n, o, l) {
    try {
      l();
    } catch (d) {
      ct(n, o, d);
    }
  }
  var X0 = !1;
  function hE(n, o) {
    if (Ld = xl, n = Eg(), jd(n)) {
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
          var P = 0, B = -1, G = -1, ae = 0, me = 0, ge = n, he = null;
          t: for (; ; ) {
            for (var be; ge !== l || x !== 0 && ge.nodeType !== 3 || (B = P + x), ge !== S || d !== 0 && ge.nodeType !== 3 || (G = P + d), ge.nodeType === 3 && (P += ge.nodeValue.length), (be = ge.firstChild) !== null; )
              he = ge, ge = be;
            for (; ; ) {
              if (ge === n) break t;
              if (he === l && ++ae === x && (B = P), he === S && ++me === d && (G = P), (be = ge.nextSibling) !== null) break;
              ge = he, he = ge.parentNode;
            }
            ge = be;
          }
          l = B === -1 || G === -1 ? null : { start: B, end: G };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for ($d = { focusedElem: n, selectionRange: l }, xl = !1, _e = o; _e !== null; ) if (o = _e, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, _e = n;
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
              var Ne = Ce.memoizedProps, ut = Ce.memoizedState, ne = o.stateNode, Z = ne.getSnapshotBeforeUpdate(o.elementType === o.type ? Ne : An(o.type, Ne), ut);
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
      } catch (ve) {
        ct(o, o.return, ve);
      }
      if (n = o.sibling, n !== null) {
        n.return = o.return, _e = n;
        break;
      }
      _e = o.return;
    }
    return Ce = X0, X0 = !1, Ce;
  }
  function la(n, o, l) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var x = d = d.next;
      do {
        if ((x.tag & n) === n) {
          var S = x.destroy;
          x.destroy = void 0, S !== void 0 && Nf(o, l, S);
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
  function q0(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, q0(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[Jn], delete o[Qs], delete o[Bd], delete o[KC], delete o[QC])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function K0(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function Q0(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || K0(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function Pf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.nodeType === 8 ? l.parentNode.insertBefore(n, o) : l.insertBefore(n, o) : (l.nodeType === 8 ? (o = l.parentNode, o.insertBefore(n, l)) : (o = l, o.appendChild(n)), l = l._reactRootContainer, l != null || o.onclick !== null || (o.onclick = Rl));
    else if (d !== 4 && (n = n.child, n !== null)) for (Pf(n, o, l), n = n.sibling; n !== null; ) Pf(n, o, l), n = n.sibling;
  }
  function jf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.insertBefore(n, o) : l.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (jf(n, o, l), n = n.sibling; n !== null; ) jf(n, o, l), n = n.sibling;
  }
  var It = null, zn = !1;
  function so(n, o, l) {
    for (l = l.child; l !== null; ) Z0(n, o, l), l = l.sibling;
  }
  function Z0(n, o, l) {
    if (on && typeof on.onCommitFiberUnmount == "function") try {
      on.onCommitFiberUnmount(_i, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        Ft || Ui(l, o);
      case 6:
        var d = It, x = zn;
        It = null, so(n, o, l), It = d, zn = x, It !== null && (zn ? (n = It, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : It.removeChild(l.stateNode));
        break;
      case 18:
        It !== null && (zn ? (n = It, l = l.stateNode, n.nodeType === 8 ? Vd(n.parentNode, l) : n.nodeType === 1 && Vd(n, l), Fs(n)) : Vd(It, l.stateNode));
        break;
      case 4:
        d = It, x = zn, It = l.stateNode.containerInfo, zn = !0, so(n, o, l), It = d, zn = x;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ft && (d = l.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          x = d = d.next;
          do {
            var S = x, P = S.destroy;
            S = S.tag, P !== void 0 && ((S & 2) !== 0 || (S & 4) !== 0) && Nf(l, o, P), x = x.next;
          } while (x !== d);
        }
        so(n, o, l);
        break;
      case 1:
        if (!Ft && (Ui(l, o), d = l.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = l.memoizedProps, d.state = l.memoizedState, d.componentWillUnmount();
        } catch (B) {
          ct(l, o, B);
        }
        so(n, o, l);
        break;
      case 21:
        so(n, o, l);
        break;
      case 22:
        l.mode & 1 ? (Ft = (d = Ft) || l.memoizedState !== null, so(n, o, l), Ft = d) : so(n, o, l);
        break;
      default:
        so(n, o, l);
    }
  }
  function J0(n) {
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
        var S = n, P = o, B = P;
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
        Z0(S, P, x), It = null, zn = !1;
        var G = x.alternate;
        G !== null && (G.return = null), x.return = null;
      } catch (ae) {
        ct(x, o, ae);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) ey(o, n), o = o.sibling;
  }
  function ey(n, o) {
    var l = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (On(o, n), nr(n), d & 4) {
          try {
            la(3, n, n.return), ec(3, n);
          } catch (Ne) {
            ct(n, n.return, Ne);
          }
          try {
            la(5, n, n.return);
          } catch (Ne) {
            ct(n, n.return, Ne);
          }
        }
        break;
      case 1:
        On(o, n), nr(n), d & 512 && l !== null && Ui(l, l.return);
        break;
      case 5:
        if (On(o, n), nr(n), d & 512 && l !== null && Ui(l, l.return), n.flags & 32) {
          var x = n.stateNode;
          try {
            Rn(x, "");
          } catch (Ne) {
            ct(n, n.return, Ne);
          }
        }
        if (d & 4 && (x = n.stateNode, x != null)) {
          var S = n.memoizedProps, P = l !== null ? l.memoizedProps : S, B = n.type, G = n.updateQueue;
          if (n.updateQueue = null, G !== null) try {
            B === "input" && S.type === "radio" && S.name != null && Ee(x, S), Wr(B, P);
            var ae = Wr(B, S);
            for (P = 0; P < G.length; P += 2) {
              var me = G[P], ge = G[P + 1];
              me === "style" ? Io(x, ge) : me === "dangerouslySetInnerHTML" ? Br(x, ge) : me === "children" ? Rn(x, ge) : E(x, me, ge, ae);
            }
            switch (B) {
              case "input":
                Ie(x, S);
                break;
              case "textarea":
                rn(x, S);
                break;
              case "select":
                var he = x._wrapperState.wasMultiple;
                x._wrapperState.wasMultiple = !!S.multiple;
                var be = S.value;
                be != null ? qe(x, !!S.multiple, be, !1) : he !== !!S.multiple && (S.defaultValue != null ? qe(
                  x,
                  !!S.multiple,
                  S.defaultValue,
                  !0
                ) : qe(x, !!S.multiple, S.multiple ? [] : "", !1));
            }
            x[Qs] = S;
          } catch (Ne) {
            ct(n, n.return, Ne);
          }
        }
        break;
      case 6:
        if (On(o, n), nr(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          x = n.stateNode, S = n.memoizedProps;
          try {
            x.nodeValue = S;
          } catch (Ne) {
            ct(n, n.return, Ne);
          }
        }
        break;
      case 3:
        if (On(o, n), nr(n), d & 4 && l !== null && l.memoizedState.isDehydrated) try {
          Fs(o.containerInfo);
        } catch (Ne) {
          ct(n, n.return, Ne);
        }
        break;
      case 4:
        On(o, n), nr(n);
        break;
      case 13:
        On(o, n), nr(n), x = n.child, x.flags & 8192 && (S = x.memoizedState !== null, x.stateNode.isHidden = S, !S || x.alternate !== null && x.alternate.memoizedState !== null || (Tf = it())), d & 4 && J0(n);
        break;
      case 22:
        if (me = l !== null && l.memoizedState !== null, n.mode & 1 ? (Ft = (ae = Ft) || me, On(o, n), Ft = ae) : On(o, n), nr(n), d & 8192) {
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
                    } catch (Ne) {
                      ct(d, l, Ne);
                    }
                  }
                  break;
                case 5:
                  Ui(he, he.return);
                  break;
                case 22:
                  if (he.memoizedState !== null) {
                    ry(ge);
                    continue;
                  }
              }
              be !== null ? (be.return = he, _e = be) : ry(ge);
            }
            me = me.sibling;
          }
          e: for (me = null, ge = n; ; ) {
            if (ge.tag === 5) {
              if (me === null) {
                me = ge;
                try {
                  x = ge.stateNode, ae ? (S = x.style, typeof S.setProperty == "function" ? S.setProperty("display", "none", "important") : S.display = "none") : (B = ge.stateNode, G = ge.memoizedProps.style, P = G != null && G.hasOwnProperty("display") ? G.display : null, B.style.display = wi("display", P));
                } catch (Ne) {
                  ct(n, n.return, Ne);
                }
              }
            } else if (ge.tag === 6) {
              if (me === null) try {
                ge.stateNode.nodeValue = ae ? "" : ge.memoizedProps;
              } catch (Ne) {
                ct(n, n.return, Ne);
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
        On(o, n), nr(n), d & 4 && J0(n);
        break;
      case 21:
        break;
      default:
        On(
          o,
          n
        ), nr(n);
    }
  }
  function nr(n) {
    var o = n.flags;
    if (o & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (K0(l)) {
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
            var S = Q0(n);
            jf(n, S, x);
            break;
          case 3:
          case 4:
            var P = d.stateNode.containerInfo, B = Q0(n);
            Pf(n, B, P);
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
    _e = n, ty(n);
  }
  function ty(n, o, l) {
    for (var d = (n.mode & 1) !== 0; _e !== null; ) {
      var x = _e, S = x.child;
      if (x.tag === 22 && d) {
        var P = x.memoizedState !== null || Jl;
        if (!P) {
          var B = x.alternate, G = B !== null && B.memoizedState !== null || Ft;
          B = Jl;
          var ae = Ft;
          if (Jl = P, (Ft = G) && !ae) for (_e = x; _e !== null; ) P = _e, G = P.child, P.tag === 22 && P.memoizedState !== null ? oy(x) : G !== null ? (G.return = P, _e = G) : oy(x);
          for (; S !== null; ) _e = S, ty(S), S = S.sibling;
          _e = x, Jl = B, Ft = ae;
        }
        ny(n);
      } else (x.subtreeFlags & 8772) !== 0 && S !== null ? (S.return = x, _e = S) : ny(n);
    }
  }
  function ny(n) {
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
              var S = o.updateQueue;
              S !== null && r0(o, S, d);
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
                r0(o, P, l);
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
  function ry(n) {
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
  function oy(n) {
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
            var S = o.return;
            try {
              Mf(o);
            } catch (G) {
              ct(o, S, G);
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
  var gE = Math.ceil, tc = N.ReactCurrentDispatcher, Rf = N.ReactCurrentOwner, _n = N.ReactCurrentBatchConfig, Ue = 0, Et = null, pt = null, Tt = 0, un = 0, Yi = to(0), yt = 0, ca = null, Bo = 0, nc = 0, If = 0, ua = null, Zt = null, Tf = 0, Gi = 1 / 0, Er = null, rc = !1, Df = null, ao = null, oc = !1, lo = null, ic = 0, da = 0, Af = null, sc = -1, ac = 0;
  function Yt() {
    return (Ue & 6) !== 0 ? it() : sc !== -1 ? sc : sc = it();
  }
  function co(n) {
    return (n.mode & 1) === 0 ? 1 : (Ue & 2) !== 0 && Tt !== 0 ? Tt & -Tt : JC.transition !== null ? (ac === 0 && (ac = gl()), ac) : (n = Ge, n !== 0 || (n = window.event, n = n === void 0 ? 16 : sg(n.type)), n);
  }
  function Ln(n, o, l, d) {
    if (50 < da) throw da = 0, Af = null, Error(r(185));
    Ao(n, l, d), ((Ue & 2) === 0 || n !== Et) && (n === Et && ((Ue & 2) === 0 && (nc |= l), yt === 4 && uo(n, Tt)), Jt(n, d), l === 1 && Ue === 0 && (o.mode & 1) === 0 && (Gi = it() + 500, Al && ro()));
  }
  function Jt(n, o) {
    var l = n.callbackNode;
    ml(n, o);
    var d = vr(n, n === Et ? Tt : 0);
    if (d === 0) l !== null && dl(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (l != null && dl(l), o === 1) n.tag === 0 ? ZC(sy.bind(null, n)) : Ug(sy.bind(null, n)), XC(function() {
        (Ue & 6) === 0 && ro();
      }), l = null;
      else {
        switch (Zm(d)) {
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
        l = hy(l, iy.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = l;
    }
  }
  function iy(n, o) {
    if (sc = -1, ac = 0, (Ue & 6) !== 0) throw Error(r(327));
    var l = n.callbackNode;
    if (Xi() && n.callbackNode !== l) return null;
    var d = vr(n, n === Et ? Tt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = lc(n, d);
    else {
      o = d;
      var x = Ue;
      Ue |= 2;
      var S = ly();
      (Et !== n || Tt !== o) && (Er = null, Gi = it() + 500, Uo(n, o));
      do
        try {
          xE();
          break;
        } catch (B) {
          ay(n, B);
        }
      while (!0);
      Zd(), tc.current = S, Ue = x, pt !== null ? o = 0 : (Et = null, Tt = 0, o = yt);
    }
    if (o !== 0) {
      if (o === 2 && (x = As(n), x !== 0 && (d = x, o = zf(n, x))), o === 1) throw l = ca, Uo(n, 0), uo(n, d), Jt(n, it()), l;
      if (o === 6) uo(n, d);
      else {
        if (x = n.current.alternate, (d & 30) === 0 && !yE(x) && (o = lc(n, d), o === 2 && (S = As(n), S !== 0 && (d = S, o = zf(n, S))), o === 1)) throw l = ca, Uo(n, 0), uo(n, d), Jt(n, it()), l;
        switch (n.finishedWork = x, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            Yo(n, Zt, Er);
            break;
          case 3:
            if (uo(n, d), (d & 130023424) === d && (o = Tf + 500 - it(), 10 < o)) {
              if (vr(n, 0) !== 0) break;
              if (x = n.suspendedLanes, (x & d) !== d) {
                Yt(), n.pingedLanes |= n.suspendedLanes & x;
                break;
              }
              n.timeoutHandle = Hd(Yo.bind(null, n, Zt, Er), o);
              break;
            }
            Yo(n, Zt, Er);
            break;
          case 4:
            if (uo(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, x = -1; 0 < d; ) {
              var P = 31 - sn(d);
              S = 1 << P, P = o[P], P > x && (x = P), d &= ~S;
            }
            if (d = x, d = it() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * gE(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Hd(Yo.bind(null, n, Zt, Er), d);
              break;
            }
            Yo(n, Zt, Er);
            break;
          case 5:
            Yo(n, Zt, Er);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return Jt(n, it()), n.callbackNode === l ? iy.bind(null, n) : null;
  }
  function zf(n, o) {
    var l = ua;
    return n.current.memoizedState.isDehydrated && (Uo(n, o).flags |= 256), n = lc(n, o), n !== 2 && (o = Zt, Zt = l, o !== null && Of(o)), n;
  }
  function Of(n) {
    Zt === null ? Zt = n : Zt.push.apply(Zt, n);
  }
  function yE(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var l = o.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var d = 0; d < l.length; d++) {
          var x = l[d], S = x.getSnapshot;
          x = x.value;
          try {
            if (!Tn(S(), x)) return !1;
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
  function uo(n, o) {
    for (o &= ~If, o &= ~nc, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var l = 31 - sn(o), d = 1 << l;
      n[l] = -1, o &= ~d;
    }
  }
  function sy(n) {
    if ((Ue & 6) !== 0) throw Error(r(327));
    Xi();
    var o = vr(n, 0);
    if ((o & 1) === 0) return Jt(n, it()), null;
    var l = lc(n, o);
    if (n.tag !== 0 && l === 2) {
      var d = As(n);
      d !== 0 && (o = d, l = zf(n, d));
    }
    if (l === 1) throw l = ca, Uo(n, 0), uo(n, o), Jt(n, it()), l;
    if (l === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, Yo(n, Zt, Er), Jt(n, it()), null;
  }
  function Lf(n, o) {
    var l = Ue;
    Ue |= 1;
    try {
      return n(o);
    } finally {
      Ue = l, Ue === 0 && (Gi = it() + 500, Al && ro());
    }
  }
  function Wo(n) {
    lo !== null && lo.tag === 0 && (Ue & 6) === 0 && Xi();
    var o = Ue;
    Ue |= 1;
    var l = _n.transition, d = Ge;
    try {
      if (_n.transition = null, Ge = 1, n) return n();
    } finally {
      Ge = d, _n.transition = l, Ue = o, (Ue & 6) === 0 && ro();
    }
  }
  function $f() {
    un = Yi.current, tt(Yi);
  }
  function Uo(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, GC(l)), pt !== null) for (l = pt.return; l !== null; ) {
      var d = l;
      switch (Gd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && Tl();
          break;
        case 3:
          Bi(), tt(qt), tt(Ot), af();
          break;
        case 5:
          of(d);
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
          Jd(d.type._context);
          break;
        case 22:
        case 23:
          $f();
      }
      l = l.return;
    }
    if (Et = n, pt = n = fo(n.current, null), Tt = un = o, yt = 0, ca = null, If = nc = Bo = 0, Zt = ua = null, Fo !== null) {
      for (o = 0; o < Fo.length; o++) if (l = Fo[o], d = l.interleaved, d !== null) {
        l.interleaved = null;
        var x = d.next, S = l.pending;
        if (S !== null) {
          var P = S.next;
          S.next = x, d.next = P;
        }
        l.pending = d;
      }
      Fo = null;
    }
    return n;
  }
  function ay(n, o) {
    do {
      var l = pt;
      try {
        if (Zd(), Ul.current = ql, Yl) {
          for (var d = at.memoizedState; d !== null; ) {
            var x = d.queue;
            x !== null && (x.pending = null), d = d.next;
          }
          Yl = !1;
        }
        if (Vo = 0, Ct = gt = at = null, ra = !1, oa = 0, Rf.current = null, l === null || l.return === null) {
          yt = 1, ca = o, pt = null;
          break;
        }
        e: {
          var S = n, P = l.return, B = l, G = o;
          if (o = Tt, B.flags |= 32768, G !== null && typeof G == "object" && typeof G.then == "function") {
            var ae = G, me = B, ge = me.tag;
            if ((me.mode & 1) === 0 && (ge === 0 || ge === 11 || ge === 15)) {
              var he = me.alternate;
              he ? (me.updateQueue = he.updateQueue, me.memoizedState = he.memoizedState, me.lanes = he.lanes) : (me.updateQueue = null, me.memoizedState = null);
            }
            var be = I0(P);
            if (be !== null) {
              be.flags &= -257, T0(be, P, B, S, o), be.mode & 1 && R0(S, ae, o), o = be, G = ae;
              var Ce = o.updateQueue;
              if (Ce === null) {
                var Ne = /* @__PURE__ */ new Set();
                Ne.add(G), o.updateQueue = Ne;
              } else Ce.add(G);
              break e;
            } else {
              if ((o & 1) === 0) {
                R0(S, ae, o), Ff();
                break e;
              }
              G = Error(r(426));
            }
          } else if (ot && B.mode & 1) {
            var ut = I0(P);
            if (ut !== null) {
              (ut.flags & 65536) === 0 && (ut.flags |= 256), T0(ut, P, B, S, o), Kd(Wi(G, B));
              break e;
            }
          }
          S = G = Wi(G, B), yt !== 4 && (yt = 2), ua === null ? ua = [S] : ua.push(S), S = P;
          do {
            switch (S.tag) {
              case 3:
                S.flags |= 65536, o &= -o, S.lanes |= o;
                var ne = P0(S, G, o);
                n0(S, ne);
                break e;
              case 1:
                B = G;
                var Z = S.type, re = S.stateNode;
                if ((S.flags & 128) === 0 && (typeof Z.getDerivedStateFromError == "function" || re !== null && typeof re.componentDidCatch == "function" && (ao === null || !ao.has(re)))) {
                  S.flags |= 65536, o &= -o, S.lanes |= o;
                  var ve = j0(S, B, o);
                  n0(S, ve);
                  break e;
                }
            }
            S = S.return;
          } while (S !== null);
        }
        uy(l);
      } catch (Me) {
        o = Me, pt === l && l !== null && (pt = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ly() {
    var n = tc.current;
    return tc.current = ql, n === null ? ql : n;
  }
  function Ff() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), Et === null || (Bo & 268435455) === 0 && (nc & 268435455) === 0 || uo(Et, Tt);
  }
  function lc(n, o) {
    var l = Ue;
    Ue |= 2;
    var d = ly();
    (Et !== n || Tt !== o) && (Er = null, Uo(n, o));
    do
      try {
        vE();
        break;
      } catch (x) {
        ay(n, x);
      }
    while (!0);
    if (Zd(), Ue = l, tc.current = d, pt !== null) throw Error(r(261));
    return Et = null, Tt = 0, yt;
  }
  function vE() {
    for (; pt !== null; ) cy(pt);
  }
  function xE() {
    for (; pt !== null && !ld(); ) cy(pt);
  }
  function cy(n) {
    var o = py(n.alternate, n, un);
    n.memoizedProps = n.pendingProps, o === null ? uy(n) : pt = o, Rf.current = null;
  }
  function uy(n) {
    var o = n;
    do {
      var l = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (l = dE(l, o, un), l !== null) {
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
          yt = 6, pt = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        pt = o;
        return;
      }
      pt = o = n;
    } while (o !== null);
    yt === 0 && (yt = 5);
  }
  function Yo(n, o, l) {
    var d = Ge, x = _n.transition;
    try {
      _n.transition = null, Ge = 1, wE(n, o, l, d);
    } finally {
      _n.transition = x, Ge = d;
    }
    return null;
  }
  function wE(n, o, l, d) {
    do
      Xi();
    while (lo !== null);
    if ((Ue & 6) !== 0) throw Error(r(327));
    l = n.finishedWork;
    var x = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var S = l.lanes | l.childLanes;
    if (gd(n, S), n === Et && (pt = Et = null, Tt = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || oc || (oc = !0, hy(ki, function() {
      return Xi(), null;
    })), S = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || S) {
      S = _n.transition, _n.transition = null;
      var P = Ge;
      Ge = 1;
      var B = Ue;
      Ue |= 4, Rf.current = null, hE(n, l), ey(l, n), FC($d), xl = !!Ld, $d = Ld = null, n.current = l, mE(l), fl(), Ue = B, Ge = P, _n.transition = S;
    } else n.current = l;
    if (oc && (oc = !1, lo = n, ic = x), S = n.pendingLanes, S === 0 && (ao = null), dd(l.stateNode), Jt(n, it()), o !== null) for (d = n.onRecoverableError, l = 0; l < o.length; l++) x = o[l], d(x.value, { componentStack: x.stack, digest: x.digest });
    if (rc) throw rc = !1, n = Df, Df = null, n;
    return (ic & 1) !== 0 && n.tag !== 0 && Xi(), S = n.pendingLanes, (S & 1) !== 0 ? n === Af ? da++ : (da = 0, Af = n) : da = 0, ro(), null;
  }
  function Xi() {
    if (lo !== null) {
      var n = Zm(ic), o = _n.transition, l = Ge;
      try {
        if (_n.transition = null, Ge = 16 > n ? 16 : n, lo === null) var d = !1;
        else {
          if (n = lo, lo = null, ic = 0, (Ue & 6) !== 0) throw Error(r(331));
          var x = Ue;
          for (Ue |= 4, _e = n.current; _e !== null; ) {
            var S = _e, P = S.child;
            if ((_e.flags & 16) !== 0) {
              var B = S.deletions;
              if (B !== null) {
                for (var G = 0; G < B.length; G++) {
                  var ae = B[G];
                  for (_e = ae; _e !== null; ) {
                    var me = _e;
                    switch (me.tag) {
                      case 0:
                      case 11:
                      case 15:
                        la(8, me, S);
                    }
                    var ge = me.child;
                    if (ge !== null) ge.return = me, _e = ge;
                    else for (; _e !== null; ) {
                      me = _e;
                      var he = me.sibling, be = me.return;
                      if (q0(me), me === ae) {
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
                var Ce = S.alternate;
                if (Ce !== null) {
                  var Ne = Ce.child;
                  if (Ne !== null) {
                    Ce.child = null;
                    do {
                      var ut = Ne.sibling;
                      Ne.sibling = null, Ne = ut;
                    } while (Ne !== null);
                  }
                }
                _e = S;
              }
            }
            if ((S.subtreeFlags & 2064) !== 0 && P !== null) P.return = S, _e = P;
            else e: for (; _e !== null; ) {
              if (S = _e, (S.flags & 2048) !== 0) switch (S.tag) {
                case 0:
                case 11:
                case 15:
                  la(9, S, S.return);
              }
              var ne = S.sibling;
              if (ne !== null) {
                ne.return = S.return, _e = ne;
                break e;
              }
              _e = S.return;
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
              } catch (Me) {
                ct(B, B.return, Me);
              }
              if (B === P) {
                _e = null;
                break e;
              }
              var ve = B.sibling;
              if (ve !== null) {
                ve.return = B.return, _e = ve;
                break e;
              }
              _e = B.return;
            }
          }
          if (Ue = x, ro(), on && typeof on.onPostCommitFiberRoot == "function") try {
            on.onPostCommitFiberRoot(_i, n);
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
  function dy(n, o, l) {
    o = Wi(l, o), o = P0(n, o, 1), n = io(n, o, 1), o = Yt(), n !== null && (Ao(n, 1, o), Jt(n, o));
  }
  function ct(n, o, l) {
    if (n.tag === 3) dy(n, n, l);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        dy(o, n, l);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (ao === null || !ao.has(d))) {
          n = Wi(l, n), n = j0(o, n, 1), o = io(o, n, 1), n = Yt(), o !== null && (Ao(o, 1, n), Jt(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function bE(n, o, l) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = Yt(), n.pingedLanes |= n.suspendedLanes & l, Et === n && (Tt & l) === l && (yt === 4 || yt === 3 && (Tt & 130023424) === Tt && 500 > it() - Tf ? Uo(n, 0) : If |= l), Jt(n, o);
  }
  function fy(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = Ci, Ci <<= 1, (Ci & 130023424) === 0 && (Ci = 4194304)));
    var l = Yt();
    n = _r(n, o), n !== null && (Ao(n, o, l), Jt(n, l));
  }
  function kE(n) {
    var o = n.memoizedState, l = 0;
    o !== null && (l = o.retryLane), fy(n, l);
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
    d !== null && d.delete(o), fy(n, l);
  }
  var py;
  py = function(n, o, l) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || qt.current) Qt = !0;
    else {
      if ((n.lanes & l) === 0 && (o.flags & 128) === 0) return Qt = !1, uE(n, o, l);
      Qt = (n.flags & 131072) !== 0;
    }
    else Qt = !1, ot && (o.flags & 1048576) !== 0 && Yg(o, Ol, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        Zl(n, o), n = o.pendingProps;
        var x = zi(o, Ot.current);
        Vi(o, l), x = uf(null, o, d, n, x, l);
        var S = df();
        return o.flags |= 1, typeof x == "object" && x !== null && typeof x.render == "function" && x.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, Kt(d) ? (S = !0, Dl(o)) : S = !1, o.memoizedState = x.state !== null && x.state !== void 0 ? x.state : null, nf(o), x.updater = Kl, o.stateNode = x, x._reactInternals = o, yf(o, d, n, l), o = bf(null, o, d, !0, S, l)) : (o.tag = 0, ot && S && Yd(o), Ut(null, o, x, l), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (Zl(n, o), n = o.pendingProps, x = d._init, d = x(d._payload), o.type = d, x = o.tag = CE(d), n = An(d, n), x) {
            case 0:
              o = wf(null, o, d, n, l);
              break e;
            case 1:
              o = $0(null, o, d, n, l);
              break e;
            case 11:
              o = D0(null, o, d, n, l);
              break e;
            case 14:
              o = A0(null, o, d, An(d.type, n), l);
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
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : An(d, x), wf(n, o, d, x, l);
      case 1:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : An(d, x), $0(n, o, d, x, l);
      case 3:
        e: {
          if (F0(o), n === null) throw Error(r(387));
          d = o.pendingProps, S = o.memoizedState, x = S.element, t0(n, o), Bl(o, d, null, l);
          var P = o.memoizedState;
          if (d = P.element, S.isDehydrated) if (S = { element: d, isDehydrated: !1, cache: P.cache, pendingSuspenseBoundaries: P.pendingSuspenseBoundaries, transitions: P.transitions }, o.updateQueue.baseState = S, o.memoizedState = S, o.flags & 256) {
            x = Wi(Error(r(423)), o), o = H0(n, o, d, l, x);
            break e;
          } else if (d !== x) {
            x = Wi(Error(r(424)), o), o = H0(n, o, d, l, x);
            break e;
          } else for (cn = eo(o.stateNode.containerInfo.firstChild), ln = o, ot = !0, Dn = null, l = Jg(o, null, d, l), o.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if ($i(), d === x) {
              o = Cr(n, o, l);
              break e;
            }
            Ut(n, o, d, l);
          }
          o = o.child;
        }
        return o;
      case 5:
        return o0(o), n === null && qd(o), d = o.type, x = o.pendingProps, S = n !== null ? n.memoizedProps : null, P = x.children, Fd(d, x) ? P = null : S !== null && Fd(d, S) && (o.flags |= 32), L0(n, o), Ut(n, o, P, l), o.child;
      case 6:
        return n === null && qd(o), null;
      case 13:
        return V0(n, o, l);
      case 4:
        return rf(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = Fi(o, null, d, l) : Ut(n, o, d, l), o.child;
      case 11:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : An(d, x), D0(n, o, d, x, l);
      case 7:
        return Ut(n, o, o.pendingProps, l), o.child;
      case 8:
        return Ut(n, o, o.pendingProps.children, l), o.child;
      case 12:
        return Ut(n, o, o.pendingProps.children, l), o.child;
      case 10:
        e: {
          if (d = o.type._context, x = o.pendingProps, S = o.memoizedProps, P = x.value, Qe(Fl, d._currentValue), d._currentValue = P, S !== null) if (Tn(S.value, P)) {
            if (S.children === x.children && !qt.current) {
              o = Cr(n, o, l);
              break e;
            }
          } else for (S = o.child, S !== null && (S.return = o); S !== null; ) {
            var B = S.dependencies;
            if (B !== null) {
              P = S.child;
              for (var G = B.firstContext; G !== null; ) {
                if (G.context === d) {
                  if (S.tag === 1) {
                    G = Sr(-1, l & -l), G.tag = 2;
                    var ae = S.updateQueue;
                    if (ae !== null) {
                      ae = ae.shared;
                      var me = ae.pending;
                      me === null ? G.next = G : (G.next = me.next, me.next = G), ae.pending = G;
                    }
                  }
                  S.lanes |= l, G = S.alternate, G !== null && (G.lanes |= l), ef(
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
              P.lanes |= l, B = P.alternate, B !== null && (B.lanes |= l), ef(P, l, o), P = S.sibling;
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
          Ut(n, o, x.children, l), o = o.child;
        }
        return o;
      case 9:
        return x = o.type, d = o.pendingProps.children, Vi(o, l), x = bn(x), d = d(x), o.flags |= 1, Ut(n, o, d, l), o.child;
      case 14:
        return d = o.type, x = An(d, o.pendingProps), x = An(d.type, x), A0(n, o, d, x, l);
      case 15:
        return z0(n, o, o.type, o.pendingProps, l);
      case 17:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : An(d, x), Zl(n, o), o.tag = 1, Kt(d) ? (n = !0, Dl(o)) : n = !1, Vi(o, l), N0(o, d, x), yf(o, d, x, l), bf(null, o, d, !0, n, l);
      case 19:
        return W0(n, o, l);
      case 22:
        return O0(n, o, l);
    }
    throw Error(r(156, o.tag));
  };
  function hy(n, o) {
    return ul(n, o);
  }
  function SE(n, o, l, d) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Sn(n, o, l, d) {
    return new SE(n, o, l, d);
  }
  function Hf(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function CE(n) {
    if (typeof n == "function") return Hf(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === Q) return 11;
      if (n === W) return 14;
    }
    return 2;
  }
  function fo(n, o) {
    var l = n.alternate;
    return l === null ? (l = Sn(n.tag, o, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = o, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, o = n.dependencies, l.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function cc(n, o, l, d, x, S) {
    var P = 2;
    if (d = n, typeof n == "function") Hf(n) && (P = 1);
    else if (typeof n == "string") P = 5;
    else e: switch (n) {
      case z:
        return Go(l.children, x, S, o);
      case L:
        P = 8, x |= 8;
        break;
      case H:
        return n = Sn(12, l, o, x | 2), n.elementType = H, n.lanes = S, n;
      case Y:
        return n = Sn(13, l, o, x), n.elementType = Y, n.lanes = S, n;
      case I:
        return n = Sn(19, l, o, x), n.elementType = I, n.lanes = S, n;
      case F:
        return uc(l, x, S, o);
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
    return o = Sn(P, l, o, x), o.elementType = n, o.type = d, o.lanes = S, o;
  }
  function Go(n, o, l, d) {
    return n = Sn(7, n, d, o), n.lanes = l, n;
  }
  function uc(n, o, l, d) {
    return n = Sn(22, n, d, o), n.elementType = F, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function Vf(n, o, l) {
    return n = Sn(6, n, null, o), n.lanes = l, n;
  }
  function Bf(n, o, l) {
    return o = Sn(4, n.children !== null ? n.children : [], n.key, o), o.lanes = l, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function EE(n, o, l, d, x) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Do(0), this.expirationTimes = Do(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Do(0), this.identifierPrefix = d, this.onRecoverableError = x, this.mutableSourceEagerHydrationData = null;
  }
  function Wf(n, o, l, d, x, S, P, B, G) {
    return n = new EE(n, o, l, B, G), o === 1 ? (o = 1, S === !0 && (o |= 8)) : o = 0, S = Sn(3, null, null, o), n.current = S, S.stateNode = n, S.memoizedState = { element: d, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, nf(S), n;
  }
  function NE(n, o, l) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: j, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: l };
  }
  function my(n) {
    if (!n) return no;
    n = n._reactInternals;
    e: {
      if (Zn(n) !== n || n.tag !== 1) throw Error(r(170));
      var o = n;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if (Kt(o.type)) {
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
      if (Kt(l)) return Bg(n, l, o);
    }
    return o;
  }
  function gy(n, o, l, d, x, S, P, B, G) {
    return n = Wf(l, d, !0, n, x, S, P, B, G), n.context = my(null), l = n.current, d = Yt(), x = co(l), S = Sr(d, x), S.callback = o ?? null, io(l, S, x), n.current.lanes = x, Ao(n, x, d), Jt(n, d), n;
  }
  function dc(n, o, l, d) {
    var x = o.current, S = Yt(), P = co(x);
    return l = my(l), o.context === null ? o.context = l : o.pendingContext = l, o = Sr(S, P), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = io(x, o, P), n !== null && (Ln(n, x, P, S), Vl(n, x, P)), P;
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
  function yy(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < o ? l : o;
    }
  }
  function Uf(n, o) {
    yy(n, o), (n = n.alternate) && yy(n, o);
  }
  function ME() {
    return null;
  }
  var vy = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Yf(n) {
    this._internalRoot = n;
  }
  pc.prototype.render = Yf.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    dc(n, o, null, null);
  }, pc.prototype.unmount = Yf.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      Wo(function() {
        dc(null, n, null, null);
      }), o[xr] = null;
    }
  };
  function pc(n) {
    this._internalRoot = n;
  }
  pc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = tg();
      n = { blockedOn: null, target: n, priority: o };
      for (var l = 0; l < Qr.length && o !== 0 && o < Qr[l].priority; l++) ;
      Qr.splice(l, 0, n), l === 0 && og(n);
    }
  };
  function Gf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function hc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function xy() {
  }
  function PE(n, o, l, d, x) {
    if (x) {
      if (typeof d == "function") {
        var S = d;
        d = function() {
          var ae = fc(P);
          S.call(ae);
        };
      }
      var P = gy(o, d, n, 0, null, !1, !1, "", xy);
      return n._reactRootContainer = P, n[xr] = P.current, qs(n.nodeType === 8 ? n.parentNode : n), Wo(), P;
    }
    for (; x = n.lastChild; ) n.removeChild(x);
    if (typeof d == "function") {
      var B = d;
      d = function() {
        var ae = fc(G);
        B.call(ae);
      };
    }
    var G = Wf(n, 0, !1, null, null, !1, !1, "", xy);
    return n._reactRootContainer = G, n[xr] = G.current, qs(n.nodeType === 8 ? n.parentNode : n), Wo(function() {
      dc(o, G, l, d);
    }), G;
  }
  function mc(n, o, l, d, x) {
    var S = l._reactRootContainer;
    if (S) {
      var P = S;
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
  Jm = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var l = To(o.pendingLanes);
          l !== 0 && (Ei(o, l | 1), Jt(o, it()), (Ue & 6) === 0 && (Gi = it() + 500, ro()));
        }
        break;
      case 13:
        Wo(function() {
          var d = _r(n, 1);
          if (d !== null) {
            var x = Yt();
            Ln(d, n, 1, x);
          }
        }), Uf(n, 1);
    }
  }, yd = function(n) {
    if (n.tag === 13) {
      var o = _r(n, 134217728);
      if (o !== null) {
        var l = Yt();
        Ln(o, n, 134217728, l);
      }
      Uf(n, 134217728);
    }
  }, eg = function(n) {
    if (n.tag === 13) {
      var o = co(n), l = _r(n, o);
      if (l !== null) {
        var d = Yt();
        Ln(l, n, o, d);
      }
      Uf(n, o);
    }
  }, tg = function() {
    return Ge;
  }, ng = function(n, o) {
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
        rn(n, l);
        break;
      case "select":
        o = l.value, o != null && qe(n, !!l.multiple, o, !1);
    }
  }, Wt = Lf, gn = Wo;
  var jE = { usingClientEntryPoint: !1, Events: [Zs, Di, Il, ze, He, Lf] }, fa = { findFiberByHostInstance: zo, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, RE = { bundleType: fa.bundleType, version: fa.version, rendererPackageName: fa.rendererPackageName, rendererConfig: fa.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: N.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = ll(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: fa.findFiberByHostInstance || ME, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var gc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!gc.isDisabled && gc.supportsFiber) try {
      _i = gc.inject(RE), on = gc;
    } catch {
    }
  }
  return en.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = jE, en.createPortal = function(n, o) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Gf(o)) throw Error(r(200));
    return NE(n, o, null, l);
  }, en.createRoot = function(n, o) {
    if (!Gf(n)) throw Error(r(299));
    var l = !1, d = "", x = vy;
    return o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (x = o.onRecoverableError)), o = Wf(n, 1, !1, null, null, l, !1, d, x), n[xr] = o.current, qs(n.nodeType === 8 ? n.parentNode : n), new Yf(o);
  }, en.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = ll(o), n = n === null ? null : n.stateNode, n;
  }, en.flushSync = function(n) {
    return Wo(n);
  }, en.hydrate = function(n, o, l) {
    if (!hc(o)) throw Error(r(200));
    return mc(null, n, o, !0, l);
  }, en.hydrateRoot = function(n, o, l) {
    if (!Gf(n)) throw Error(r(405));
    var d = l != null && l.hydratedSources || null, x = !1, S = "", P = vy;
    if (l != null && (l.unstable_strictMode === !0 && (x = !0), l.identifierPrefix !== void 0 && (S = l.identifierPrefix), l.onRecoverableError !== void 0 && (P = l.onRecoverableError)), o = gy(o, null, n, 1, l ?? null, x, !1, S, P), n[xr] = o.current, qs(n), d) for (n = 0; n < d.length; n++) l = d[n], x = l._getVersion, x = x(l._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [l, x] : o.mutableSourceEagerHydrationData.push(
      l,
      x
    );
    return new pc(o);
  }, en.render = function(n, o, l) {
    if (!hc(o)) throw Error(r(200));
    return mc(null, n, o, !1, l);
  }, en.unmountComponentAtNode = function(n) {
    if (!hc(n)) throw Error(r(40));
    return n._reactRootContainer ? (Wo(function() {
      mc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[xr] = null;
      });
    }), !0) : !1;
  }, en.unstable_batchedUpdates = Lf, en.unstable_renderSubtreeIntoContainer = function(n, o, l, d) {
    if (!hc(l)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return mc(n, o, l, !1, d);
  }, en.version = "18.3.1-next-f1338f8080-20240426", en;
}
var jy;
function Fx() {
  if (jy) return Qf.exports;
  jy = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), Qf.exports = VE(), Qf.exports;
}
var Ry;
function BE() {
  if (Ry) return vc;
  Ry = 1;
  var e = Fx();
  return vc.createRoot = e.createRoot, vc.hydrateRoot = e.hydrateRoot, vc;
}
var WE = BE(), w = Va();
const Hx = /* @__PURE__ */ $x(w), mi = /* @__PURE__ */ AE({
  __proto__: null,
  default: Hx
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
}, Lp = (...e) => {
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
function ep(e) {
  return e != null;
}
function qE(e, t = {}) {
  var y, v;
  const r = t.attributeNames ?? {}, i = (b) => r[b] ?? b, s = e.size ?? e.width ?? qi.width, a = e.size ?? e.height ?? qi.height, c = ((y = e.aliases) == null ? void 0 : y.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...c], p = ((v = t.className) == null ? void 0 : v.split(" ").filter(Boolean)) ?? [], f = t.includeDefaultClasses === !1 ? Lp(...p) : Lp("lucide", ...u, ...p);
  let h = t.strokeWidth ?? qi["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const b = Number(h) * Number(e.size ?? e.width ?? qi.width) / Number(t.size ?? t.width ?? qi.width);
    Number.isFinite(b) && (h = b);
  }
  return [
    "svg",
    {
      ...Object.entries(qi).reduce((b, [k, _]) => (b[i(k)] = _, b), {}),
      ..."color" in t && t.color && {
        [i("stroke")]: t.color
      },
      ..."size" in t && ep(t.size) && {
        [i("width")]: t.size,
        [i("height")]: t.size
      },
      ..."width" in t && ep(t.width) && {
        [i("width")]: t.width
      },
      ..."height" in t && ep(t.height) && {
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
      const [k, _, C] = b, M = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ..._ } : _;
      return C ? [k, M, C] : [k, M];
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
}, ZE = w.createContext({}), JE = () => w.useContext(ZE), eN = w.forwardRef(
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
      nonScalingStroke: _ = !1,
      color: C = "currentColor",
      className: M = ""
    } = JE() ?? {}, E = !!p || QE(m), [N, D, j = []] = KE(h, {
      color: e ?? C,
      width: r ?? t ?? v,
      height: i ?? t ?? v,
      strokeWidth: s ?? b,
      absoluteStrokeWidth: a ?? k,
      nonScalingStroke: c ?? _,
      className: Lp(M, u),
      hasA11yProp: E,
      attributes: m
    });
    return w.createElement(
      N,
      {
        ref: y,
        ...D
      },
      [
        ...j.map(([z, L]) => w.createElement(z, L)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function pe(e, t = [], r = []) {
  const i = typeof e == "string" ? YE(e, t, r) : e, s = w.forwardRef(
    ({ className: a, ...c }, u) => w.createElement(eN, {
      ref: u,
      icon: i,
      className: a,
      ...c
    })
  );
  return i.name && (s.displayName = XE(i.name)), s;
}
const Vx = {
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
Vx.node;
const xu = pe(Vx), Bx = {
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
Bx.node;
const tN = pe(Bx), Wx = {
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
Wx.node;
const nN = pe(Wx), Ux = {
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
Ux.node;
const rN = pe(Ux), Yx = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
Yx.node;
const oN = pe(Yx), Gx = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
Gx.node;
const iN = pe(Gx), Xx = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
Xx.node;
const sN = pe(Xx), qx = {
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
qx.node;
const aN = pe(qx), Kx = {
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
Kx.node;
const lN = pe(Kx), Qx = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
Qx.node;
const cN = pe(Qx), Zx = {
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
Zx.node;
const uN = pe(Zx), Jx = {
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
Jx.node;
const ew = pe(Jx), tw = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
tw.node;
const dN = pe(tw), nw = {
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
nw.node;
const fN = pe(nw), rw = {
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
rw.node;
const pN = pe(rw), ow = {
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
ow.node;
const wu = pe(ow), iw = {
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
iw.node;
const hN = pe(iw), sw = {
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
sw.node;
const mN = pe(sw), aw = {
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
aw.node;
const gN = pe(aw), lw = {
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
lw.node;
const cw = pe(lw), uw = {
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
uw.node;
const yN = pe(uw), dw = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
dw.node;
const vN = pe(dw), fw = {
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
fw.node;
const xN = pe(fw), pw = {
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
pw.node;
const wN = pe(pw), hw = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
hw.node;
const bN = pe(hw), mw = {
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
mw.node;
const kN = pe(mw), gw = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
gw.node;
const yw = pe(gw), vw = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
vw.node;
const _N = pe(vw), xw = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
xw.node;
const SN = pe(xw), ww = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
ww.node;
const CN = pe(ww), bw = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
bw.node;
const EN = pe(bw), kw = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
kw.node;
const Ph = pe(kw), _w = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
_w.node;
const Sw = pe(_w), Cw = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
Cw.node;
const jh = pe(Cw), Ew = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
Ew.node;
const NN = pe(Ew), Nw = {
  name: "circle-slash",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }]
  ]
};
Nw.node;
const MN = pe(Nw), Mw = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
Mw.node;
const PN = pe(Mw), Pw = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
Pw.node;
const jN = pe(Pw), jw = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
jw.node;
const Rh = pe(jw), Rw = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
Rw.node;
const RN = pe(Rw), Iw = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
Iw.node;
const IN = pe(Iw), Tw = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
Tw.node;
const TN = pe(Tw), Dw = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
Dw.node;
const DN = pe(Dw), Aw = {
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
Aw.node;
const AN = pe(Aw), zw = {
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
zw.node;
const zN = pe(zw), Ow = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
Ow.node;
const ON = pe(Ow), Lw = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
Lw.node;
const LN = pe(Lw), $w = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
$w.node;
const $N = pe($w), Fw = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
Fw.node;
const Qc = pe(Fw), Hw = {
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
Hw.node;
const FN = pe(Hw), Vw = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
Vw.node;
const HN = pe(Vw), Bw = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
Bw.node;
const VN = pe(Bw), Ww = {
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
Ww.node;
const BN = pe(Ww), Uw = {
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
Uw.node;
const WN = pe(Uw), Yw = {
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
Yw.node;
const UN = pe(Yw), Gw = {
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
Gw.node;
const YN = pe(Gw), Xw = {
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
Xw.node;
const $p = pe(Xw), qw = {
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
qw.node;
const GN = pe(qw), Kw = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
Kw.node;
const XN = pe(Kw), Qw = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
Qw.node;
const Zw = pe(Qw), Jw = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Jw.node;
const e1 = pe(Jw), t1 = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
t1.node;
const qN = pe(t1), n1 = {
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
n1.node;
const r1 = pe(n1), o1 = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
o1.node;
const KN = pe(o1), i1 = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
i1.node;
const QN = pe(i1), s1 = {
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
const ZN = pe(s1), a1 = {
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
const gi = pe(c1), u1 = {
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
const JN = pe(u1), d1 = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
d1.node;
const eM = pe(d1), f1 = {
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
const tM = pe(f1), p1 = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
p1.node;
const nM = pe(p1), h1 = {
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
const rM = pe(h1), m1 = {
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
const oM = pe(x1), w1 = {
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
const iM = pe(w1), b1 = {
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
const sM = pe(b1), k1 = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
k1.node;
const Ih = pe(k1), _1 = {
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
const aM = pe(_1), S1 = {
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
const lM = pe(S1), C1 = {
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
const E1 = pe(C1), N1 = {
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
N1.node;
const cM = pe(N1), M1 = {
  name: "split",
  size: 24,
  node: [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]
};
M1.node;
const uM = pe(M1), P1 = {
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
const dM = pe(P1), j1 = {
  name: "square",
  size: 24,
  node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
};
j1.node;
const fM = pe(j1), R1 = {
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
R1.node;
const Th = pe(R1), I1 = {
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
I1.node;
const pM = pe(I1), T1 = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
T1.node;
const hM = pe(T1), D1 = {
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
D1.node;
const mM = pe(D1), A1 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
A1.node;
const gM = pe(A1), z1 = {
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
z1.node;
const yM = pe(z1), O1 = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
O1.node;
const vM = pe(O1), L1 = {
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
L1.node;
const xM = pe(L1), $1 = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
$1.node;
const wM = pe($1), F1 = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
F1.node;
const bM = pe(F1), H1 = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
H1.node;
const Zc = pe(H1), V1 = {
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
V1.node;
const kM = pe(V1), B1 = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
B1.node;
const _M = pe(B1), W1 = {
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
W1.node;
const U1 = pe(W1), Y1 = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
Y1.node;
const SM = pe(Y1), G1 = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
G1.node;
const Ea = pe(G1), X1 = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
X1.node;
const CM = pe(X1), q1 = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
q1.node;
const EM = pe(q1), K1 = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
K1.node;
const Iy = pe(K1), Q1 = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
Q1.node;
const NM = pe(Q1), Z1 = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
Z1.node;
const J1 = pe(Z1), eb = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
eb.node;
const fr = pe(eb), tb = {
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
tb.node;
const Fp = pe(tb);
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
var MM = { value: () => {
} };
function bu() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new Hc(r);
}
function Hc(e) {
  this._ = e;
}
function PM(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Hc.prototype = bu.prototype = {
  constructor: Hc,
  on: function(e, t) {
    var r = this._, i = PM(e + "", r), s, a = -1, c = i.length;
    if (arguments.length < 2) {
      for (; ++a < c; ) if ((s = (e = i[a]).type) && (s = jM(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < c; )
      if (s = (e = i[a]).type) r[s] = Ty(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = Ty(r[s], e.name, null);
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
function jM(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function Ty(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = MM, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Hp = "http://www.w3.org/1999/xhtml", Dy = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Hp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function ku(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), Dy.hasOwnProperty(t) ? { space: Dy[t], local: e } : e;
}
function RM(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Hp && t.documentElement.namespaceURI === Hp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function IM(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function nb(e) {
  var t = ku(e);
  return (t.local ? IM : RM)(t);
}
function TM() {
}
function Dh(e) {
  return e == null ? TM : function() {
    return this.querySelector(e);
  };
}
function DM(e) {
  typeof e != "function" && (e = Dh(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = new Array(c), p, f, h = 0; h < c; ++h)
      (p = a[h]) && (f = e.call(p, p.__data__, h, a)) && ("__data__" in p && (f.__data__ = p.__data__), u[h] = f);
  return new pn(i, this._parents);
}
function AM(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function zM() {
  return [];
}
function rb(e) {
  return e == null ? zM : function() {
    return this.querySelectorAll(e);
  };
}
function OM(e) {
  return function() {
    return AM(e.apply(this, arguments));
  };
}
function LM(e) {
  typeof e == "function" ? e = OM(e) : e = rb(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var c = t[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && (i.push(e.call(p, p.__data__, f, c)), s.push(p));
  return new pn(i, s);
}
function ob(e) {
  return function() {
    return this.matches(e);
  };
}
function ib(e) {
  return function(t) {
    return t.matches(e);
  };
}
var $M = Array.prototype.find;
function FM(e) {
  return function() {
    return $M.call(this.children, e);
  };
}
function HM() {
  return this.firstElementChild;
}
function VM(e) {
  return this.select(e == null ? HM : FM(typeof e == "function" ? e : ib(e)));
}
var BM = Array.prototype.filter;
function WM() {
  return Array.from(this.children);
}
function UM(e) {
  return function() {
    return BM.call(this.children, e);
  };
}
function YM(e) {
  return this.selectAll(e == null ? WM : UM(typeof e == "function" ? e : ib(e)));
}
function GM(e) {
  typeof e != "function" && (e = ob(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new pn(i, this._parents);
}
function sb(e) {
  return new Array(e.length);
}
function XM() {
  return new pn(this._enter || this._groups.map(sb), this._parents);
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
function qM(e) {
  return function() {
    return e;
  };
}
function KM(e, t, r, i, s, a) {
  for (var c = 0, u, p = t.length, f = a.length; c < f; ++c)
    (u = t[c]) ? (u.__data__ = a[c], i[c] = u) : r[c] = new Jc(e, a[c]);
  for (; c < p; ++c)
    (u = t[c]) && (s[c] = u);
}
function QM(e, t, r, i, s, a, c) {
  var u, p, f = /* @__PURE__ */ new Map(), h = t.length, m = a.length, y = new Array(h), v;
  for (u = 0; u < h; ++u)
    (p = t[u]) && (y[u] = v = c.call(p, p.__data__, u, t) + "", f.has(v) ? s[u] = p : f.set(v, p));
  for (u = 0; u < m; ++u)
    v = c.call(e, a[u], u, a) + "", (p = f.get(v)) ? (i[u] = p, p.__data__ = a[u], f.delete(v)) : r[u] = new Jc(e, a[u]);
  for (u = 0; u < h; ++u)
    (p = t[u]) && f.get(y[u]) === p && (s[u] = p);
}
function ZM(e) {
  return e.__data__;
}
function JM(e, t) {
  if (!arguments.length) return Array.from(this, ZM);
  var r = t ? QM : KM, i = this._parents, s = this._groups;
  typeof e != "function" && (e = qM(e));
  for (var a = s.length, c = new Array(a), u = new Array(a), p = new Array(a), f = 0; f < a; ++f) {
    var h = i[f], m = s[f], y = m.length, v = e4(e.call(h, h && h.__data__, f, i)), b = v.length, k = u[f] = new Array(b), _ = c[f] = new Array(b), C = p[f] = new Array(y);
    r(h, m, k, _, C, v, t);
    for (var M = 0, E = 0, N, D; M < b; ++M)
      if (N = k[M]) {
        for (M >= E && (E = M + 1); !(D = _[E]) && ++E < b; ) ;
        N._next = D || null;
      }
  }
  return c = new pn(c, i), c._enter = u, c._exit = p, c;
}
function e4(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function t4() {
  return new pn(this._exit || this._groups.map(sb), this._parents);
}
function n4(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function r4(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, c = Math.min(s, a), u = new Array(s), p = 0; p < c; ++p)
    for (var f = r[p], h = i[p], m = f.length, y = u[p] = new Array(m), v, b = 0; b < m; ++b)
      (v = f[b] || h[b]) && (y[b] = v);
  for (; p < s; ++p)
    u[p] = r[p];
  return new pn(u, this._parents);
}
function o4() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], c; --s >= 0; )
      (c = i[s]) && (a && c.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(c, a), a = c);
  return this;
}
function i4(e) {
  e || (e = s4);
  function t(m, y) {
    return m && y ? e(m.__data__, y.__data__) : !m - !y;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), a = 0; a < i; ++a) {
    for (var c = r[a], u = c.length, p = s[a] = new Array(u), f, h = 0; h < u; ++h)
      (f = c[h]) && (p[h] = f);
    p.sort(t);
  }
  return new pn(s, this._parents).order();
}
function s4(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function a4() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function l4() {
  return Array.from(this);
}
function c4() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var c = i[s];
      if (c) return c;
    }
  return null;
}
function u4() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function d4() {
  return !this.node();
}
function f4(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, c = s.length, u; a < c; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function p4(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function h4(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function m4(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function g4(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function y4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function v4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function x4(e, t) {
  var r = ku(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? h4 : p4 : typeof t == "function" ? r.local ? v4 : y4 : r.local ? g4 : m4)(r, t));
}
function ab(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function w4(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function b4(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function k4(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function _4(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? w4 : typeof t == "function" ? k4 : b4)(e, t, r ?? "")) : hs(this.node(), e);
}
function hs(e, t) {
  return e.style.getPropertyValue(t) || ab(e).getComputedStyle(e, null).getPropertyValue(t);
}
function S4(e) {
  return function() {
    delete this[e];
  };
}
function C4(e, t) {
  return function() {
    this[e] = t;
  };
}
function E4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function N4(e, t) {
  return arguments.length > 1 ? this.each((t == null ? S4 : typeof t == "function" ? E4 : C4)(e, t)) : this.node()[e];
}
function lb(e) {
  return e.trim().split(/^|\s+/);
}
function Ah(e) {
  return e.classList || new cb(e);
}
function cb(e) {
  this._node = e, this._names = lb(e.getAttribute("class") || "");
}
cb.prototype = {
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
function ub(e, t) {
  for (var r = Ah(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function db(e, t) {
  for (var r = Ah(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function M4(e) {
  return function() {
    ub(this, e);
  };
}
function P4(e) {
  return function() {
    db(this, e);
  };
}
function j4(e, t) {
  return function() {
    (t.apply(this, arguments) ? ub : db)(this, e);
  };
}
function R4(e, t) {
  var r = lb(e + "");
  if (arguments.length < 2) {
    for (var i = Ah(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? j4 : t ? M4 : P4)(r, t));
}
function I4() {
  this.textContent = "";
}
function T4(e) {
  return function() {
    this.textContent = e;
  };
}
function D4(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function A4(e) {
  return arguments.length ? this.each(e == null ? I4 : (typeof e == "function" ? D4 : T4)(e)) : this.node().textContent;
}
function z4() {
  this.innerHTML = "";
}
function O4(e) {
  return function() {
    this.innerHTML = e;
  };
}
function L4(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function $4(e) {
  return arguments.length ? this.each(e == null ? z4 : (typeof e == "function" ? L4 : O4)(e)) : this.node().innerHTML;
}
function F4() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function H4() {
  return this.each(F4);
}
function V4() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function B4() {
  return this.each(V4);
}
function W4(e) {
  var t = typeof e == "function" ? e : nb(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function U4() {
  return null;
}
function Y4(e, t) {
  var r = typeof e == "function" ? e : nb(e), i = t == null ? U4 : typeof t == "function" ? t : Dh(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function G4() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function X4() {
  return this.each(G4);
}
function q4() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function K4() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Q4(e) {
  return this.select(e ? K4 : q4);
}
function Z4(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function J4(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function eP(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function tP(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function nP(e, t, r) {
  return function() {
    var i = this.__on, s, a = J4(t);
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
function rP(e, t, r) {
  var i = eP(e + ""), s, a = i.length, c;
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
  for (u = t ? nP : tP, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function fb(e, t, r) {
  var i = ab(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function oP(e, t) {
  return function() {
    return fb(this, e, t);
  };
}
function iP(e, t) {
  return function() {
    return fb(this, e, t.apply(this, arguments));
  };
}
function sP(e, t) {
  return this.each((typeof t == "function" ? iP : oP)(e, t));
}
function* aP() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, c; s < a; ++s)
      (c = i[s]) && (yield c);
}
var pb = [null];
function pn(e, t) {
  this._groups = e, this._parents = t;
}
function Ba() {
  return new pn([[document.documentElement]], pb);
}
function lP() {
  return this;
}
pn.prototype = Ba.prototype = {
  constructor: pn,
  select: DM,
  selectAll: LM,
  selectChild: VM,
  selectChildren: YM,
  filter: GM,
  data: JM,
  enter: XM,
  exit: t4,
  join: n4,
  merge: r4,
  selection: lP,
  order: o4,
  sort: i4,
  call: a4,
  nodes: l4,
  node: c4,
  size: u4,
  empty: d4,
  each: f4,
  attr: x4,
  style: _4,
  property: N4,
  classed: R4,
  text: A4,
  html: $4,
  raise: H4,
  lower: B4,
  append: W4,
  insert: Y4,
  remove: X4,
  clone: Q4,
  datum: Z4,
  on: rP,
  dispatch: sP,
  [Symbol.iterator]: aP
};
function fn(e) {
  return typeof e == "string" ? new pn([[document.querySelector(e)]], [document.documentElement]) : new pn([[e]], pb);
}
var cP = 0;
function Ay() {
  this._ = "@" + (++cP).toString(36);
}
Ay.prototype = {
  constructor: Ay,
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
function uP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Hn(e, t) {
  if (e = uP(e), t === void 0 && (t = e.currentTarget), t) {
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
const dP = { passive: !1 }, Na = { capture: !0, passive: !1 };
function tp(e) {
  e.stopImmediatePropagation();
}
function ls(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function hb(e) {
  var t = e.document.documentElement, r = fn(e).on("dragstart.drag", ls, Na);
  "onselectstart" in t ? r.on("selectstart.drag", ls, Na) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function mb(e, t) {
  var r = e.document.documentElement, i = fn(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ls, Na), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var xc = (e) => () => e;
function Vp(e, {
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
Vp.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function fP(e) {
  return !e.ctrlKey && !e.button;
}
function pP() {
  return this.parentNode;
}
function hP(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function mP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function gb() {
  var e = fP, t = pP, r = hP, i = mP, s = {}, a = bu("start", "drag", "end"), c = 0, u, p, f, h, m = 0;
  function y(N) {
    N.on("mousedown.drag", v).filter(i).on("touchstart.drag", _).on("touchmove.drag", C, dP).on("touchend.drag touchcancel.drag", M).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function v(N, D) {
    if (!(h || !e.call(this, N, D))) {
      var j = E(this, t.call(this, N, D), N, D, "mouse");
      j && (fn(N.view).on("mousemove.drag", b, Na).on("mouseup.drag", k, Na), hb(N.view), tp(N), f = !1, u = N.clientX, p = N.clientY, j("start", N));
    }
  }
  function b(N) {
    if (ls(N), !f) {
      var D = N.clientX - u, j = N.clientY - p;
      f = D * D + j * j > m;
    }
    s.mouse("drag", N);
  }
  function k(N) {
    fn(N.view).on("mousemove.drag mouseup.drag", null), mb(N.view, f), ls(N), s.mouse("end", N);
  }
  function _(N, D) {
    if (e.call(this, N, D)) {
      var j = N.changedTouches, z = t.call(this, N, D), L = j.length, H, X;
      for (H = 0; H < L; ++H)
        (X = E(this, z, N, D, j[H].identifier, j[H])) && (tp(N), X("start", N, j[H]));
    }
  }
  function C(N) {
    var D = N.changedTouches, j = D.length, z, L;
    for (z = 0; z < j; ++z)
      (L = s[D[z].identifier]) && (ls(N), L("drag", N, D[z]));
  }
  function M(N) {
    var D = N.changedTouches, j = D.length, z, L;
    for (h && clearTimeout(h), h = setTimeout(function() {
      h = null;
    }, 500), z = 0; z < j; ++z)
      (L = s[D[z].identifier]) && (tp(N), L("end", N, D[z]));
  }
  function E(N, D, j, z, L, H) {
    var X = a.copy(), U = Hn(H || j, D), Q, Y, I;
    if ((I = r.call(N, new Vp("beforestart", {
      sourceEvent: j,
      target: y,
      identifier: L,
      active: c,
      x: U[0],
      y: U[1],
      dx: 0,
      dy: 0,
      dispatch: X
    }), z)) != null)
      return Q = I.x - U[0] || 0, Y = I.y - U[1] || 0, function W(V, F, R) {
        var $ = U, O;
        switch (V) {
          case "start":
            s[L] = W, O = c++;
            break;
          case "end":
            delete s[L], --c;
          // falls through
          case "drag":
            U = Hn(R || F, D), O = c;
            break;
        }
        X.call(
          V,
          N,
          new Vp(V, {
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
  return y.filter = function(N) {
    return arguments.length ? (e = typeof N == "function" ? N : xc(!!N), y) : e;
  }, y.container = function(N) {
    return arguments.length ? (t = typeof N == "function" ? N : xc(N), y) : t;
  }, y.subject = function(N) {
    return arguments.length ? (r = typeof N == "function" ? N : xc(N), y) : r;
  }, y.touchable = function(N) {
    return arguments.length ? (i = typeof N == "function" ? N : xc(!!N), y) : i;
  }, y.on = function() {
    var N = a.on.apply(a, arguments);
    return N === a ? y : N;
  }, y.clickDistance = function(N) {
    return arguments.length ? (m = (N = +N) * N, y) : Math.sqrt(m);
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
function Co() {
}
var ri = 0.7, ms = 1 / ri, cs = "\\s*([+-]?\\d+)\\s*", Ma = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", lr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", gP = /^#([0-9a-f]{3,8})$/, yP = new RegExp(`^rgb\\(${cs},${cs},${cs}\\)$`), vP = new RegExp(`^rgb\\(${lr},${lr},${lr}\\)$`), xP = new RegExp(`^rgba\\(${cs},${cs},${cs},${Ma}\\)$`), wP = new RegExp(`^rgba\\(${lr},${lr},${lr},${Ma}\\)$`), bP = new RegExp(`^hsl\\(${Ma},${lr},${lr}\\)$`), kP = new RegExp(`^hsla\\(${Ma},${lr},${lr},${Ma}\\)$`), zy = {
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
_s(Co, oi, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Oy,
  // Deprecated! Use color.formatHex.
  formatHex: Oy,
  formatHex8: _P,
  formatHsl: SP,
  formatRgb: Ly,
  toString: Ly
});
function Oy() {
  return this.rgb().formatHex();
}
function _P() {
  return this.rgb().formatHex8();
}
function SP() {
  return yb(this).formatHsl();
}
function Ly() {
  return this.rgb().formatRgb();
}
function oi(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = gP.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? $y(t) : r === 3 ? new Pt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? wc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? wc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = yP.exec(e)) ? new Pt(t[1], t[2], t[3], 1) : (t = vP.exec(e)) ? new Pt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = xP.exec(e)) ? wc(t[1], t[2], t[3], t[4]) : (t = wP.exec(e)) ? wc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = bP.exec(e)) ? Vy(t[1], t[2] / 100, t[3] / 100, 1) : (t = kP.exec(e)) ? Vy(t[1], t[2] / 100, t[3] / 100, t[4]) : zy.hasOwnProperty(e) ? $y(zy[e]) : e === "transparent" ? new Pt(NaN, NaN, NaN, 0) : null;
}
function $y(e) {
  return new Pt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function wc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Pt(e, t, r, i);
}
function zh(e) {
  return e instanceof Co || (e = oi(e)), e ? (e = e.rgb(), new Pt(e.r, e.g, e.b, e.opacity)) : new Pt();
}
function Bp(e, t, r, i) {
  return arguments.length === 1 ? zh(e) : new Pt(e, t, r, i ?? 1);
}
function Pt(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
_s(Pt, Bp, Wa(Co, {
  brighter(e) {
    return e = e == null ? ms : Math.pow(ms, e), new Pt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ri : Math.pow(ri, e), new Pt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Pt(Jo(this.r), Jo(this.g), Jo(this.b), eu(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Fy,
  // Deprecated! Use color.formatHex.
  formatHex: Fy,
  formatHex8: CP,
  formatRgb: Hy,
  toString: Hy
}));
function Fy() {
  return `#${Qo(this.r)}${Qo(this.g)}${Qo(this.b)}`;
}
function CP() {
  return `#${Qo(this.r)}${Qo(this.g)}${Qo(this.b)}${Qo((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Hy() {
  const e = eu(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Jo(this.r)}, ${Jo(this.g)}, ${Jo(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function eu(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Jo(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Qo(e) {
  return e = Jo(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Vy(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Vn(e, t, r, i);
}
function yb(e) {
  if (e instanceof Vn) return new Vn(e.h, e.s, e.l, e.opacity);
  if (e instanceof Co || (e = oi(e)), !e) return new Vn();
  if (e instanceof Vn) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), c = NaN, u = a - s, p = (a + s) / 2;
  return u ? (t === a ? c = (r - i) / u + (r < i) * 6 : r === a ? c = (i - t) / u + 2 : c = (t - r) / u + 4, u /= p < 0.5 ? a + s : 2 - a - s, c *= 60) : u = p > 0 && p < 1 ? 0 : c, new Vn(c, u, p, e.opacity);
}
function EP(e, t, r, i) {
  return arguments.length === 1 ? yb(e) : new Vn(e, t, r, i ?? 1);
}
function Vn(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
_s(Vn, EP, Wa(Co, {
  brighter(e) {
    return e = e == null ? ms : Math.pow(ms, e), new Vn(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ri : Math.pow(ri, e), new Vn(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new Pt(
      np(e >= 240 ? e - 240 : e + 120, s, i),
      np(e, s, i),
      np(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new Vn(By(this.h), bc(this.s), bc(this.l), eu(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = eu(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${By(this.h)}, ${bc(this.s) * 100}%, ${bc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function By(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function bc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function np(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const vb = Math.PI / 180, xb = 180 / Math.PI, tu = 18, wb = 0.96422, bb = 1, kb = 0.82521, _b = 4 / 29, us = 6 / 29, Sb = 3 * us * us, NP = us * us * us;
function Cb(e) {
  if (e instanceof cr) return new cr(e.l, e.a, e.b, e.opacity);
  if (e instanceof Rr) return Eb(e);
  e instanceof Pt || (e = zh(e));
  var t = sp(e.r), r = sp(e.g), i = sp(e.b), s = rp((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / bb), a, c;
  return t === r && r === i ? a = c = s : (a = rp((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / wb), c = rp((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / kb)), new cr(116 * s - 16, 500 * (a - s), 200 * (s - c), e.opacity);
}
function MP(e, t, r, i) {
  return arguments.length === 1 ? Cb(e) : new cr(e, t, r, i ?? 1);
}
function cr(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
_s(cr, MP, Wa(Co, {
  brighter(e) {
    return new cr(this.l + tu * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new cr(this.l - tu * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = wb * op(t), e = bb * op(e), r = kb * op(r), new Pt(
      ip(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      ip(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      ip(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function rp(e) {
  return e > NP ? Math.pow(e, 1 / 3) : e / Sb + _b;
}
function op(e) {
  return e > us ? e * e * e : Sb * (e - _b);
}
function ip(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function sp(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function PP(e) {
  if (e instanceof Rr) return new Rr(e.h, e.c, e.l, e.opacity);
  if (e instanceof cr || (e = Cb(e)), e.a === 0 && e.b === 0) return new Rr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * xb;
  return new Rr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function jP(e, t, r, i) {
  return arguments.length === 1 ? PP(e) : new Rr(e, t, r, i ?? 1);
}
function Rr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function Eb(e) {
  if (isNaN(e.h)) return new cr(e.l, 0, 0, e.opacity);
  var t = e.h * vb;
  return new cr(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
_s(Rr, jP, Wa(Co, {
  brighter(e) {
    return new Rr(this.h, this.c, this.l + tu * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new Rr(this.h, this.c, this.l - tu * (e ?? 1), this.opacity);
  },
  rgb() {
    return Eb(this).rgb();
  }
}));
var Nb = -0.14861, Oh = 1.78277, Lh = -0.29227, _u = -0.90649, Pa = 1.97294, Wy = Pa * _u, Uy = Pa * Oh, Yy = Oh * Lh - _u * Nb;
function RP(e) {
  if (e instanceof ei) return new ei(e.h, e.s, e.l, e.opacity);
  e instanceof Pt || (e = zh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Yy * i + Wy * t - Uy * r) / (Yy + Wy - Uy), a = i - s, c = (Pa * (r - s) - Lh * a) / _u, u = Math.sqrt(c * c + a * a) / (Pa * s * (1 - s)), p = u ? Math.atan2(c, a) * xb - 120 : NaN;
  return new ei(p < 0 ? p + 360 : p, u, s, e.opacity);
}
function Wp(e, t, r, i) {
  return arguments.length === 1 ? RP(e) : new ei(e, t, r, i ?? 1);
}
function ei(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
_s(ei, Wp, Wa(Co, {
  brighter(e) {
    return e = e == null ? ms : Math.pow(ms, e), new ei(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? ri : Math.pow(ri, e), new ei(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * vb, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new Pt(
      255 * (t + r * (Nb * i + Oh * s)),
      255 * (t + r * (Lh * i + _u * s)),
      255 * (t + r * (Pa * i)),
      this.opacity
    );
  }
}));
var Su = (e) => () => e;
function Mb(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function IP(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function TP(e, t) {
  var r = t - e;
  return r ? Mb(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : Su(isNaN(e) ? t : e);
}
function DP(e) {
  return (e = +e) == 1 ? ds : function(t, r) {
    return r - t ? IP(t, r, e) : Su(isNaN(t) ? r : t);
  };
}
function ds(e, t) {
  var r = t - e;
  return r ? Mb(e, r) : Su(isNaN(e) ? t : e);
}
var nu = (function e(t) {
  var r = DP(t);
  function i(s, a) {
    var c = r((s = Bp(s)).r, (a = Bp(a)).r), u = r(s.g, a.g), p = r(s.b, a.b), f = ds(s.opacity, a.opacity);
    return function(h) {
      return s.r = c(h), s.g = u(h), s.b = p(h), s.opacity = f(h), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function AP(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function zP(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function OP(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), c;
  for (c = 0; c < i; ++c) s[c] = _a(e[c], t[c]);
  for (; c < r; ++c) a[c] = t[c];
  return function(u) {
    for (c = 0; c < i; ++c) a[c] = s[c](u);
    return a;
  };
}
function LP(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return r.setTime(e * (1 - i) + t * i), r;
  };
}
function ir(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function $P(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = _a(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Up = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ap = new RegExp(Up.source, "g");
function FP(e) {
  return function() {
    return e;
  };
}
function HP(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Pb(e, t) {
  var r = Up.lastIndex = ap.lastIndex = 0, i, s, a, c = -1, u = [], p = [];
  for (e = e + "", t = t + ""; (i = Up.exec(e)) && (s = ap.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[c] ? u[c] += a : u[++c] = a), (i = i[0]) === (s = s[0]) ? u[c] ? u[c] += s : u[++c] = s : (u[++c] = null, p.push({ i: c, x: ir(i, s) })), r = ap.lastIndex;
  return r < t.length && (a = t.slice(r), u[c] ? u[c] += a : u[++c] = a), u.length < 2 ? p[0] ? HP(p[0].x) : FP(t) : (t = p.length, function(f) {
    for (var h = 0, m; h < t; ++h) u[(m = p[h]).i] = m.x(f);
    return u.join("");
  });
}
function _a(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? Su(t) : (r === "number" ? ir : r === "string" ? (i = oi(t)) ? (t = i, nu) : Pb : t instanceof oi ? nu : t instanceof Date ? LP : zP(t) ? AP : Array.isArray(t) ? OP : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? $P : ir)(e, t);
}
var Gy = 180 / Math.PI, Yp = {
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
    rotate: Math.atan2(t, e) * Gy,
    skewX: Math.atan(p) * Gy,
    scaleX: c,
    scaleY: u
  };
}
var kc;
function VP(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Yp : jb(t.a, t.b, t.c, t.d, t.e, t.f);
}
function BP(e) {
  return e == null || (kc || (kc = document.createElementNS("http://www.w3.org/2000/svg", "g")), kc.setAttribute("transform", e), !(e = kc.transform.baseVal.consolidate())) ? Yp : (e = e.matrix, jb(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Rb(e, t, r, i) {
  function s(f) {
    return f.length ? f.pop() + " " : "";
  }
  function a(f, h, m, y, v, b) {
    if (f !== m || h !== y) {
      var k = v.push("translate(", null, t, null, r);
      b.push({ i: k - 4, x: ir(f, m) }, { i: k - 2, x: ir(h, y) });
    } else (m || y) && v.push("translate(" + m + t + y + r);
  }
  function c(f, h, m, y) {
    f !== h ? (f - h > 180 ? h += 360 : h - f > 180 && (f += 360), y.push({ i: m.push(s(m) + "rotate(", null, i) - 2, x: ir(f, h) })) : h && m.push(s(m) + "rotate(" + h + i);
  }
  function u(f, h, m, y) {
    f !== h ? y.push({ i: m.push(s(m) + "skewX(", null, i) - 2, x: ir(f, h) }) : h && m.push(s(m) + "skewX(" + h + i);
  }
  function p(f, h, m, y, v, b) {
    if (f !== m || h !== y) {
      var k = v.push(s(v) + "scale(", null, ",", null, ")");
      b.push({ i: k - 4, x: ir(f, m) }, { i: k - 2, x: ir(h, y) });
    } else (m !== 1 || y !== 1) && v.push(s(v) + "scale(" + m + "," + y + ")");
  }
  return function(f, h) {
    var m = [], y = [];
    return f = e(f), h = e(h), a(f.translateX, f.translateY, h.translateX, h.translateY, m, y), c(f.rotate, h.rotate, m, y), u(f.skewX, h.skewX, m, y), p(f.scaleX, f.scaleY, h.scaleX, h.scaleY, m, y), f = h = null, function(v) {
      for (var b = -1, k = y.length, _; ++b < k; ) m[(_ = y[b]).i] = _.x(v);
      return m.join("");
    };
  };
}
var WP = Rb(VP, "px, ", "px)", "deg)"), UP = Rb(BP, ", ", ")", ")"), YP = 1e-12;
function Xy(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function GP(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function XP(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Vc = (function e(t, r, i) {
  function s(a, c) {
    var u = a[0], p = a[1], f = a[2], h = c[0], m = c[1], y = c[2], v = h - u, b = m - p, k = v * v + b * b, _, C;
    if (k < YP)
      C = Math.log(y / f) / t, _ = function(z) {
        return [
          u + z * v,
          p + z * b,
          f * Math.exp(t * z * C)
        ];
      };
    else {
      var M = Math.sqrt(k), E = (y * y - f * f + i * k) / (2 * f * r * M), N = (y * y - f * f - i * k) / (2 * y * r * M), D = Math.log(Math.sqrt(E * E + 1) - E), j = Math.log(Math.sqrt(N * N + 1) - N);
      C = (j - D) / t, _ = function(z) {
        var L = z * C, H = Xy(D), X = f / (r * M) * (H * XP(t * L + D) - GP(D));
        return [
          u + X * v,
          p + X * b,
          f * H / Xy(t * L + D)
        ];
      };
    }
    return _.duration = Math.abs(C) * 1e3 * t / Math.SQRT2, _;
  }
  return s.rho = function(a) {
    var c = Math.max(1e-3, +a), u = c * c, p = u * u;
    return e(c, u, p);
  }, s;
})(Math.SQRT2, 2, 4);
function Ib(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var c = e((s = Wp(s)).h, (a = Wp(a)).h), u = ds(s.s, a.s), p = ds(s.l, a.l), f = ds(s.opacity, a.opacity);
      return function(h) {
        return s.h = c(h), s.s = u(h), s.l = p(Math.pow(h, r)), s.opacity = f(h), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
Ib(TP);
Ib(ds);
var gs = 0, wa = 0, ha = 0, Tb = 1e3, ru, ba, ou = 0, ii = 0, Cu = 0, ja = typeof performance == "object" && performance.now ? performance : Date, Db = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function $h() {
  return ii || (Db(qP), ii = ja.now() + Cu);
}
function qP() {
  ii = 0;
}
function iu() {
  this._call = this._time = this._next = null;
}
iu.prototype = Ab.prototype = {
  constructor: iu,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? $h() : +r) + (t == null ? 0 : +t), !this._next && ba !== this && (ba ? ba._next = this : ru = this, ba = this), this._call = e, this._time = r, Gp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Gp());
  }
};
function Ab(e, t, r) {
  var i = new iu();
  return i.restart(e, t, r), i;
}
function KP() {
  $h(), ++gs;
  for (var e = ru, t; e; )
    (t = ii - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --gs;
}
function qy() {
  ii = (ou = ja.now()) + Cu, gs = wa = 0;
  try {
    KP();
  } finally {
    gs = 0, ZP(), ii = 0;
  }
}
function QP() {
  var e = ja.now(), t = e - ou;
  t > Tb && (Cu -= t, ou = e);
}
function ZP() {
  for (var e, t = ru, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : ru = r);
  ba = e, Gp(i);
}
function Gp(e) {
  if (!gs) {
    wa && (wa = clearTimeout(wa));
    var t = e - ii;
    t > 24 ? (e < 1 / 0 && (wa = setTimeout(qy, Math.ceil(e - ja.now() - Cu) + 1)), ha && (ha = clearInterval(ha))) : (ha || (ou = ja.now(), ha = setInterval(QP, Tb)), gs = 1, Db(qy));
  }
}
function Ky(e, t, r) {
  var i = new iu();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function JP(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Fh = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(Fh);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(Fh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(Fh);
function su(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var Hh = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(Hh);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(Hh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(Hh);
var ys = 2 * Math.PI, Vh = 1, Bh = 0.3;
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
})(Vh, Bh);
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
})(Vh, Bh);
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
})(Vh, Bh);
var e5 = bu("start", "end", "cancel", "interrupt"), t5 = [], zb = 0, Qy = 1, Xp = 2, Bc = 3, Zy = 4, qp = 5, Wc = 6;
function Eu(e, t, r, i, s, a) {
  var c = e.__transition;
  if (!c) e.__transition = {};
  else if (r in c) return;
  n5(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: e5,
    tween: t5,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: zb
  });
}
function Wh(e, t) {
  var r = qn(e, t);
  if (r.state > zb) throw new Error("too late; already scheduled");
  return r;
}
function pr(e, t) {
  var r = qn(e, t);
  if (r.state > Bc) throw new Error("too late; already running");
  return r;
}
function qn(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function n5(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = Ab(a, 0, r.time);
  function a(f) {
    r.state = Qy, r.timer.restart(c, r.delay, r.time), r.delay <= f && c(f - r.delay);
  }
  function c(f) {
    var h, m, y, v;
    if (r.state !== Qy) return p();
    for (h in i)
      if (v = i[h], v.name === r.name) {
        if (v.state === Bc) return Ky(c);
        v.state === Zy ? (v.state = Wc, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete i[h]) : +h < t && (v.state = Wc, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete i[h]);
      }
    if (Ky(function() {
      r.state === Bc && (r.state = Zy, r.timer.restart(u, r.delay, r.time), u(f));
    }), r.state = Xp, r.on.call("start", e, e.__data__, r.index, r.group), r.state === Xp) {
      for (r.state = Bc, s = new Array(y = r.tween.length), h = 0, m = -1; h < y; ++h)
        (v = r.tween[h].value.call(e, e.__data__, r.index, r.group)) && (s[++m] = v);
      s.length = m + 1;
    }
  }
  function u(f) {
    for (var h = f < r.duration ? r.ease.call(null, f / r.duration) : (r.timer.restart(p), r.state = qp, 1), m = -1, y = s.length; ++m < y; )
      s[m].call(e, h);
    r.state === qp && (r.on.call("end", e, e.__data__, r.index, r.group), p());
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
      s = i.state > Xp && i.state < qp, i.state = Wc, i.timer.stop(), i.on.call(s ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[c];
    }
    a && delete e.__transition;
  }
}
function r5(e) {
  return this.each(function() {
    Uc(this, e);
  });
}
function o5(e, t) {
  var r, i;
  return function() {
    var s = pr(this, e), a = s.tween;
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
function i5(e, t, r) {
  var i, s;
  if (typeof r != "function") throw new Error();
  return function() {
    var a = pr(this, e), c = a.tween;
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
function s5(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = qn(this.node(), r).tween, s = 0, a = i.length, c; s < a; ++s)
      if ((c = i[s]).name === e)
        return c.value;
    return null;
  }
  return this.each((t == null ? o5 : i5)(r, e, t));
}
function Uh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = pr(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return qn(s, i).value[t];
  };
}
function Ob(e, t) {
  var r;
  return (typeof t == "number" ? ir : t instanceof oi ? nu : (r = oi(t)) ? (t = r, nu) : Pb)(e, t);
}
function a5(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function l5(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function c5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttribute(e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function u5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttributeNS(e.space, e.local);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function d5(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttribute(e) : (c = this.getAttribute(e), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function f5(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (c = this.getAttributeNS(e.space, e.local), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function p5(e, t) {
  var r = ku(e), i = r === "transform" ? UP : Ob;
  return this.attrTween(e, typeof t == "function" ? (r.local ? f5 : d5)(r, i, Uh(this, "attr." + e, t)) : t == null ? (r.local ? l5 : a5)(r) : (r.local ? u5 : c5)(r, i, t));
}
function h5(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function m5(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function g5(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && m5(e, a)), r;
  }
  return s._value = t, s;
}
function y5(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && h5(e, a)), r;
  }
  return s._value = t, s;
}
function v5(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = ku(e);
  return this.tween(r, (i.local ? g5 : y5)(i, t));
}
function x5(e, t) {
  return function() {
    Wh(this, e).delay = +t.apply(this, arguments);
  };
}
function w5(e, t) {
  return t = +t, function() {
    Wh(this, e).delay = t;
  };
}
function b5(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? x5 : w5)(t, e)) : qn(this.node(), t).delay;
}
function k5(e, t) {
  return function() {
    pr(this, e).duration = +t.apply(this, arguments);
  };
}
function _5(e, t) {
  return t = +t, function() {
    pr(this, e).duration = t;
  };
}
function S5(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? k5 : _5)(t, e)) : qn(this.node(), t).duration;
}
function C5(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    pr(this, e).ease = t;
  };
}
function E5(e) {
  var t = this._id;
  return arguments.length ? this.each(C5(t, e)) : qn(this.node(), t).ease;
}
function N5(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    pr(this, e).ease = r;
  };
}
function M5(e) {
  if (typeof e != "function") throw new Error();
  return this.each(N5(this._id, e));
}
function P5(e) {
  typeof e != "function" && (e = ob(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new zr(i, this._parents, this._name, this._id);
}
function j5(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), c = new Array(i), u = 0; u < a; ++u)
    for (var p = t[u], f = r[u], h = p.length, m = c[u] = new Array(h), y, v = 0; v < h; ++v)
      (y = p[v] || f[v]) && (m[v] = y);
  for (; u < i; ++u)
    c[u] = t[u];
  return new zr(c, this._parents, this._name, this._id);
}
function R5(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function I5(e, t, r) {
  var i, s, a = R5(t) ? Wh : pr;
  return function() {
    var c = a(this, e), u = c.on;
    u !== i && (s = (i = u).copy()).on(t, r), c.on = s;
  };
}
function T5(e, t) {
  var r = this._id;
  return arguments.length < 2 ? qn(this.node(), r).on.on(e) : this.each(I5(r, e, t));
}
function D5(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function A5() {
  return this.on("end.remove", D5(this._id));
}
function z5(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Dh(e));
  for (var i = this._groups, s = i.length, a = new Array(s), c = 0; c < s; ++c)
    for (var u = i[c], p = u.length, f = a[c] = new Array(p), h, m, y = 0; y < p; ++y)
      (h = u[y]) && (m = e.call(h, h.__data__, y, u)) && ("__data__" in h && (m.__data__ = h.__data__), f[y] = m, Eu(f[y], t, r, y, f, qn(h, r)));
  return new zr(a, this._parents, t, r);
}
function O5(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = rb(e));
  for (var i = this._groups, s = i.length, a = [], c = [], u = 0; u < s; ++u)
    for (var p = i[u], f = p.length, h, m = 0; m < f; ++m)
      if (h = p[m]) {
        for (var y = e.call(h, h.__data__, m, p), v, b = qn(h, r), k = 0, _ = y.length; k < _; ++k)
          (v = y[k]) && Eu(v, t, r, k, y, b);
        a.push(y), c.push(h);
      }
  return new zr(a, c, t, r);
}
var L5 = Ba.prototype.constructor;
function $5() {
  return new L5(this._groups, this._parents);
}
function F5(e, t) {
  var r, i, s;
  return function() {
    var a = hs(this, e), c = (this.style.removeProperty(e), hs(this, e));
    return a === c ? null : a === r && c === i ? s : s = t(r = a, i = c);
  };
}
function Lb(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function H5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = hs(this, e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function V5(e, t, r) {
  var i, s, a;
  return function() {
    var c = hs(this, e), u = r(this), p = u + "";
    return u == null && (p = u = (this.style.removeProperty(e), hs(this, e))), c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u));
  };
}
function B5(e, t) {
  var r, i, s, a = "style." + t, c = "end." + a, u;
  return function() {
    var p = pr(this, e), f = p.on, h = p.value[a] == null ? u || (u = Lb(t)) : void 0;
    (f !== r || s !== h) && (i = (r = f).copy()).on(c, s = h), p.on = i;
  };
}
function W5(e, t, r) {
  var i = (e += "") == "transform" ? WP : Ob;
  return t == null ? this.styleTween(e, F5(e, i)).on("end.style." + e, Lb(e)) : typeof t == "function" ? this.styleTween(e, V5(e, i, Uh(this, "style." + e, t))).each(B5(this._id, e)) : this.styleTween(e, H5(e, i, t), r).on("end.style." + e, null);
}
function U5(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function Y5(e, t, r) {
  var i, s;
  function a() {
    var c = t.apply(this, arguments);
    return c !== s && (i = (s = c) && U5(e, c, r)), i;
  }
  return a._value = t, a;
}
function G5(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, Y5(e, t, r ?? ""));
}
function X5(e) {
  return function() {
    this.textContent = e;
  };
}
function q5(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function K5(e) {
  return this.tween("text", typeof e == "function" ? q5(Uh(this, "text", e)) : X5(e == null ? "" : e + ""));
}
function Q5(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function Z5(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && Q5(s)), t;
  }
  return i._value = e, i;
}
function J5(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, Z5(e));
}
function ej() {
  for (var e = this._name, t = this._id, r = $b(), i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      if (p = c[f]) {
        var h = qn(p, t);
        Eu(p, e, r, f, c, {
          time: h.time + h.delay + h.duration,
          delay: 0,
          duration: h.duration,
          ease: h.ease
        });
      }
  return new zr(i, this._parents, e, r);
}
function tj() {
  var e, t, r = this, i = r._id, s = r.size();
  return new Promise(function(a, c) {
    var u = { value: c }, p = { value: function() {
      --s === 0 && a();
    } };
    r.each(function() {
      var f = pr(this, i), h = f.on;
      h !== e && (t = (e = h).copy(), t._.cancel.push(u), t._.interrupt.push(u), t._.end.push(p)), f.on = t;
    }), s === 0 && a();
  });
}
var nj = 0;
function zr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function $b() {
  return ++nj;
}
var Nr = Ba.prototype;
zr.prototype = {
  constructor: zr,
  select: z5,
  selectAll: O5,
  selectChild: Nr.selectChild,
  selectChildren: Nr.selectChildren,
  filter: P5,
  merge: j5,
  selection: $5,
  transition: ej,
  call: Nr.call,
  nodes: Nr.nodes,
  node: Nr.node,
  size: Nr.size,
  empty: Nr.empty,
  each: Nr.each,
  on: T5,
  attr: p5,
  attrTween: v5,
  style: W5,
  styleTween: G5,
  text: K5,
  textTween: J5,
  remove: A5,
  tween: s5,
  delay: b5,
  duration: S5,
  ease: E5,
  easeVarying: M5,
  end: tj,
  [Symbol.iterator]: Nr[Symbol.iterator]
};
var rj = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: JP
};
function oj(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function ij(e) {
  var t, r;
  e instanceof zr ? (t = e._id, e = e._name) : (t = $b(), (r = rj).time = $h(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && Eu(p, e, t, f, c, r || oj(p, t));
  return new zr(i, this._parents, e, t);
}
Ba.prototype.interrupt = r5;
Ba.prototype.transition = ij;
var _c = (e) => () => e;
function sj(e, {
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
function Ir(e, t, r) {
  this.k = e, this.x = t, this.y = r;
}
Ir.prototype = {
  constructor: Ir,
  scale: function(e) {
    return e === 1 ? this : new Ir(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Ir(this.k, this.x + this.k * e, this.y + this.k * t);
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
var Nu = new Ir(1, 0, 0);
Fb.prototype = Ir.prototype;
function Fb(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return Nu;
  return e.__zoom;
}
function lp(e) {
  e.stopImmediatePropagation();
}
function ma(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function aj(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function lj() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Jy() {
  return this.__zoom || Nu;
}
function cj(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function uj() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function dj(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], c = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    c > a ? (a + c) / 2 : Math.min(0, a) || Math.max(0, c)
  );
}
function Hb() {
  var e = aj, t = lj, r = dj, i = cj, s = uj, a = [0, 1 / 0], c = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, p = Vc, f = bu("start", "zoom", "end"), h, m, y, v = 500, b = 150, k = 0, _ = 10;
  function C(I) {
    I.property("__zoom", Jy).on("wheel.zoom", L, { passive: !1 }).on("mousedown.zoom", H).on("dblclick.zoom", X).filter(s).on("touchstart.zoom", U).on("touchmove.zoom", Q).on("touchend.zoom touchcancel.zoom", Y).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(I, W, V, F) {
    var R = I.selection ? I.selection() : I;
    R.property("__zoom", Jy), I !== R ? D(I, W, V, F) : R.interrupt().each(function() {
      j(this, arguments).event(F).start().zoom(null, typeof W == "function" ? W.apply(this, arguments) : W).end();
    });
  }, C.scaleBy = function(I, W, V, F) {
    C.scaleTo(I, function() {
      var R = this.__zoom.k, $ = typeof W == "function" ? W.apply(this, arguments) : W;
      return R * $;
    }, V, F);
  }, C.scaleTo = function(I, W, V, F) {
    C.transform(I, function() {
      var R = t.apply(this, arguments), $ = this.__zoom, O = V == null ? N(R) : typeof V == "function" ? V.apply(this, arguments) : V, T = $.invert(O), A = typeof W == "function" ? W.apply(this, arguments) : W;
      return r(E(M($, A), O, T), R, c);
    }, V, F);
  }, C.translateBy = function(I, W, V, F) {
    C.transform(I, function() {
      return r(this.__zoom.translate(
        typeof W == "function" ? W.apply(this, arguments) : W,
        typeof V == "function" ? V.apply(this, arguments) : V
      ), t.apply(this, arguments), c);
    }, null, F);
  }, C.translateTo = function(I, W, V, F, R) {
    C.transform(I, function() {
      var $ = t.apply(this, arguments), O = this.__zoom, T = F == null ? N($) : typeof F == "function" ? F.apply(this, arguments) : F;
      return r(Nu.translate(T[0], T[1]).scale(O.k).translate(
        typeof W == "function" ? -W.apply(this, arguments) : -W,
        typeof V == "function" ? -V.apply(this, arguments) : -V
      ), $, c);
    }, F, R);
  };
  function M(I, W) {
    return W = Math.max(a[0], Math.min(a[1], W)), W === I.k ? I : new Ir(W, I.x, I.y);
  }
  function E(I, W, V) {
    var F = W[0] - V[0] * I.k, R = W[1] - V[1] * I.k;
    return F === I.x && R === I.y ? I : new Ir(I.k, F, R);
  }
  function N(I) {
    return [(+I[0][0] + +I[1][0]) / 2, (+I[0][1] + +I[1][1]) / 2];
  }
  function D(I, W, V, F) {
    I.on("start.zoom", function() {
      j(this, arguments).event(F).start();
    }).on("interrupt.zoom end.zoom", function() {
      j(this, arguments).event(F).end();
    }).tween("zoom", function() {
      var R = this, $ = arguments, O = j(R, $).event(F), T = t.apply(R, $), A = V == null ? N(T) : typeof V == "function" ? V.apply(R, $) : V, ee = Math.max(T[1][0] - T[0][0], T[1][1] - T[0][1]), ie = R.__zoom, te = typeof W == "function" ? W.apply(R, $) : W, J = p(ie.invert(A).concat(ee / ie.k), te.invert(A).concat(ee / te.k));
      return function(le) {
        if (le === 1) le = te;
        else {
          var q = J(le), oe = ee / q[2];
          le = new Ir(oe, A[0] - q[0] * oe, A[1] - q[1] * oe);
        }
        O.zoom(null, le);
      };
    });
  }
  function j(I, W, V) {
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
      var W = fn(this.that).datum();
      f.call(
        I,
        this.that,
        new sj(I, {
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
    var V = j(this, W).event(I), F = this.__zoom, R = Math.max(a[0], Math.min(a[1], F.k * Math.pow(2, i.apply(this, arguments)))), $ = Hn(I);
    if (V.wheel)
      (V.mouse[0][0] !== $[0] || V.mouse[0][1] !== $[1]) && (V.mouse[1] = F.invert(V.mouse[0] = $)), clearTimeout(V.wheel);
    else {
      if (F.k === R) return;
      V.mouse = [$, F.invert($)], Uc(this), V.start();
    }
    ma(I), V.wheel = setTimeout(O, b), V.zoom("mouse", r(E(M(F, R), V.mouse[0], V.mouse[1]), V.extent, c));
    function O() {
      V.wheel = null, V.end();
    }
  }
  function H(I, ...W) {
    if (y || !e.apply(this, arguments)) return;
    var V = I.currentTarget, F = j(this, W, !0).event(I), R = fn(I.view).on("mousemove.zoom", A, !0).on("mouseup.zoom", ee, !0), $ = Hn(I, V), O = I.clientX, T = I.clientY;
    hb(I.view), lp(I), F.mouse = [$, this.__zoom.invert($)], Uc(this), F.start();
    function A(ie) {
      if (ma(ie), !F.moved) {
        var te = ie.clientX - O, J = ie.clientY - T;
        F.moved = te * te + J * J > k;
      }
      F.event(ie).zoom("mouse", r(E(F.that.__zoom, F.mouse[0] = Hn(ie, V), F.mouse[1]), F.extent, c));
    }
    function ee(ie) {
      R.on("mousemove.zoom mouseup.zoom", null), mb(ie.view, F.moved), ma(ie), F.event(ie).end();
    }
  }
  function X(I, ...W) {
    if (e.apply(this, arguments)) {
      var V = this.__zoom, F = Hn(I.changedTouches ? I.changedTouches[0] : I, this), R = V.invert(F), $ = V.k * (I.shiftKey ? 0.5 : 2), O = r(E(M(V, $), F, R), t.apply(this, W), c);
      ma(I), u > 0 ? fn(this).transition().duration(u).call(D, O, F, I) : fn(this).call(C.transform, O, F, I);
    }
  }
  function U(I, ...W) {
    if (e.apply(this, arguments)) {
      var V = I.touches, F = V.length, R = j(this, W, I.changedTouches.length === F).event(I), $, O, T, A;
      for (lp(I), O = 0; O < F; ++O)
        T = V[O], A = Hn(T, this), A = [A, this.__zoom.invert(A), T.identifier], R.touch0 ? !R.touch1 && R.touch0[2] !== A[2] && (R.touch1 = A, R.taps = 0) : (R.touch0 = A, $ = !0, R.taps = 1 + !!h);
      h && (h = clearTimeout(h)), $ && (R.taps < 2 && (m = A[0], h = setTimeout(function() {
        h = null;
      }, v)), Uc(this), R.start());
    }
  }
  function Q(I, ...W) {
    if (this.__zooming) {
      var V = j(this, W).event(I), F = I.changedTouches, R = F.length, $, O, T, A;
      for (ma(I), $ = 0; $ < R; ++$)
        O = F[$], T = Hn(O, this), V.touch0 && V.touch0[2] === O.identifier ? V.touch0[0] = T : V.touch1 && V.touch1[2] === O.identifier && (V.touch1[0] = T);
      if (O = V.that.__zoom, V.touch1) {
        var ee = V.touch0[0], ie = V.touch0[1], te = V.touch1[0], J = V.touch1[1], le = (le = te[0] - ee[0]) * le + (le = te[1] - ee[1]) * le, q = (q = J[0] - ie[0]) * q + (q = J[1] - ie[1]) * q;
        O = M(O, Math.sqrt(le / q)), T = [(ee[0] + te[0]) / 2, (ee[1] + te[1]) / 2], A = [(ie[0] + J[0]) / 2, (ie[1] + J[1]) / 2];
      } else if (V.touch0) T = V.touch0[0], A = V.touch0[1];
      else return;
      V.zoom("touch", r(E(O, T, A), V.extent, c));
    }
  }
  function Y(I, ...W) {
    if (this.__zooming) {
      var V = j(this, W).event(I), F = I.changedTouches, R = F.length, $, O;
      for (lp(I), y && clearTimeout(y), y = setTimeout(function() {
        y = null;
      }, v), $ = 0; $ < R; ++$)
        O = F[$], V.touch0 && V.touch0[2] === O.identifier ? delete V.touch0 : V.touch1 && V.touch1[2] === O.identifier && delete V.touch1;
      if (V.touch1 && !V.touch0 && (V.touch0 = V.touch1, delete V.touch1), V.touch0) V.touch0[1] = this.__zoom.invert(V.touch0[0]);
      else if (V.end(), V.taps === 2 && (O = Hn(O, this), Math.hypot(m[0] - O[0], m[1] - O[1]) < _)) {
        var T = fn(this).on("dblclick.zoom");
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
    return arguments.length ? (_ = +I, C) : _;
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
}, Ra = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], Vb = ["Enter", " ", "Escape"], Bb = {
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
var ti;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(ti || (ti = {}));
var Ia;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(Ia || (Ia = {}));
const Wb = {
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
var vo;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(vo || (vo = {}));
var au;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(au || (au = {}));
var Re;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(Re || (Re = {}));
const ev = {
  [Re.Left]: Re.Right,
  [Re.Right]: Re.Left,
  [Re.Top]: Re.Bottom,
  [Re.Bottom]: Re.Top
}, Ub = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, fj = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Yh = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), Ua = (e, t = [0, 0]) => {
  const { width: r, height: i } = Kn(e), s = e.origin ?? t, a = r * s[0], c = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - c
  };
}, pj = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const c = typeof a == "string";
    let u = !t.nodeLookup && !c ? a : void 0;
    return t.nodeLookup && (u = c ? t.nodeLookup.get(a) : Yh(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, Mu(s, lu(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? Pu(i) : { x: 0, y: 0, width: 0, height: 0 };
}, Ya = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = Mu(r, lu(s)), i = !0);
  }), i ? Pu(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Gh = (e, t, [r, i, s] = [0, 0, 1], a = !1, c = !1) => {
  const u = (t.x - r) / s, p = (t.y - i) / s, f = t.width / s, h = t.height / s, m = [];
  for (const y of e.values()) {
    const { measured: v, selectable: b = !0, hidden: k = !1 } = y;
    if (c && !b || k)
      continue;
    const _ = v.width ?? y.width ?? y.initialWidth ?? 0, C = v.height ?? y.height ?? y.initialHeight ?? 0, { x: M, y: E } = y.internals.positionAbsolute, N = qb(u, p, f, h, M, E, _, C), D = _ * C, j = a && N > 0;
    (!y.internals.handleBounds || j || N >= D || y.dragging) && m.push(y);
  }
  return m;
}, hj = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function mj(e, t) {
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
async function gj({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, c) {
  if (e.size === 0)
    return !0;
  const u = mj(e, c), p = Ya(u), f = qh(p, t, r, (c == null ? void 0 : c.minZoom) ?? s, (c == null ? void 0 : c.maxZoom) ?? a, (c == null ? void 0 : c.padding) ?? 0.1);
  return await i.setViewport(f, {
    duration: c == null ? void 0 : c.duration,
    ease: c == null ? void 0 : c.ease,
    interpolate: c == null ? void 0 : c.interpolate
  }), !0;
}
function Yb({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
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
  else u && ai(c.extent) && (m = [
    [c.extent[0][0] + p, c.extent[0][1] + f],
    [c.extent[1][0] + p, c.extent[1][1] + f]
  ]);
  const y = ai(m) ? si(t, m, c.measured) : t;
  return (c.measured.width === void 0 || c.measured.height === void 0) && (a == null || a("015", Gn.error015())), {
    position: {
      x: y.x - p + (c.measured.width ?? 0) * h[0],
      y: y.y - f + (c.measured.height ?? 0) * h[1]
    },
    positionAbsolute: y
  };
}
async function yj({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((y) => y.id)), c = [];
  for (const y of r) {
    if (y.deletable === !1)
      continue;
    const v = a.has(y.id), b = !v && y.parentId && c.find((k) => k.id === y.parentId);
    (v || b) && c.push(y);
  }
  const u = new Set(t.map((y) => y.id)), p = i.filter((y) => y.deletable !== !1), h = hj(c, p);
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
const xs = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), si = (e = { x: 0, y: 0 }, t, r) => ({
  x: xs(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: xs(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function Gb(e, t, r) {
  const { width: i, height: s } = Kn(r), { x: a, y: c } = r.internals.positionAbsolute;
  return si(e, [
    [a, c],
    [a + i, c + s]
  ], t);
}
const tv = (e, t, r) => e < t ? xs(Math.abs(e - t), 1, t) / t : e > r ? -xs(Math.abs(e - r), 1, t) / t : 0, Xh = (e, t, r = 15, i = 40) => {
  const s = tv(e.x, i, t.width - i) * r, a = tv(e.y, i, t.height - i) * r;
  return [s, a];
}, Mu = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), Kp = ({ x: e, y: t, width: r, height: i }) => ({
  x: e,
  y: t,
  x2: e + r,
  y2: t + i
}), Pu = ({ x: e, y: t, x2: r, y2: i }) => ({
  x: e,
  y: t,
  width: r - e,
  height: i - t
}), Ta = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Yh(e) ? e.internals.positionAbsolute : Ua(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, lu = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Yh(e) ? e.internals.positionAbsolute : Ua(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, Xb = (e, t) => Pu(Mu(Kp(e), Kp(t))), qb = (e, t, r, i, s, a, c, u) => {
  const p = Math.max(0, Math.min(e + r, s + c) - Math.max(e, s)), f = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(p * f);
}, cu = (e, t) => qb(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), nv = (e) => Bn(e.width) && Bn(e.height) && Bn(e.x) && Bn(e.y), Bn = (e) => !isNaN(e) && isFinite(e), Kb = (e, t) => (r, i) => {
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
function vj(e, t, r) {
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
function xj(e, t, r, i, s, a) {
  const { x: c, y: u } = ws(e, [t, r, i]), { x: p, y: f } = ws({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), h = s - p, m = a - f;
  return {
    left: Math.floor(c),
    top: Math.floor(u),
    right: Math.floor(h),
    bottom: Math.floor(m)
  };
}
const qh = (e, t, r, i, s, a) => {
  const c = vj(a, t, r), u = (t - c.x) / e.width, p = (r - c.y) / e.height, f = Math.min(u, p), h = xs(f, i, s), m = e.x + e.width / 2, y = e.y + e.height / 2, v = t / 2 - m * h, b = r / 2 - y * h, k = xj(e, v, b, h, t, r), _ = {
    left: Math.min(k.left - c.left, 0),
    top: Math.min(k.top - c.top, 0),
    right: Math.min(k.right - c.right, 0),
    bottom: Math.min(k.bottom - c.bottom, 0)
  };
  return {
    x: v - _.left + _.right,
    y: b - _.top + _.bottom,
    zoom: h
  };
}, Da = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function ai(e) {
  return e != null && e !== "parent";
}
function Kn(e) {
  var t, r;
  return {
    width: ((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight ?? 0
  };
}
function Qb(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function Zb(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, c = i.get(r);
  if (c) {
    const u = c.origin || s;
    a.x += c.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += c.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function rv(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function wj() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function bj(e) {
  return { ...Bb, ...e || {} };
}
function Jb(e) {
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
const Kh = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), e2 = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, kj = ["INPUT", "SELECT", "TEXTAREA"];
function t2(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : kj.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const n2 = (e) => "clientX" in e, Wn = (e, t) => {
  var a, c;
  const r = n2(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (c = e.touches) == null ? void 0 : c[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, ov = (e, t, r, i, s) => {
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
      ...Kh(c)
    };
  });
};
function r2({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: c, targetControlY: u }) {
  const p = e * 0.125 + s * 0.375 + c * 0.375 + r * 0.125, f = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, h = Math.abs(p - e), m = Math.abs(f - t);
  return [p, f, h, m];
}
function Sc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function iv({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case Re.Left:
      return [t - Sc(t - i, a), r];
    case Re.Right:
      return [t + Sc(i - t, a), r];
    case Re.Top:
      return [t, r - Sc(r - s, a)];
    case Re.Bottom:
      return [t, r + Sc(s - r, a)];
  }
}
function Qh({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top, curvature: c = 0.25 }) {
  const [u, p] = iv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c
  }), [f, h] = iv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c
  }), [m, y, v, b] = r2({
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
function o2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, c = Math.abs(i - t) / 2, u = i < t ? i + c : i - c;
  return [a, u, s, c];
}
function _j({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const c = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return c + u;
}
function Sj({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
  const a = Mu(lu(e), lu(t));
  a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1);
  const c = {
    x: -s[0] / s[2],
    y: -s[1] / s[2],
    width: r / s[2],
    height: i / s[2]
  };
  return cu(c, Pu(a)) > 0;
}
const Cj = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, Ej = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), Nj = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", Gn.error006()), t;
  const i = r.getEdgeId || Cj;
  let s;
  return Ub(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, Ej(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function i2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, c, u] = o2({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, c, u];
}
const sv = {
  [Re.Left]: { x: -1, y: 0 },
  [Re.Right]: { x: 1, y: 0 },
  [Re.Top]: { x: 0, y: -1 },
  [Re.Bottom]: { x: 0, y: 1 }
}, Mj = ({ source: e, sourcePosition: t = Re.Bottom, target: r }) => t === Re.Left || t === Re.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, av = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), Pj = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function jj({ source: e, sourcePosition: t = Re.Bottom, target: r, targetPosition: i = Re.Top, center: s, offset: a, stepPosition: c }) {
  const u = sv[t], p = sv[i], f = { x: e.x + u.x * a, y: e.y + u.y * a }, h = { x: r.x + p.x * a, y: r.y + p.y * a }, m = Mj({
    source: f,
    sourcePosition: t,
    target: h
  }), y = m.x !== 0 ? "x" : "y", v = m[y];
  let b = [], k, _;
  const C = { x: 0, y: 0 }, M = { x: 0, y: 0 }, [, , E, N] = o2({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[y] * p[y] === -1) {
    y === "x" ? (k = s.x ?? f.x + (h.x - f.x) * c, _ = s.y ?? (f.y + h.y) / 2) : (k = s.x ?? (f.x + h.x) / 2, _ = s.y ?? f.y + (h.y - f.y) * c);
    const L = [
      { x: k, y: f.y },
      { x: k, y: h.y }
    ], H = [
      { x: f.x, y: _ },
      { x: h.x, y: _ }
    ];
    u[y] === v ? b = y === "x" ? L : H : b = y === "x" ? H : L;
  } else {
    const L = [{ x: f.x, y: h.y }], H = [{ x: h.x, y: f.y }];
    if (y === "x" ? b = u.x === v ? H : L : b = u.y === v ? L : H, t === i) {
      const I = Math.abs(e[y] - r[y]);
      if (I <= a) {
        const W = Math.min(a - 1, a - I);
        u[y] === v ? C[y] = (f[y] > e[y] ? -1 : 1) * W : M[y] = (h[y] > r[y] ? -1 : 1) * W;
      }
    }
    if (t !== i) {
      const I = y === "x" ? "y" : "x", W = u[y] === p[I], V = f[I] > h[I], F = f[I] < h[I];
      (u[y] === 1 && (!W && V || W && F) || u[y] !== 1 && (!W && F || W && V)) && (b = y === "x" ? L : H);
    }
    const X = { x: f.x + C.x, y: f.y + C.y }, U = { x: h.x + M.x, y: h.y + M.y }, Q = Math.max(Math.abs(X.x - b[0].x), Math.abs(U.x - b[0].x)), Y = Math.max(Math.abs(X.y - b[0].y), Math.abs(U.y - b[0].y));
    Q >= Y ? (k = (X.x + U.x) / 2, _ = b[0].y) : (k = b[0].x, _ = (X.y + U.y) / 2);
  }
  const D = { x: f.x + C.x, y: f.y + C.y }, j = { x: h.x + M.x, y: h.y + M.y }, z = [];
  for (const L of [e, D, ...b, j, r]) {
    const [H, X] = z.slice(-2);
    X && Pj(H, X, L) && z.pop(), z.push(L);
  }
  return [z, k, _, E, N];
}
function Rj(e, t, r, i) {
  const s = Math.min(av(e, t) / 2, av(t, r) / 2, i), { x: a, y: c } = t;
  if (e.x === a && a === r.x || e.y === c && c === r.y)
    return `L${a} ${c}`;
  if (e.y === c) {
    const f = e.x < r.x ? -1 : 1, h = e.y < r.y ? 1 : -1;
    return `L ${a + s * f},${c}Q ${a},${c} ${a},${c + s * h}`;
  }
  const u = e.x < r.x ? 1 : -1, p = e.y < r.y ? -1 : 1;
  return `L ${a},${c + s * p}Q ${a},${c} ${a + s * u},${c}`;
}
function Qp({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top, borderRadius: c = 5, centerX: u, centerY: p, offset: f = 20, stepPosition: h = 0.5 }) {
  const [m, y, v, b, k] = jj({
    source: { x: e, y: t },
    sourcePosition: r,
    target: { x: i, y: s },
    targetPosition: a,
    center: { x: u, y: p },
    offset: f,
    stepPosition: h
  });
  let _ = `M${m[0].x} ${m[0].y}`;
  for (let C = 1; C < m.length - 1; C++)
    _ += Rj(m[C - 1], m[C], m[C + 1], c);
  return _ += `L${m[m.length - 1].x} ${m[m.length - 1].y}`, [_, y, v, b, k];
}
function lv(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function Ij(e) {
  var m;
  const { sourceNode: t, targetNode: r } = e;
  if (!lv(t) || !lv(r))
    return null;
  const i = t.internals.handleBounds || cv(t.handles), s = r.internals.handleBounds || cv(r.handles), a = uv((i == null ? void 0 : i.source) ?? [], e.sourceHandle), c = uv(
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
  const u = (a == null ? void 0 : a.position) || Re.Bottom, p = (c == null ? void 0 : c.position) || Re.Top, f = li(t, a, u), h = li(r, c, p);
  return {
    sourceX: f.x,
    sourceY: f.y,
    targetX: h.x,
    targetY: h.y,
    sourcePosition: u,
    targetPosition: p
  };
}
function cv(e) {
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
function li(e, t, r = Re.Left, i = !1) {
  const s = ((t == null ? void 0 : t.x) ?? 0) + e.internals.positionAbsolute.x, a = ((t == null ? void 0 : t.y) ?? 0) + e.internals.positionAbsolute.y, { width: c, height: u } = t ?? Kn(e);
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
function uv(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function Zp(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function Tj(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((c, u) => ([u.markerStart || i, u.markerEnd || s].forEach((p) => {
    if (p && typeof p == "object") {
      const f = Zp(p, t);
      a.has(f) || (c.push({ id: f, color: p.color || r, ...p }), a.add(f));
    }
  }), c), []).sort((c, u) => c.id.localeCompare(u.id));
}
const s2 = 1e3, Dj = 10, Zh = {
  nodeOrigin: [0, 0],
  nodeExtent: Ra,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, Aj = {
  ...Zh,
  checkEquality: !0
};
function Jh(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function zj(e, t, r) {
  const i = Jh(Zh, r);
  for (const s of e.values())
    if (s.parentId)
      tm(s, e, t, i);
    else {
      const a = Ua(s, i.nodeOrigin), c = ai(s.extent) ? s.extent : i.nodeExtent, u = si(a, c, Kn(s));
      s.internals.positionAbsolute = u;
    }
}
function Oj(e, t) {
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
function em(e) {
  return e === "manual";
}
function Jp(e, t, r, i = {}) {
  var h, m;
  const s = Jh(Aj, i), a = { i: 0 }, c = new Map(t), u = s != null && s.elevateNodesOnSelect && !em(s.zIndexMode) ? s2 : 0;
  let p = e.length > 0, f = !1;
  t.clear(), r.clear();
  for (const y of e) {
    let v = c.get(y.id);
    if (s.checkEquality && y === (v == null ? void 0 : v.internals.userNode))
      t.set(y.id, v);
    else {
      const b = Ua(y, s.nodeOrigin), k = ai(y.extent) ? y.extent : s.nodeExtent, _ = si(b, k, Kn(y));
      v = {
        ...s.defaults,
        ...y,
        measured: {
          width: (h = y.measured) == null ? void 0 : h.width,
          height: (m = y.measured) == null ? void 0 : m.height
        },
        internals: {
          positionAbsolute: _,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: Oj(y, v),
          z: a2(y, u, s.zIndexMode),
          userNode: y
        }
      }, t.set(y.id, v);
    }
    (v.measured === void 0 || v.measured.width === void 0 || v.measured.height === void 0) && !v.hidden && (p = !1), y.parentId && tm(v, t, r, i, a), f || (f = y.selected ?? !1);
  }
  return { nodesInitialized: p, hasSelectedNodes: f };
}
function Lj(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function tm(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: c, nodeExtent: u, zIndexMode: p } = Jh(Zh, i), f = e.parentId, h = t.get(f);
  if (!h) {
    console.warn(`Parent node ${f} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  Lj(e, r), s && !h.parentId && h.internals.rootParentIndex === void 0 && p === "auto" && (h.internals.rootParentIndex = ++s.i, h.internals.z = h.internals.z + s.i * Dj), s && h.internals.rootParentIndex !== void 0 && (s.i = h.internals.rootParentIndex);
  const m = a && !em(p) ? s2 : 0, { x: y, y: v, z: b } = $j(e, h, c, u, m, p), { positionAbsolute: k } = e.internals, _ = y !== k.x || v !== k.y;
  (_ || b !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: _ ? { x: y, y: v } : k,
      z: b
    }
  });
}
function a2(e, t, r) {
  const i = Bn(e.zIndex) ? e.zIndex : 0;
  return em(r) ? i : i + (e.selected ? t : 0);
}
function $j(e, t, r, i, s, a) {
  const { x: c, y: u } = t.internals.positionAbsolute, p = Kn(e), f = Ua(e, r), h = ai(e.extent) ? si(f, e.extent, p) : f;
  let m = si({ x: c + h.x, y: u + h.y }, i, p);
  e.extent === "parent" && (m = Gb(m, p, t));
  const y = a2(e, s, a), v = t.internals.z ?? 0;
  return {
    x: m.x,
    y: m.y,
    z: v >= y ? v + 1 : y
  };
}
function nm(e, t, r, i = [0, 0]) {
  var c;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const p = t.get(u.parentId);
    if (!p)
      continue;
    const f = ((c = a.get(u.parentId)) == null ? void 0 : c.expandedRect) ?? Ta(p), h = Xb(f, u.rect);
    a.set(u.parentId, { expandedRect: h, parent: p });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: p }, f) => {
    var E;
    const h = p.internals.positionAbsolute, m = Kn(p), y = p.origin ?? i, v = u.x < h.x ? Math.round(Math.abs(h.x - u.x)) : 0, b = u.y < h.y ? Math.round(Math.abs(h.y - u.y)) : 0, k = Math.max(m.width, Math.round(u.width)), _ = Math.max(m.height, Math.round(u.height)), C = (k - m.width) * y[0], M = (_ - m.height) * y[1];
    (v > 0 || b > 0 || C || M) && (s.push({
      id: f,
      type: "position",
      position: {
        x: p.position.x - v + C,
        y: p.position.y - b + M
      }
    }), (E = r.get(f)) == null || E.forEach((N) => {
      e.some((D) => D.id === N.id) || s.push({
        id: N.id,
        type: "position",
        position: {
          x: N.position.x + v,
          y: N.position.y + b
        }
      });
    })), (m.width < u.width || m.height < u.height || v || b) && s.push({
      id: f,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: k + (v ? y[0] * v - C : 0),
        height: _ + (b ? y[1] * b - M : 0)
      }
    });
  }), s;
}
function Fj(e, t, r, i, s, a, c) {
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
    const k = Kh(v.nodeElement), _ = b.measured.width !== k.width || b.measured.height !== k.height;
    if (!!(k.width && k.height && (_ || !b.internals.handleBounds || v.force))) {
      const M = v.nodeElement.getBoundingClientRect(), E = ai(b.extent) ? b.extent : a;
      let { positionAbsolute: N } = b.internals;
      if (b.parentId && b.extent === "parent") {
        const j = t.get(b.parentId);
        j && (N = Gb(N, k, j));
      } else E && (N = si(N, E, k));
      const D = {
        ...b,
        measured: k,
        internals: {
          ...b.internals,
          positionAbsolute: N,
          handleBounds: {
            source: ov("source", v.nodeElement, M, m, b.id),
            target: ov("target", v.nodeElement, M, m, b.id)
          }
        }
      };
      t.set(b.id, D), b.parentId && tm(D, t, r, { nodeOrigin: s, zIndexMode: c }), p = !0, _ && (f.push({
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
    const v = nm(y, t, r, s);
    f.push(...v);
  }
  return { changes: f, updatedInternals: p };
}
async function Hj({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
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
function dv(e, t, r, i, s, a) {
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
function l2(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: c = null, targetHandle: u = null } = i, p = { edgeId: i.id, source: s, target: a, sourceHandle: c, targetHandle: u }, f = `${s}-${c}--${a}-${u}`, h = `${a}-${u}--${s}-${c}`;
    dv("source", p, h, e, s, c), dv("target", p, f, e, a, u), t.set(i.id, i);
  }
}
function c2(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : c2(r, t) : !1;
}
function fv(e, t, r) {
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
function Vj(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [c, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !c2(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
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
function cp({ nodeId: e, dragItems: t, nodeLookup: r, dragging: i = !0 }) {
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
function Bj({ dragItems: e, snapGrid: t, x: r, y: i }) {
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
function Wj({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, c = 0, u = /* @__PURE__ */ new Map(), p = !1, f = { x: 0, y: 0 }, h = null, m = !1, y = null, v = !1, b = !1, k = null;
  function _({ noDragClassName: M, handleSelector: E, domNode: N, isSelectable: D, nodeId: j, nodeClickDistance: z = 0 }) {
    y = fn(N);
    function L({ x: Q, y: Y }) {
      const { nodeLookup: I, nodeExtent: W, snapGrid: V, snapToGrid: F, nodeOrigin: R, onNodeDrag: $, onSelectionDrag: O, onError: T, updateNodePositions: A } = t();
      a = { x: Q, y: Y };
      let ee = !1;
      const ie = u.size > 1, te = ie && W ? Kp(Ya(u)) : null, J = ie && F ? Bj({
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
          const { positionAbsolute: ce } = q.internals, se = ce.x - te.x + W[0][0], xe = ce.x + q.measured.width - te.x2 + W[1][0], Ee = ce.y - te.y + W[0][1], Ie = ce.y + q.measured.height - te.y2 + W[1][1];
          K = [
            [se, Ee],
            [xe, Ie]
          ];
        }
        const { position: de, positionAbsolute: ue } = Yb({
          nodeId: le,
          nextPosition: oe,
          nodeLookup: I,
          nodeExtent: K || W,
          nodeOrigin: R,
          onError: T
        });
        ee = ee || q.position.x !== de.x || q.position.y !== de.y, q.position = de, q.internals.positionAbsolute = ue;
      }
      if (b = b || ee, !!ee && (A(u, !0), k && (i || $ || !j && O))) {
        const [le, q] = cp({
          nodeId: j,
          dragItems: u,
          nodeLookup: I
        });
        i == null || i(k, u, le, q), $ == null || $(k, le, q), j || O == null || O(k, q);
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
      const [V, F] = Xh(f, h, I);
      (V !== 0 || F !== 0) && (a.x = (a.x ?? 0) - V / Q[2], a.y = (a.y ?? 0) - F / Q[2], await Y({ x: V, y: F }) && L(a)), c = requestAnimationFrame(H);
    }
    function X(Q) {
      var te, J;
      const { nodeLookup: Y, multiSelectionActive: I, nodesDraggable: W, transform: V, snapGrid: F, snapToGrid: R, selectNodesOnDrag: $, onNodeDragStart: O, onSelectionDragStart: T, unselectNodesAndEdges: A } = t();
      m = !0;
      const ee = !!j && !I && !((te = Y.get(j)) != null && te.selected);
      (!$ || !D) && !I && j && ((J = Y.get(j)) != null && J.selected || A()), D && $ && j && (e == null || e(j));
      const ie = Sa(Q.sourceEvent, { transform: V, snapGrid: F, snapToGrid: R, containerBounds: h });
      if (a = ie, u = Vj(Y, W, ie, j, ee), u.size > 0 && (r || O || !j && T)) {
        const [le, q] = cp({
          nodeId: j,
          dragItems: u,
          nodeLookup: Y
        });
        r == null || r(Q.sourceEvent, u, le, q), O == null || O(Q.sourceEvent, le, q), j || T == null || T(Q.sourceEvent, q);
      }
    }
    const U = gb().clickDistance(z).on("start", (Q) => {
      const { domNode: Y, nodeDragThreshold: I, transform: W, snapGrid: V, snapToGrid: F } = t();
      h = (Y == null ? void 0 : Y.getBoundingClientRect()) || null, v = !1, b = !1, k = Q.sourceEvent, I === 0 && X(Q), a = Sa(Q.sourceEvent, { transform: W, snapGrid: V, snapToGrid: F, containerBounds: h }), f = Wn(Q.sourceEvent, h);
    }).on("drag", (Q) => {
      const { autoPanOnNodeDrag: Y, transform: I, snapGrid: W, snapToGrid: V, nodeDragThreshold: F, nodeLookup: R } = t(), $ = Sa(Q.sourceEvent, { transform: I, snapGrid: W, snapToGrid: V, containerBounds: h });
      if (k = Q.sourceEvent, (Q.sourceEvent.type === "touchmove" && Q.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      j && !R.has(j)) && (v = !0), !v) {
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
        if (b && (I(u, !1), b = !1), s || W || !j && V) {
          const [F, R] = cp({
            nodeId: j,
            dragItems: u,
            nodeLookup: Y,
            dragging: !1
          });
          s == null || s(Q.sourceEvent, u, F, R), W == null || W(Q.sourceEvent, F, R), j || V == null || V(Q.sourceEvent, R);
        }
      }
    }).filter((Q) => {
      const Y = Q.target;
      return !Q.button && (!M || !fv(Y, `.${M}`, N)) && (!E || fv(Y, E, N));
    });
    y.call(U);
  }
  function C() {
    y == null || y.on(".drag", null);
  }
  return {
    update: _,
    destroy: C
  };
}
function Uj(e, t, r) {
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
const Yj = 250;
function Gj(e, t, r, i) {
  var u, p;
  let s = [], a = 1 / 0;
  const c = Uj(e, r, t + Yj);
  for (const f of c) {
    const h = [...((u = f.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((p = f.internals.handleBounds) == null ? void 0 : p.target) ?? []];
    for (const m of h) {
      if (i.nodeId === m.nodeId && i.type === m.type && i.id === m.id)
        continue;
      const { x: y, y: v } = li(f, m, m.position, !0), b = Math.sqrt(Math.pow(y - e.x, 2) + Math.pow(v - e.y, 2));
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
function u2(e, t, r, i, s, a = !1) {
  var f, h, m;
  const c = i.get(e);
  if (!c)
    return null;
  const u = s === "strict" ? (f = c.internals.handleBounds) == null ? void 0 : f[t] : [...((h = c.internals.handleBounds) == null ? void 0 : h.source) ?? [], ...((m = c.internals.handleBounds) == null ? void 0 : m.target) ?? []], p = (r ? u == null ? void 0 : u.find((y) => y.id === r) : u == null ? void 0 : u[0]) ?? null;
  return p && a ? { ...p, ...li(c, p, p.position, !0) } : p;
}
function d2(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function Xj(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const f2 = () => !0;
function qj(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: c, domNode: u, nodeLookup: p, lib: f, autoPanOnConnect: h, flowId: m, panBy: y, cancelConnection: v, onConnectStart: b, onConnect: k, onConnectEnd: _, isValidConnection: C = f2, onReconnectEnd: M, updateConnection: E, getTransform: N, getFromHandle: D, autoPanSpeed: j, dragThreshold: z = 1, handleDomNode: L }) {
  const H = e2(e.target);
  let X = 0, U;
  const { x: Q, y: Y } = Wn(e), I = d2(a, L), W = u == null ? void 0 : u.getBoundingClientRect();
  let V = !1;
  if (!W || !I)
    return;
  const F = u2(s, I, i, p, t);
  if (!F)
    return;
  let R = Wn(e, W), $ = !1, O = null, T = !1, A = null;
  function ee() {
    if (!h || !W)
      return;
    const [de, ue] = Xh(R, W, j);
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
    from: li(te, ie, Re.Left, !0),
    fromHandle: ie,
    fromPosition: ie.position,
    fromNode: te,
    to: R,
    toHandle: null,
    toPosition: ev[ie.position],
    toNode: null,
    pointer: R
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
    const ue = N();
    R = Wn(de, W), U = Gj(Xa(R, ue, !1, [1, 1]), r, p, ie), $ || (ee(), $ = !0);
    const ce = p2(de, {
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
    A = ce.handleDomNode, O = ce.connection, T = Xj(!!U, ce.isValid);
    const se = p.get(s), xe = se ? li(se, ie, Re.Left, !0) : le.from, Ee = {
      ...le,
      from: xe,
      isValid: T,
      to: ce.toHandle && T ? ws({ x: ce.toHandle.x, y: ce.toHandle.y }, ue) : R,
      toHandle: ce.toHandle,
      toPosition: T && ce.toHandle ? ce.toHandle.position : ev[ie.position],
      toNode: ce.toHandle ? p.get(ce.toHandle.nodeId) : null,
      pointer: R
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
        _ == null || _(de, se), a && (M == null || M(de, se));
      }
      v(), cancelAnimationFrame(X), $ = !1, T = !1, O = null, A = null, H.removeEventListener("mousemove", oe), H.removeEventListener("mouseup", K), H.removeEventListener("touchmove", oe), H.removeEventListener("touchend", K);
    }
  }
  H.addEventListener("mousemove", oe), H.addEventListener("mouseup", K), H.addEventListener("touchmove", oe), H.addEventListener("touchend", K);
}
function p2(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: c, lib: u, flowId: p, isValidConnection: f = f2, nodeLookup: h }) {
  const m = a === "target", y = t ? c.querySelector(`.${u}-flow__handle[data-id="${p}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x: v, y: b } = Wn(e), k = c.elementFromPoint(v, b), _ = k != null && k.classList.contains(`${u}-flow__handle`) ? k : y, C = {
    handleDomNode: _,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (_) {
    const M = d2(void 0, _), E = _.getAttribute("data-nodeid"), N = _.getAttribute("data-handleid"), D = _.classList.contains("connectable"), j = _.classList.contains("connectableend");
    if (!E || !M)
      return C;
    const z = {
      source: m ? E : i,
      sourceHandle: m ? N : s,
      target: m ? i : E,
      targetHandle: m ? s : N
    };
    C.connection = z;
    const H = D && j && (r === vs.Strict ? m && M === "source" || !m && M === "target" : E !== i || N !== s);
    C.isValid = H && f(z), C.toHandle = u2(E, M, N, h, r, !0);
  }
  return C;
}
const eh = {
  onPointerDown: qj,
  isValid: p2
};
function Kj({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = fn(e);
  function a({ translateExtent: u, width: p, height: f, zoomStep: h = 1, pannable: m = !0, zoomable: y = !0, inversePan: v = !1 }) {
    const b = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const N = r(), D = E.sourceEvent.ctrlKey && Da() ? 10 : 1, j = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * h, z = N[2] * Math.pow(2, j * D);
      t.scaleTo(z);
    };
    let k = [0, 0];
    const _ = (E) => {
      (E.sourceEvent.type === "mousedown" || E.sourceEvent.type === "touchstart") && (k = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ]);
    }, C = (E) => {
      const N = r();
      if (E.sourceEvent.type !== "mousemove" && E.sourceEvent.type !== "touchmove" || !t)
        return;
      const D = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ], j = [D[0] - k[0], D[1] - k[1]];
      k = D;
      const z = i() * Math.max(N[2], Math.log(N[2])) * (v ? -1 : 1), L = {
        x: N[0] - j[0] * z,
        y: N[1] - j[1] * z
      }, H = [
        [0, 0],
        [p, f]
      ];
      t.setViewportConstrained({
        x: L.x,
        y: L.y,
        zoom: N[2]
      }, H, u);
    }, M = Hb().on("start", _).on("zoom", m ? C : null).on("zoom.wheel", y ? b : null);
    s.call(M, {});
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
const ju = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), up = ({ x: e, y: t, zoom: r }) => Nu.translate(e, t).scale(r), yo = (e, t) => e.target.closest(`.${t}`), h2 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), Qj = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, dp = (e, t = 0, r = Qj, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, m2 = (e) => {
  const t = e.ctrlKey && Da() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function Zj({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: c, onPanZoomStart: u, onPanZoom: p, onPanZoomEnd: f }) {
  return (h) => {
    if (yo(h, t))
      return h.ctrlKey && h.preventDefault(), !1;
    h.preventDefault(), h.stopImmediatePropagation();
    const m = r.property("__zoom").k || 1;
    if (h.ctrlKey && c) {
      const _ = Hn(h), C = m2(h), M = m * Math.pow(2, C);
      i.scaleTo(r, M, _, h);
      return;
    }
    const y = h.deltaMode === 1 ? 20 : 1;
    let v = s === ti.Vertical ? 0 : h.deltaX * y, b = s === ti.Horizontal ? 0 : h.deltaY * y;
    !Da() && h.shiftKey && s !== ti.Vertical && (v = h.deltaY * y, b = 0), i.translateBy(
      r,
      -(v / m) * a,
      -(b / m) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const k = ju(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? p == null || p(h, k) : (e.isPanScrolling = !0, u == null || u(h, k)), e.panScrollTimeout = setTimeout(() => {
      f == null || f(h, k), e.isPanScrolling = !1;
    }, 150);
  };
}
function Jj({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", c = !t && a && !i.ctrlKey, u = yo(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), c || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function eR({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, c, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = ju(i.transform);
    e.mouseButton = ((c = i.sourceEvent) == null ? void 0 : c.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function tR({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var c, u;
    e.usedRightMouseButton = !!(r && h2(t, e.mouseButton ?? 0)), (c = a.sourceEvent) != null && c.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, ju(a.transform)));
  };
}
function nR({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (c) => {
    var u;
    if (!((u = c.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && h2(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && c.sourceEvent && a(c.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
      const p = ju(c.transform);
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
function rR({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: c, userSelectionActive: u, noWheelClassName: p, noPanClassName: f, lib: h, connectionInProgress: m }) {
  return (y) => {
    var C;
    const v = t || r, b = i && y.ctrlKey, k = y.type === "wheel";
    if (y.button === 1 && y.type === "mousedown" && (yo(y, `${h}-flow__node`) || yo(y, `${h}-flow__edge`) || yo(y, `${h}-flow__selection`) || yo(y, `${h}-flow__nodesselection`)))
      return !0;
    if (!s && !v && !a && !c && !i || u || m && !k || yo(y, p) && k || yo(y, f) && (!k || a && k && !t) || !i && y.ctrlKey && k)
      return !1;
    if (!i && y.type === "touchstart" && ((C = y.touches) == null ? void 0 : C.length) > 1)
      return y.preventDefault(), !1;
    if (!v && !a && !b && k || !s && (y.type === "mousedown" || y.type === "touchstart") || Array.isArray(s) && !s.includes(y.button) && y.type === "mousedown")
      return !1;
    const _ = Array.isArray(s) && s.includes(y.button) || !y.button || y.button <= 1;
    return (!y.ctrlKey || k || e) && _;
  };
}
function oR({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: c, onPanZoomEnd: u, onDraggingChange: p }) {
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
  const v = Hb().extent(() => m).scaleExtent([t, r]).translateExtent(i), b = fn(e).call(v);
  N({
    x: s.x,
    y: s.y,
    zoom: xs(s.zoom, t, r)
  }, [
    [0, 0],
    [h.width, h.height]
  ], i);
  const k = b.on("wheel.zoom"), _ = b.on("dblclick.zoom");
  v.wheelDelta(m2);
  async function C(Y, I) {
    return b ? new Promise((W) => {
      v == null || v.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? _a : Vc).transform(dp(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  function M({ noWheelClassName: Y, noPanClassName: I, onPaneContextMenu: W, userSelectionActive: V, panOnScroll: F, panOnDrag: R, panOnScrollMode: $, panOnScrollSpeed: O, preventScrolling: T, zoomOnPinch: A, zoomOnScroll: ee, zoomOnDoubleClick: ie, panActivationKeyPressed: te = !1, zoomActivationKeyPressed: J, lib: le, onTransformChange: q, connectionInProgress: oe, paneClickDistance: K, selectionOnDrag: de }) {
    V && !f.isZoomingOrPanning && v.on("zoom", null);
    const ue = F && !J && !V;
    v.clickDistance(de ? 1 / 0 : !Bn(K) || K < 0 ? 0 : K);
    const ce = ue ? Zj({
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
    }) : Jj({
      noWheelClassName: Y,
      preventScrolling: T,
      d3ZoomHandler: k
    });
    b.on("wheel.zoom", ce, { passive: !1 });
    const se = eR({
      zoomPanValues: f,
      onDraggingChange: p,
      onPanZoomStart: c
    });
    v.on("start", se);
    const xe = tR({
      zoomPanValues: f,
      panOnDrag: R,
      onPaneContextMenu: !!W,
      onPanZoom: a,
      onTransformChange: q
    });
    v.on("zoom", xe);
    const Ee = nR({
      zoomPanValues: f,
      panOnDrag: R,
      panOnScroll: F,
      onPaneContextMenu: W,
      onPanZoomEnd: u,
      onDraggingChange: p
    });
    v.on("end", Ee);
    const Ie = rR({
      panActivationKeyPressed: te,
      zoomActivationKeyPressed: J,
      panOnDrag: R,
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
    v.filter(Ie), ie ? b.on("dblclick.zoom", _) : b.on("dblclick.zoom", null);
  }
  function E() {
    v.on("zoom", null), y == null || y.disconnect();
  }
  async function N(Y, I, W) {
    const V = up(Y), F = v == null ? void 0 : v.constrain()(V, I, W);
    return F && await C(F), F;
  }
  async function D(Y, I) {
    const W = up(Y);
    return await C(W, I), W;
  }
  function j(Y) {
    if (b) {
      const I = up(Y), W = b.property("__zoom");
      (W.k !== Y.zoom || W.x !== Y.x || W.y !== Y.y) && (v == null || v.transform(b, I, null, { sync: !0 }));
    }
  }
  function z() {
    const Y = b ? Fb(b.node()) : { x: 0, y: 0, k: 1 };
    return { x: Y.x, y: Y.y, zoom: Y.k };
  }
  async function L(Y, I) {
    return b ? new Promise((W) => {
      v == null || v.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? _a : Vc).scaleTo(dp(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  async function H(Y, I) {
    return b ? new Promise((W) => {
      v == null || v.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? _a : Vc).scaleBy(dp(b, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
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
    update: M,
    destroy: E,
    setViewport: D,
    setViewportConstrained: N,
    getViewport: z,
    scaleTo: L,
    scaleBy: H,
    setScaleExtent: X,
    setTranslateExtent: U,
    syncViewport: j,
    setClickDistance: Q
  };
}
var ci;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(ci || (ci = {}));
const iR = ["top-left", "top-right", "bottom-left", "bottom-right"], sR = ["top", "right", "bottom", "left"];
function aR({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const c = e - t, u = r - i, p = [c > 0 ? 1 : c < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return c && s && (p[0] = p[0] * -1), u && a && (p[1] = p[1] * -1), p;
}
function pv(e) {
  const t = e.includes("right") || e.includes("left"), r = e.includes("bottom") || e.includes("top"), i = e.includes("left"), s = e.includes("top");
  return {
    isHorizontal: t,
    isVertical: r,
    affectsX: i,
    affectsY: s
  };
}
function ho(e, t) {
  return Math.max(0, t - e);
}
function mo(e, t) {
  return Math.max(0, e - t);
}
function Cc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function hv(e, t) {
  return e ? !t : t;
}
function lR(e, t, r, i, s, a, c, u) {
  let { affectsX: p, affectsY: f } = t;
  const { isHorizontal: h, isVertical: m } = t, y = h && m, { xSnapped: v, ySnapped: b } = r, { minWidth: k, maxWidth: _, minHeight: C, maxHeight: M } = i, { x: E, y: N, width: D, height: j, aspectRatio: z } = e;
  let L = Math.floor(h ? v - e.pointerX : 0), H = Math.floor(m ? b - e.pointerY : 0);
  const X = D + (p ? -L : L), U = j + (f ? -H : H), Q = -a[0] * D, Y = -a[1] * j;
  let I = Cc(X, k, _), W = Cc(U, C, M);
  if (c) {
    let R = 0, $ = 0;
    p && L < 0 ? R = ho(E + L + Q, c[0][0]) : !p && L > 0 && (R = mo(E + X + Q, c[1][0])), f && H < 0 ? $ = ho(N + H + Y, c[0][1]) : !f && H > 0 && ($ = mo(N + U + Y, c[1][1])), I = Math.max(I, R), W = Math.max(W, $);
  }
  if (u) {
    let R = 0, $ = 0;
    p && L > 0 ? R = mo(E + L, u[0][0]) : !p && L < 0 && (R = ho(E + X, u[1][0])), f && H > 0 ? $ = mo(N + H, u[0][1]) : !f && H < 0 && ($ = ho(N + U, u[1][1])), I = Math.max(I, R), W = Math.max(W, $);
  }
  if (s) {
    if (h) {
      const R = Cc(X / z, C, M) * z;
      if (I = Math.max(I, R), c) {
        let $ = 0;
        !p && !f || p && !f && y ? $ = mo(N + Y + X / z, c[1][1]) * z : $ = ho(N + Y + (p ? L : -L) / z, c[0][1]) * z, I = Math.max(I, $);
      }
      if (u) {
        let $ = 0;
        !p && !f || p && !f && y ? $ = ho(N + X / z, u[1][1]) * z : $ = mo(N + (p ? L : -L) / z, u[0][1]) * z, I = Math.max(I, $);
      }
    }
    if (m) {
      const R = Cc(U * z, k, _) / z;
      if (W = Math.max(W, R), c) {
        let $ = 0;
        !p && !f || f && !p && y ? $ = mo(E + U * z + Q, c[1][0]) / z : $ = ho(E + (f ? H : -H) * z + Q, c[0][0]) / z, W = Math.max(W, $);
      }
      if (u) {
        let $ = 0;
        !p && !f || f && !p && y ? $ = ho(E + U * z, u[1][0]) / z : $ = mo(E + (f ? H : -H) * z, u[0][0]) / z, W = Math.max(W, $);
      }
    }
  }
  H = H + (H < 0 ? W : -W), L = L + (L < 0 ? I : -I), s && (y ? X > U * z ? H = (hv(p, f) ? -L : L) / z : L = (hv(p, f) ? -H : H) * z : h ? (H = L / z, f = p) : (L = H * z, p = f));
  const V = p ? E + L : E, F = f ? N + H : N;
  return {
    width: D + (p ? -L : L),
    height: j + (f ? -H : H),
    x: a[0] * L * (p ? -1 : 1) + V,
    y: a[1] * H * (f ? -1 : 1) + F
  };
}
const g2 = { width: 0, height: 0, x: 0, y: 0 }, cR = {
  ...g2,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function uR(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, c = e.measured.height ?? 0, u = r[0] * a, p = r[1] * c;
  return [
    [i - u, s - p],
    [i + a - u, s + c - p]
  ];
}
function dR({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = fn(e);
  let c = {
    controlDirection: pv("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: f, boundaries: h, keepAspectRatio: m, resizeDirection: y, onResizeStart: v, onResize: b, onResizeEnd: k, shouldResize: _ }) {
    let C = { ...g2 }, M = { ...cR };
    c = {
      boundaries: h,
      resizeDirection: y,
      keepAspectRatio: m,
      controlDirection: pv(f)
    };
    let E, N = null, D = [], j, z, L;
    const H = gb().on("start", (X) => {
      const { nodeLookup: U, transform: Q, snapGrid: Y, snapToGrid: I, nodeOrigin: W, paneDomNode: V } = r();
      if (E = U.get(t), !E)
        return;
      N = (V == null ? void 0 : V.getBoundingClientRect()) ?? null;
      const { xSnapped: F, ySnapped: R } = Sa(X.sourceEvent, {
        transform: Q,
        snapGrid: Y,
        snapToGrid: I,
        containerBounds: N
      });
      C = {
        width: E.measured.width ?? 0,
        height: E.measured.height ?? 0,
        x: E.position.x ?? 0,
        y: E.position.y ?? 0
      }, M = {
        ...C,
        pointerX: F,
        pointerY: R,
        aspectRatio: C.width / C.height
      }, j = void 0, z = ai(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (j = U.get(E.parentId)), j && E.extent === "parent" && (z = [
        [0, 0],
        [j.measured.width, j.measured.height]
      ]), D = [], L = void 0;
      for (const [$, O] of U)
        if (O.parentId === t && (D.push({
          id: $,
          position: { ...O.position },
          extent: O.extent
        }), O.extent === "parent" || O.expandParent)) {
          const T = uR(O, E, O.origin ?? W);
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
        containerBounds: N
      }), V = [];
      if (!E)
        return;
      const { x: F, y: R, width: $, height: O } = C, T = {}, A = E.origin ?? I, { width: ee, height: ie, x: te, y: J } = lR(M, c.controlDirection, W, c.boundaries, c.keepAspectRatio, A, z, L), le = ee !== $, q = ie !== O, oe = te !== F && le, K = J !== R && q;
      if (!oe && !K && !le && !q)
        return;
      const de = {
        prevValues: { ...C },
        startX: M.x,
        startY: M.y,
        childNodes: D.map((xe) => ({
          ...xe,
          position: { ...xe.position }
        }))
      };
      if ((oe || K || A[0] === 1 || A[1] === 1) && (T.x = oe ? te : C.x, T.y = K ? J : C.y, C.x = T.x, C.y = T.y, D.length > 0)) {
        const xe = te - F, Ee = J - R;
        for (const Ie of D)
          Ie.position = {
            x: Ie.position.x - xe + A[0] * (ee - $),
            y: Ie.position.y - Ee + A[1] * (ie - O)
          }, V.push(Ie);
      }
      if ((le || q) && (T.width = le && (!c.resizeDirection || c.resizeDirection === "horizontal") ? ee : C.width, T.height = q && (!c.resizeDirection || c.resizeDirection === "vertical") ? ie : C.height, C.width = T.width, C.height = T.height), j && E.expandParent) {
        const xe = A[0] * (T.width ?? 0);
        T.x && T.x < xe && (C.x = xe, M.x = M.x - (T.x - xe));
        const Ee = A[1] * (T.height ?? 0);
        T.y && T.y < Ee && (C.y = Ee, M.y = M.y - (T.y - Ee));
      }
      const ue = aR({
        width: C.width,
        prevWidth: $,
        height: C.height,
        prevHeight: O,
        affectsX: c.controlDirection.affectsX,
        affectsY: c.controlDirection.affectsY
      }), ce = { ...C, direction: ue };
      if ((_ == null ? void 0 : _(X, ce)) === !1) {
        C = de.prevValues, M.x = de.startX, M.y = de.startY, D.forEach((xe, Ee) => {
          xe.position = de.childNodes[Ee].position;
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
var fp = { exports: {} }, pp = {}, hp = { exports: {} }, mp = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mv;
function fR() {
  if (mv) return mp;
  mv = 1;
  var e = Va();
  function t(m, y) {
    return m === y && (m !== 0 || 1 / m === 1 / y) || m !== m && y !== y;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, c = e.useDebugValue;
  function u(m, y) {
    var v = y(), b = i({ inst: { value: v, getSnapshot: y } }), k = b[0].inst, _ = b[1];
    return a(
      function() {
        k.value = v, k.getSnapshot = y, p(k) && _({ inst: k });
      },
      [m, v, y]
    ), s(
      function() {
        return p(k) && _({ inst: k }), m(function() {
          p(k) && _({ inst: k });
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
  return mp.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : h, mp;
}
var gv;
function pR() {
  return gv || (gv = 1, hp.exports = fR()), hp.exports;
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
var yv;
function hR() {
  if (yv) return pp;
  yv = 1;
  var e = Va(), t = pR();
  function r(f, h) {
    return f === h && (f !== 0 || 1 / f === 1 / h) || f !== f && h !== h;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, c = e.useEffect, u = e.useMemo, p = e.useDebugValue;
  return pp.useSyncExternalStoreWithSelector = function(f, h, m, y, v) {
    var b = a(null);
    if (b.current === null) {
      var k = { hasValue: !1, value: null };
      b.current = k;
    } else k = b.current;
    b = u(
      function() {
        function C(j) {
          if (!M) {
            if (M = !0, E = j, j = y(j), v !== void 0 && k.hasValue) {
              var z = k.value;
              if (v(z, j))
                return N = z;
            }
            return N = j;
          }
          if (z = N, i(E, j)) return z;
          var L = y(j);
          return v !== void 0 && v(z, L) ? (E = j, z) : (E = j, N = L);
        }
        var M = !1, E, N, D = m === void 0 ? null : m;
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
    var _ = s(f, b[0], b[1]);
    return c(
      function() {
        k.hasValue = !0, k.value = _;
      },
      [_]
    ), p(_), _;
  }, pp;
}
var vv;
function mR() {
  return vv || (vv = 1, fp.exports = hR()), fp.exports;
}
var gR = mR();
const yR = /* @__PURE__ */ $x(gR), vR = {}, xv = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (h, m) => {
    const y = typeof h == "function" ? h(t) : h;
    if (!Object.is(y, t)) {
      const v = t;
      t = m ?? (typeof y != "object" || y === null) ? y : Object.assign({}, t, y), r.forEach((b) => b(t, v));
    }
  }, s = () => t, p = { setState: i, getState: s, getInitialState: () => f, subscribe: (h) => (r.add(h), () => r.delete(h)), destroy: () => {
    (vR ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, f = t = e(i, s, p);
  return p;
}, xR = (e) => e ? xv(e) : xv, { useDebugValue: wR } = Hx, { useSyncExternalStoreWithSelector: bR } = yR, kR = (e) => e;
function y2(e, t = kR, r) {
  const i = bR(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return wR(i), i;
}
const wv = (e, t) => {
  const r = xR(e), i = (s, a = t) => y2(r, s, a);
  return Object.assign(i, r), i;
}, _R = (e, t) => e ? wv(e, t) : wv;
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
var Ss = Fx();
const Ru = w.createContext(null), SR = Ru.Provider, v2 = Gn.error001("react");
function Ve(e, t) {
  const r = w.useContext(Ru);
  if (r === null)
    throw new Error(v2);
  return y2(r, e, t);
}
function Ze() {
  const e = w.useContext(Ru);
  if (e === null)
    throw new Error(v2);
  return w.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const bv = { display: "none" }, CR = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, x2 = "react-flow__node-desc", w2 = "react-flow__edge-desc", ER = "react-flow__aria-live", NR = (e) => e.ariaLiveMessage, MR = (e) => e.ariaLabelConfig;
function PR({ rfId: e }) {
  const t = Ve(NR);
  return g.jsx("div", { id: `${ER}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: CR, children: t });
}
function jR({ rfId: e, disableKeyboardA11y: t }) {
  const r = Ve(MR);
  return g.jsxs(g.Fragment, { children: [g.jsx("div", { id: `${x2}-${e}`, style: bv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), g.jsx("div", { id: `${w2}-${e}`, style: bv, children: r["edge.a11yDescription.default"] }), !t && g.jsx(PR, { rfId: e })] });
}
const Iu = w.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const c = `${e}`.split("-");
  return g.jsx("div", { className: mt(["react-flow__panel", r, ...c]), style: i, ref: a, ...s, children: t });
});
Iu.displayName = "Panel";
const kv = "https://reactflow.dev?utm_source=attribution";
function RR({ proOptions: e, position: t = "bottom-right" }) {
  return w.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : g.jsx(Iu, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${kv}`, children: g.jsx("a", { href: kv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const IR = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, Ec = (e) => e.id;
function TR(e, t) {
  return lt(e.selectedNodes.map(Ec), t.selectedNodes.map(Ec)) && lt(e.selectedEdges.map(Ec), t.selectedEdges.map(Ec));
}
function DR({ onSelectionChange: e }) {
  const t = Ze(), { selectedNodes: r, selectedEdges: i } = Ve(IR, TR);
  return w.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const AR = (e) => !!e.onSelectionChangeHandlers;
function zR({ onSelectionChange: e }) {
  const t = Ve(AR);
  return e || t ? g.jsx(DR, { onSelectionChange: e }) : null;
}
const b2 = [0, 0], OR = { x: 0, y: 0, zoom: 1 }, LR = [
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
], _v = [...LR, "rfId"], $R = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), Sv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: Ra,
  nodeOrigin: b2,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function FR(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: c, reset: u, setDefaultNodesAndEdges: p } = Ve($R, lt), f = Ze();
  w.useEffect(() => (p(e.defaultNodes, e.defaultEdges), () => {
    h.current = Sv, u();
  }), []);
  const h = w.useRef(Sv);
  return w.useEffect(
    () => {
      for (const m of _v) {
        const y = e[m], v = h.current[m];
        y !== v && (typeof e[m] > "u" || (m === "nodes" ? t(y) : m === "edges" ? r(y) : m === "minZoom" ? i(y) : m === "maxZoom" ? s(y) : m === "translateExtent" ? a(y) : m === "nodeExtent" ? c(y) : m === "ariaLabelConfig" ? f.setState({ ariaLabelConfig: bj(y) }) : m === "fitView" ? f.setState({ fitViewQueued: y }) : m === "fitViewOptions" ? f.setState({ fitViewOptions: y }) : f.setState({ [m]: y })));
      }
      h.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    _v.map((m) => e[m])
  ), null;
}
function Cv() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function HR(e) {
  var i;
  const [t, r] = w.useState(e === "system" ? null : e);
  return w.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = Cv(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = Cv()) != null && i.matches ? "dark" : "light";
}
const Ev = typeof document < "u" ? document : null;
function Aa(e = null, t = { target: Ev, actInsideInputWithModifier: !0 }) {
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
    const p = (t == null ? void 0 : t.target) ?? Ev, f = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const h = (v) => {
        var _, C;
        if (s.current = v.ctrlKey || v.metaKey || v.shiftKey || v.altKey, (!s.current || s.current && !f) && t2(v))
          return !1;
        const k = Mv(v.code, u);
        if (a.current.add(v[k]), Nv(c, a.current, !1)) {
          const M = ((C = (_ = v.composedPath) == null ? void 0 : _.call(v)) == null ? void 0 : C[0]) || v.target, E = (M == null ? void 0 : M.nodeName) === "BUTTON" || (M == null ? void 0 : M.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && v.preventDefault(), i(!0);
        }
      }, m = (v) => {
        const b = Mv(v.code, u);
        Nv(c, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(v[b]), v.key === "Meta" && a.current.clear(), s.current = !1;
      }, y = () => {
        a.current.clear(), i(!1);
      };
      return p == null || p.addEventListener("keydown", h), p == null || p.addEventListener("keyup", m), window.addEventListener("blur", y), window.addEventListener("contextmenu", y), () => {
        p == null || p.removeEventListener("keydown", h), p == null || p.removeEventListener("keyup", m), window.removeEventListener("blur", y), window.removeEventListener("contextmenu", y);
      };
    }
  }, [e, i]), r;
}
function Nv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function Mv(e, t) {
  return t.includes(e) ? "code" : "key";
}
const VR = () => {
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
      const { width: i, height: s, minZoom: a, maxZoom: c, panZoom: u } = e.getState(), p = qh(t, i, s, a, c, (r == null ? void 0 : r.padding) ?? 0.1);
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
function k2(e, t) {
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
      BR(p, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function BR(e, t) {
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
function _2(e, t) {
  return k2(e, t);
}
function S2(e, t) {
  return k2(e, t);
}
function Ko(e, t) {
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
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(Ko(s.id, a));
  }
  return r;
}
function Pv({ items: e = [], lookup: t }) {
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
function jv(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const WR = Kb();
function C2(e, t, r = {}) {
  return Nj(e, t, {
    ...r,
    onError: r.onError ?? WR
  });
}
const Rv = (e) => fj(e), UR = (e) => Ub(e);
function E2(e) {
  return w.forwardRef(e);
}
const N2 = typeof window < "u" ? w.useLayoutEffect : w.useEffect;
function Iv(e) {
  const [t, r] = w.useState(BigInt(0)), [i] = w.useState(() => YR(() => r((s) => s + BigInt(1))));
  return N2(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function YR(e) {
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
const M2 = w.createContext(null);
function GR({ children: e }) {
  const t = Ze(), r = w.useCallback((u) => {
    const { nodes: p = [], setNodes: f, hasDefaultNodes: h, onNodesChange: m, nodeLookup: y, fitViewQueued: v, onNodesChangeMiddlewareMap: b } = t.getState();
    let k = p;
    for (const C of u)
      k = typeof C == "function" ? C(k) : C;
    let _ = Pv({
      items: k,
      lookup: y
    });
    for (const C of b.values())
      _ = C(_);
    h && f(k), _.length > 0 ? m == null || m(_) : v && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: M, setNodes: E } = t.getState();
      C && E(M);
    });
  }, []), i = Iv(r), s = w.useCallback((u) => {
    const { edges: p = [], setEdges: f, hasDefaultEdges: h, onEdgesChange: m, edgeLookup: y } = t.getState();
    let v = p;
    for (const b of u)
      v = typeof b == "function" ? b(v) : b;
    h ? f(v) : m && m(Pv({
      items: v,
      lookup: y
    }));
  }, []), a = Iv(s), c = w.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return g.jsx(M2.Provider, { value: c, children: e });
}
function XR() {
  const e = w.useContext(M2);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const qR = (e) => !!e.panZoom;
function Eo() {
  const e = VR(), t = Ze(), r = XR(), i = Ve(qR), s = w.useMemo(() => {
    const a = (m) => t.getState().nodeLookup.get(m), c = (m) => {
      r.nodeQueue.push(m);
    }, u = (m) => {
      r.edgeQueue.push(m);
    }, p = (m) => {
      var C, M;
      const { nodeLookup: y, nodeOrigin: v } = t.getState(), b = Rv(m) ? m : y.get(m.id), k = b.parentId ? Zb(b.position, b.measured, b.parentId, y, v) : b.position, _ = {
        ...b,
        position: k,
        width: ((C = b.measured) == null ? void 0 : C.width) ?? b.width,
        height: ((M = b.measured) == null ? void 0 : M.height) ?? b.height
      };
      return Ta(_, b.parentId ? void 0 : v);
    }, f = (m, y, v = { replace: !1 }) => {
      c((b) => b.map((k) => {
        if (k.id === m) {
          const _ = typeof y == "function" ? y(k) : y;
          return v.replace && Rv(_) ? _ : { ...k, ..._ };
        }
        return k;
      }));
    }, h = (m, y, v = { replace: !1 }) => {
      u((b) => b.map((k) => {
        if (k.id === m) {
          const _ = typeof y == "function" ? y(k) : y;
          return v.replace && UR(_) ? _ : { ...k, ..._ };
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
        const { nodes: m = [], edges: y = [], transform: v } = t.getState(), [b, k, _] = v;
        return {
          nodes: m.map((C) => ({ ...C })),
          edges: y.map((C) => ({ ...C })),
          viewport: {
            x: b,
            y: k,
            zoom: _
          }
        };
      },
      deleteElements: async ({ nodes: m = [], edges: y = [] }) => {
        const { nodes: v, edges: b, onNodesDelete: k, onEdgesDelete: _, triggerNodeChanges: C, triggerEdgeChanges: M, onDelete: E, onBeforeDelete: N } = t.getState(), { nodes: D, edges: j } = await yj({
          nodesToRemove: m,
          edgesToRemove: y,
          nodes: v,
          edges: b,
          onBeforeDelete: N
        }), z = j.length > 0, L = D.length > 0;
        if (z) {
          const H = j.map(jv);
          _ == null || _(j), M(H);
        }
        if (L) {
          const H = D.map(jv);
          k == null || k(D), C(H);
        }
        return (L || z) && (E == null || E({ nodes: D, edges: j })), { deletedNodes: D, deletedEdges: j };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (m, y = !0, v) => {
        const b = nv(m), k = b ? m : p(m), _ = v !== void 0;
        if (!k)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (v || t.getState().nodes).filter((M) => {
          const E = t.getState().nodeLookup.get(M.id);
          if (E && !b && (M.id === m.id || !E.internals.positionAbsolute))
            return !1;
          const N = Ta(_ ? M : E, C), D = cu(N, k);
          return y && D > 0 || D >= N.width * N.height || D >= k.width * k.height;
        });
      },
      isNodeIntersecting: (m, y, v = !0) => {
        const k = nv(m) ? m : p(m);
        if (!k)
          return !1;
        const _ = cu(k, y);
        return v && _ > 0 || _ >= y.width * y.height || _ >= k.width * k.height;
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
        return pj(m, { nodeLookup: y, nodeOrigin: v });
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
        const y = t.getState().fitViewResolver ?? wj();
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
const Tv = (e) => e.selected, KR = typeof window < "u" ? window : void 0;
function QR({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = Ze(), { deleteElements: i } = Eo(), s = Aa(e, { actInsideInputWithModifier: !1 }), a = Aa(t, { target: KR });
  w.useEffect(() => {
    if (s) {
      const { edges: c, nodes: u } = r.getState();
      i({ nodes: u.filter(Tv), edges: c.filter(Tv) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), w.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function ZR(e) {
  const t = Ze();
  w.useEffect(() => {
    const r = () => {
      var s, a, c, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = Kh(e.current);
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
const Tu = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, JR = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function e3({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: c = ti.Free, zoomOnDoubleClick: u = !0, panOnDrag: p = !0, defaultViewport: f, translateExtent: h, minZoom: m, maxZoom: y, zoomActivationKeyCode: v, preventScrolling: b = !0, children: k, noWheelClassName: _, noPanClassName: C, onViewportChange: M, isControlledViewport: E, paneClickDistance: N, selectionOnDrag: D }) {
  const j = Ze(), z = w.useRef(null), { userSelectionActive: L, lib: H, connectionInProgress: X } = Ve(JR, lt), U = Aa(v), Q = w.useRef();
  ZR(z);
  const Y = w.useCallback((I) => {
    M == null || M({ x: I[0], y: I[1], zoom: I[2] }), E || j.setState({ transform: I });
  }, [M, E]);
  return w.useEffect(() => {
    if (z.current) {
      Q.current = oR({
        domNode: z.current,
        minZoom: m,
        maxZoom: y,
        translateExtent: h,
        viewport: f,
        onDraggingChange: (F) => j.setState((R) => R.paneDragging === F ? R : { paneDragging: F }),
        onPanZoomStart: (F, R) => {
          const { onViewportChangeStart: $, onMoveStart: O } = j.getState();
          O == null || O(F, R), $ == null || $(R);
        },
        onPanZoom: (F, R) => {
          const { onViewportChange: $, onMove: O } = j.getState();
          O == null || O(F, R), $ == null || $(R);
        },
        onPanZoomEnd: (F, R) => {
          const { onViewportChangeEnd: $, onMoveEnd: O } = j.getState();
          O == null || O(F, R), $ == null || $(R);
        }
      });
      const { x: I, y: W, zoom: V } = Q.current.getViewport();
      return j.setState({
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
      noWheelClassName: _,
      lib: H,
      onTransformChange: Y,
      connectionInProgress: X,
      selectionOnDrag: D,
      paneClickDistance: N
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
    _,
    H,
    Y,
    X,
    D,
    N
  ]), g.jsx("div", { className: "react-flow__renderer", ref: z, style: Tu, children: k });
}
const t3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function n3() {
  const { userSelectionActive: e, userSelectionRect: t } = Ve(t3, lt);
  return e && t ? g.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const gp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, r3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function o3({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = Ia.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: c, onSelectionStart: u, onSelectionEnd: p, onPaneClick: f, onPaneContextMenu: h, onPaneScroll: m, onPaneMouseEnter: y, onPaneMouseMove: v, onPaneMouseLeave: b, children: k }) {
  const _ = w.useRef(0), C = Ze(), { userSelectionActive: M, elementsSelectable: E, dragging: N, panBy: D, autoPanSpeed: j } = Ve(r3, lt), z = E && (e || M), L = w.useRef(null), H = w.useRef(), X = w.useRef(/* @__PURE__ */ new Set()), U = w.useRef(/* @__PURE__ */ new Set()), Q = w.useRef(!1), Y = w.useRef(!1), I = w.useRef({ x: 0, y: 0 }), W = w.useRef(!1), V = (q) => {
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
  }, R = m ? (q) => m(q) : void 0, $ = (q) => {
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
    const { x: se, y: xe } = Wn(q.nativeEvent, H.current), Ee = Xa({ x: se, y: xe }, K);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Ee.x,
        startY: Ee.y,
        x: se,
        y: xe
      }
    }), de || (q.stopPropagation(), q.preventDefault());
  };
  function T(q, oe) {
    const { userSelectionRect: K } = C.getState();
    if (!K)
      return;
    const { transform: de, nodeLookup: ue, edgeLookup: ce, connectionLookup: se, triggerNodeChanges: xe, triggerEdgeChanges: Ee, defaultEdgeOptions: Ie } = C.getState(), Je = { x: K.startX, y: K.startY }, { x: Xe, y: rt } = ws(Je, de), qe = {
      startX: Je.x,
      startY: Je.y,
      x: q < Xe ? q : Xe,
      y: oe < rt ? oe : rt,
      width: Math.abs(q - Xe),
      height: Math.abs(oe - rt)
    }, _t = X.current, nn = U.current;
    X.current = new Set(Gh(ue, qe, de, r === Ia.Partial, !0).map((At) => At.id)), U.current = /* @__PURE__ */ new Set();
    const rn = (Ie == null ? void 0 : Ie.selectable) ?? !0;
    for (const At of X.current) {
      const Vt = se.get(At);
      if (Vt)
        for (const { edgeId: zt } of Vt.values()) {
          const Bt = ce.get(zt);
          Bt && (Bt.selectable ?? rn) && U.current.add(zt);
        }
    }
    if (!rv(_t, X.current)) {
      const At = os(ue, X.current);
      xe(At);
    }
    if (!rv(nn, U.current)) {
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
    const [q, oe] = Xh(I.current, H.current, j);
    D({ x: q, y: oe }).then((K) => {
      if (!Y.current || !K) {
        _.current = requestAnimationFrame(A);
        return;
      }
      const { x: de, y: ue } = I.current;
      T(de, ue), _.current = requestAnimationFrame(A);
    });
  }
  const ee = () => {
    cancelAnimationFrame(_.current), _.current = 0, W.current = !1;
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
      const xe = t ? 0 : a;
      if (Math.hypot(ue - se.x, ce - se.y) <= xe)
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
    q.button === 0 && ((K = (oe = q.target) == null ? void 0 : oe.releasePointerCapture) == null || K.call(oe, q.pointerId), !M && q.target === L.current && C.getState().userSelectionRect && (V == null || V(q)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), Y.current && (p == null || p(q), C.setState({
      nodesSelectionActive: X.current.size > 0
    })), ee());
  }, J = (q) => {
    var oe, K;
    (K = (oe = q.target) == null ? void 0 : oe.releasePointerCapture) == null || K.call(oe, q.pointerId), ee();
  }, le = i === !0 || Array.isArray(i) && i.includes(0);
  return g.jsxs("div", { className: mt(["react-flow__pane", { draggable: le, dragging: N, selection: e }]), onClick: z ? void 0 : gp(V, L), onContextMenu: gp(F, L), onWheel: gp(R, L), onPointerEnter: z ? void 0 : y, onPointerMove: z ? ie : v, onPointerUp: te, onPointerCancel: z ? J : void 0, onPointerDownCapture: z ? O : void 0, onClickCapture: z ? $ : void 0, onPointerLeave: b, ref: L, style: Tu, children: [k, g.jsx(n3, {})] });
}
function th({ id: e, store: t, unselect: r = !1, nodeRef: i }) {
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
function P2({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: c }) {
  const u = Ze(), [p, f] = w.useState(!1), h = w.useRef();
  return w.useEffect(() => {
    if (!t)
      return h.current = Wj({
        getStoreItems: () => u.getState(),
        onNodeMouseDown: (m) => {
          th({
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
const i3 = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function j2() {
  const e = Ze();
  return w.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: c, onError: u, updateNodePositions: p, nodeLookup: f, nodeOrigin: h } = e.getState(), m = /* @__PURE__ */ new Map(), y = i3(c), v = s ? a[0] : 5, b = s ? a[1] : 5, k = r.direction.x * v * r.factor, _ = r.direction.y * b * r.factor;
    for (const [, C] of f) {
      if (!y(C))
        continue;
      let M = {
        x: C.internals.positionAbsolute.x + k,
        y: C.internals.positionAbsolute.y + _
      };
      s && (M = Ga(M, a));
      const { position: E, positionAbsolute: N } = Yb({
        nodeId: C.id,
        nextPosition: M,
        nodeLookup: f,
        nodeExtent: i,
        nodeOrigin: h,
        onError: u
      });
      C.position = E, C.internals.positionAbsolute = N, m.set(C.id, C);
    }
    p(m);
  }, []);
}
const rm = w.createContext(null), s3 = rm.Provider;
rm.Consumer;
const R2 = () => w.useContext(rm), a3 = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), I2 = w.createContext(null);
function l3({ children: e }) {
  const t = Ve(a3, lt);
  return g.jsx(I2.Provider, { value: t, children: e });
}
function c3() {
  const e = w.useContext(I2);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const u3 = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, d3 = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: c } = i, { fromHandle: u, toHandle: p, isValid: f } = c;
  if (!u && !s)
    return u3;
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
function f3({ type: e = "source", position: t = Re.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: c, onConnect: u, children: p, className: f, onMouseDown: h, onTouchStart: m, ...y }, v) {
  var W, V;
  const b = c || null, k = e === "target", _ = Ze(), C = R2(), { connectOnClick: M, noPanClassName: E, rfId: N } = c3(), { connectingFrom: D, connectingTo: j, clickConnecting: z, isPossibleEndHandle: L, connectionInProcess: H, clickConnectionInProcess: X, valid: U } = Ve(d3(C, b, e), lt);
  C || (V = (W = _.getState()).onError) == null || V.call(W, "010", Gn.error010());
  const Q = (F) => {
    const { defaultEdgeOptions: R, onConnect: $, hasDefaultEdges: O } = _.getState(), T = {
      ...R,
      ...F
    };
    if (O) {
      const { edges: A, setEdges: ee, onError: ie } = _.getState();
      ee(C2(T, A, { onError: ie }));
    }
    $ == null || $(T), u == null || u(T);
  }, Y = (F) => {
    if (!C)
      return;
    const R = n2(F.nativeEvent);
    if (s && (R && F.button === 0 || !R)) {
      const $ = _.getState();
      eh.onPointerDown(F.nativeEvent, {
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
          return (A = (T = _.getState()).onConnectEnd) == null ? void 0 : A.call(T, ...O);
        },
        updateConnection: $.updateConnection,
        onConnect: Q,
        isValidConnection: r || ((...O) => {
          var T, A;
          return ((A = (T = _.getState()).isValidConnection) == null ? void 0 : A.call(T, ...O)) ?? !0;
        }),
        getTransform: () => _.getState().transform,
        getFromHandle: () => _.getState().connection.fromHandle,
        autoPanSpeed: $.autoPanSpeed,
        dragThreshold: $.connectionDragThreshold
      });
    }
    R ? h == null || h(F) : m == null || m(F);
  }, I = (F) => {
    const { onClickConnectStart: R, onClickConnectEnd: $, connectionClickStartHandle: O, connectionMode: T, isValidConnection: A, lib: ee, rfId: ie, nodeLookup: te, connection: J } = _.getState();
    if (!C || !O && !s)
      return;
    if (!O) {
      R == null || R(F.nativeEvent, { nodeId: C, handleId: b, handleType: e }), _.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: b } });
      return;
    }
    const le = e2(F.target), q = r || A, { connection: oe, isValid: K } = eh.isValid(F.nativeEvent, {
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
    delete de.inProgress, de.toPosition = de.toHandle ? de.toHandle.position : null, $ == null || $(F, de), _.setState({ connectionClickStartHandle: null });
  };
  return g.jsx("div", { "data-handleid": b, "data-nodeid": C, "data-handlepos": t, "data-id": `${N}-${C}-${b}-${e}`, className: mt([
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
      connectingto: j,
      valid: U,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!H || L) && (H || X ? a : s)
    }
  ]), onMouseDown: Y, onTouchStart: Y, onClick: M ? I : void 0, ref: v, ...y, children: p });
}
const za = w.memo(E2(f3));
function p3({ data: e, isConnectable: t, sourcePosition: r = Re.Bottom }) {
  return g.jsxs(g.Fragment, { children: [e == null ? void 0 : e.label, g.jsx(za, { type: "source", position: r, isConnectable: t })] });
}
function h3({ data: e, isConnectable: t, targetPosition: r = Re.Top, sourcePosition: i = Re.Bottom }) {
  return g.jsxs(g.Fragment, { children: [g.jsx(za, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, g.jsx(za, { type: "source", position: i, isConnectable: t })] });
}
function m3() {
  return null;
}
function g3({ data: e, isConnectable: t, targetPosition: r = Re.Top }) {
  return g.jsxs(g.Fragment, { children: [g.jsx(za, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const uu = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, Dv = {
  input: p3,
  default: h3,
  output: g3,
  group: m3
};
function y3(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const v3 = (e) => {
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
function x3({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = Ze(), { width: s, height: a, transformString: c, userSelectionActive: u } = Ve(v3, lt), p = j2(), f = w.useRef(null);
  w.useEffect(() => {
    var v;
    r || (v = f.current) == null || v.focus({
      preventScroll: !0
    });
  }, [r]);
  const h = !u && s !== null && a !== null;
  if (P2({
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
const Av = typeof window < "u" ? window : void 0, w3 = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function T2({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, paneClickDistance: u, deleteKeyCode: p, selectionKeyCode: f, selectionOnDrag: h, selectionMode: m, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: b, panActivationKeyCode: k, zoomActivationKeyCode: _, elementsSelectable: C, zoomOnScroll: M, zoomOnPinch: E, panOnScroll: N, panOnScrollSpeed: D, panOnScrollMode: j, zoomOnDoubleClick: z, panOnDrag: L, autoPanOnSelection: H, defaultViewport: X, translateExtent: U, minZoom: Q, maxZoom: Y, preventScrolling: I, onSelectionContextMenu: W, noWheelClassName: V, noPanClassName: F, disableKeyboardA11y: R, onViewportChange: $, isControlledViewport: O }) {
  const { nodesSelectionActive: T, userSelectionActive: A } = Ve(w3, lt), ee = Aa(f, { target: Av }), ie = Aa(k, { target: Av }), te = ie || L, J = ie || N, le = h && te !== !0, q = ee || A || le;
  return QR({ deleteKeyCode: p, multiSelectionKeyCode: b }), g.jsx(e3, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: M, zoomOnPinch: E, panOnScroll: J, panActivationKeyPressed: ie, panOnScrollSpeed: D, panOnScrollMode: j, zoomOnDoubleClick: z, panOnDrag: !ee && te, defaultViewport: X, translateExtent: U, minZoom: Q, maxZoom: Y, zoomActivationKeyCode: _, preventScrolling: I, noWheelClassName: V, noPanClassName: F, onViewportChange: $, isControlledViewport: O, paneClickDistance: u, selectionOnDrag: le, children: g.jsxs(o3, { onSelectionStart: y, onSelectionEnd: v, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, panOnDrag: te, autoPanOnSelection: H, isSelecting: !!q, selectionMode: m, selectionKeyPressed: ee, paneClickDistance: u, selectionOnDrag: le, children: [e, T && g.jsx(x3, { onSelectionContextMenu: W, noPanClassName: F, disableKeyboardA11y: R })] }) });
}
T2.displayName = "FlowRenderer";
const b3 = w.memo(T2), k3 = (e) => (t) => e ? Gh(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function _3(e) {
  return Ve(w.useCallback(k3(e), [e]), lt);
}
const S3 = (e) => e.updateNodeInternals;
function C3() {
  const e = Ve(S3), [t] = w.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
function E3({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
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
function N3({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: c, nodesDraggable: u, elementsSelectable: p, nodesConnectable: f, nodesFocusable: h, resizeObserver: m, noDragClassName: y, noPanClassName: v, disableKeyboardA11y: b, rfId: k, nodeTypes: _, nodeClickDistance: C, onError: M }) {
  const { node: E, internals: N, isParent: D } = Ve((q) => {
    const oe = q.nodeLookup.get(e), K = q.parentLookup.has(e);
    return {
      node: oe,
      internals: oe.internals,
      isParent: K
    };
  }, lt);
  let j = E.type || "default", z = (_ == null ? void 0 : _[j]) || Dv[j];
  z === void 0 && (M == null || M("003", Gn.error003(j)), j = "default", z = (_ == null ? void 0 : _.default) || Dv.default);
  const L = !!(E.draggable || u && typeof E.draggable > "u"), H = !!(E.selectable || p && typeof E.selectable > "u"), X = !!(E.connectable || f && typeof E.connectable > "u"), U = !!(E.focusable || h && typeof E.focusable > "u"), Q = Ze(), Y = Qb(E), I = E3({ node: E, nodeType: j, hasDimensions: Y, resizeObserver: m }), W = P2({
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
  const F = Kn(E), R = y3(E), $ = H || L || t || r || i || s, O = r ? (q) => r(q, { ...N.userNode }) : void 0, T = i ? (q) => i(q, { ...N.userNode }) : void 0, A = s ? (q) => s(q, { ...N.userNode }) : void 0, ee = a ? (q) => a(q, { ...N.userNode }) : void 0, ie = c ? (q) => c(q, { ...N.userNode }) : void 0, te = (q) => {
    const { selectNodesOnDrag: oe, nodeDragThreshold: K } = Q.getState();
    H && (!oe || !L || K > 0) && th({
      id: e,
      store: Q,
      nodeRef: I
    }), t && t(q, { ...N.userNode });
  }, J = (q) => {
    if (!(t2(q.nativeEvent) || b)) {
      if (Vb.includes(q.key) && H) {
        const oe = q.key === "Escape";
        th({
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
            x: ~~N.positionAbsolute.x,
            y: ~~N.positionAbsolute.y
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
    Gh(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: oe, height: K }, q, !0).length > 0 || ue(E.position.x + F.width / 2, E.position.y + F.height / 2, {
      zoom: q[2]
    });
  };
  return g.jsx("div", { className: mt([
    "react-flow__node",
    `react-flow__node-${j}`,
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
    zIndex: N.z,
    transform: `translate(${N.positionAbsolute.x}px,${N.positionAbsolute.y}px)`,
    pointerEvents: $ ? "all" : "none",
    visibility: Y ? "visible" : "hidden",
    ...E.style,
    ...R
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: O, onMouseMove: T, onMouseLeave: A, onContextMenu: ee, onClick: te, onDoubleClick: ie, onKeyDown: U ? J : void 0, tabIndex: U ? 0 : void 0, onFocus: U ? le : void 0, role: E.ariaRole ?? (U ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": b ? void 0 : `${x2}-${k}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: g.jsx(s3, { value: e, children: g.jsx(z, { id: e, data: E.data, type: j, positionAbsoluteX: N.positionAbsolute.x, positionAbsoluteY: N.positionAbsolute.y, selected: E.selected ?? !1, selectable: H, draggable: L, deletable: E.deletable ?? !0, isConnectable: X, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: W, dragHandle: E.dragHandle, zIndex: N.z, parentId: E.parentId, ...F }) }) });
}
var M3 = w.memo(N3);
const P3 = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function D2(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = Ve(P3, lt), a = _3(e.onlyRenderVisibleElements), c = C3();
  return g.jsx("div", { className: "react-flow__nodes", style: Tu, children: a.map((u) => (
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
    g.jsx(M3, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: c, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
D2.displayName = "NodeRenderer";
const j3 = w.memo(D2);
function R3(e) {
  return Ve(w.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), c = r.nodeLookup.get(s.target);
        a && c && Sj({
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
const I3 = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return g.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, T3 = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return g.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, zv = {
  [au.Arrow]: I3,
  [au.ArrowClosed]: T3
};
function D3(e) {
  const t = Ze();
  return w.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(zv, e) ? zv[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", Gn.error009(e)), null);
  }, [e]);
}
const A3 = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: c, orient: u = "auto-start-reverse" }) => {
  const p = D3(t);
  return p ? g.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: g.jsx(p, { color: r, strokeWidth: c }) }) : null;
}, A2 = ({ defaultColor: e, rfId: t }) => {
  const r = Ve((a) => a.edges), i = Ve((a) => a.defaultEdgeOptions), s = w.useMemo(() => Tj(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? g.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: g.jsx("defs", { children: s.map((a) => g.jsx(A3, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
A2.displayName = "MarkerDefinitions";
var z3 = w.memo(A2);
function z2({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: c = [2, 4], labelBgBorderRadius: u = 2, children: p, className: f, ...h }) {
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
z2.displayName = "EdgeText";
const O3 = w.memo(z2);
function qa({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p, interactionWidth: f = 20, ...h }) {
  return g.jsxs(g.Fragment, { children: [g.jsx("path", { ...h, d: e, fill: "none", className: mt(["react-flow__edge-path", h.className]) }), f ? g.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: f, className: "react-flow__edge-interaction" }) : null, i && Bn(t) && Bn(r) ? g.jsx(O3, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p }) : null] });
}
function Ov({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === Re.Left || e === Re.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function O2({ sourceX: e, sourceY: t, sourcePosition: r = Re.Bottom, targetX: i, targetY: s, targetPosition: a = Re.Top }) {
  const [c, u] = Ov({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [p, f] = Ov({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [h, m, y, v] = r2({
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
function L2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c, targetPosition: u, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: m, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: k, markerStart: _, interactionWidth: C }) => {
    const [M, E, N] = O2({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), D = e.isInternal ? void 0 : t;
    return g.jsx(qa, { id: D, path: M, labelX: E, labelY: N, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: m, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: k, markerStart: _, interactionWidth: C });
  });
}
const L3 = L2({ isInternal: !1 }), $2 = L2({ isInternal: !0 });
L3.displayName = "SimpleBezierEdge";
$2.displayName = "SimpleBezierEdgeInternal";
function F2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: m, style: y, sourcePosition: v = Re.Bottom, targetPosition: b = Re.Top, markerEnd: k, markerStart: _, pathOptions: C, interactionWidth: M }) => {
    const [E, N, D] = Qp({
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
    return g.jsx(qa, { id: j, path: E, labelX: N, labelY: D, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: m, style: y, markerEnd: k, markerStart: _, interactionWidth: M });
  });
}
const H2 = F2({ isInternal: !1 }), V2 = F2({ isInternal: !0 });
H2.displayName = "SmoothStepEdge";
V2.displayName = "SmoothStepEdgeInternal";
function B2(e) {
  return w.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return g.jsx(H2, { ...r, id: i, pathOptions: w.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const $3 = B2({ isInternal: !1 }), W2 = B2({ isInternal: !0 });
$3.displayName = "StepEdge";
W2.displayName = "StepEdgeInternal";
function U2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: m, style: y, markerEnd: v, markerStart: b, interactionWidth: k }) => {
    const [_, C, M] = i2({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return g.jsx(qa, { id: E, path: _, labelX: C, labelY: M, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: h, labelBgBorderRadius: m, style: y, markerEnd: v, markerStart: b, interactionWidth: k });
  });
}
const F3 = U2({ isInternal: !1 }), Y2 = U2({ isInternal: !0 });
F3.displayName = "StraightEdge";
Y2.displayName = "StraightEdgeInternal";
function G2(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c = Re.Bottom, targetPosition: u = Re.Top, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: m, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: k, markerStart: _, pathOptions: C, interactionWidth: M }) => {
    const [E, N, D] = Qh({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), j = e.isInternal ? void 0 : t;
    return g.jsx(qa, { id: j, path: E, labelX: N, labelY: D, label: p, labelStyle: f, labelShowBg: h, labelBgStyle: m, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: k, markerStart: _, interactionWidth: M });
  });
}
const H3 = G2({ isInternal: !1 }), X2 = G2({ isInternal: !0 });
H3.displayName = "BezierEdge";
X2.displayName = "BezierEdgeInternal";
const Lv = {
  default: X2,
  straight: Y2,
  step: W2,
  smoothstep: V2,
  simplebezier: $2
}, $v = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, V3 = (e, t, r) => r === Re.Left ? e - t : r === Re.Right ? e + t : e, B3 = (e, t, r) => r === Re.Top ? e - t : r === Re.Bottom ? e + t : e, Fv = "react-flow__edgeupdater";
function Hv({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: c, type: u }) {
  return g.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: c, className: mt([Fv, `${Fv}-${u}`]), cx: V3(t, i, e), cy: B3(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function W3({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: c, sourcePosition: u, targetPosition: p, onReconnect: f, onReconnectStart: h, onReconnectEnd: m, setReconnecting: y, setUpdateHover: v }) {
  const b = Ze(), k = (N, D) => {
    if (N.button !== 0)
      return;
    const { autoPanOnConnect: j, domNode: z, connectionMode: L, connectionRadius: H, lib: X, onConnectStart: U, cancelConnection: Q, nodeLookup: Y, rfId: I, panBy: W, updateConnection: V } = b.getState(), F = D.type === "target", R = (T, A) => {
      y(!1), m == null || m(T, r, D.type, A);
    }, $ = (T) => f == null ? void 0 : f(r, T), O = (T, A) => {
      y(!0), h == null || h(N, r, D.type), U == null || U(T, A);
    };
    eh.onPointerDown(N.nativeEvent, {
      autoPanOnConnect: j,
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
      onReconnectEnd: R,
      updateConnection: V,
      getTransform: () => b.getState().transform,
      getFromHandle: () => b.getState().connection.fromHandle,
      dragThreshold: b.getState().connectionDragThreshold,
      handleDomNode: N.currentTarget
    });
  }, _ = (N) => k(N, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (N) => k(N, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), M = () => v(!0), E = () => v(!1);
  return g.jsxs(g.Fragment, { children: [(e === !0 || e === "source") && g.jsx(Hv, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: _, onMouseEnter: M, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && g.jsx(Hv, { position: p, centerX: a, centerY: c, radius: t, onMouseDown: C, onMouseEnter: M, onMouseOut: E, type: "target" })] });
}
function U3({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, reconnectRadius: h, onReconnect: m, onReconnectStart: y, onReconnectEnd: v, rfId: b, edgeTypes: k, noPanClassName: _, onError: C, disableKeyboardA11y: M }) {
  let E = Ve((ue) => ue.edgeLookup.get(e));
  const N = Ve((ue) => ue.defaultEdgeOptions);
  E = N ? { ...N, ...E } : E;
  let D = E.type || "default", j = (k == null ? void 0 : k[D]) || Lv[D];
  j === void 0 && (C == null || C("011", Gn.error011(D)), D = "default", j = (k == null ? void 0 : k.default) || Lv.default);
  const z = !!(E.focusable || t && typeof E.focusable > "u"), L = typeof m < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), H = !!(E.selectable || i && typeof E.selectable > "u"), X = w.useRef(null), [U, Q] = w.useState(!1), [Y, I] = w.useState(!1), W = Ze(), { zIndex: V = E.zIndex, sourceX: F, sourceY: R, targetX: $, targetY: O, sourcePosition: T, targetPosition: A } = Ve(w.useCallback((ue) => {
    const ce = ue.nodeLookup.get(E.source), se = ue.nodeLookup.get(E.target);
    if (!ce || !se)
      return $v;
    const xe = Ij({
      id: e,
      sourceNode: ce,
      targetNode: se,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: ue.connectionMode,
      onError: C
    }), Ee = _j({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: ce,
      targetNode: se,
      elevateOnSelect: ue.elevateEdgesOnSelect,
      zIndexMode: ue.zIndexMode
    });
    return {
      ...xe || $v,
      zIndex: Ee
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), lt), ee = w.useMemo(() => E.markerStart ? `url('#${Zp(E.markerStart, b)}')` : void 0, [E.markerStart, b]), ie = w.useMemo(() => E.markerEnd ? `url('#${Zp(E.markerEnd, b)}')` : void 0, [E.markerEnd, b]);
  if (E.hidden || F === null || R === null || $ === null || O === null)
    return null;
  const te = (ue) => {
    var Ee;
    const { addSelectedEdges: ce, unselectNodesAndEdges: se, multiSelectionActive: xe } = W.getState();
    H && (W.setState({ nodesSelectionActive: !1 }), E.selected && xe ? (se({ nodes: [], edges: [E] }), (Ee = X.current) == null || Ee.blur()) : ce([e])), s && s(ue, E);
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
    if (!M && Vb.includes(ue.key) && H) {
      const { unselectNodesAndEdges: se, addSelectedEdges: xe } = W.getState();
      ue.key === "Escape" ? ((ce = X.current) == null || ce.blur(), se({ edges: [E] })) : xe([e]);
    }
  };
  return g.jsx("svg", { style: { zIndex: V }, children: g.jsxs("g", { className: mt([
    "react-flow__edge",
    `react-flow__edge-${D}`,
    E.className,
    _,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !H && !s,
      updating: U,
      selectable: H
    }
  ]), onClick: te, onDoubleClick: J, onContextMenu: le, onMouseEnter: q, onMouseMove: oe, onMouseLeave: K, onKeyDown: z ? de : void 0, tabIndex: z ? 0 : void 0, role: E.ariaRole ?? (z ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": z ? `${w2}-${b}` : void 0, ref: X, ...E.domAttributes, children: [!Y && g.jsx(j, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: H, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: F, sourceY: R, targetX: $, targetY: O, sourcePosition: T, targetPosition: A, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: ee, markerEnd: ie, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), L && g.jsx(W3, { edge: E, isReconnectable: L, reconnectRadius: h, onReconnect: m, onReconnectStart: y, onReconnectEnd: v, sourceX: F, sourceY: R, targetX: $, targetY: O, sourcePosition: T, targetPosition: A, setUpdateHover: Q, setReconnecting: I })] }) });
}
var Y3 = w.memo(U3);
const G3 = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function q2({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: c, onEdgeMouseEnter: u, onEdgeMouseMove: p, onEdgeMouseLeave: f, onEdgeClick: h, reconnectRadius: m, onEdgeDoubleClick: y, onReconnectStart: v, onReconnectEnd: b, disableKeyboardA11y: k }) {
  const { edgesFocusable: _, edgesReconnectable: C, elementsSelectable: M, onError: E } = Ve(G3, lt), N = R3(t);
  return g.jsxs("div", { className: "react-flow__edges", children: [g.jsx(z3, { defaultColor: e, rfId: r }), N.map((D) => g.jsx(Y3, { id: D, edgesFocusable: _, edgesReconnectable: C, elementsSelectable: M, noPanClassName: s, onReconnect: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, onClick: h, reconnectRadius: m, onDoubleClick: y, onReconnectStart: v, onReconnectEnd: b, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: k }, D))] });
}
q2.displayName = "EdgeRenderer";
const X3 = w.memo(q2), Vv = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function q3({ children: e }) {
  const t = Ze(), r = w.useRef(null), [i] = w.useState(() => t.getState().transform);
  return N2(() => {
    let s = null;
    const a = () => {
      const c = t.getState().transform;
      s && c[0] === s[0] && c[1] === s[1] && c[2] === s[2] || (s = c, r.current && (r.current.style.transform = Vv(c)));
    };
    return a(), t.subscribe(a);
  }, [t]), g.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: Vv(i) }, children: e });
}
function K3(e) {
  const t = Eo(), r = w.useRef(!1);
  w.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const Q3 = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function Z3(e) {
  const t = Ve(Q3), r = Ze();
  return w.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function J3(e) {
  return e.connection.inProgress ? { ...e.connection, to: Xa(e.connection.to, e.transform) } : { ...e.connection };
}
function eI(e) {
  return J3;
}
function tI(e) {
  const t = eI();
  return Ve(t, lt);
}
const nI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function rI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: c, isValid: u, inProgress: p } = Ve(nI, lt);
  return !(a && s && p) ? null : g.jsx("svg", { style: e, width: a, height: c, className: "react-flow__connectionline react-flow__container", children: g.jsx("g", { className: mt(["react-flow__connection", Jb(u)]), children: g.jsx(K2, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const K2 = ({ style: e, type: t = vo.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: c, fromHandle: u, fromPosition: p, to: f, toNode: h, toHandle: m, toPosition: y, pointer: v } = tI();
  if (!s)
    return;
  if (r)
    return g.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: c, fromHandle: u, fromX: a.x, fromY: a.y, toX: f.x, toY: f.y, fromPosition: p, toPosition: y, connectionStatus: Jb(i), toNode: h, toHandle: m, pointer: v });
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
    case vo.Bezier:
      [b] = Qh(k);
      break;
    case vo.SimpleBezier:
      [b] = O2(k);
      break;
    case vo.Step:
      [b] = Qp({
        ...k,
        borderRadius: 0
      });
      break;
    case vo.SmoothStep:
      [b] = Qp(k);
      break;
    default:
      [b] = i2(k);
  }
  return g.jsx("path", { d: b, fill: "none", className: "react-flow__connection-path", style: e });
};
K2.displayName = "ConnectionLine";
const oI = {};
function Bv(e = oI) {
  w.useRef(e), Ze(), w.useEffect(() => {
  }, [e]);
}
function iI() {
  Ze(), w.useRef(!1), w.useEffect(() => {
  }, []);
}
function Q2({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: c, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: h, onSelectionContextMenu: m, onSelectionStart: y, onSelectionEnd: v, connectionLineType: b, connectionLineStyle: k, connectionLineComponent: _, connectionLineContainerStyle: C, selectionKeyCode: M, selectionOnDrag: E, selectionMode: N, multiSelectionKeyCode: D, panActivationKeyCode: j, zoomActivationKeyCode: z, deleteKeyCode: L, onlyRenderVisibleElements: H, elementsSelectable: X, defaultViewport: U, translateExtent: Q, minZoom: Y, maxZoom: I, preventScrolling: W, defaultMarkerColor: V, zoomOnScroll: F, zoomOnPinch: R, panOnScroll: $, panOnScrollSpeed: O, panOnScrollMode: T, zoomOnDoubleClick: A, panOnDrag: ee, autoPanOnSelection: ie, onPaneClick: te, onPaneMouseEnter: J, onPaneMouseMove: le, onPaneMouseLeave: q, onPaneScroll: oe, onPaneContextMenu: K, paneClickDistance: de, nodeClickDistance: ue, onEdgeContextMenu: ce, onEdgeMouseEnter: se, onEdgeMouseMove: xe, onEdgeMouseLeave: Ee, reconnectRadius: Ie, onReconnect: Je, onReconnectStart: Xe, onReconnectEnd: rt, noDragClassName: qe, noWheelClassName: _t, noPanClassName: nn, disableKeyboardA11y: rn, nodeExtent: At, rfId: Vt, viewport: zt, onViewportChange: Bt, nodesDraggable: Br }) {
  return Bv(e), Bv(t), iI(), K3(r), Z3(zt), g.jsx(b3, { onPaneClick: te, onPaneMouseEnter: J, onPaneMouseMove: le, onPaneMouseLeave: q, onPaneContextMenu: K, onPaneScroll: oe, paneClickDistance: de, deleteKeyCode: L, selectionKeyCode: M, selectionOnDrag: E, selectionMode: N, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: D, panActivationKeyCode: j, zoomActivationKeyCode: z, elementsSelectable: X, zoomOnScroll: F, zoomOnPinch: R, zoomOnDoubleClick: A, panOnScroll: $, panOnScrollSpeed: O, panOnScrollMode: T, panOnDrag: ee, autoPanOnSelection: ie, defaultViewport: U, translateExtent: Q, minZoom: Y, maxZoom: I, onSelectionContextMenu: m, preventScrolling: W, noDragClassName: qe, noWheelClassName: _t, noPanClassName: nn, disableKeyboardA11y: rn, onViewportChange: Bt, isControlledViewport: !!zt, children: g.jsxs(q3, { children: [g.jsx(X3, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: c, onReconnect: Je, onReconnectStart: Xe, onReconnectEnd: rt, onlyRenderVisibleElements: H, onEdgeContextMenu: ce, onEdgeMouseEnter: se, onEdgeMouseMove: xe, onEdgeMouseLeave: Ee, reconnectRadius: Ie, defaultMarkerColor: V, noPanClassName: nn, disableKeyboardA11y: rn, rfId: Vt }), g.jsx(rI, { style: k, type: b, component: _, containerStyle: C }), g.jsx("div", { className: "react-flow__edgelabel-renderer" }), g.jsx(j3, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: h, nodeClickDistance: ue, onlyRenderVisibleElements: H, noPanClassName: nn, noDragClassName: qe, disableKeyboardA11y: rn, nodeExtent: At, rfId: Vt, nodesDraggable: Br }), g.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
Q2.displayName = "GraphView";
const sI = w.memo(Q2), aI = Kb(), Wv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p = 0.5, maxZoom: f = 2, nodeOrigin: h, nodeExtent: m, zIndexMode: y = "basic" } = {}) => {
  const v = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), C = i ?? t ?? [], M = r ?? e ?? [], E = h ?? [0, 0], N = m ?? Ra;
  l2(k, _, C);
  const { nodesInitialized: D } = Jp(M, v, b, {
    nodeOrigin: E,
    nodeExtent: N,
    zIndexMode: y
  });
  let j = [0, 0, 1];
  if (c && s && a) {
    const z = Ya(v, {
      filter: (U) => !!((U.width || U.initialWidth) && (U.height || U.initialHeight))
    }), { x: L, y: H, zoom: X } = qh(z, s, a, p, f, (u == null ? void 0 : u.padding) ?? 0.1);
    j = [L, H, X];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: j,
    nodes: M,
    nodesInitialized: D,
    nodeLookup: v,
    parentLookup: b,
    edges: C,
    edgeLookup: _,
    connectionLookup: k,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: r !== void 0,
    hasDefaultEdges: i !== void 0,
    panZoom: null,
    minZoom: p,
    maxZoom: f,
    translateExtent: Ra,
    nodeExtent: N,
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
    connection: { ...Wb },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: aI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: Bb,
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
}, lI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p, maxZoom: f, nodeOrigin: h, nodeExtent: m, zIndexMode: y }) => _R((v, b) => {
  async function k() {
    const { nodeLookup: _, panZoom: C, fitViewOptions: M, fitViewResolver: E, width: N, height: D, minZoom: j, maxZoom: z } = b();
    C && (await gj({
      nodes: _,
      width: N,
      height: D,
      panZoom: C,
      minZoom: j,
      maxZoom: z
    }, M), E == null || E.resolve(!0), v({ fitViewResolver: null }));
  }
  return {
    ...Wv({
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
    setNodes: (_) => {
      const { nodeLookup: C, parentLookup: M, nodeOrigin: E, nodeExtent: N, elevateNodesOnSelect: D, fitViewQueued: j, zIndexMode: z, nodesSelectionActive: L } = b(), { nodesInitialized: H, hasSelectedNodes: X } = Jp(_, C, M, {
        nodeOrigin: E,
        nodeExtent: N,
        elevateNodesOnSelect: D,
        checkEquality: !0,
        zIndexMode: z
      }), U = L && X;
      j && H ? (k(), v({
        nodes: _,
        nodesInitialized: H,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: U
      })) : v({ nodes: _, nodesInitialized: H, nodesSelectionActive: U });
    },
    setEdges: (_) => {
      const { connectionLookup: C, edgeLookup: M } = b();
      l2(C, M, _), v({ edges: _ });
    },
    setDefaultNodesAndEdges: (_, C) => {
      if (_) {
        const { setNodes: M } = b();
        M(_), v({ hasDefaultNodes: !0 });
      }
      if (C) {
        const { setEdges: M } = b();
        M(C), v({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registered at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (_) => {
      const { triggerNodeChanges: C, nodeLookup: M, parentLookup: E, domNode: N, nodeOrigin: D, nodeExtent: j, debug: z, fitViewQueued: L, zIndexMode: H } = b(), { changes: X, updatedInternals: U } = Fj(_, M, E, N, D, j, H);
      U && (zj(M, E, { nodeOrigin: D, nodeExtent: j, zIndexMode: H }), L ? (k(), v({ fitViewQueued: !1, fitViewOptions: void 0 })) : v({}), (X == null ? void 0 : X.length) > 0 && (z && console.log("React Flow: trigger node changes", X), C == null || C(X)));
    },
    updateNodePositions: (_, C = !1) => {
      const M = [];
      let E = [];
      const { nodeLookup: N, triggerNodeChanges: D, connection: j, updateConnection: z, onNodesChangeMiddlewareMap: L } = b();
      for (const [H, X] of _) {
        const U = N.get(H), Q = !!(U != null && U.expandParent && (U != null && U.parentId) && (X != null && X.position)), Y = {
          id: H,
          type: "position",
          position: Q ? {
            x: Math.max(0, X.position.x),
            y: Math.max(0, X.position.y)
          } : X.position,
          dragging: C
        };
        if (U && j.inProgress && j.fromNode.id === U.id) {
          const I = li(U, j.fromHandle, Re.Left, !0);
          z({ ...j, from: I });
        }
        Q && U.parentId && M.push({
          id: H,
          parentId: U.parentId,
          rect: {
            ...X.internals.positionAbsolute,
            width: X.measured.width ?? 0,
            height: X.measured.height ?? 0
          }
        }), E.push(Y);
      }
      if (M.length > 0) {
        const { parentLookup: H, nodeOrigin: X } = b(), U = nm(M, N, H, X);
        E.push(...U);
      }
      for (const H of L.values())
        E = H(E);
      D(E);
    },
    triggerNodeChanges: (_) => {
      const { onNodesChange: C, setNodes: M, nodes: E, hasDefaultNodes: N, debug: D } = b();
      if (_ != null && _.length) {
        if (N) {
          const j = _2(_, E);
          M(j);
        }
        D && console.log("React Flow: trigger node changes", _), C == null || C(_);
      }
    },
    triggerEdgeChanges: (_) => {
      const { onEdgesChange: C, setEdges: M, edges: E, hasDefaultEdges: N, debug: D } = b();
      if (_ != null && _.length) {
        if (N) {
          const j = S2(_, E);
          M(j);
        }
        D && console.log("React Flow: trigger edge changes", _), C == null || C(_);
      }
    },
    addSelectedNodes: (_) => {
      const { multiSelectionActive: C, edgeLookup: M, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: D } = b();
      if (C) {
        const j = _.map((z) => Ko(z, !0));
        N(j);
        return;
      }
      N(os(E, /* @__PURE__ */ new Set([..._]))), D(os(M));
    },
    addSelectedEdges: (_) => {
      const { multiSelectionActive: C, edgeLookup: M, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: D } = b();
      if (C) {
        const j = _.map((z) => Ko(z, !0));
        D(j);
        return;
      }
      D(os(M, /* @__PURE__ */ new Set([..._]))), N(os(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: _, edges: C } = {}) => {
      const { edges: M, nodes: E, nodeLookup: N, triggerNodeChanges: D, triggerEdgeChanges: j } = b(), z = _ || E, L = C || M, H = [];
      for (const U of z)
        U.selected && H.push(Ko(U.id, !1));
      const X = [];
      for (const U of L)
        U.selected && X.push(Ko(U.id, !1));
      D(H), j(X);
    },
    setMinZoom: (_) => {
      const { panZoom: C, maxZoom: M } = b();
      C == null || C.setScaleExtent([_, M]), v({ minZoom: _ });
    },
    setMaxZoom: (_) => {
      const { panZoom: C, minZoom: M } = b();
      C == null || C.setScaleExtent([M, _]), v({ maxZoom: _ });
    },
    setTranslateExtent: (_) => {
      var C;
      (C = b().panZoom) == null || C.setTranslateExtent(_), v({ translateExtent: _ });
    },
    resetSelectedElements: () => {
      const { edges: _, nodes: C, triggerNodeChanges: M, triggerEdgeChanges: E, elementsSelectable: N } = b();
      if (!N)
        return;
      const D = C.reduce((z, L) => L.selected ? [...z, Ko(L.id, !1)] : z, []), j = _.reduce((z, L) => L.selected ? [...z, Ko(L.id, !1)] : z, []);
      M(D), E(j);
    },
    setNodeExtent: (_) => {
      const { nodes: C, nodeLookup: M, parentLookup: E, nodeOrigin: N, elevateNodesOnSelect: D, nodeExtent: j, zIndexMode: z } = b();
      _[0][0] === j[0][0] && _[0][1] === j[0][1] && _[1][0] === j[1][0] && _[1][1] === j[1][1] || (Jp(C, M, E, {
        nodeOrigin: N,
        nodeExtent: _,
        elevateNodesOnSelect: D,
        checkEquality: !1,
        zIndexMode: z
      }), v({ nodeExtent: _ }));
    },
    panBy: (_) => {
      const { transform: C, width: M, height: E, panZoom: N, translateExtent: D } = b();
      return Hj({ delta: _, panZoom: N, transform: C, translateExtent: D, width: M, height: E });
    },
    setCenter: async (_, C, M) => {
      const { width: E, height: N, maxZoom: D, panZoom: j } = b();
      if (!j)
        return !1;
      const z = typeof (M == null ? void 0 : M.zoom) < "u" ? M.zoom : D;
      return await j.setViewport({
        x: E / 2 - _ * z,
        y: N / 2 - C * z,
        zoom: z
      }, { duration: M == null ? void 0 : M.duration, ease: M == null ? void 0 : M.ease, interpolate: M == null ? void 0 : M.interpolate }), !0;
    },
    cancelConnection: () => {
      v({
        connection: { ...Wb }
      });
    },
    updateConnection: (_) => {
      v({ connection: _ });
    },
    reset: () => v({ ...Wv() })
  };
}, Object.is);
function Z2({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: c, initialMaxZoom: u, initialFitViewOptions: p, fitView: f, nodeOrigin: h, nodeExtent: m, zIndexMode: y, children: v }) {
  const [b] = w.useState(() => lI({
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
  return g.jsx(SR, { value: b, children: g.jsx(GR, { children: g.jsx(l3, { children: v }) }) });
}
function cI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: c, fitView: u, fitViewOptions: p, minZoom: f, maxZoom: h, nodeOrigin: m, nodeExtent: y, zIndexMode: v }) {
  return w.useContext(Ru) ? g.jsx(g.Fragment, { children: e }) : g.jsx(Z2, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: c, fitView: u, initialFitViewOptions: p, initialMinZoom: f, initialMaxZoom: h, nodeOrigin: m, nodeExtent: y, zIndexMode: v, children: e });
}
const uI = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function dI({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: c, onNodeClick: u, onEdgeClick: p, onInit: f, onMove: h, onMoveStart: m, onMoveEnd: y, onConnect: v, onConnectStart: b, onConnectEnd: k, onClickConnectStart: _, onClickConnectEnd: C, onNodeMouseEnter: M, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: D, onNodeDoubleClick: j, onNodeDragStart: z, onNodeDrag: L, onNodeDragStop: H, onNodesDelete: X, onEdgesDelete: U, onDelete: Q, onSelectionChange: Y, onSelectionDragStart: I, onSelectionDrag: W, onSelectionDragStop: V, onSelectionContextMenu: F, onSelectionStart: R, onSelectionEnd: $, onBeforeDelete: O, connectionMode: T, connectionLineType: A = vo.Bezier, connectionLineStyle: ee, connectionLineComponent: ie, connectionLineContainerStyle: te, deleteKeyCode: J = "Backspace", selectionKeyCode: le = "Shift", selectionOnDrag: q = !1, selectionMode: oe = Ia.Full, panActivationKeyCode: K = "Space", multiSelectionKeyCode: de = Da() ? "Meta" : "Control", zoomActivationKeyCode: ue = Da() ? "Meta" : "Control", snapToGrid: ce, snapGrid: se, onlyRenderVisibleElements: xe = !1, selectNodesOnDrag: Ee, nodesDraggable: Ie, autoPanOnNodeFocus: Je, nodesConnectable: Xe, nodesFocusable: rt, nodeOrigin: qe = b2, edgesFocusable: _t, edgesReconnectable: nn, elementsSelectable: rn = !0, defaultViewport: At = OR, minZoom: Vt = 0.5, maxZoom: zt = 2, translateExtent: Bt = Ra, preventScrolling: Br = !0, nodeExtent: Rn, defaultMarkerColor: gr = "#b1b1b7", zoomOnScroll: Ro = !0, zoomOnPinch: wi = !0, panOnScroll: Io = !1, panOnScrollSpeed: yr = 0.5, panOnScrollMode: In = ti.Free, zoomOnDoubleClick: Wr = !0, panOnDrag: Ur = !0, onPaneClick: Yr, onPaneMouseEnter: fe, onPaneMouseMove: ye, onPaneMouseLeave: we, onPaneScroll: Pe, onPaneContextMenu: ze, paneClickDistance: He = 1, nodeClickDistance: Wt = 0, children: gn, onReconnect: yn, onReconnectStart: vn, onReconnectEnd: Gt, onEdgeContextMenu: Rt, onEdgeDoubleClick: Xt, onEdgeMouseEnter: bi, onEdgeMouseMove: Qn, onEdgeMouseLeave: St, reconnectRadius: Gr = 10, onNodesChange: Rs, onEdgesChange: od, noDragClassName: id = "nodrag", noWheelClassName: sd = "nowheel", noPanClassName: Zn = "nopan", fitView: Is, fitViewOptions: Ts, connectOnClick: ad, attributionPosition: ll, proOptions: cl, defaultEdgeOptions: ul, elevateNodesOnSelect: dl = !0, elevateEdgesOnSelect: ld = !1, disableKeyboardA11y: fl = !1, autoPanOnConnect: it, autoPanOnNodeDrag: cd, autoPanOnSelection: Ds = !0, autoPanSpeed: pl, connectionRadius: ki, isValidConnection: ud, onError: hl, style: _i, id: on, nodeDragThreshold: dd, connectionDragThreshold: sn, viewport: fd, onViewportChange: pd, width: hd, height: Si, colorMode: Ci = "light", debug: To, onScroll: vr, ariaLabelConfig: md, zIndexMode: ml = "basic", ...As }, gl) {
  const Do = on || "1", Ao = HR(Ci), gd = w.useCallback((Ei) => {
    Ei.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), vr == null || vr(Ei);
  }, [vr]);
  return g.jsx("div", { "data-testid": "rf__wrapper", ...As, onScroll: gd, style: { ..._i, ...uI }, ref: gl, className: mt(["react-flow", s, Ao]), id: on, role: "application", children: g.jsxs(cI, { nodes: e, edges: t, width: hd, height: Si, fitView: Is, fitViewOptions: Ts, minZoom: Vt, maxZoom: zt, nodeOrigin: qe, nodeExtent: Rn, zIndexMode: ml, children: [g.jsx(FR, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: v, onConnectStart: b, onConnectEnd: k, onClickConnectStart: _, onClickConnectEnd: C, nodesDraggable: Ie, autoPanOnNodeFocus: Je, nodesConnectable: Xe, nodesFocusable: rt, edgesFocusable: _t, edgesReconnectable: nn, elementsSelectable: rn, elevateNodesOnSelect: dl, elevateEdgesOnSelect: ld, minZoom: Vt, maxZoom: zt, nodeExtent: Rn, onNodesChange: Rs, onEdgesChange: od, snapToGrid: ce, snapGrid: se, connectionMode: T, translateExtent: Bt, connectOnClick: ad, defaultEdgeOptions: ul, fitView: Is, fitViewOptions: Ts, onNodesDelete: X, onEdgesDelete: U, onDelete: Q, onNodeDragStart: z, onNodeDrag: L, onNodeDragStop: H, onSelectionDrag: W, onSelectionDragStart: I, onSelectionDragStop: V, onMove: h, onMoveStart: m, onMoveEnd: y, noPanClassName: Zn, nodeOrigin: qe, rfId: Do, autoPanOnConnect: it, autoPanOnNodeDrag: cd, autoPanSpeed: pl, onError: hl, connectionRadius: ki, isValidConnection: ud, selectNodesOnDrag: Ee, nodeDragThreshold: dd, connectionDragThreshold: sn, onBeforeDelete: O, debug: To, ariaLabelConfig: md, zIndexMode: ml }), g.jsx(sI, { onInit: f, onNodeClick: u, onEdgeClick: p, onNodeMouseEnter: M, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: D, onNodeDoubleClick: j, nodeTypes: a, edgeTypes: c, connectionLineType: A, connectionLineStyle: ee, connectionLineComponent: ie, connectionLineContainerStyle: te, selectionKeyCode: le, selectionOnDrag: q, selectionMode: oe, deleteKeyCode: J, multiSelectionKeyCode: de, panActivationKeyCode: K, zoomActivationKeyCode: ue, onlyRenderVisibleElements: xe, defaultViewport: At, translateExtent: Bt, minZoom: Vt, maxZoom: zt, preventScrolling: Br, zoomOnScroll: Ro, zoomOnPinch: wi, zoomOnDoubleClick: Wr, panOnScroll: Io, panOnScrollSpeed: yr, panOnScrollMode: In, panOnDrag: Ur, autoPanOnSelection: Ds, onPaneClick: Yr, onPaneMouseEnter: fe, onPaneMouseMove: ye, onPaneMouseLeave: we, onPaneScroll: Pe, onPaneContextMenu: ze, paneClickDistance: He, nodeClickDistance: Wt, onSelectionContextMenu: F, onSelectionStart: R, onSelectionEnd: $, onReconnect: yn, onReconnectStart: vn, onReconnectEnd: Gt, onEdgeContextMenu: Rt, onEdgeDoubleClick: Xt, onEdgeMouseEnter: bi, onEdgeMouseMove: Qn, onEdgeMouseLeave: St, reconnectRadius: Gr, defaultMarkerColor: gr, noDragClassName: id, noWheelClassName: sd, noPanClassName: Zn, rfId: Do, disableKeyboardA11y: fl, nodeExtent: Rn, viewport: fd, onViewportChange: pd, nodesDraggable: Ie }), g.jsx(zR, { onSelectionChange: Y }), gn, g.jsx(RR, { proOptions: cl, position: ll }), g.jsx(jR, { rfId: Do, disableKeyboardA11y: fl })] }) });
}
var fI = E2(dI);
const pI = (e) => {
  var t;
  return (t = e.domNode) == null ? void 0 : t.querySelector(".react-flow__edgelabel-renderer");
};
function hI({ children: e }) {
  const t = Ve(pI);
  return t ? Ss.createPortal(e, t) : null;
}
function mI() {
  const e = Ze();
  return w.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((c) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${c}"]`);
      u && a.set(c, { id: c, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function gI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => _2(s, a)), []);
  return [t, r, i];
}
function yI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => S2(s, a)), []);
  return [t, r, i];
}
function vI({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return g.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: mt(["react-flow__background-pattern", r, i]) });
}
function xI({ radius: e, className: t }) {
  return g.jsx("circle", { cx: e, cy: e, r: e, className: mt(["react-flow__background-pattern", "dots", t]) });
}
var Tr;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(Tr || (Tr = {}));
const wI = {
  [Tr.Dots]: 1,
  [Tr.Lines]: 1,
  [Tr.Cross]: 6
}, bI = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function J2({
  id: e,
  variant: t = Tr.Dots,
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
  const m = w.useRef(null), { transform: y, patternId: v } = Ve(bI, lt), b = i || wI[t], k = t === Tr.Dots, _ = t === Tr.Cross, C = Array.isArray(r) ? r : [r, r], M = [C[0] * y[2] || 1, C[1] * y[2] || 1], E = b * y[2], N = Array.isArray(a) ? a : [a, a], D = _ ? [E, E] : M, j = [
    N[0] * y[2] + D[0] / 2,
    N[1] * y[2] + D[1] / 2
  ], z = `${v}${e || ""}`;
  return g.jsxs("svg", { className: mt(["react-flow__background", f]), style: {
    ...p,
    ...Tu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": c
  }, ref: m, "data-testid": "rf__background", children: [g.jsx("pattern", { id: z, x: y[0] % M[0], y: y[1] % M[1], width: M[0], height: M[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${j[0]},-${j[1]})`, children: k ? g.jsx(xI, { radius: E / 2, className: h }) : g.jsx(vI, { dimensions: D, lineWidth: s, variant: t, className: h }) }), g.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${z})` })] });
}
J2.displayName = "Background";
const kI = w.memo(J2);
function _I() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: g.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function SI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: g.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function CI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: g.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function EI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: g.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function NI() {
  return g.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: g.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function Nc({ children: e, className: t, ...r }) {
  return g.jsx("button", { type: "button", className: mt(["react-flow__controls-button", t]), ...r, children: e });
}
const MI = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function ek({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: c, onFitView: u, onInteractiveChange: p, className: f, children: h, position: m = "bottom-left", orientation: y = "vertical", "aria-label": v }) {
  const b = Ze(), { isInteractive: k, minZoomReached: _, maxZoomReached: C, ariaLabelConfig: M } = Ve(MI, lt), { zoomIn: E, zoomOut: N, fitView: D } = Eo(), j = () => {
    E(), a == null || a();
  }, z = () => {
    N(), c == null || c();
  }, L = () => {
    D(s), u == null || u();
  }, H = () => {
    b.setState({
      nodesDraggable: !k,
      nodesConnectable: !k,
      elementsSelectable: !k
    }), p == null || p(!k);
  }, X = y === "horizontal" ? "horizontal" : "vertical";
  return g.jsxs(Iu, { className: mt(["react-flow__controls", X, f]), position: m, style: e, "data-testid": "rf__controls", "aria-label": v ?? M["controls.ariaLabel"], children: [t && g.jsxs(g.Fragment, { children: [g.jsx(Nc, { onClick: j, className: "react-flow__controls-zoomin", title: M["controls.zoomIn.ariaLabel"], "aria-label": M["controls.zoomIn.ariaLabel"], disabled: C, children: g.jsx(_I, {}) }), g.jsx(Nc, { onClick: z, className: "react-flow__controls-zoomout", title: M["controls.zoomOut.ariaLabel"], "aria-label": M["controls.zoomOut.ariaLabel"], disabled: _, children: g.jsx(SI, {}) })] }), r && g.jsx(Nc, { className: "react-flow__controls-fitview", onClick: L, title: M["controls.fitView.ariaLabel"], "aria-label": M["controls.fitView.ariaLabel"], children: g.jsx(CI, {}) }), i && g.jsx(Nc, { className: "react-flow__controls-interactive", onClick: H, title: M["controls.interactive.ariaLabel"], "aria-label": M["controls.interactive.ariaLabel"], children: k ? g.jsx(NI, {}) : g.jsx(EI, {}) }), h] });
}
ek.displayName = "Controls";
const PI = w.memo(ek);
function jI({ id: e, x: t, y: r, width: i, height: s, style: a, color: c, strokeColor: u, strokeWidth: p, className: f, borderRadius: h, shapeRendering: m, selected: y, onClick: v }) {
  const { background: b, backgroundColor: k } = a || {}, _ = c || b || k;
  return g.jsx("rect", { className: mt(["react-flow__minimap-node", { selected: y }, f]), x: t, y: r, rx: h, ry: h, width: i, height: s, style: {
    fill: _,
    stroke: u,
    strokeWidth: p
  }, shapeRendering: m, onClick: v ? (C) => v(C, e) : void 0 });
}
const RI = w.memo(jI), II = (e) => e.nodes.map((t) => t.id), yp = (e) => e instanceof Function ? e : () => e;
function TI({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = RI,
  onClick: c
}) {
  const u = Ve(II, lt), p = yp(t), f = yp(e), h = yp(r), m = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return g.jsx(g.Fragment, { children: u.map((y) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    g.jsx(AI, { id: y, nodeColorFunc: p, nodeStrokeColorFunc: f, nodeClassNameFunc: h, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: c, shapeRendering: m }, y)
  )) });
}
function DI({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: c, NodeComponent: u, onClick: p }) {
  const { node: f, x: h, y: m, width: y, height: v } = Ve((b) => {
    const k = b.nodeLookup.get(e);
    if (!k)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const _ = k.internals.userNode, { x: C, y: M } = k.internals.positionAbsolute, { width: E, height: N } = Kn(_);
    return {
      node: _,
      x: C,
      y: M,
      width: E,
      height: N
    };
  }, lt);
  return !f || f.hidden || !Qb(f) ? null : g.jsx(u, { x: h, y: m, width: y, height: v, style: f.style, selected: !!f.selected, className: i(f), color: t(f), borderRadius: s, strokeColor: r(f), strokeWidth: a, shapeRendering: c, onClick: p, id: f.id });
}
const AI = w.memo(DI);
var zI = w.memo(TI);
const OI = 200, LI = 150, $I = (e) => !e.hidden, FI = (e) => {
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
    boundingRect: r ? Xb(Ya(e.nodeLookup, { filter: $I }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, Uv = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, HI = (e, t) => Uv(e.viewBB, t.viewBB) && Uv(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, VI = "react-flow__minimap-desc";
function tk({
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
  zoomable: _ = !1,
  ariaLabel: C,
  inversePan: M,
  zoomStep: E = 1,
  offsetScale: N = 5
}) {
  const D = Ze(), j = w.useRef(null), { boundingRect: z, panZoom: L, viewBB: H, rfId: X, translateExtent: U, flowWidth: Q, flowHeight: Y, ariaLabelConfig: I } = Ve(FI, HI), W = (e == null ? void 0 : e.width) ?? OI, V = (e == null ? void 0 : e.height) ?? LI, F = z.width / W, R = z.height / V, $ = Math.max(F, R), O = $ * W, T = $ * V, A = N * $, ee = z.x - (O - z.width) / 2 - A, ie = z.y - (T - z.height) / 2 - A, te = O + A * 2, J = T + A * 2, le = `${VI}-${X}`, q = w.useRef(0), oe = w.useRef();
  q.current = $, w.useEffect(() => {
    const se = D.getState().panZoom;
    if (j.current && se)
      return oe.current = Kj({
        domNode: j.current,
        panZoom: se,
        getTransform: () => D.getState().transform,
        getViewScale: () => q.current
      }), () => {
        var xe;
        (xe = oe.current) == null || xe.destroy();
      };
  }, [L]), w.useEffect(() => {
    var se;
    (se = oe.current) == null || se.update({
      translateExtent: U,
      width: Q,
      height: Y,
      inversePan: M,
      pannable: k,
      zoomStep: E,
      zoomable: _
    });
  }, [k, _, M, E, U, Q, Y]);
  const K = v ? (se) => {
    var Ie;
    const [xe, Ee] = ((Ie = oe.current) == null ? void 0 : Ie.pointer(se)) || [0, 0];
    v(se, { x: xe, y: Ee });
  } : void 0, de = w.useCallback((se, xe) => {
    const Ee = D.getState().nodeLookup.get(xe).internals.userNode;
    b == null || b(se, Ee);
  }, [b]), ue = b ? de : void 0, ce = C ?? I["minimap.ariaLabel"];
  return g.jsx(Iu, { position: y, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof h == "string" ? h : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof m == "number" ? m * $ : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
  }, className: mt(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: g.jsxs("svg", { width: W, height: V, viewBox: `${ee} ${ie} ${te} ${J}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": le, ref: j, onClick: K, children: [ce && g.jsx("title", { id: le, children: ce }), g.jsx(zI, { onClick: ue, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: c, nodeComponent: u }), g.jsx("path", { className: "react-flow__minimap-mask", d: `M${ee - A},${ie - A}h${te + A * 2}v${J + A * 2}h${-te - A * 2}z
        M${H.x},${H.y}h${H.width}v${H.height}h${-H.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
tk.displayName = "MiniMap";
const BI = w.memo(tk), WI = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, UI = {
  [ci.Line]: "right",
  [ci.Handle]: "bottom-right"
};
function YI({ nodeId: e, position: t, variant: r = ci.Handle, className: i, style: s = void 0, children: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: h = Number.MAX_VALUE, keepAspectRatio: m = !1, resizeDirection: y, autoScale: v = !0, shouldResize: b, onResizeStart: k, onResize: _, onResizeEnd: C }) {
  const M = R2(), E = typeof e == "string" ? e : M, N = Ze(), D = w.useRef(null), j = r === ci.Handle, z = Ve(w.useCallback(WI(j && v), [j, v]), lt), L = w.useRef(null), H = t ?? UI[r];
  w.useEffect(() => {
    if (!(!D.current || !E))
      return L.current || (L.current = dR({
        domNode: D.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: U, transform: Q, snapGrid: Y, snapToGrid: I, nodeOrigin: W, domNode: V } = N.getState();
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
          const { triggerNodeChanges: Y, nodeLookup: I, parentLookup: W, nodeOrigin: V } = N.getState(), F = [], R = { x: U.x, y: U.y }, $ = I.get(E);
          if ($ && $.expandParent && $.parentId) {
            const O = $.origin ?? V, T = U.width ?? $.measured.width ?? 0, A = U.height ?? $.measured.height ?? 0, ee = {
              id: $.id,
              parentId: $.parentId,
              rect: {
                width: T,
                height: A,
                ...Zb({
                  x: U.x ?? $.position.x,
                  y: U.y ?? $.position.y
                }, { width: T, height: A }, $.parentId, I, O)
              }
            }, ie = nm([ee], I, W, V);
            F.push(...ie), R.x = U.x ? Math.max(O[0] * T, U.x) : void 0, R.y = U.y ? Math.max(O[1] * A, U.y) : void 0;
          }
          if (R.x !== void 0 && R.y !== void 0) {
            const O = {
              id: E,
              type: "position",
              position: { ...R }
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
          N.getState().triggerNodeChanges([Y]);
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
        onResize: _,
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
    _,
    C,
    b
  ]);
  const X = H.split("-");
  return g.jsx("div", { className: mt(["react-flow__resize-control", "nodrag", ...X, r, i]), ref: D, style: {
    ...s,
    scale: z,
    ...c && { [j ? "backgroundColor" : "borderColor"]: c }
  }, children: a });
}
const Yv = w.memo(YI);
function GI({ nodeId: e, isVisible: t = !0, handleClassName: r, handleStyle: i, lineClassName: s, lineStyle: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: h = Number.MAX_VALUE, keepAspectRatio: m = !1, autoScale: y = !0, shouldResize: v, onResizeStart: b, onResize: k, onResizeEnd: _ }) {
  return t ? g.jsxs(g.Fragment, { children: [sR.map((C) => g.jsx(Yv, { className: s, style: a, nodeId: e, position: C, variant: ci.Line, color: c, minWidth: u, minHeight: p, maxWidth: f, maxHeight: h, onResizeStart: b, keepAspectRatio: m, autoScale: y, shouldResize: v, onResize: k, onResizeEnd: _ }, C)), iR.map((C) => g.jsx(Yv, { className: r, style: i, nodeId: e, position: C, color: c, minWidth: u, minHeight: p, maxWidth: f, maxHeight: h, onResizeStart: b, keepAspectRatio: m, autoScale: y, shouldResize: v, onResize: k, onResizeEnd: _ }, C))] }) : null;
}
function nk(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = nk(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function rk() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = nk(e)) && (i && (i += " "), i += t);
  return i;
}
const XI = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, qI = (e, t) => ({
  classGroupId: e,
  validator: t
}), ok = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), du = "-", Gv = [], KI = "arbitrary..", QI = (e) => {
  const t = JI(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return ZI(c);
      const u = c.split(du), p = u[0] === "" && u.length > 1 ? 1 : 0;
      return ik(u, p, t);
    },
    getConflictingClassGroupIds: (c, u) => {
      if (u) {
        const p = i[c], f = r[c];
        return p ? f ? XI(f, p) : p : f || Gv;
      }
      return r[c] || Gv;
    }
  };
}, ik = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const f = ik(e, t + 1, a);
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
}, ZI = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? KI + i : void 0;
})(), JI = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return eT(r, t);
}, eT = (e, t) => {
  const r = ok();
  for (const i in e) {
    const s = e[i];
    om(s, r, i, t);
  }
  return r;
}, om = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const c = e[a];
    tT(c, t, r, i);
  }
}, tT = (e, t, r, i) => {
  if (typeof e == "string") {
    nT(e, t, r);
    return;
  }
  if (typeof e == "function") {
    rT(e, t, r, i);
    return;
  }
  oT(e, t, r, i);
}, nT = (e, t, r) => {
  const i = e === "" ? t : sk(t, e);
  i.classGroupId = r;
}, rT = (e, t, r, i) => {
  if (iT(e)) {
    om(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(qI(r, e));
}, oT = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let c = 0; c < a; c++) {
    const [u, p] = s[c];
    om(p, sk(t, u), r, i);
  }
}, sk = (e, t) => {
  let r = e;
  const i = t.split(du), s = i.length;
  for (let a = 0; a < s; a++) {
    const c = i[a];
    let u = r.nextPart.get(c);
    u || (u = ok(), r.nextPart.set(c, u)), r = u;
  }
  return r;
}, iT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, sT = (e) => {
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
}, ka = "!", Xv = ":", aT = [], qv = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), lT = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let i = (s) => {
    const a = [];
    let c = 0, u = 0, p = 0, f;
    const h = s.length;
    for (let _ = 0; _ < h; _++) {
      const C = s[_];
      if (c === 0 && u === 0) {
        if (C === Xv) {
          a.push(s.slice(p, _)), p = _ + 1;
          continue;
        }
        if (C === "/") {
          f = _;
          continue;
        }
      }
      if (C === "[") c++;
      else if (C === "]") c--;
      else if (C === "(") u++;
      else if (C === ")") u--;
      else if (C === "\\") _++;
      else if (C === '"' || C === "'")
        for (; ++_ < h; ) {
          const M = s[_];
          if (M === "\\") _++;
          else if (M === C) break;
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
    return qv(a, v, y, k);
  };
  if (t) {
    const s = t + Xv, a = i;
    i = (c) => c.startsWith(s) ? a(c.slice(s.length)) : qv(aT, !1, c, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, cT = (e) => {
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
}, uT = (e) => ({
  cache: sT(e.cacheSize),
  parseClassName: lT(e),
  sortModifiers: cT(e),
  postfixLookupClassGroupIds: dT(e),
  ...QI(e)
}), dT = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, fT = /\s+/, pT = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: c
  } = t, u = [], p = e.trim().split(fT);
  let f = "";
  for (let h = p.length - 1; h >= 0; h -= 1) {
    const m = p[h], {
      isExternal: y,
      modifiers: v,
      hasImportantModifier: b,
      baseClassName: k,
      maybePostfixModifierPosition: _
    } = r(m);
    if (y) {
      f = m + (f.length > 0 ? " " + f : f);
      continue;
    }
    let C = !!_, M;
    if (C) {
      const z = k.substring(0, _);
      M = i(z);
      const L = M && c[M] ? i(k) : void 0;
      L && L !== M && (M = L, C = !1);
    } else
      M = i(k);
    if (!M) {
      if (!C) {
        f = m + (f.length > 0 ? " " + f : f);
        continue;
      }
      if (M = i(k), !M) {
        f = m + (f.length > 0 ? " " + f : f);
        continue;
      }
      C = !1;
    }
    const E = v.length === 0 ? "" : v.length === 1 ? v[0] : a(v).join(":"), N = b ? E + ka : E, D = N + M;
    if (u.indexOf(D) > -1)
      continue;
    u.push(D);
    const j = s(M, C);
    for (let z = 0; z < j.length; ++z) {
      const L = j[z];
      u.push(N + L);
    }
    f = m + (f.length > 0 ? " " + f : f);
  }
  return f;
}, hT = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = ak(r)) && (s && (s += " "), s += i);
  return s;
}, ak = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = ak(e[i])) && (r && (r += " "), r += t);
  return r;
}, mT = (e, ...t) => {
  let r, i, s, a;
  const c = (p) => {
    const f = t.reduce((h, m) => m(h), e());
    return r = uT(f), i = r.cache.get, s = r.cache.set, a = u, u(p);
  }, u = (p) => {
    const f = i(p);
    if (f)
      return f;
    const h = pT(p, r);
    return s(p, h), h;
  };
  return a = c, (...p) => a(hT(...p));
}, gT = [], vt = (e) => {
  const t = (r) => r[e] || gT;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, lk = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ck = /^\((?:(\w[\w-]*):)?(.+)\)$/i, yT = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, vT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, xT = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, uk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, wT = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, bT = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, kT = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, go = (e) => yT.test(e), Le = (e) => !!e && !Number.isNaN(Number(e)), rr = (e) => !!e && Number.isInteger(Number(e)), vp = (e) => e.endsWith("%") && Le(e.slice(0, -1)), Mr = (e) => vT.test(e), dk = () => !0, _T = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  xT.test(e) && !uk.test(e)
), ST = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  wT.test(e) && !uk.test(e)
), im = () => !1, CT = (e) => bT.test(e), ET = (e) => kT.test(e), NT = (e) => !ke(e) && !Se(e), MT = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), PT = (e) => Fr(e, hk, im), ke = (e) => lk.test(e), Xo = (e) => Fr(e, mk, _T), jT = (e) => Fr(e, gk, ST), RT = (e) => Fr(e, HT, Le), IT = (e) => Fr(e, vk, dk), TT = (e) => Fr(e, yk, im), DT = (e) => Fr(e, fk, im), AT = (e) => Fr(e, pk, ET), Mc = (e) => Fr(e, xk, CT), Se = (e) => ck.test(e), Qi = (e) => No(e, mk), zT = (e) => No(e, gk, !0), OT = (e) => No(e, yk), Kv = (e) => No(e, fk), LT = (e) => No(e, hk), $T = (e) => No(e, pk), Pc = (e) => No(e, xk, !0), FT = (e) => No(e, vk, !0), Fr = (e, t, r) => {
  const i = lk.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, No = (e, t, r = !1) => {
  const i = ck.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, fk = (e) => e === "position" || e === "percentage", pk = (e) => e === "image" || e === "url", hk = (e) => e === "length" || e === "size" || e === "bg-size", mk = (e) => e === "length", gk = (e) => e !== "color", HT = (e) => e === "number", yk = (e) => e === "family-name", vk = (e) => e === "number" || e === "weight", xk = (e) => e === "shadow", VT = () => {
  const e = vt("color"), t = vt("font"), r = vt("text"), i = vt("font-weight"), s = vt("tracking"), a = vt("leading"), c = vt("breakpoint"), u = vt("container"), p = vt("spacing"), f = vt("radius"), h = vt("shadow"), m = vt("inset-shadow"), y = vt("text-shadow"), v = vt("drop-shadow"), b = vt("blur"), k = vt("perspective"), _ = vt("aspect"), C = vt("ease"), M = vt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], N = () => [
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
  ], D = () => [...N(), Se, ke], j = () => ["auto", "hidden", "clip", "visible", "scroll"], z = () => ["auto", "contain", "none"], L = () => [Se, ke, p], H = () => [go, "full", "auto", ...L()], X = () => [rr, "none", "subgrid", Se, ke], U = () => ["auto", {
    span: ["full", rr, Se, ke]
  }, rr, Se, ke], Q = () => [rr, "auto", Se, ke], Y = () => ["auto", "min", "max", "fr", Se, ke], I = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], W = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], V = () => ["auto", ...L()], F = () => [go, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...L()], R = () => [u, go, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...L()], $ = () => [go, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...L()], O = () => [e, Se, ke], T = () => [...N(), Kv, DT, {
    position: [Se, ke]
  }], A = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], ee = () => ["auto", "cover", "contain", LT, PT, {
    size: [Se, ke]
  }], ie = () => [vp, Qi, Xo], te = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    f,
    Se,
    ke
  ], J = () => ["", Le, Qi, Xo], le = () => ["solid", "dashed", "dotted", "double"], q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], oe = () => [Le, vp, zT, jT], K = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    b,
    Se,
    ke
  ], de = () => ["none", Le, Se, ke], ue = () => ["none", Le, Se, ke], ce = () => [Le, Se, ke], se = () => [go, "full", ...L()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Mr],
      breakpoint: [Mr],
      color: [dk],
      container: [Mr],
      "drop-shadow": [Mr],
      ease: ["in", "out", "in-out"],
      font: [NT],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Mr],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Mr],
      shadow: [Mr],
      spacing: ["px", Le],
      text: [Mr],
      "text-shadow": [Mr],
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
        aspect: ["auto", "square", go, ke, Se, _]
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
      "container-named": [MT],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Le, "auto", ke, Se, u]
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
        z: [rr, "auto", Se, ke]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [go, "full", "auto", u, ...L()]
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
        flex: [Le, go, "auto", "initial", "none", Se, ke]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Le, Se, ke]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Le, Se, ke]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [rr, "first", "last", "none", Se, ke]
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
        inline: ["auto", ...R()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...R()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...R()]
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
        text: ["base", r, Qi, Xo]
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
        font: [i, FT, IT]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", vp, ke]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [OT, TT, t]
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
        "line-clamp": [Le, "none", Se, ke]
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
        decoration: [Le, "from-font", "auto", Qi, Kv, Xo]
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
        "underline-offset": [Le, "auto", Se, ke]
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
        tab: [rr, Se, ke]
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
          }, rr, Se, ke],
          radial: ["", Se, ke],
          conic: ["", rr, Se, ke]
        }, $T, AT]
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
        "outline-offset": [Le, Se, ke]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Le, Qi, Xo]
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
          Mc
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
        "inset-shadow": ["none", m, Pc, Mc]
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
        "ring-offset": [Le, Xo]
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
        "text-shadow": ["none", y, Pc, Mc]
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
        opacity: [Le, Se, ke]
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
        "mask-linear": [Le]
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
        "mask-radial-at": N()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [Le]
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
        brightness: [Le, Se, ke]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Le, Se, ke]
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
          Mc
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
        grayscale: ["", Le, Se, ke]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Le, Se, ke]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Le, Se, ke]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Le, Se, ke]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Le, Se, ke]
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
        "backdrop-brightness": [Le, Se, ke]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Le, Se, ke]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Le, Se, ke]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Le, Se, ke]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Le, Se, ke]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Le, Se, ke]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Le, Se, ke]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Le, Se, ke]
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
        duration: [Le, "initial", Se, ke]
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
        delay: [Le, Se, ke]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", M, Se, ke]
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
        zoom: [rr, Se, ke]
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
        stroke: [Le, Qi, Xo, RT]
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
}, BT = /* @__PURE__ */ mT(VT), Fe = (...e) => BT(rk(e)), Un = () => Math.random().toString(36).slice(2, 10);
let sm = null;
const nh = /* @__PURE__ */ new Set();
function WT(e) {
  sm = e, nh.forEach((t) => t());
}
const UT = (e) => (nh.add(e), () => void nh.delete(e));
function Mn(e) {
  return w.useSyncExternalStore(UT, () => e(sm));
}
const Cn = (e) => sm.callWS(e), Fn = (e) => (e == null ? void 0 : e.message) ?? String(e), bs = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: xu },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: jh },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: Qc },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: Zc },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: r1 },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: $p },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: Ea }
}, wk = {
  label: "Automatisation",
  description: "Réagit à un changement, une heure ou une condition, puis agit.",
  icon: pN
}, am = (e) => e === "automation" ? wk : bs[e], bk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, lm = {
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
function Nn(e) {
  return e == null ? "indisponible" : typeof e == "boolean" ? e ? "vrai" : "faux" : typeof e == "number" ? String(Math.round(e * 1e4) / 1e4) : Array.isArray(e) ? `[${e.map(Nn).join(", ")}]` : String(e);
}
const kk = { µs: 1e-6, ms: 1e-3, s: 1, min: 60, h: 3600, d: 86400, j: 86400, w: 604800 }, cm = (e) => !!e && Object.prototype.hasOwnProperty.call(kk, e);
function _k(e, t) {
  const r = Math.abs(e) * kk[t], i = e < 0 && r > 0 ? "−" : "", s = (f) => String(Math.round(f * 10) / 10).replace(".", ",");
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
function Sk(e, t) {
  const r = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : NaN;
  if (!Number.isFinite(r)) return Nn(e);
  if (cm(t)) return _k(r, t);
  const i = Nn(r);
  return t ? `${i} ${t}` : i;
}
function Ka(e, t) {
  const r = Number(e);
  return !e.trim() || !Number.isFinite(r) ? e : Sk(Math.round(r * 100) / 100, t);
}
function YT(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
function um(e, t = Date.now() / 1e3) {
  const r = Math.max(0, t - e);
  return r < 60 ? "à l'instant" : r < 3600 ? `il y a ${Math.floor(r / 60)} min` : r < 86400 ? `il y a ${Math.floor(r / 3600)} h` : new Date(e * 1e3).toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
const Qv = (e) => new Date(e * 1e3).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
var GT = Object.defineProperty, Cs = (e, t) => GT(e, "name", { value: t, configurable: !0 }), Ck = !!(typeof window < "u" && window.document && window.document.createElement);
function je(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Cs(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
Cs(je, "composeEventHandlers");
function XT(e) {
  var t;
  if (!Ck)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
Cs(XT, "getOwnerWindow");
function rh(e) {
  if (!Ck)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
Cs(rh, "getOwnerDocument");
function Ek(e, t = !1) {
  const { activeElement: r } = rh(e);
  if (!(r != null && r.nodeName))
    return null;
  if (Nk(r) && r.contentDocument)
    return Ek(r.contentDocument.body, t);
  if (t) {
    const i = r.getAttribute("aria-activedescendant");
    if (i) {
      const s = rh(r).getElementById(i);
      if (s)
        return s;
    }
  }
  return r;
}
Cs(Ek, "getActiveElement");
function Nk(e) {
  return e.tagName === "IFRAME";
}
Cs(Nk, "isFrame");
var qT = Object.defineProperty, dm = (e, t) => qT(e, "name", { value: t, configurable: !0 });
function oh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
dm(oh, "setRef");
function ui(...e) {
  return (t) => {
    let r = !1;
    const i = e.map((s) => {
      const a = oh(s, t);
      return !r && typeof a == "function" && (r = !0), a;
    });
    if (r)
      return () => {
        for (let s = 0; s < i.length; s++) {
          const a = i[s];
          typeof a == "function" ? a() : oh(e[s], null);
        }
      };
  };
}
dm(ui, "composeRefs");
function Be(...e) {
  return w.useCallback(ui(...e), e);
}
dm(Be, "useComposedRefs");
var KT = Object.defineProperty, En = (e, t) => KT(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function QT(e, t) {
  const r = w.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ En((a) => {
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
  return En(s, "useContext"), [i, s];
}
En(QT, "createContext");
// @__NO_SIDE_EFFECTS__
function jn(e, t = []) {
  let r = [];
  function i(a, c) {
    const u = w.createContext(c);
    u.displayName = a + "Context";
    const p = r.length;
    r = [...r, c];
    const f = /* @__PURE__ */ En((m) => {
      var C;
      const { scope: y, children: v, ...b } = m, k = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, _ = w.useMemo(() => b, Object.values(b));
      return /* @__PURE__ */ g.jsx(k.Provider, { value: _, children: v });
    }, "Provider");
    f.displayName = a + "Provider";
    function h(m, y, v = {}) {
      var C;
      const { optional: b = !1 } = v, k = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, _ = w.useContext(k);
      if (_) return _;
      if (c !== void 0) return c;
      if (!b)
        throw new Error(`\`${m}\` must be used within \`${a}\``);
    }
    return En(h, "useContext"), [f, h];
  }
  En(i, "createContext");
  const s = /* @__PURE__ */ En(() => {
    const a = r.map((c) => w.createContext(c));
    return /* @__PURE__ */ En(function(u) {
      const p = (u == null ? void 0 : u[e]) || a;
      return w.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: p } }),
        [u, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = e, [i, Mk(s, ...t)];
}
En(jn, "createContextScope");
function Mk(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = /* @__PURE__ */ En(() => {
    const i = e.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ En(function(a) {
      const c = i.reduce((u, { useScope: p, scopeName: f }) => {
        const m = p(a)[`__scope${f}`];
        return { ...u, ...m };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: c }), [c]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = t.scopeName, r;
}
En(Mk, "composeContextScopes");
var ft = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {
}, ZT = Object.defineProperty, JT = (e, t) => ZT(e, "name", { value: t, configurable: !0 }), eD = mi[" useId ".trim().toString()] || (() => {
}), tD = 0;
function kt(e) {
  const [t, r] = w.useState(eD());
  return ft(() => {
    e || r((i) => i ?? String(tD++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
JT(kt, "useId");
var nD = Object.defineProperty, rD = (e, t) => nD(e, "name", { value: t, configurable: !0 }), Zv = mi[" useEffectEvent ".trim().toString()], Jv = mi[" useInsertionEffect ".trim().toString()];
function Pk(e) {
  if (typeof Zv == "function")
    return Zv(e);
  const t = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Jv == "function" ? Jv(() => {
    t.current = e;
  }) : ft(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
rD(Pk, "useEffectEvent");
var oD = Object.defineProperty, Qa = (e, t) => oD(e, "name", { value: t, configurable: !0 }), iD = mi[" useInsertionEffect ".trim().toString()] || ft;
function Or({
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
        const y = Rk(h) ? h(e) : h;
        y !== e && ((m = c.current) == null || m.call(c, y));
      } else
        a(h);
    },
    [u, e, a, c]
  );
  return [p, f];
}
Qa(Or, "useControllableState");
function jk({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = w.useState(e), s = w.useRef(r), a = w.useRef(t);
  return iD(() => {
    a.current = t;
  }, [t]), w.useEffect(() => {
    var c;
    s.current !== r && ((c = a.current) == null || c.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
Qa(jk, "useUncontrolledState");
function Rk(e) {
  return typeof e == "function";
}
Qa(Rk, "isFunction");
var ex = Symbol("RADIX:SYNC_STATE");
function sD(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: c, caller: u } = t, p = s !== void 0, f = Pk(c), h = [{ ...r, state: a }];
  i && h.push(i);
  const [m, y] = w.useReducer(
    (_, C) => {
      if (C.type === ex)
        return { ..._, state: C.state };
      const M = e(_, C);
      return p && !Object.is(M.state, _.state) && f(M.state), M;
    },
    ...h
  ), v = m.state, b = w.useRef(v);
  w.useEffect(() => {
    b.current !== v && (b.current = v, p || f(v));
  }, [v, b, p]);
  const k = w.useMemo(() => s !== void 0 ? { ...m, state: s } : m, [m, s]);
  return w.useEffect(() => {
    p && !Object.is(s, m.state) && y({ type: ex, state: s });
  }, [s, m.state, p]), [k, y];
}
Qa(sD, "useControllableStateReducer");
var aD = Object.defineProperty, hn = (e, t) => aD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Xn(e) {
  const t = w.forwardRef((r, i) => {
    let { children: s, ...a } = r, c = null, u = !1;
    const p = [];
    s = Lk(s), w.Children.forEach(s, (y) => {
      var v;
      if (zk(y)) {
        u = !0;
        const b = y;
        let k = "child" in b.props ? b.props.child : b.props.children;
        for (; fm(k) && typeof fu == "function"; )
          k = fu(k._payload);
        c = cD(b, k), p.push((v = c == null ? void 0 : c.props) == null ? void 0 : v.children);
      } else
        p.push(y);
    }), c ? c = w.cloneElement(c, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && w.Children.count(s) === 1 && w.isValidElement(s) && (c = s)
    );
    const f = c ? Ak(c) : void 0, h = Be(i, f);
    if (!c) {
      if (s || s === 0)
        throw new Error(
          u ? fD(e) : dD(e)
        );
      return s;
    }
    const m = Dk(a, c.props ?? {});
    return c.type !== w.Fragment && (m.ref = i ? h : f), w.cloneElement(c, m);
  });
  return t.displayName = `${e}.Slot`, t;
}
hn(Xn, "createSlot");
var lD = /* @__PURE__ */ Xn("Slot"), Ik = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Tk(e) {
  const t = /* @__PURE__ */ hn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = Ik, t;
}
hn(Tk, "createSlottable");
var cD = /* @__PURE__ */ hn((e, t) => "child" in e.props ? w.isValidElement(t) ? w.cloneElement(t, void 0, e.props.children(t.props.children)) : null : w.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function Dk(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const p = a(...u);
      return s(...u), p;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = $k(a, s));
  }
  return { ...e, ...r };
}
hn(Dk, "mergeProps");
function Ak(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
hn(Ak, "getElementRef");
function zk(e) {
  return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Ik;
}
hn(zk, "isSlottable");
var uD = Symbol.for("react.lazy");
function fm(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === uD && "_payload" in e && Ok(e._payload);
}
hn(fm, "isLazyComponent");
function Ok(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
hn(Ok, "isPromiseLike");
function Lk(e) {
  let t = e;
  for (; fm(t) && typeof fu == "function"; )
    t = fu(t._payload);
  return t;
}
hn(Lk, "useUnwrappedLazy");
function $k(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
hn($k, "concatAriaDescribedby");
var dD = /* @__PURE__ */ hn((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), fD = /* @__PURE__ */ hn((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), fu = mi[" use ".trim().toString()], pD = Object.defineProperty, hD = (e, t) => pD(e, "name", { value: t, configurable: !0 }), mD = [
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
], We = mD.reduce((e, t) => {
  const r = /* @__PURE__ */ Xn(`Primitive.${t}`), i = w.forwardRef((s, a) => {
    const { asChild: c, ...u } = s, p = c ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ g.jsx(p, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function pm(e, t) {
  e && Ss.flushSync(() => e.dispatchEvent(t));
}
hD(pm, "dispatchDiscreteCustomEvent");
var gD = Object.defineProperty, yD = (e, t) => gD(e, "name", { value: t, configurable: !0 }), tx = mi[" useInsertionEffect ".trim().toString()];
function Pn(e) {
  const t = w.useRef(e);
  return typeof tx == "function" ? tx(() => {
    t.current = e;
  }) : ft(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
yD(Pn, "useCallbackRef");
var vD = Object.defineProperty, Mt = (e, t) => vD(e, "name", { value: t, configurable: !0 }), ih = "dismissableLayer.update", xD = "dismissableLayer.pointerDownOutside", wD = "dismissableLayer.focusOutside", nx, Fk = w.createContext({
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
  /* @__PURE__ */ Mt(function(t, r) {
    const {
      disableOutsidePointerEvents: i = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: c,
      onFocusOutside: u,
      onInteractOutside: p,
      onDismiss: f,
      ...h
    } = t, m = w.useContext(Fk), [y, v] = w.useState(null), b = (y == null ? void 0 : y.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, k] = w.useState({}), _ = Be(r, v), C = Array.from(m.layers), [M] = [
      ...m.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = M ? C.indexOf(M) : -1, N = y ? C.indexOf(y) : -1, D = m.layersWithOutsidePointerEventsDisabled.size > 0, j = N >= E, z = w.useRef(!1), L = Vk(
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
            return j && !Y;
          },
          [m.branches, j]
        )
      }
    ), H = Bk((Q) => {
      if (s && z.current)
        return;
      const Y = Q.target;
      [...m.branches].some((W) => W.contains(Y)) || (u == null || u(Q), p == null || p(Q), Q.defaultPrevented || f == null || f());
    }, b), X = y ? N === C.length - 1 : !1, U = Pn((Q) => {
      Q.key === "Escape" && (a == null || a(Q), !Q.defaultPrevented && f && (Q.preventDefault(), f()));
    });
    return w.useEffect(() => {
      if (X)
        return b.addEventListener("keydown", U, { capture: !0 }), () => b.removeEventListener("keydown", U, { capture: !0 });
    }, [b, X, U]), w.useEffect(() => {
      if (y)
        return i && (m.layersWithOutsidePointerEventsDisabled.size === 0 && (nx = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), m.layersWithOutsidePointerEventsDisabled.add(y)), m.layers.add(y), sh(), () => {
          i && (m.layersWithOutsidePointerEventsDisabled.delete(y), m.layersWithOutsidePointerEventsDisabled.size === 0 && (b.body.style.pointerEvents = nx));
        };
    }, [y, b, i, m]), w.useEffect(() => () => {
      y && (m.layers.delete(y), m.layersWithOutsidePointerEventsDisabled.delete(y), sh());
    }, [y, m]), w.useEffect(() => {
      const Q = /* @__PURE__ */ Mt(() => k({}), "handleUpdate");
      return document.addEventListener(ih, Q), () => document.removeEventListener(ih, Q);
    }, []), /* @__PURE__ */ g.jsx(
      We.div,
      {
        ...h,
        ref: _,
        style: {
          pointerEvents: D ? j ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: je(t.onFocusCapture, H.onFocusCapture),
        onBlurCapture: je(t.onBlurCapture, H.onBlurCapture),
        onPointerDownCapture: je(
          t.onPointerDownCapture,
          L.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function Hk() {
  const e = w.useContext(Fk), [t, r] = w.useState(null);
  return w.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Mt(Hk, "useDismissableLayerSurface");
var bD = /* @__PURE__ */ Mt(() => !0, "IS_TRUE");
function Vk(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: c = bD
  } = t, u = Pn(e), p = w.useRef(!1), f = w.useRef(!1), h = w.useRef(/* @__PURE__ */ new Map()), m = w.useRef(() => {
  });
  return w.useEffect(() => {
    function y() {
      f.current = !1, s.current = !1, h.current.clear();
    }
    Mt(y, "resetOutsideInteraction");
    function v() {
      return Array.from(h.current.values()).some(Boolean);
    }
    Mt(v, "isOutsideInteractionIntercepted");
    function b(E) {
      if (!f.current)
        return;
      const N = E.target;
      N instanceof Node && [...a].some((j) => j.contains(N)) || h.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        f.current && m.current();
      }, 0);
    }
    Mt(b, "handleInteractionCapture");
    function k(E) {
      f.current && h.current.set(E.type, !1);
    }
    Mt(k, "handleInteractionBubble");
    const _ = /* @__PURE__ */ Mt((E) => {
      if (E.target && !p.current) {
        let N = function() {
          r.removeEventListener("click", m.current);
          const j = v();
          y(), j || hm(
            xD,
            u,
            D,
            { discrete: !0 }
          );
        };
        if (Mt(N, "handleAndDispatchPointerDownOutsideEvent"), !c(E.target)) {
          r.removeEventListener("click", m.current), y(), p.current = !1;
          return;
        }
        const D = { originalEvent: E };
        f.current = !0, s.current = i && E.button === 0, h.current.clear(), !i || E.button !== 0 ? N() : (r.removeEventListener("click", m.current), m.current = N, r.addEventListener("click", m.current, { once: !0 }));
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
    const M = window.setTimeout(() => {
      r.addEventListener("pointerdown", _);
    }, 0);
    return () => {
      window.clearTimeout(M), r.removeEventListener("pointerdown", _), r.removeEventListener("click", m.current);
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
    onPointerDownCapture: /* @__PURE__ */ Mt(() => p.current = !0, "onPointerDownCapture")
  };
}
Mt(Vk, "usePointerDownOutside");
function Bk(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Pn(e), i = w.useRef(!1);
  return w.useEffect(() => {
    const s = /* @__PURE__ */ Mt((a) => {
      a.target && !i.current && hm(wD, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Mt(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Mt(() => i.current = !1, "onBlurCapture")
  };
}
Mt(Bk, "useFocusOutside");
function sh() {
  const e = new CustomEvent(ih);
  document.dispatchEvent(e);
}
Mt(sh, "dispatchUpdate");
function hm(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? pm(s, a) : s.dispatchEvent(a);
}
Mt(hm, "handleAndDispatchCustomEvent");
var kD = Object.defineProperty, ht = (e, t) => kD(e, "name", { value: t, configurable: !0 }), xp = "focusScope.autoFocusOnMount", wp = "focusScope.autoFocusOnUnmount", rx = { bubbles: !1, cancelable: !0 }, Du = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ ht(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: c,
      onUnmountAutoFocus: u,
      ...p
    } = t, [f, h] = w.useState(null), m = Pn(c), y = Pn(u), v = w.useRef(null), b = Be(r, h), k = w.useRef(a);
    w.useEffect(() => {
      k.current = a;
    });
    const _ = w.useCallback(
      (E) => {
        var N;
        return E ? f != null && f.contains(E) ? !0 : !!((N = k.current) != null && N.some((D) => D.contains(E))) : !1;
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
          _(L) ? v.current = L : Pr(v.current, { select: !0 });
        }, N = function(z) {
          if (C.paused || !f) return;
          const L = z.relatedTarget;
          L !== null && (_(L) || Pr(v.current, { select: !0 }));
        }, D = function(z) {
          if (document.activeElement === document.body)
            for (const H of z)
              H.removedNodes.length > 0 && Pr(f);
        };
        ht(E, "handleFocusIn"), ht(N, "handleFocusOut"), ht(D, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", N);
        const j = new MutationObserver(D);
        return f && j.observe(f, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", N), j.disconnect();
        };
      }
    }, [s, f, C.paused, _]), w.useEffect(() => {
      if (f) {
        ox.add(C);
        const E = document.activeElement;
        if (!f.contains(E)) {
          const D = new CustomEvent(xp, rx);
          f.addEventListener(xp, m), f.dispatchEvent(D), D.defaultPrevented || (Uk(Kk(mm(f)), { select: !0 }), document.activeElement === E && Pr(f));
        }
        return () => {
          f.removeEventListener(xp, m);
          const D = f.ownerDocument, j = CustomEvent;
          setTimeout(() => {
            const z = new j(wp, rx);
            f.addEventListener(wp, y), f.dispatchEvent(z), z.defaultPrevented || Pr(E ?? D.body, { select: !0 }), f.removeEventListener(wp, y), ox.remove(C);
          }, 0);
        };
      }
    }, [f, m, y, C]);
    const M = w.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const N = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, D = document.activeElement;
        if (N && D) {
          const j = E.currentTarget, [z, L] = Yk(j);
          z && L ? !E.shiftKey && D === L ? (E.preventDefault(), i && Pr(z, { select: !0 })) : E.shiftKey && D === z && (E.preventDefault(), i && Pr(L, { select: !0 })) : D === j && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ g.jsx(We.div, { tabIndex: -1, ...p, ref: b, onKeyDown: M });
  }, "FocusScope")
), Wk = w.createContext(null);
function Au({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ g.jsx(Wk.Provider, { value: e, children: t }) : t;
}
ht(Au, "FocusScopeBranchProvider");
function zu() {
  const [e, t] = w.useState([]), r = w.useMemo(
    () => ({
      add: /* @__PURE__ */ ht((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ ht((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
ht(zu, "useFocusScopeBranchRegistry");
function Ou(e) {
  const t = w.useContext(Wk);
  w.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
ht(Ou, "useFocusScopeBranch");
function Uk(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if (Pr(i, { select: t }), document.activeElement !== r) return;
}
ht(Uk, "focusFirst");
function Yk(e) {
  const t = mm(e), r = ah(t, e), i = ah(t.reverse(), e);
  return [r, i];
}
ht(Yk, "getTabbableEdges");
function mm(e) {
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
ht(mm, "getTabbableCandidates");
function ah(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : Gk(i, { upTo: t })))
      return i;
}
ht(ah, "findVisible");
function Gk(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
ht(Gk, "isHidden");
function Xk(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
ht(Xk, "isSelectableInput");
function Pr(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && Xk(e) && t && e.select();
  }
}
ht(Pr, "focus");
var ox = qk();
function qk() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = lh(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = lh(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
ht(qk, "createFocusScopesStack");
function lh(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
ht(lh, "arrayRemove");
function Kk(e) {
  return e.filter((t) => t.tagName !== "A");
}
ht(Kk, "removeLinks");
var _D = Object.defineProperty, SD = (e, t) => _D(e, "name", { value: t, configurable: !0 }), Ja = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ SD(function(t, r) {
    var p;
    const { container: i, ...s } = t, [a, c] = w.useState(!1);
    ft(() => c(!0), []);
    const u = i || a && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return u ? Ss.createPortal(/* @__PURE__ */ g.jsx(We.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), CD = Object.defineProperty, Lr = (e, t) => CD(e, "name", { value: t, configurable: !0 });
function Qk(e, t) {
  return w.useReducer((r, i) => t[r][i] ?? r, e);
}
Lr(Qk, "useStateMachine");
var hr = /* @__PURE__ */ Lr((e) => {
  const { present: t, children: r } = e, i = Zk(t), s = typeof r == "function" ? r({ present: i.isPresent }) : w.Children.only(r), a = Jk(i.ref, e_(s));
  return typeof r == "function" || i.isPresent ? w.cloneElement(s, { ref: a }) : null;
}, "Presence");
function Zk(e) {
  const [t, r] = w.useState(), i = w.useRef(null), s = w.useRef(e), a = w.useRef("none"), c = w.useRef(void 0), u = e ? "mounted" : "unmounted", [p, f] = Qk(u, {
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
      const m = t.ownerDocument.defaultView ?? window, y = /* @__PURE__ */ Lr((b) => {
        const _ = ts(i.current).includes(CSS.escape(b.animationName));
        if (b.target === t && _ && (f("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", h = m.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), v = /* @__PURE__ */ Lr((b) => {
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
Lr(Zk, "usePresence");
function ch(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Lr(ch, "setRef");
function Jk(...e) {
  const t = w.useRef(e);
  return t.current = e, w.useCallback((r) => {
    const i = t.current;
    let s = !1;
    const a = i.map((c) => {
      const u = ch(c, r);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let c = 0; c < a.length; c++) {
          const u = a[c];
          typeof u == "function" ? u() : ch(i[c], null);
        }
      };
  }, []);
}
Lr(Jk, "useStableComposedRefs");
function ts(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
Lr(ts, "getAnimationName");
function e_(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Lr(e_, "getElementRef");
var ED = Object.defineProperty, gm = (e, t) => ED(e, "name", { value: t, configurable: !0 }), jc = 0, or = null;
function ND(e) {
  return Es(), e.children;
}
gm(ND, "FocusGuards");
function Es() {
  w.useEffect(() => {
    or || (or = { start: uh(), end: uh() });
    const { start: e, end: t } = or;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), jc++, () => {
      jc === 1 && (or == null || or.start.remove(), or == null || or.end.remove(), or = null), jc = Math.max(0, jc - 1);
    };
  }, []);
}
gm(Es, "useFocusGuards");
function uh() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
gm(uh, "createFocusGuard");
var sr = function() {
  return sr = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, sr.apply(this, arguments);
};
function t_(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function MD(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var Yc = "right-scroll-bar-position", Gc = "width-before-scroll-bar", PD = "with-scroll-bars-hidden", jD = "--removed-body-scroll-bar-size";
function bp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function RD(e, t) {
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
var ID = typeof window < "u" ? w.useLayoutEffect : w.useEffect, ix = /* @__PURE__ */ new WeakMap();
function TD(e, t) {
  var r = RD(null, function(i) {
    return e.forEach(function(s) {
      return bp(s, i);
    });
  });
  return ID(function() {
    var i = ix.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), c = r.current;
      s.forEach(function(u) {
        a.has(u) || bp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || bp(u, c);
      });
    }
    ix.set(r, e);
  }, [e]), r;
}
function DD(e) {
  return e;
}
function AD(e, t) {
  t === void 0 && (t = DD);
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
function zD(e) {
  e === void 0 && (e = {});
  var t = AD(null);
  return t.options = sr({ async: !0, ssr: !1 }, e), t;
}
var n_ = function(e) {
  var t = e.sideCar, r = t_(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return w.createElement(i, sr({}, r));
};
n_.isSideCarExport = !0;
function OD(e, t) {
  return e.useMedium(t), n_;
}
var r_ = zD(), kp = function() {
}, Lu = w.forwardRef(function(e, t) {
  var r = w.useRef(null), i = w.useState({
    onScrollCapture: kp,
    onWheelCapture: kp,
    onTouchMoveCapture: kp
  }), s = i[0], a = i[1], c = e.forwardProps, u = e.children, p = e.className, f = e.removeScrollBar, h = e.enabled, m = e.shards, y = e.sideCar, v = e.noRelative, b = e.noIsolation, k = e.inert, _ = e.allowPinchZoom, C = e.as, M = C === void 0 ? "div" : C, E = e.gapMode, N = t_(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), D = y, j = TD([r, t]), z = sr(sr({}, N), s);
  return w.createElement(
    w.Fragment,
    null,
    h && w.createElement(D, { sideCar: r_, removeScrollBar: f, shards: m, noRelative: v, noIsolation: b, inert: k, setCallbacks: a, allowPinchZoom: !!_, lockRef: r, gapMode: E }),
    c ? w.cloneElement(w.Children.only(u), sr(sr({}, z), { ref: j })) : w.createElement(M, sr({}, z, { className: p, ref: j }), u)
  );
});
Lu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Lu.classNames = {
  fullWidth: Gc,
  zeroRight: Yc
};
var LD = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function $D() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = LD();
  return t && e.setAttribute("nonce", t), e;
}
function FD(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function HD(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var VD = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = $D()) && (FD(t, r), HD(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, BD = function() {
  var e = VD();
  return function(t, r) {
    w.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, o_ = function() {
  var e = BD(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, WD = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, _p = function(e) {
  return parseInt(e || "", 10) || 0;
}, UD = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [_p(r), _p(i), _p(s)];
}, YD = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return WD;
  var t = UD(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, GD = o_(), fs = "data-scroll-locked", XD = function(e, t, r, i) {
  var s = e.left, a = e.top, c = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(PD, ` {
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
    `).concat(jD, ": ").concat(u, `px;
  }
`);
}, sx = function() {
  var e = parseInt(document.body.getAttribute(fs) || "0", 10);
  return isFinite(e) ? e : 0;
}, qD = function() {
  w.useEffect(function() {
    return document.body.setAttribute(fs, (sx() + 1).toString()), function() {
      var e = sx() - 1;
      e <= 0 ? document.body.removeAttribute(fs) : document.body.setAttribute(fs, e.toString());
    };
  }, []);
}, KD = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  qD();
  var a = w.useMemo(function() {
    return YD(s);
  }, [s]);
  return w.createElement(GD, { styles: XD(a, !t, s, r ? "" : "!important") });
}, dh = !1;
if (typeof window < "u")
  try {
    var Rc = Object.defineProperty({}, "passive", {
      get: function() {
        return dh = !0, !0;
      }
    });
    window.addEventListener("test", Rc, Rc), window.removeEventListener("test", Rc, Rc);
  } catch {
    dh = !1;
  }
var Zi = dh ? { passive: !1 } : !1, QD = function(e) {
  return e.tagName === "TEXTAREA";
}, i_ = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !QD(e) && r[t] === "visible")
  );
}, ZD = function(e) {
  return i_(e, "overflowY");
}, JD = function(e) {
  return i_(e, "overflowX");
}, ax = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = s_(e, i);
    if (s) {
      var a = a_(e, i), c = a[1], u = a[2];
      if (c > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, eA = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, tA = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, s_ = function(e, t) {
  return e === "v" ? ZD(t) : JD(t);
}, a_ = function(e, t) {
  return e === "v" ? eA(t) : tA(t);
}, nA = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, rA = function(e, t, r, i, s) {
  var a = nA(e, window.getComputedStyle(t).direction), c = a * i, u = r.target, p = t.contains(u), f = !1, h = c > 0, m = 0, y = 0;
  do {
    if (!u)
      break;
    var v = a_(e, u), b = v[0], k = v[1], _ = v[2], C = k - _ - a * b;
    (b || C) && s_(e, u) && (m += C, y += b);
    var M = u.parentNode;
    u = M && M.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? M.host : M;
  } while (
    // portaled content
    !p && u !== document.body || // self content
    p && (t.contains(u) || t === u)
  );
  return (h && Math.abs(m) < 1 || !h && Math.abs(y) < 1) && (f = !0), f;
}, Ic = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, lx = function(e) {
  return [e.deltaX, e.deltaY];
}, cx = function(e) {
  return e && "current" in e ? e.current : e;
}, oA = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, iA = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, sA = 0, Ji = [];
function aA(e) {
  var t = w.useRef([]), r = w.useRef([0, 0]), i = w.useRef(), s = w.useState(sA++)[0], a = w.useState(o_)[0], c = w.useRef(e);
  w.useEffect(function() {
    c.current = e;
  }, [e]), w.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var k = MD([e.lockRef.current], (e.shards || []).map(cx), !0).filter(Boolean);
      return k.forEach(function(_) {
        return _.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), k.forEach(function(_) {
          return _.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = w.useCallback(function(k, _) {
    if ("touches" in k && k.touches.length === 2 || k.type === "wheel" && k.ctrlKey)
      return !c.current.allowPinchZoom;
    var C = Ic(k), M = r.current, E = "deltaX" in k ? k.deltaX : M[0] - C[0], N = "deltaY" in k ? k.deltaY : M[1] - C[1], D, j = k.target, z = Math.abs(E) > Math.abs(N) ? "h" : "v";
    if ("touches" in k && z === "h" && j.type === "range")
      return !1;
    var L = window.getSelection(), H = L && L.anchorNode, X = H ? H === j || H.contains(j) : !1;
    if (X)
      return !1;
    var U = ax(z, j);
    if (!U)
      return !0;
    if (U ? D = z : (D = z === "v" ? "h" : "v", U = ax(z, j)), !U)
      return !1;
    if (!i.current && "changedTouches" in k && (E || N) && (i.current = D), !D)
      return !0;
    var Q = i.current || D;
    return rA(Q, _, k, Q === "h" ? E : N);
  }, []), p = w.useCallback(function(k) {
    var _ = k;
    if (!(!Ji.length || Ji[Ji.length - 1] !== a)) {
      var C = "deltaY" in _ ? lx(_) : Ic(_), M = t.current.filter(function(D) {
        return D.name === _.type && (D.target === _.target || _.target === D.shadowParent) && oA(D.delta, C);
      })[0];
      if (M && M.should) {
        _.cancelable && _.preventDefault();
        return;
      }
      if (!M) {
        var E = (c.current.shards || []).map(cx).filter(Boolean).filter(function(D) {
          return D.contains(_.target);
        }), N = E.length > 0 ? u(_, E[0]) : !c.current.noIsolation;
        N && _.cancelable && _.preventDefault();
      }
    }
  }, []), f = w.useCallback(function(k, _, C, M) {
    var E = { name: k, delta: _, target: C, should: M, shadowParent: lA(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(N) {
        return N !== E;
      });
    }, 1);
  }, []), h = w.useCallback(function(k) {
    r.current = Ic(k), i.current = void 0;
  }, []), m = w.useCallback(function(k) {
    f(k.type, lx(k), k.target, u(k, e.lockRef.current));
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
    b ? w.createElement(a, { styles: iA(s) }) : null,
    v ? w.createElement(KD, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function lA(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const cA = OD(r_, aA);
var el = w.forwardRef(function(e, t) {
  return w.createElement(Lu, sr({}, e, { ref: t, sideCar: cA }));
});
el.classNames = Lu.classNames;
var uA = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, es = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap(), Dc = {}, Sp = 0, l_ = function(e) {
  return e && (e.host || l_(e.parentNode));
}, dA = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = l_(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, fA = function(e, t, r, i) {
  var s = dA(t, Array.isArray(e) ? e : [e]);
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
          var v = y.getAttribute(i), b = v !== null && v !== "false", k = (es.get(y) || 0) + 1, _ = (a.get(y) || 0) + 1;
          es.set(y, k), a.set(y, _), c.push(y), k === 1 && b && Tc.set(y, !0), _ === 1 && y.setAttribute(r, "true"), b || y.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", y, C);
        }
    });
  };
  return h(t), u.clear(), Sp++, function() {
    c.forEach(function(m) {
      var y = es.get(m) - 1, v = a.get(m) - 1;
      es.set(m, y), a.set(m, v), y || (Tc.has(m) || m.removeAttribute(i), Tc.delete(m)), v || m.removeAttribute(r);
    }), Sp--, Sp || (es = /* @__PURE__ */ new WeakMap(), es = /* @__PURE__ */ new WeakMap(), Tc = /* @__PURE__ */ new WeakMap(), Dc = {});
  };
}, $u = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = uA(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), fA(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, pA = Object.defineProperty, mn = (e, t) => pA(e, "name", { value: t, configurable: !0 }), ym = "Dialog", [c_, GL] = /* @__PURE__ */ jn(ym), [hA, mr] = c_(ym), u_ = /* @__PURE__ */ mn((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !0
  } = e, u = w.useRef(null), p = w.useRef(null), { nodes: f, registry: h } = zu(), [m, y] = Or({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: ym
  }), [v, b] = w.useState(0), [k, _] = w.useState(0);
  return /* @__PURE__ */ g.jsx(
    hA,
    {
      scope: t,
      triggerRef: u,
      contentRef: p,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: v > 0,
      descriptionPresent: k > 0,
      setTitleCount: b,
      setDescriptionCount: _,
      open: m,
      onOpenChange: y,
      onOpenToggle: w.useCallback(() => y((C) => !C), [y]),
      modal: c,
      branchNodes: f,
      branchRegistry: h,
      children: r
    }
  );
}, "Dialog"), d_ = "DialogPortal", [mA, f_] = c_(d_, {
  forceMount: void 0
}), p_ = /* @__PURE__ */ mn((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = mr(d_, t);
  return /* @__PURE__ */ g.jsx(mA, { scope: t, forceMount: r, children: w.Children.map(i, (c) => /* @__PURE__ */ g.jsx(hr, { present: r || a.open, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, container: s, children: c }) })) });
}, "DialogPortal"), fh = "DialogOverlay", h_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ mn(function(t, r) {
    const i = f_(fh, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = mr(fh, t.__scopeDialog);
    return c.modal ? /* @__PURE__ */ g.jsx(hr, { present: s || c.open, children: /* @__PURE__ */ g.jsx(yA, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), gA = /* @__PURE__ */ Xn("DialogOverlay.RemoveScroll"), yA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ mn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = mr(fh, i), c = Hk(), u = Be(r, c);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ g.jsx(
        el,
        {
          as: gA,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((p) => ({ current: p }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ g.jsx(
            We.div,
            {
              "data-state": vm(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Oa = "DialogContent", m_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ mn(function(t, r) {
    const i = f_(Oa, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = mr(Oa, t.__scopeDialog);
    return /* @__PURE__ */ g.jsx(hr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ g.jsx(vA, { ...a, ref: r }) : /* @__PURE__ */ g.jsx(xA, { ...a, ref: r }) });
  }, "DialogContent")
), vA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ mn(function(t, r) {
    const i = mr(Oa, t.__scopeDialog), s = w.useRef(null), a = Be(r, i.contentRef, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return $u(c);
    }, []), /* @__PURE__ */ g.jsx(
      g_,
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
), xA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ mn(function(t, r) {
    const i = mr(Oa, t.__scopeDialog), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      g_,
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
), g_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ mn(function(t, r) {
    const {
      __scopeDialog: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      "aria-describedby": u,
      children: p,
      ...f
    } = t, h = mr(Oa, i);
    return Es(), /* @__PURE__ */ g.jsx(Au, { registry: h.branchRegistry, children: /* @__PURE__ */ g.jsx(
      Du,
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
            "aria-describedby": h.descriptionPresent ? y_(u, h.descriptionId) : u,
            "data-state": vm(h.open),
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
), wA = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ mn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = mr("DialogTitle", i), { setTitleCount: c } = a;
    return ft(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ g.jsx(We.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), bA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ mn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = mr("DialogDescription", i), { setDescriptionCount: c } = a;
    return ft(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ g.jsx(We.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), kA = "DialogClose", _A = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ mn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = mr(kA, i);
    return /* @__PURE__ */ g.jsx(
      We.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: je(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function y_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
mn(y_, "concatAriaDescribedby");
function vm(e) {
  return e ? "open" : "closed";
}
mn(vm, "getState");
var SA = Object.defineProperty, wt = (e, t) => SA(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Fu(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ jn(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), c = /* @__PURE__ */ wt((k) => {
    const { scope: _, children: C } = k, M = w.useRef(null), E = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ g.jsx(s, { scope: _, itemMap: E, collectionRef: M, children: C });
  }, "CollectionProvider");
  c.displayName = t;
  const u = e + "CollectionSlot", p = /* @__PURE__ */ Xn(u), f = w.forwardRef(
    (k, _) => {
      const { scope: C, children: M } = k, E = a(u, C), N = Be(_, E.collectionRef);
      return /* @__PURE__ */ g.jsx(p, { ref: N, children: M });
    }
  );
  f.displayName = u;
  const h = e + "CollectionItemSlot", m = "data-radix-collection-item", y = /* @__PURE__ */ Xn(h), v = w.forwardRef(
    (k, _) => {
      const { scope: C, children: M, ...E } = k, N = w.useRef(null), D = Be(_, N), j = a(h, C);
      return w.useEffect(() => (j.itemMap.set(N, { ref: N, ...E }), () => void j.itemMap.delete(N))), /* @__PURE__ */ g.jsx(y, { [m]: "", ref: D, children: M });
    }
  );
  v.displayName = h;
  function b(k) {
    const _ = a(e + "CollectionConsumer", k);
    return w.useCallback(() => {
      const M = _.collectionRef.current;
      if (!M) return [];
      const E = Array.from(M.querySelectorAll(`[${m}]`));
      return Array.from(_.itemMap.values()).sort(
        (j, z) => E.indexOf(j.ref.current) - E.indexOf(z.ref.current)
      );
    }, [_.collectionRef, _.itemMap]);
  }
  return wt(b, "useCollection"), [
    { Provider: c, Slot: f, ItemSlot: v },
    b,
    i
  ];
}
wt(Fu, "createCollection");
var ux = /* @__PURE__ */ new WeakMap(), dt, dn, Ac = (dn = class extends Map {
  constructor(r) {
    super(r);
    ky(this, dt);
    Xf(this, dt, [...super.keys()]), ux.set(this, !0);
  }
  set(r, i) {
    return ux.get(this) && !this.has(r) && Dt(this, dt).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), c = a ? this.size : this.size + 1, u = xm(r), p = u >= 0 ? Math.min(u, c - 1) : Math.max(c + u, 0);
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
    const a = new dn(this);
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
    return Xf(this, dt, []), super.clear();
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
    return new dn(s);
  }
  map(r, i) {
    const s = [];
    let a = 0;
    for (const c of this)
      s.push([c[0], Reflect.apply(r, i, [c, a, this])]), a++;
    return new dn(s);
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
    return new dn(i);
  }
  toReversed() {
    const r = new dn();
    for (let i = this.size - 1; i >= 0; i--) {
      const s = this.keyAt(i), a = this.get(s);
      r.set(s, a);
    }
    return r;
  }
  toSpliced(...r) {
    const i = [...this.entries()];
    return i.splice(...r), new dn(i);
  }
  slice(r, i) {
    const s = new dn();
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
}, dt = new WeakMap(), wt(dn, "OrderedDict"), dn);
function Xc(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = v_(e, t);
  return r === -1 ? void 0 : e[r];
}
wt(Xc, "at");
function v_(e, t) {
  const r = e.length, i = xm(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
wt(v_, "toSafeIndex");
function xm(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
wt(xm, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function CA(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ jn(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [c, u] = r(t);
  c.displayName = e + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ wt(({ state: j, ...z }) => j ? /* @__PURE__ */ g.jsx(h, { ...z, state: j }) : /* @__PURE__ */ g.jsx(f, { ...z }), "CollectionProvider");
  p.displayName = t;
  const f = /* @__PURE__ */ wt((j) => {
    const z = M();
    return /* @__PURE__ */ g.jsx(h, { ...j, state: z });
  }, "CollectionInit");
  f.displayName = e + "CollectionInit";
  const h = /* @__PURE__ */ wt((j) => {
    const { scope: z, children: L, state: H } = j, X = w.useRef(null), [U, Q] = w.useState(
      null
    ), Y = Be(X, Q), [I, W] = H, V = w.useRef(
      new Ac()
    ), F = w.useCallback(() => {
      const R = V.current;
      return b_(R) || R.sort(qc), R;
    }, []);
    return w.useEffect(() => {
      if (!U)
        return;
      const R = k_(() => {
        W(($) => {
          const O = $.toSorted(qc);
          return O.some(([A], ee) => $.keyAt(ee) !== A) ? O : $;
        });
      });
      return R.observe(U, {
        childList: !0,
        subtree: !0
      }), () => {
        R.disconnect();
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
    (j, z) => {
      const { scope: L, children: H } = j, X = a(m, L), U = Be(z, X.collectionElementRef);
      return /* @__PURE__ */ g.jsx(y, { ref: U, children: H });
    }
  );
  v.displayName = m;
  const b = e + "CollectionItemSlot", k = "data-radix-collection-item", _ = /* @__PURE__ */ Xn(b), C = w.forwardRef(
    (j, z) => {
      const { scope: L, children: H, ...X } = j, U = w.useRef(null), Q = a(b, L), { setCollection: Y, registryRef: I } = Q, W = w.useRef(X);
      x_(W.current, X) || (W.current = X);
      const V = W.current, F = w.useCallback(
        (O) => {
          const T = I.current;
          O ? T.set(O, {
            ...W.current,
            element: O
          }) : U.current && T.delete(U.current);
        },
        [I]
      ), R = Be(z, F, U);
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
      }, [Y]), /* @__PURE__ */ g.jsx(_, { [k]: "", ref: R, children: H });
    }
  );
  C.displayName = b;
  function M() {
    return w.useState(new Ac());
  }
  wt(M, "useInitCollection");
  function E(j) {
    const { collection: z } = u(e + "CollectionConsumer", j);
    return z;
  }
  wt(E, "useCollection");
  function N(j) {
    const { getCollection: z } = a(e + "CollectionConsumer", j);
    return z;
  }
  return wt(N, "useGetCollection"), [
    { Provider: p, Slot: v, ItemSlot: C },
    {
      createCollectionScope: i,
      useCollection: E,
      useGetCollection: N,
      useInitCollection: M
    }
  ];
}
wt(CA, "createCollection");
function x_(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
wt(x_, "shallowEqual");
function w_(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
wt(w_, "isElementPreceding");
function b_(e) {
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
wt(b_, "isInDocumentOrder");
function qc(e, t) {
  return !e[1].element || !t[1].element ? 0 : w_(e[1].element, t[1].element) ? -1 : 1;
}
wt(qc, "sortByDocumentPosition");
function k_(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
wt(k_, "getChildListObserver");
var EA = Object.defineProperty, NA = (e, t) => EA(e, "name", { value: t, configurable: !0 }), MA = {
  LTR: "ltr"
}, PA = w.createContext(void 0);
function Hu(e) {
  const t = w.useContext(PA);
  return e || t || MA.LTR;
}
NA(Hu, "useDirection");
const jA = ["top", "right", "bottom", "left"], bo = Math.min, Dr = Math.max, pu = Math.round, zc = Math.floor, Ar = (e) => ({
  x: e,
  y: e
}), RA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function __(e, t, r) {
  return Dr(e, bo(t, r));
}
function $r(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function ko(e) {
  return e.split("-")[0];
}
function Ns(e) {
  return e.split("-")[1];
}
function wm(e) {
  return e === "x" ? "y" : "x";
}
function bm(e) {
  return e === "y" ? "height" : "width";
}
function ar(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function km(e) {
  return wm(ar(e));
}
function IA(e, t, r) {
  r === void 0 && (r = !1);
  const i = Ns(e), s = km(e), a = bm(s);
  let c = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (c = hu(c)), [c, hu(c)];
}
function TA(e) {
  const t = hu(e);
  return [ph(e), t, ph(t)];
}
function ph(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const dx = ["left", "right"], fx = ["right", "left"], DA = ["top", "bottom"], AA = ["bottom", "top"];
function zA(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? fx : dx : t ? dx : fx;
    case "left":
    case "right":
      return t ? DA : AA;
    default:
      return [];
  }
}
function OA(e, t, r, i) {
  const s = Ns(e);
  let a = zA(ko(e), r === "start", i);
  return s && (a = a.map((c) => c + "-" + s), t && (a = a.concat(a.map(ph)))), a;
}
function hu(e) {
  const t = ko(e);
  return RA[t] + e.slice(t.length);
}
function LA(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function S_(e) {
  return typeof e != "number" ? LA(e) : {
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
function px(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = ar(t), c = km(t), u = bm(c), p = ko(t), f = a === "y", h = i.x + i.width / 2 - s.width / 2, m = i.y + i.height / 2 - s.height / 2, y = i[u] / 2 - s[u] / 2;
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
  const b = Ns(t);
  return b && (v[c] += y * (b === "end" ? 1 : -1) * (r && f ? -1 : 1)), v;
}
async function $A(e, t) {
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
  } = $r(t, e), b = S_(v), _ = u[y ? m === "floating" ? "reference" : "floating" : m], C = mu(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(_))) == null || r ? _ : _.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
    boundary: f,
    rootBoundary: h,
    strategy: p
  })), M = m === "floating" ? {
    x: i,
    y: s,
    width: c.floating.width,
    height: c.floating.height
  } : c.reference, E = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u.floating)), N = await (a.isElement == null ? void 0 : a.isElement(E)) && await (a.getScale == null ? void 0 : a.getScale(E)) || {
    x: 1,
    y: 1
  }, D = mu(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: u,
    rect: M,
    offsetParent: E,
    strategy: p
  }) : M);
  return {
    top: (C.top - D.top + b.top) / N.y,
    bottom: (D.bottom - C.bottom + b.bottom) / N.y,
    left: (C.left - D.left + b.left) / N.x,
    right: (D.right - C.right + b.right) / N.x
  };
}
const FA = 50, HA = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: c
  } = r, u = c.detectOverflow ? c : {
    ...c,
    detectOverflow: $A
  }, p = await (c.isRTL == null ? void 0 : c.isRTL(t));
  let f = await c.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: h,
    y: m
  } = px(f, i, p), y = i, v = 0;
  const b = {};
  for (let k = 0; k < a.length; k++) {
    const _ = a[k];
    if (!_)
      continue;
    const {
      name: C,
      fn: M
    } = _, {
      x: E,
      y: N,
      data: D,
      reset: j
    } = await M({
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
    h = E ?? h, m = N ?? m, b[C] = {
      ...b[C],
      ...D
    }, j && v < FA && (v++, typeof j == "object" && (j.placement && (y = j.placement), j.rects && (f = j.rects === !0 ? await c.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : j.rects), {
      x: h,
      y: m
    } = px(f, y, p)), k = -1);
  }
  return {
    x: h,
    y: m,
    placement: y,
    strategy: s,
    middlewareData: b
  };
}, VA = (e) => ({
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
    } = $r(e, t) || {};
    if (f == null)
      return {};
    const m = S_(h), y = {
      x: r,
      y: i
    }, v = km(s), b = bm(v), k = await c.getDimensions(f), _ = v === "y", C = _ ? "top" : "left", M = _ ? "bottom" : "right", E = _ ? "clientHeight" : "clientWidth", N = a.reference[b] + a.reference[v] - y[v] - a.floating[b], D = y[v] - a.reference[v], j = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(f));
    let z = j ? j[E] : 0;
    (!z || !await (c.isElement == null ? void 0 : c.isElement(j))) && (z = u.floating[E] || a.floating[b]);
    const L = N / 2 - D / 2, H = z / 2 - k[b] / 2 - 1, X = bo(m[C], H), U = bo(m[M], H), Q = z - k[b] - U, Y = z / 2 - k[b] / 2 + L, I = __(X, Y, Q), W = !p.arrow && Ns(s) != null && Y !== I && a.reference[b] / 2 - (Y < X ? X : U) - k[b] / 2 < 0, V = W ? Y < X ? Y - X : Y - Q : 0;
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
}), BA = function(e) {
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
        ..._
      } = $r(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = ko(s), M = ar(u), E = ko(u) === u, N = await (p.isRTL == null ? void 0 : p.isRTL(f.floating)), D = y || (E || !k ? [hu(u)] : TA(u)), j = b !== "none";
      !y && j && D.push(...OA(u, k, b, N));
      const z = [u, ...D], L = await p.detectOverflow(t, _), H = [];
      let X = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (h && H.push(L[C]), m) {
        const I = IA(s, c, N);
        H.push(L[I[0]], L[I[1]]);
      }
      if (X = [...X, {
        placement: s,
        overflows: H
      }], !H.every((I) => I <= 0)) {
        var U, Q;
        const I = (((U = a.flip) == null ? void 0 : U.index) || 0) + 1, W = z[I];
        if (W && (!(m === "alignment" ? M !== ar(W) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        X.every((R) => ar(R.placement) === M ? R.overflows[0] > 0 : !0)))
          return {
            data: {
              index: I,
              overflows: X
            },
            reset: {
              placement: W
            }
          };
        let V = (Q = X.filter((F) => F.overflows[0] <= 0).sort((F, R) => F.overflows[1] - R.overflows[1])[0]) == null ? void 0 : Q.placement;
        if (!V)
          switch (v) {
            case "bestFit": {
              var Y;
              const F = (Y = X.filter((R) => {
                if (j) {
                  const $ = ar(R.placement);
                  return $ === M || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  $ === "y";
                }
                return !0;
              }).map((R) => [R.placement, R.overflows.filter(($) => $ > 0).reduce(($, O) => $ + O, 0)]).sort((R, $) => R[1] - $[1])[0]) == null ? void 0 : Y[0];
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
function hx(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function mx(e) {
  return jA.some((t) => e[t] >= 0);
}
const WA = function(e) {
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
      } = $r(e, t);
      switch (s) {
        case "referenceHidden": {
          const c = await i.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), u = hx(c, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: mx(u)
            }
          };
        }
        case "escaped": {
          const c = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = hx(c, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: mx(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, C_ = /* @__PURE__ */ new Set(["left", "top"]);
async function UA(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), c = ko(r), u = Ns(r), p = ar(r) === "y", f = C_.has(c) ? -1 : 1, h = a && p ? -1 : 1, m = $r(t, e);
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
const YA = function(e) {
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
      } = t, p = await UA(t, e);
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
}, GA = function(e) {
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
          fn: (M) => {
            let {
              x: E,
              y: N
            } = M;
            return {
              x: E,
              y: N
            };
          }
        },
        ...f
      } = $r(e, t), h = {
        x: r,
        y: i
      }, m = await a.detectOverflow(t, f), y = ar(s), v = wm(y);
      let b = h[v], k = h[y];
      const _ = (M, E) => __(E + m[M === "y" ? "top" : "left"], E, E - m[M === "y" ? "bottom" : "right"]);
      c && (b = _(v, b)), u && (k = _(y, k));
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
}, XA = function(e) {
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
      } = $r(e, t), y = {
        x: s,
        y: a
      }, v = ar(c), b = wm(v);
      let k = y[b], _ = y[v];
      const C = $r(f, t), M = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (h) {
        const D = b === "y" ? "height" : "width", j = u.reference[b] - u.floating[D] + M.mainAxis, z = u.reference[b] + u.reference[D] - M.mainAxis;
        k < j ? k = j : k > z && (k = z);
      }
      if (m) {
        var E, N;
        const D = b === "y" ? "width" : "height", j = C_.has(ko(c)), z = u.reference[v] - u.floating[D] + (j && ((E = p.offset) == null ? void 0 : E[v]) || 0) + (j ? 0 : M.crossAxis), L = u.reference[v] + u.reference[D] + (j ? 0 : ((N = p.offset) == null ? void 0 : N[v]) || 0) - (j ? M.crossAxis : 0);
        _ < z ? _ = z : _ > L && (_ = L);
      }
      return {
        [b]: k,
        [v]: _
      };
    }
  };
}, qA = function(e) {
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
      } = $r(e, t), p = await s.detectOverflow(t, u), f = ko(r), h = Ns(r), m = ar(r) === "y", {
        width: y,
        height: v
      } = i.floating;
      let b, k;
      f === "top" || f === "bottom" ? (b = f, k = h === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (k = f, b = h === "end" ? "top" : "bottom");
      const _ = v - p.top - p.bottom, C = y - p.left - p.right, M = bo(v - p[b], _), E = bo(y - p[k], C), N = t.middlewareData.shift, D = !N;
      let j = M, z = E;
      N != null && N.enabled.x && (z = C), N != null && N.enabled.y && (j = _), D && !h && (m ? z = y - 2 * Dr(p.left, p.right) : j = v - 2 * Dr(p.top, p.bottom)), await c({
        ...t,
        availableWidth: z,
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
function Vu() {
  return typeof window < "u";
}
function Ms(e) {
  return E_(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function tn(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Hr(e) {
  var t;
  return (t = (E_(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function E_(e) {
  return Vu() ? e instanceof Node || e instanceof tn(e).Node : !1;
}
function ur(e) {
  return Vu() ? e instanceof Element || e instanceof tn(e).Element : !1;
}
function Mo(e) {
  return Vu() ? e instanceof HTMLElement || e instanceof tn(e).HTMLElement : !1;
}
function gx(e) {
  return !Vu() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof tn(e).ShadowRoot;
}
function Bu(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: i,
    display: s
  } = dr(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + r) && s !== "inline" && s !== "contents";
}
function KA(e) {
  return /^(table|td|th)$/.test(Ms(e));
}
function Wu(e) {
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
const QA = /transform|translate|scale|rotate|perspective|filter/, ZA = /paint|layout|strict|content/, qo = (e) => !!e && e !== "none";
let Cp;
function _m(e) {
  const t = ur(e) ? dr(e) : e;
  return qo(t.transform) || qo(t.translate) || qo(t.scale) || qo(t.rotate) || qo(t.perspective) || !Sm() && (qo(t.backdropFilter) || qo(t.filter)) || QA.test(t.willChange || "") || ZA.test(t.contain || "");
}
function JA(e) {
  let t = di(e);
  for (; Mo(t) && !La(t); ) {
    if (_m(t))
      return t;
    if (Wu(t))
      return null;
    t = di(t);
  }
  return null;
}
function Sm() {
  return Cp == null && (Cp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Cp;
}
function La(e) {
  return /^(html|body|#document)$/.test(Ms(e));
}
function dr(e) {
  return tn(e).getComputedStyle(e);
}
function Uu(e) {
  return ur(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function di(e) {
  if (Ms(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    gx(e) && e.host || // Fallback.
    Hr(e)
  );
  return gx(t) ? t.host : t;
}
function N_(e) {
  const t = di(e);
  return La(t) ? (e.ownerDocument || e).body : Mo(t) && Bu(t) ? t : N_(t);
}
function $a(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = N_(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), c = tn(s);
  if (a) {
    const u = hh(c);
    return t.concat(c, c.visualViewport || [], Bu(s) ? s : [], u && r ? $a(u) : []);
  } else
    return t.concat(s, $a(s, [], r));
}
function hh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function M_(e) {
  const t = dr(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = Mo(e), a = s ? e.offsetWidth : r, c = s ? e.offsetHeight : i, u = pu(r) !== a || pu(i) !== c;
  return u && (r = a, i = c), {
    width: r,
    height: i,
    $: u
  };
}
function Cm(e) {
  return ur(e) ? e : e.contextElement;
}
function ps(e) {
  const t = Cm(e);
  if (!Mo(t))
    return Ar(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = M_(t);
  let c = (a ? pu(r.width) : r.width) / i, u = (a ? pu(r.height) : r.height) / s;
  return (!c || !Number.isFinite(c)) && (c = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: c,
    y: u
  };
}
const ez = /* @__PURE__ */ Ar(0);
function P_(e) {
  const t = tn(e);
  return !Sm() || !t.visualViewport ? ez : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function tz(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === tn(e);
}
function fi(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = Cm(e);
  let c = Ar(1);
  t && (i ? ur(i) && (c = ps(i)) : c = ps(e));
  const u = tz(a, r, i) ? P_(a) : Ar(0);
  let p = (s.left + u.x) / c.x, f = (s.top + u.y) / c.y, h = s.width / c.x, m = s.height / c.y;
  if (a && i) {
    const y = tn(a), v = ur(i) ? tn(i) : i;
    let b = y, k = hh(b);
    for (; k && v !== b; ) {
      const _ = ps(k), C = k.getBoundingClientRect(), M = dr(k), E = C.left + (k.clientLeft + parseFloat(M.paddingLeft)) * _.x, N = C.top + (k.clientTop + parseFloat(M.paddingTop)) * _.y;
      p *= _.x, f *= _.y, h *= _.x, m *= _.y, p += E, f += N, b = tn(k), k = hh(b);
    }
  }
  return mu({
    width: h,
    height: m,
    x: p,
    y: f
  });
}
function Yu(e, t) {
  const r = Uu(e).scrollLeft;
  return t ? t.left + r : fi(Hr(e)).left + r;
}
function j_(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - Yu(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function nz(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", c = Hr(i), u = t ? Wu(t.floating) : !1;
  if (i === c || u && a)
    return r;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, f = Ar(1);
  const h = Ar(0), m = Mo(i);
  if ((m || !a) && ((Ms(i) !== "body" || Bu(c)) && (p = Uu(i)), m)) {
    const v = fi(i);
    f = ps(i), h.x = v.x + i.clientLeft, h.y = v.y + i.clientTop;
  }
  const y = c && !m && !a ? j_(c, p) : Ar(0);
  return {
    width: r.width * f.x,
    height: r.height * f.y,
    x: r.x * f.x - p.scrollLeft * f.x + h.x + y.x,
    y: r.y * f.y - p.scrollTop * f.y + h.y + y.y
  };
}
function rz(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function oz(e) {
  const t = Uu(e), r = e.ownerDocument.body, i = Dr(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = Dr(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + Yu(e);
  const c = -t.scrollTop;
  return dr(r).direction === "rtl" && (a += Dr(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: c
  };
}
const iz = 25;
function sz(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = tn(e), a = Hr(e), c = s.visualViewport;
  let u = a.clientWidth, p = a.clientHeight, f = 0, h = 0;
  if (c) {
    const y = !Sm() || t === "fixed";
    i ? y || (f = -c.offsetLeft, h = -c.offsetTop) : (u = c.width, p = c.height, y && (f = c.offsetLeft, h = c.offsetTop));
  }
  if (Yu(a) <= 0) {
    const y = a.ownerDocument, v = y.body, b = getComputedStyle(v), k = y.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, _ = Math.abs(a.clientWidth - v.clientWidth - k), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? _ / 2 : _;
    C <= iz && (u -= C);
  }
  return {
    width: u,
    height: p,
    x: f,
    y: h
  };
}
function az(e, t) {
  const r = fi(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = ps(e), c = e.clientWidth * a.x, u = e.clientHeight * a.y, p = s * a.x, f = i * a.y;
  return {
    width: c,
    height: u,
    x: p,
    y: f
  };
}
function yx(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = sz(e, r, t);
  else if (t === "document")
    i = oz(Hr(e));
  else if (ur(t))
    i = az(t, r);
  else {
    const s = P_(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return mu(i);
}
function lz(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = $a(e, [], !1).filter((u) => ur(u) && Ms(u) !== "body"), s = null;
  const a = dr(e).position === "fixed";
  let c = a ? di(e) : e;
  for (; ur(c) && !La(c); ) {
    const u = dr(c), p = _m(c), f = s ? s.position : a ? "fixed" : "";
    !p && (f === "fixed" || f === "absolute" && u.position === "static") ? i = i.filter((m) => m !== c) : s = u, c = di(c);
  }
  return t.set(e, i), i;
}
function cz(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const c = [...r === "clippingAncestors" ? Wu(t) ? [] : lz(t, this._c) : [].concat(r), i], u = yx(t, c[0], s);
  let p = u.top, f = u.right, h = u.bottom, m = u.left;
  for (let y = 1; y < c.length; y++) {
    const v = yx(t, c[y], s);
    p = Dr(v.top, p), f = bo(v.right, f), h = bo(v.bottom, h), m = Dr(v.left, m);
  }
  return {
    width: f - m,
    height: h - p,
    x: m,
    y: p
  };
}
function uz(e) {
  const {
    width: t,
    height: r
  } = M_(e);
  return {
    width: t,
    height: r
  };
}
function dz(e, t, r) {
  const i = Mo(t), s = Hr(t), a = r === "fixed", c = fi(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = Ar(0);
  if ((i || !a) && ((Ms(t) !== "body" || Bu(s)) && (u = Uu(t)), i)) {
    const y = fi(t, !0, a, t);
    p.x = y.x + t.clientLeft, p.y = y.y + t.clientTop;
  }
  !i && s && (p.x = Yu(s));
  const f = s && !i && !a ? j_(s, u) : Ar(0), h = c.left + u.scrollLeft - p.x - f.x, m = c.top + u.scrollTop - p.y - f.y;
  return {
    x: h,
    y: m,
    width: c.width,
    height: c.height
  };
}
function Ep(e) {
  return dr(e).position === "static";
}
function vx(e, t) {
  if (!Mo(e) || dr(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Hr(e) === r && (r = r.ownerDocument.body), r;
}
function R_(e, t) {
  const r = tn(e);
  if (Wu(e))
    return r;
  if (!Mo(e)) {
    let s = di(e);
    for (; s && !La(s); ) {
      if (ur(s) && !Ep(s))
        return s;
      s = di(s);
    }
    return r;
  }
  let i = vx(e, t);
  for (; i && KA(i) && Ep(i); )
    i = vx(i, t);
  return i && La(i) && Ep(i) && !_m(i) ? r : i || JA(e) || r;
}
const fz = async function(e) {
  const t = this.getOffsetParent || R_, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: dz(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function pz(e) {
  return dr(e).direction === "rtl";
}
const hz = {
  convertOffsetParentRelativeRectToViewportRelativeRect: nz,
  getDocumentElement: Hr,
  getClippingRect: cz,
  getOffsetParent: R_,
  getElementRects: fz,
  getClientRects: rz,
  getDimensions: uz,
  getScale: ps,
  isElement: ur,
  isRTL: pz
};
function I_(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function mz(e, t, r) {
  let i = null, s;
  const a = Hr(e);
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
      height: _
    } = y;
    if (h || t(), !k || !_)
      return;
    const C = zc(b), M = zc(a.clientWidth - (v + k)), E = zc(a.clientHeight - (b + _)), N = zc(v), j = {
      rootMargin: -C + "px " + -M + "px " + -E + "px " + -N + "px",
      threshold: Dr(0, bo(1, m)) || 1
    };
    let z = !0;
    function L(H) {
      const X = H[0].intersectionRatio;
      if (!I_(y, e.getBoundingClientRect()))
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
        ...j,
        // Handle <iframe>s
        root: a.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(L, j);
    }
    i.observe(e);
  }
  const p = tn(e), f = () => u(r);
  return p.addEventListener("resize", f), u(!0), () => {
    p.removeEventListener("resize", f), c();
  };
}
function gz(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: c = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = i, f = Cm(e), h = s || a ? [...f ? $a(f) : [], ...t ? $a(t) : []] : [];
  h.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const m = f && u ? mz(f, r, a) : null;
  let y = -1, v = null;
  c && (v = new ResizeObserver((C) => {
    let [M] = C;
    M && M.target === f && v && t && (v.unobserve(t), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
      var E;
      (E = v) == null || E.observe(t);
    })), r();
  }), f && !p && v.observe(f), t && v.observe(t));
  let b, k = p ? fi(e) : null;
  p && _();
  function _() {
    const C = fi(e);
    k && !I_(k, C) && r(), k = C, b = requestAnimationFrame(_);
  }
  return r(), () => {
    var C;
    h.forEach((M) => {
      s && M.removeEventListener("scroll", r), a && M.removeEventListener("resize", r);
    }), m == null || m(), (C = v) == null || C.disconnect(), v = null, p && cancelAnimationFrame(b);
  };
}
const yz = YA, vz = GA, xz = BA, wz = qA, bz = WA, xx = VA, kz = XA, _z = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...hz,
    ...s.platform,
    _c: i
  };
  return HA(e, t, {
    ...s,
    platform: a
  });
};
var Sz = typeof document < "u", Cz = function() {
}, Kc = Sz ? w.useLayoutEffect : Cz;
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
function T_(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function wx(e, t) {
  const r = T_(e);
  return Math.round(t * r) / r;
}
function Np(e) {
  const t = w.useRef(e);
  return Kc(() => {
    t.current = e;
  }), t;
}
function Ez(e) {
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
  const [b, k] = w.useState(null), [_, C] = w.useState(null), M = w.useCallback((R) => {
    R !== j.current && (j.current = R, k(R));
  }, []), E = w.useCallback((R) => {
    R !== z.current && (z.current = R, C(R));
  }, []), N = a || b, D = c || _, j = w.useRef(null), z = w.useRef(null), L = w.useRef(h), H = p != null, X = Np(p), U = Np(s), Q = Np(f), Y = w.useCallback(() => {
    if (!j.current || !z.current)
      return;
    const R = {
      placement: t,
      strategy: r,
      middleware: y
    };
    U.current && (R.platform = U.current), _z(j.current, z.current, R).then(($) => {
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
    f === !1 && L.current.isPositioned && (L.current.isPositioned = !1, m((R) => ({
      ...R,
      isPositioned: !1
    })));
  }, [f]);
  const I = w.useRef(!1);
  Kc(() => (I.current = !0, () => {
    I.current = !1;
  }), []), Kc(() => {
    if (N && (j.current = N), D && (z.current = D), N && D) {
      if (X.current)
        return X.current(N, D, Y);
      Y();
    }
  }, [N, D, Y, X, H]);
  const W = w.useMemo(() => ({
    reference: j,
    floating: z,
    setReference: M,
    setFloating: E
  }), [M, E]), V = w.useMemo(() => ({
    reference: N,
    floating: D
  }), [N, D]), F = w.useMemo(() => {
    const R = {
      position: r,
      left: 0,
      top: 0
    };
    if (!V.floating)
      return R;
    const $ = wx(V.floating, h.x), O = wx(V.floating, h.y);
    return u ? {
      ...R,
      transform: "translate(" + $ + "px, " + O + "px)",
      ...T_(V.floating) >= 1.5 && {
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
const Nz = (e) => {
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
      return i && t(i) ? i.current != null ? xx({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? xx({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, Mz = (e, t) => {
  const r = yz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, Pz = (e, t) => {
  const r = vz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, jz = (e, t) => ({
  fn: kz(e).fn,
  options: [e, t]
}), Rz = (e, t) => {
  const r = xz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, Iz = (e, t) => {
  const r = wz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, Tz = (e, t) => {
  const r = bz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, Dz = (e, t) => {
  const r = Nz(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var Az = Object.defineProperty, zz = (e, t) => Az(e, "name", { value: t, configurable: !0 });
function Em(e) {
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
zz(Em, "useSize");
var Oz = Object.defineProperty, xo = (e, t) => Oz(e, "name", { value: t, configurable: !0 }), bx = {
  Partial: "partial"
}, kx = {
  Optimized: "optimized",
  Always: "always"
}, D_ = "Popper", [A_, Po] = /* @__PURE__ */ jn(D_), [Lz, z_] = A_(D_), Gu = /* @__PURE__ */ xo((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = w.useState(null), [a, c] = w.useState(void 0);
  return /* @__PURE__ */ g.jsx(
    Lz,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: c,
      children: r
    }
  );
}, "Popper"), $z = "PopperAnchor", Xu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ xo(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, c = z_($z, i), u = w.useRef(null), p = c.onAnchorChange, f = w.useCallback(
      (k) => {
        u.current = k, k && p(k);
      },
      [p]
    ), h = Be(r, f), m = w.useRef(null);
    w.useEffect(() => {
      if (!s)
        return;
      const k = m.current;
      m.current = s.current, k !== m.current && p(m.current);
    });
    const y = c.placementState && Ku(c.placementState), v = y == null ? void 0 : y[0], b = y == null ? void 0 : y[1];
    return s ? null : /* @__PURE__ */ g.jsx(
      We.div,
      {
        "data-radix-popper-side": v,
        "data-radix-popper-align": b,
        ...a,
        ref: h
      }
    );
  }, "PopperAnchor")
), O_ = "PopperContent", [Fz, XL] = A_(O_), qu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ xo(function(t, r) {
    var oe, K, de, ue, ce, se, xe;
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
      sticky: y = bx.Partial,
      hideWhenDetached: v = !1,
      updatePositionStrategy: b = kx.Optimized,
      onPlaced: k,
      ..._
    } = t, C = z_(O_, i), [M, E] = w.useState(null), N = Be(r, E), [D, j] = w.useState(null), z = Em(D), L = (z == null ? void 0 : z.width) ?? 0, H = (z == null ? void 0 : z.height) ?? 0, X = s + (c !== "center" ? "-" + c : ""), U = typeof m == "number" ? m : { top: 0, right: 0, bottom: 0, left: 0, ...m }, Q = Array.isArray(h) ? h : [h], Y = Q.length > 0, I = {
      padding: U,
      boundary: Q.filter(L_),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: Y
    }, { refs: W, floatingStyles: V, placement: F, isPositioned: R, middlewareData: $ } = Ez({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: X,
      whileElementsMounted: /* @__PURE__ */ xo((...Ee) => gz(...Ee, {
        animationFrame: b === kx.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        Mz({ mainAxis: a + H, alignmentAxis: u }),
        f && Pz({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...y === bx.Partial ? { limiter: jz() } : {},
          ...I
        }),
        f && Rz({ ...I }),
        Iz({
          ...I,
          apply: /* @__PURE__ */ xo(({ elements: Ee, rects: Ie, availableWidth: Je, availableHeight: Xe }) => {
            const { width: rt, height: qe } = Ie.reference, _t = Ee.floating.style;
            _t.setProperty("--radix-popper-available-width", `${Je}px`), _t.setProperty("--radix-popper-available-height", `${Xe}px`), _t.setProperty("--radix-popper-anchor-width", `${rt}px`), _t.setProperty("--radix-popper-anchor-height", `${qe}px`);
          }, "apply")
        }),
        D && Dz({ element: D, padding: p }),
        Hz({ arrowWidth: L, arrowHeight: H }),
        v && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        Tz(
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
    const [T, A] = Ku(F), ee = Pn(k);
    ft(() => {
      R && (ee == null || ee());
    }, [R, ee]);
    const ie = (oe = $.arrow) == null ? void 0 : oe.x, te = (K = $.arrow) == null ? void 0 : K.y, J = ((de = $.arrow) == null ? void 0 : de.centerOffset) !== 0, [le, q] = w.useState();
    return ft(() => {
      M && q(window.getComputedStyle(M).zIndex);
    }, [M]), /* @__PURE__ */ g.jsx(
      "div",
      {
        ref: W.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...V,
          transform: R ? V.transform : "translate(0, -200%)",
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
          Fz,
          {
            scope: i,
            placedSide: T,
            placedAlign: A,
            onArrowChange: j,
            arrowX: ie,
            arrowY: te,
            shouldHideArrow: J,
            children: /* @__PURE__ */ g.jsx(
              We.div,
              {
                "data-side": T,
                "data-align": A,
                ..._,
                ref: N,
                style: {
                  ..._.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: R ? (xe = _.style) == null ? void 0 : xe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function L_(e) {
  return e !== null;
}
xo(L_, "isNotNull");
var Hz = /* @__PURE__ */ xo((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var _, C, M;
    const { placement: r, rects: i, middlewareData: s } = t, c = ((_ = s.arrow) == null ? void 0 : _.centerOffset) !== 0, u = c ? 0 : e.arrowWidth, p = c ? 0 : e.arrowHeight, [f, h] = Ku(r), m = { start: "0%", center: "50%", end: "100%" }[h], y = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, v = (((M = s.arrow) == null ? void 0 : M.y) ?? 0) + p / 2;
    let b = "", k = "";
    return f === "bottom" ? (b = c ? m : `${y}px`, k = `${-p}px`) : f === "top" ? (b = c ? m : `${y}px`, k = `${i.floating.height + p}px`) : f === "right" ? (b = `${-p}px`, k = c ? m : `${v}px`) : f === "left" && (b = `${i.floating.width + p}px`, k = c ? m : `${v}px`), { data: { x: b, y: k } };
  }
}), "transformOrigin");
function Ku(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
xo(Ku, "getSideAndAlignFromPlacement");
var Vz = Object.defineProperty, Nm = (e, t) => Vz(e, "name", { value: t, configurable: !0 }), Mp = !1;
function $_() {
  const [e, t] = w.useState(Mp);
  return w.useEffect(() => {
    Mp || (Mp = !0, t(!0));
  }, []), e;
}
Nm($_, "useIsHydrated");
var F_ = mi[" useSyncExternalStore ".trim().toString()];
function H_() {
  return () => {
  };
}
Nm(H_, "subscribe");
function V_() {
  return F_(
    H_,
    () => !0,
    () => !1
  );
}
Nm(V_, "useIsHydratedModern");
var Bz = typeof F_ == "function" ? V_ : $_, Wz = Object.defineProperty, yi = (e, t) => Wz(e, "name", { value: t, configurable: !0 }), Pp = "rovingFocusGroup.onEntryFocus", Uz = { bubbles: !1, cancelable: !0 }, Qu = "RovingFocusGroup", [mh, B_, Yz] = /* @__PURE__ */ Fu(Qu), [Gz, W_] = /* @__PURE__ */ jn(
  Qu,
  [Yz]
), _x = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, Xz = {
  RTL: "rtl"
}, [qz, Kz] = Gz(Qu), Qz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yi(function(t, r) {
    return /* @__PURE__ */ g.jsx(mh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ g.jsx(mh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ g.jsx(Zz, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), Zz = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ yi(function(t, r) {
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
  } = t, v = w.useRef(null), b = Be(r, v), k = Hu(c), [_, C] = Or({
    prop: u,
    defaultProp: p ?? null,
    onChange: f,
    caller: Qu
  }), [M, E] = w.useState(!1), N = Pn(h), D = B_(i), j = w.useRef(!1), [z, L] = w.useState(0);
  return w.useEffect(() => {
    const H = v.current;
    if (H)
      return H.addEventListener(Pp, N), () => H.removeEventListener(Pp, N);
  }, [N]), /* @__PURE__ */ g.jsx(
    qz,
    {
      scope: i,
      orientation: s,
      dir: k,
      loop: a,
      currentTabStopId: _,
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
        We.div,
        {
          tabIndex: M || z === 0 ? -1 : 0,
          "data-orientation": s,
          ...y,
          ref: b,
          style: { outline: "none", ...t.style },
          onMouseDown: je(t.onMouseDown, () => {
            j.current = !0;
          }),
          onFocus: je(t.onFocus, (H) => {
            const X = !j.current;
            if (H.target === H.currentTarget && X && !M) {
              const U = new CustomEvent(Pp, Uz);
              if (H.currentTarget.dispatchEvent(U), !U.defaultPrevented) {
                const Q = D().filter((F) => F.focusable), Y = Q.find((F) => F.active), I = Q.find((F) => F.id === _), V = [Y, I, ...Q].filter(
                  Boolean
                ).map((F) => F.ref.current);
                Mm(V, m);
              }
            }
            j.current = !1;
          }),
          onBlur: je(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), Jz = "RovingFocusGroupItem", eO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yi(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: c,
      children: u,
      ...p
    } = t, f = kt(), h = c || f, m = Kz(Jz, i), y = m.currentTabStopId === h, v = B_(i), { onFocusableItemAdd: b, onFocusableItemRemove: k, currentTabStopId: _ } = m, C = Bz();
    return ft(() => {
      if (!(!C || !s))
        return b(), () => k();
    }, [C, s, b, k]), w.useEffect(() => {
      if (!(C || !s))
        return b(), () => k();
    }, [C, s, b, k]), /* @__PURE__ */ g.jsx(
      mh.ItemSlot,
      {
        scope: i,
        id: h,
        focusable: s,
        active: a,
        children: /* @__PURE__ */ g.jsx(
          We.span,
          {
            tabIndex: y ? 0 : -1,
            "data-orientation": m.orientation,
            ...p,
            ref: r,
            onMouseDown: je(t.onMouseDown, (M) => {
              s ? m.onItemFocus(h) : M.preventDefault();
            }),
            onFocus: je(t.onFocus, () => m.onItemFocus(h)),
            onKeyDown: je(t.onKeyDown, (M) => {
              if (M.key === "Tab" && M.shiftKey) {
                m.onItemShiftTab();
                return;
              }
              if (M.target !== M.currentTarget) return;
              const E = Y_(M, m.orientation, m.dir);
              if (E !== void 0) {
                if (M.metaKey || M.ctrlKey || M.altKey || M.shiftKey) return;
                M.preventDefault();
                let D = v().filter((j) => j.focusable).map((j) => j.ref.current);
                if (E === "last") D.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && D.reverse();
                  const j = D.indexOf(M.currentTarget);
                  D = m.loop ? G_(D, j + 1) : D.slice(j + 1);
                }
                setTimeout(() => Mm(D));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: y, hasTabStop: _ != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), tO = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function U_(e, t) {
  return t !== Xz.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
yi(U_, "getDirectionAwareKey");
function Y_(e, t, r) {
  const i = U_(e.key, r);
  if (!(t === _x.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === _x.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return tO[i];
}
yi(Y_, "getFocusIntent");
function Mm(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
yi(Mm, "focusFirst");
function G_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
yi(G_, "wrapArray");
var nO = Object.defineProperty, nt = (e, t) => nO(e, "name", { value: t, configurable: !0 }), rO = ["Enter", " "], oO = ["ArrowDown", "PageUp", "Home"], X_ = ["ArrowUp", "PageDown", "End"], iO = [...oO, ...X_], Zu = "Menu", [gh, sO, aO] = /* @__PURE__ */ Fu(Zu), [vi, q_] = /* @__PURE__ */ jn(Zu, [
  aO,
  Po,
  W_
]), Pm = Po(), K_ = W_(), [lO, tl] = vi(Zu), [cO, jm] = vi(Zu), uO = /* @__PURE__ */ nt((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: c = !0 } = e, u = Pm(t), [p, f] = w.useState(null), h = w.useRef(!1), m = Pn(a), y = Hu(s);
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
  }, [r, m]), /* @__PURE__ */ g.jsx(Gu, { ...u, children: /* @__PURE__ */ g.jsx(
    lO,
    {
      scope: t,
      open: r,
      onOpenChange: m,
      content: p,
      onContentChange: f,
      children: /* @__PURE__ */ g.jsx(
        cO,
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
}, "Menu"), dO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ nt(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = Pm(i);
    return /* @__PURE__ */ g.jsx(Xu, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), Q_ = "MenuPortal", [fO, pO] = vi(Q_, {
  forceMount: void 0
}), hO = /* @__PURE__ */ nt((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = tl(Q_, t);
  return /* @__PURE__ */ g.jsx(fO, { scope: t, forceMount: r, children: /* @__PURE__ */ g.jsx(hr, { present: r || a.open, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), wo = "MenuContent", [mO, Z_] = vi(wo), gO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ nt(function(t, r) {
    const i = pO(wo, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, c = tl(wo, t.__scopeMenu), u = jm(wo, t.__scopeMenu);
    return /* @__PURE__ */ g.jsx(gh.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ g.jsx(hr, { present: s || c.open, children: /* @__PURE__ */ g.jsx(gh.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ g.jsx(yO, { ...a, ref: r }) : /* @__PURE__ */ g.jsx(vO, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), yO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nt(function(t, r) {
    const i = tl(wo, t.__scopeMenu), s = w.useRef(null), a = Be(r, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return $u(c);
    }, []), /* @__PURE__ */ g.jsx(
      J_,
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
), vO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ nt(function(t, r) {
  const i = tl(wo, t.__scopeMenu);
  return /* @__PURE__ */ g.jsx(
    J_,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), xO = /* @__PURE__ */ Xn("MenuContent.ScrollLock"), J_ = /* @__PURE__ */ w.forwardRef(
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
      ..._
    } = t, C = tl(wo, i), M = jm(wo, i), E = Pm(i), N = K_(i), D = sO(i), [j, z] = w.useState(null), L = w.useRef(null), [H, X] = w.useState(null);
    Ou(H);
    const { nodes: U, registry: Q } = zu(), Y = !!(a || k), I = Be(
      r,
      L,
      C.onContentChange,
      X
    ), W = w.useRef(0), V = w.useRef(""), F = w.useRef(0), R = w.useRef(null), $ = w.useRef("right"), O = w.useRef(0), T = w.useMemo(
      () => k ? [L, ...U.map((J) => ({ current: J }))] : [],
      [L, U, k]
    ), A = k ? el : w.Fragment, ee = k ? {
      as: xO,
      allowPinchZoom: !0,
      shards: T
    } : void 0, ie = /* @__PURE__ */ nt((J) => {
      var xe, Ee;
      const le = V.current + J, q = D().filter((Ie) => !Ie.disabled), oe = document.activeElement, K = (xe = q.find((Ie) => Ie.ref.current === oe)) == null ? void 0 : xe.textValue, de = q.map((Ie) => Ie.textValue), ue = oS(de, le, K), ce = (Ee = q.find((Ie) => Ie.textValue === ue)) == null ? void 0 : Ee.ref.current;
      function se(Ie) {
        V.current = Ie, window.clearTimeout(W.current), Ie !== "" && (W.current = window.setTimeout(() => se(""), 1e3));
      }
      nt(se, "updateSearch"), se(le), ce && setTimeout(() => ce.focus());
    }, "handleTypeaheadSearch");
    w.useEffect(() => () => window.clearTimeout(W.current), []), Es();
    const te = w.useCallback((J) => {
      var q, oe;
      return $.current === ((q = R.current) == null ? void 0 : q.side) && sS(J, (oe = R.current) == null ? void 0 : oe.area);
    }, []);
    return /* @__PURE__ */ g.jsx(
      mO,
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
          R.current = J;
        }, []),
        children: /* @__PURE__ */ g.jsx(Au, { registry: Y ? Q : null, children: /* @__PURE__ */ g.jsx(A, { ...ee, children: /* @__PURE__ */ g.jsx(
          Du,
          {
            asChild: !0,
            trapped: a,
            branches: U,
            onMountAutoFocus: je(c, (J) => {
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
                  Qz,
                  {
                    asChild: !0,
                    ...N,
                    dir: M.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: j,
                    onCurrentTabStopIdChange: z,
                    onEntryFocus: je(f, (J) => {
                      M.isUsingKeyboardRef.current || J.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ g.jsx(
                      qu,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": eS(C.open),
                        "data-radix-menu-content": "",
                        dir: M.dir,
                        ...E,
                        ..._,
                        ref: I,
                        style: { outline: "none", ..._.style },
                        onKeyDown: je(_.onKeyDown, (J) => {
                          const q = J.target.closest("[data-radix-menu-content]") === J.currentTarget, oe = J.ctrlKey || J.altKey || J.metaKey, K = J.key.length === 1;
                          q && (J.key === "Tab" && J.preventDefault(), !oe && K && ie(J.key));
                          const de = L.current;
                          if (J.target !== de || !iO.includes(J.key)) return;
                          J.preventDefault();
                          const ce = D().filter((se) => !se.disabled).map((se) => se.ref.current);
                          X_.includes(J.key) && ce.reverse(), nS(ce);
                        }),
                        onBlur: je(t.onBlur, (J) => {
                          J.currentTarget.contains(J.target) || (window.clearTimeout(W.current), V.current = "");
                        }),
                        onPointerMove: je(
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
), yh = "MenuItem", Sx = "menu.itemSelect", wO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nt(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, c = w.useRef(null), u = jm(yh, t.__scopeMenu), p = Z_(yh, t.__scopeMenu), f = Be(r, c), h = w.useRef(!1), m = /* @__PURE__ */ nt(() => {
      const y = c.current;
      if (!i && y) {
        const v = new CustomEvent(Sx, { bubbles: !0, cancelable: !0 });
        y.addEventListener(Sx, (b) => s == null ? void 0 : s(b), { once: !0 }), pm(y, v), v.defaultPrevented ? h.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ g.jsx(
      bO,
      {
        ...a,
        ref: f,
        disabled: i,
        onClick: je(t.onClick, m),
        onPointerDown: (y) => {
          var v;
          (v = t.onPointerDown) == null || v.call(t, y), h.current = !0;
        },
        onPointerUp: je(t.onPointerUp, (y) => {
          var v;
          h.current || (v = y.currentTarget) == null || v.click();
        }),
        onKeyDown: je(t.onKeyDown, (y) => {
          i || y.target !== y.currentTarget || p.searchRef.current !== "" && y.key === " " || rO.includes(y.key) && (y.currentTarget.click(), y.preventDefault());
        })
      }
    );
  }, "MenuItem")
), bO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ nt(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...c } = t, u = Z_(yh, i), p = K_(i), f = w.useRef(null), h = Be(r, f), [m, y] = w.useState(!1), [v, b] = w.useState("");
    return w.useEffect(() => {
      const k = f.current;
      k && b((k.textContent ?? "").trim());
    }, [c.children]), /* @__PURE__ */ g.jsx(
      gh.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? v,
        children: /* @__PURE__ */ g.jsx(eO, { asChild: !0, ...p, focusable: !s, children: /* @__PURE__ */ g.jsx(
          We.div,
          {
            role: "menuitem",
            "data-highlighted": m ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...c,
            ref: h,
            onPointerMove: je(
              t.onPointerMove,
              yu((k) => {
                s ? u.onItemLeave(k) : (u.onItemEnter(k), k.defaultPrevented || k.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: je(
              t.onPointerLeave,
              yu((k) => u.onItemLeave(k))
            ),
            onFocus: je(t.onFocus, () => y(!0)),
            onBlur: je(t.onBlur, () => y(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), kO = "MenuRadioGroup", [qL, KL] = vi(
  kO,
  { value: void 0, onValueChange: /* @__PURE__ */ nt(() => {
  }, "onValueChange") }
), _O = "MenuItemIndicator", [QL, ZL] = vi(
  _O,
  { checked: !1 }
), SO = "MenuSub", [JL, e$] = vi(SO);
function eS(e) {
  return e ? "open" : "closed";
}
nt(eS, "getOpenState");
function tS(e) {
  return e === "indeterminate";
}
nt(tS, "isIndeterminate");
function CO(e) {
  return tS(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
nt(CO, "getCheckedState");
function nS(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
nt(nS, "focusFirst");
function rS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
nt(rS, "wrapArray");
function oS(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = rS(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
nt(oS, "getNextMatch");
function iS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, h = u.y, m = p.x, y = p.y;
    h > i != y > i && r < (m - f) * (i - h) / (y - h) + f && (s = !s);
  }
  return s;
}
nt(iS, "isPointInPolygon");
function sS(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return iS(r, t);
}
nt(sS, "isPointerInGraceArea");
function yu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
nt(yu, "whenMouse");
var EO = Object.defineProperty, nl = (e, t) => EO(e, "name", { value: t, configurable: !0 }), Rm = "DropdownMenu", [NO, t$] = /* @__PURE__ */ jn(
  Rm,
  [q_]
), rl = q_(), [MO, aS] = NO(Rm), PO = /* @__PURE__ */ nl((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: c,
    modal: u = !0
  } = e, p = rl(t), f = w.useRef(null), [h, m] = Or({
    prop: s,
    defaultProp: a ?? !1,
    onChange: c,
    caller: Rm
  });
  return /* @__PURE__ */ g.jsx(
    MO,
    {
      scope: t,
      triggerId: kt(),
      triggerRef: f,
      contentId: kt(),
      open: h,
      onOpenChange: m,
      onOpenToggle: w.useCallback(() => m((y) => !y), [m]),
      modal: u,
      children: /* @__PURE__ */ g.jsx(uO, { ...p, open: h, onOpenChange: m, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), jO = "DropdownMenuTrigger", RO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nl(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, c = aS(jO, i), u = rl(i), p = Be(r, c.triggerRef);
    return /* @__PURE__ */ g.jsx(dO, { asChild: !0, ...u, children: /* @__PURE__ */ g.jsx(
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
), IO = /* @__PURE__ */ nl((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = rl(t);
  return /* @__PURE__ */ g.jsx(hO, { ...i, ...r });
}, "DropdownMenuPortal"), TO = "DropdownMenuContent", DO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nl(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = aS(TO, i), c = rl(i), u = w.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      gO,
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
), AO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ nl(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = rl(i);
    return /* @__PURE__ */ g.jsx(wO, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), zO = Object.defineProperty, Vr = (e, t) => zO(e, "name", { value: t, configurable: !0 }), Im = "Popover", [lS, n$] = /* @__PURE__ */ jn(Im, [
  Po
]), Tm = Po(), [OO, Ps] = lS(Im), LO = /* @__PURE__ */ Vr((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !1
  } = e, u = Tm(t), p = w.useRef(null), [f, h] = w.useState(!1), [m, y] = w.useState(0), [v, b] = w.useState(0), [k, _] = Or({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Im
  });
  return /* @__PURE__ */ g.jsx(Gu, { ...u, children: /* @__PURE__ */ g.jsx(
    OO,
    {
      scope: t,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: m > 0,
      descriptionPresent: v > 0,
      setTitleCount: y,
      setDescriptionCount: b,
      triggerRef: p,
      open: k,
      onOpenChange: _,
      onOpenToggle: w.useCallback(() => _((C) => !C), [_]),
      hasCustomAnchor: f,
      onCustomAnchorAdd: w.useCallback(() => h(!0), []),
      onCustomAnchorRemove: w.useCallback(() => h(!1), []),
      modal: c,
      children: r
    }
  ) });
}, "Popover"), $O = "PopoverTrigger", FO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Vr(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = Ps($O, i), c = Tm(i), u = Be(r, a.triggerRef), p = /* @__PURE__ */ g.jsx(
      We.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": Dm(a.open),
        ...s,
        ref: u,
        onClick: je(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? p : /* @__PURE__ */ g.jsx(Xu, { asChild: !0, ...c, children: p });
  }, "PopoverTrigger")
), cS = "PopoverPortal", [HO, VO] = lS(cS, {
  forceMount: void 0
}), BO = /* @__PURE__ */ Vr((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = Ps(cS, t);
  return /* @__PURE__ */ g.jsx(HO, { scope: t, forceMount: r, children: /* @__PURE__ */ g.jsx(hr, { present: r || a.open, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), Fa = "PopoverContent", WO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vr(function(t, r) {
    const i = VO(Fa, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, c = Ps(Fa, t.__scopePopover);
    return /* @__PURE__ */ g.jsx(hr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ g.jsx(YO, { ...a, ref: r }) : /* @__PURE__ */ g.jsx(GO, { ...a, ref: r }) });
  }, "PopoverContent")
), UO = /* @__PURE__ */ Xn("PopoverContent.RemoveScroll"), YO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vr(function(t, r) {
    const i = Ps(Fa, t.__scopePopover), s = w.useRef(null), a = Be(r, s), c = w.useRef(!1), { nodes: u, registry: p } = zu();
    return w.useEffect(() => {
      const f = s.current;
      if (f) return $u(f);
    }, []), /* @__PURE__ */ g.jsx(
      el,
      {
        as: UO,
        allowPinchZoom: !0,
        shards: w.useMemo(
          () => [s, ...u.map((f) => ({ current: f }))],
          [s, u]
        ),
        children: /* @__PURE__ */ g.jsx(
          uS,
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
                const h = f.detail.originalEvent, m = h.button === 0 && h.ctrlKey === !0, y = h.button === 2 || m;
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
), GO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vr(function(t, r) {
    const i = Ps(Fa, t.__scopePopover), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      uS,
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
), uS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vr(function(t, r) {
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
    } = t, _ = Ps(Fa, i), C = Tm(i), [M, E] = w.useState(null), N = Be(r, E);
    return Ou(M), Es(), /* @__PURE__ */ g.jsx(Au, { registry: b, children: /* @__PURE__ */ g.jsx(
      Du,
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
            onDismiss: () => _.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ g.jsx(
              qu,
              {
                "data-state": Dm(_.open),
                role: "dialog",
                id: _.contentId,
                "aria-labelledby": _.titlePresent ? _.titleId : void 0,
                "aria-describedby": _.descriptionPresent ? dS(y, _.descriptionId) : y,
                ...C,
                ...k,
                ref: N,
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
function Dm(e) {
  return e ? "open" : "closed";
}
Vr(Dm, "getState");
function dS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Vr(dS, "concatAriaDescribedby");
var XO = Object.defineProperty, qO = (e, t) => XO(e, "name", { value: t, configurable: !0 });
function vh(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
qO(vh, "clamp");
var KO = Object.defineProperty, QO = (e, t) => KO(e, "name", { value: t, configurable: !0 }), fS = Object.freeze({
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
}), ZO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ QO(function(t, r) {
    return /* @__PURE__ */ g.jsx(
      We.span,
      {
        ...t,
        ref: r,
        style: { ...fS, ...t.style }
      }
    );
  }, "VisuallyHidden")
), JO = Object.defineProperty, Ke = (e, t) => JO(e, "name", { value: t, configurable: !0 }), Cx = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, e8 = {
  RTL: "rtl"
}, t8 = [" ", "Enter", "ArrowUp", "ArrowDown"], n8 = [" ", "Enter"], ks = "Select", [Ju, Am, r8] = /* @__PURE__ */ Fu(ks), [xi, r$] = /* @__PURE__ */ jn(ks, [
  r8,
  Po
]), zm = Po(), [o8, jo] = xi(ks), [i8, s8] = xi(ks);
function pS(e) {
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
  } = e, _ = zm(t), [C, M] = w.useState(null), [E, N] = w.useState(null), [D, j] = w.useState(!1), z = Hu(f), [L, H] = Or({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: ks
  }), [X, U] = Or({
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
  const R = C ? !!b || !!C.closest("form") : !0, [$, O] = w.useState(/* @__PURE__ */ new Set()), T = kt(), A = Array.from($).map((J) => J.props.value).join(";"), ee = w.useCallback((J) => {
    O((le) => new Set(le).add(J));
  }, []), ie = w.useCallback((J) => {
    O((le) => {
      const q = new Set(le);
      return q.delete(J), q;
    });
  }, []), te = {
    required: v,
    trigger: C,
    onTriggerChange: M,
    valueNode: E,
    onValueNodeChange: N,
    valueNodeHasChildren: D,
    onValueNodeHasChildrenChange: j,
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
    isFormControl: R
  };
  return /* @__PURE__ */ g.jsx(Gu, { ..._, children: /* @__PURE__ */ g.jsx(o8, { scope: t, ...te, children: /* @__PURE__ */ g.jsx(Ju.Provider, { scope: t, children: /* @__PURE__ */ g.jsx(
    i8,
    {
      scope: t,
      onNativeOptionAdd: ee,
      onNativeOptionRemove: ie,
      children: gS(k) ? k(te) : r
    }
  ) }) }) });
}
Ke(pS, "SelectProvider");
var a8 = /* @__PURE__ */ Ke((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ g.jsx(
    pS,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ g.jsx(
          R8,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), l8 = "SelectTrigger", c8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, c = zm(i), u = jo(l8, i), p = u.disabled || s, f = Be(r, u.onTriggerChange), h = Am(i), m = w.useRef("touch"), [y, v, b] = Om((_) => {
      const C = h().filter((N) => !N.disabled), M = C.find((N) => N.value === u.value), E = Lm(C, _, M);
      E !== void 0 && u.onUserSelect(E.value);
    }), k = /* @__PURE__ */ Ke((_) => {
      p || (u.onOpenChange(!0), b()), _ && (u.triggerPointerDownPosRef.current = {
        x: Math.round(_.pageX),
        y: Math.round(_.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ g.jsx(Xu, { asChild: !0, ...c, children: /* @__PURE__ */ g.jsx(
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
        disabled: p,
        "data-disabled": p ? "" : void 0,
        "data-placeholder": ol(u.value) ? "" : void 0,
        ...a,
        ref: f,
        onClick: je(a.onClick, (_) => {
          _.currentTarget.focus(), m.current !== "mouse" && k(_);
        }),
        onPointerDown: je(a.onPointerDown, (_) => {
          m.current = _.pointerType;
          const C = _.target;
          C.hasPointerCapture(_.pointerId) && C.releasePointerCapture(_.pointerId), _.button === 0 && _.ctrlKey === !1 && _.pointerType === "mouse" && (k(_), _.preventDefault());
        }),
        onKeyDown: je(a.onKeyDown, (_) => {
          const C = y.current !== "";
          !(_.ctrlKey || _.altKey || _.metaKey) && _.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = _.isPropagationStopped(), v(_.key)), !(C && _.key === " ") && t8.includes(_.key) && (k(), _.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), u8 = "SelectValue", d8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: c, placeholder: u = "", ...p } = t, f = jo(u8, i), { onValueNodeHasChildrenChange: h } = f, m = c !== void 0, y = Be(r, f.onValueNodeChange);
    ft(() => {
      h(m);
    }, [h, m]);
    const v = ol(f.value);
    return /* @__PURE__ */ g.jsx(
      We.span,
      {
        ...p,
        asChild: v ? !1 : p.asChild,
        ref: y,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ g.jsx(w.Fragment, { children: v ? u : c }, v ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), f8 = "SelectPortal", [p8, h8] = xi(f8, {
  forceMount: void 0
}), m8 = /* @__PURE__ */ Ke((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ g.jsx(p8, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, ...i }) });
}, "SelectPortal"), pi = "SelectContent", g8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const i = h8(pi, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, c = jo(pi, t.__scopeSelect), [u, p] = w.useState();
    return ft(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ g.jsx(hr, { present: s || c.open, children: ({ present: f }) => f ? /* @__PURE__ */ g.jsx(x8, { ...a, ref: r }) : /* @__PURE__ */ g.jsx(y8, { ...a, fragment: u }) });
  }, "SelectContent")
), y8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Ke(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? Ss.createPortal(
    /* @__PURE__ */ g.jsx(hS, { scope: i, children: /* @__PURE__ */ g.jsx(Ju.Slot, { scope: i, children: /* @__PURE__ */ g.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), $n = 10, [hS, ed] = xi(pi), v8 = /* @__PURE__ */ Xn("SelectContent.RemoveScroll"), x8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = Cx.ItemAligned,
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
      hideWhenDetached: _,
      avoidCollisions: C,
      //
      ...M
    } = t, E = jo(pi, i), [N, D] = w.useState(null), [j, z] = w.useState(null), L = Be(r, D), [H, X] = w.useState(null), [U, Q] = w.useState(
      null
    ), Y = Am(i), [I, W] = w.useState(!1), V = w.useRef(!1), F = w.useRef(!1), R = w.useRef(!1);
    w.useEffect(() => {
      if (N) return $u(N);
    }, [N]), Es();
    const $ = w.useCallback(
      (K) => {
        const [de, ...ue] = Y().map((xe) => xe.ref.current), [ce] = ue.slice(-1), se = document.activeElement;
        for (const xe of K)
          if (xe === se || (xe == null || xe.scrollIntoView({ block: "nearest" }), xe === de && j && (j.scrollTop = 0), xe === ce && j && (j.scrollTop = j.scrollHeight), xe == null || xe.focus(), document.activeElement !== se)) return;
      },
      [Y, j]
    ), O = w.useCallback(
      () => $([H, N]),
      [$, H, N]
    );
    w.useEffect(() => {
      I && O();
    }, [I, O]);
    const { onOpenChange: T, triggerPointerDownPosRef: A } = E;
    w.useEffect(() => {
      if (N) {
        let K = { x: 0, y: 0 };
        const de = /* @__PURE__ */ Ke((ce) => {
          var se, xe;
          K = {
            x: Math.abs(Math.round(ce.pageX) - (((se = A.current) == null ? void 0 : se.x) ?? 0)),
            y: Math.abs(Math.round(ce.pageY) - (((xe = A.current) == null ? void 0 : xe.y) ?? 0))
          };
        }, "handlePointerMove"), ue = /* @__PURE__ */ Ke((ce) => {
          K.x <= 10 && K.y <= 10 ? ce.preventDefault() : ce.composedPath().includes(N) || T(!1), document.removeEventListener("pointermove", de), A.current = null;
        }, "handlePointerUp");
        return A.current !== null && (document.addEventListener("pointermove", de), document.addEventListener("pointerup", ue, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", de), document.removeEventListener("pointerup", ue, { capture: !0 });
        };
      }
    }, [N, T, A]), w.useEffect(() => {
      const K = /* @__PURE__ */ Ke(() => T(!1), "close");
      return window.addEventListener("blur", K), window.addEventListener("resize", K), () => {
        window.removeEventListener("blur", K), window.removeEventListener("resize", K);
      };
    }, [T]);
    const [ee, ie] = Om((K) => {
      const de = Y().filter((se) => !se.disabled), ue = de.find((se) => se.ref.current === document.activeElement), ce = Lm(de, K, ue);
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
    ), J = w.useCallback(() => N == null ? void 0 : N.focus(), [N]), le = w.useCallback(
      (K, de, ue) => {
        if (!K) return;
        const ce = !R.current;
        ce && (R.current = !0);
        const se = !V.current && !ue;
        (E.value !== void 0 && E.value === de || se || ce) && Q(K);
      },
      [E.value]
    ), q = s === Cx.Popper ? Ex : w8, oe = q === Ex ? {
      side: p,
      sideOffset: f,
      align: h,
      alignOffset: m,
      arrowPadding: y,
      collisionBoundary: v,
      collisionPadding: b,
      sticky: k,
      hideWhenDetached: _,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ g.jsx(
      hS,
      {
        scope: i,
        content: N,
        viewport: j,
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
        children: /* @__PURE__ */ g.jsx(el, { as: v8, allowPinchZoom: !0, children: /* @__PURE__ */ g.jsx(
          Du,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (K) => {
              K.preventDefault();
            },
            onUnmountAutoFocus: je(a, (K) => {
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
                    ...M,
                    ...oe,
                    onPlaced: () => W(!0),
                    ref: L,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...M.style
                    },
                    onKeyDown: je(M.onKeyDown, (K) => {
                      const de = K.ctrlKey || K.altKey || K.metaKey;
                      if (K.key === "Tab" && K.preventDefault(), !de && K.key.length === 1 && ie(K.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(K.key)) {
                        let ce = Y().filter((se) => !se.disabled).map((se) => se.ref.current);
                        if (["ArrowUp", "End"].includes(K.key) && (ce = ce.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(K.key)) {
                          const se = K.target, xe = ce.indexOf(se);
                          ce = ce.slice(xe + 1);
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
), w8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Ke(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, c = jo(pi, i), u = ed(pi, i), [p, f] = w.useState(null), [h, m] = w.useState(null), y = Be(r, m), v = Am(i), b = w.useRef(!1), k = w.useRef(!0), { viewport: _, selectedItem: C, selectedItemText: M, focusSelectedItem: E } = u, N = w.useCallback(() => {
    if (c.trigger && c.valueNode && p && h && _ && C && M) {
      const L = c.trigger.getBoundingClientRect(), H = h.getBoundingClientRect(), X = c.valueNode.getBoundingClientRect(), U = M.getBoundingClientRect();
      if (c.dir !== e8.RTL) {
        const ue = U.left - H.left, ce = X.left - ue, se = L.left - ce, xe = L.width + se, Ee = Math.max(xe, H.width), Ie = window.innerWidth - $n, Je = vh(ce, [
          $n,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max($n, Ie - Ee)
        ]);
        p.style.minWidth = xe + "px", p.style.left = Je + "px";
      } else {
        const ue = H.right - U.right, ce = window.innerWidth - X.right - ue, se = window.innerWidth - L.right - ce, xe = L.width + se, Ee = Math.max(xe, H.width), Ie = window.innerWidth - $n, Je = vh(ce, [
          $n,
          Math.max($n, Ie - Ee)
        ]);
        p.style.minWidth = xe + "px", p.style.right = Je + "px";
      }
      const Q = v(), Y = window.innerHeight - $n * 2, I = _.scrollHeight, W = window.getComputedStyle(h), V = parseInt(W.borderTopWidth, 10), F = parseInt(W.paddingTop, 10), R = parseInt(W.borderBottomWidth, 10), $ = parseInt(W.paddingBottom, 10), O = V + F + I + $ + R, T = Math.min(C.offsetHeight * 5, O), A = window.getComputedStyle(_), ee = parseInt(A.paddingTop, 10), ie = parseInt(A.paddingBottom, 10), te = L.top + L.height / 2 - $n, J = Y - te, le = C.offsetHeight / 2, q = C.offsetTop + le, oe = V + F + q, K = O - oe;
      if (oe <= te) {
        const ue = Q.length > 0 && C === Q[Q.length - 1].ref.current;
        p.style.bottom = "0px";
        const ce = h.clientHeight - _.offsetTop - _.offsetHeight, se = Math.max(
          J,
          le + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ue ? ie : 0) + ce + R
        ), xe = oe + se;
        p.style.height = xe + "px";
      } else {
        const ue = Q.length > 0 && C === Q[0].ref.current;
        p.style.top = "0px";
        const se = Math.max(
          te,
          V + _.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ue ? ee : 0) + le
        ) + K;
        p.style.height = se + "px", _.scrollTop = oe - te + _.offsetTop;
      }
      p.style.margin = `${$n}px 0`, p.style.minHeight = T + "px", p.style.maxHeight = Y + "px", s == null || s(), requestAnimationFrame(() => b.current = !0);
    }
  }, [
    v,
    c.trigger,
    c.valueNode,
    p,
    h,
    _,
    C,
    M,
    c.dir,
    s
  ]);
  ft(() => N(), [N]);
  const [D, j] = w.useState();
  ft(() => {
    h && j(window.getComputedStyle(h).zIndex);
  }, [h]);
  const z = w.useCallback(
    (L) => {
      L && k.current === !0 && (N(), E == null || E(), k.current = !1);
    },
    [N, E]
  );
  return /* @__PURE__ */ g.jsx(
    b8,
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
            We.div,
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
}, "SelectItemAlignedPosition")), Ex = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Ke(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = $n,
    ...c
  } = t, u = zm(i);
  return /* @__PURE__ */ g.jsx(
    qu,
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
}, "SelectPopperPosition")), [b8, k8] = xi(pi, {}), Nx = "SelectViewport", _8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, c = ed(Nx, i), u = k8(Nx, i), p = Be(r, c.onViewportChange), f = w.useRef(0);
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
      /* @__PURE__ */ g.jsx(Ju.Slot, { scope: i, children: /* @__PURE__ */ g.jsx(
        We.div,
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
            const m = h.currentTarget, { contentWrapper: y, shouldExpandOnScrollRef: v } = u;
            if (v != null && v.current && y) {
              const b = Math.abs(f.current - m.scrollTop);
              if (b > 0) {
                const k = window.innerHeight - $n * 2, _ = parseFloat(y.style.minHeight), C = parseFloat(y.style.height), M = Math.max(_, C);
                if (M < k) {
                  const E = M + b, N = Math.min(k, E), D = E - N;
                  y.style.height = N + "px", y.style.bottom === "0px" && (m.scrollTop = D > 0 ? D : 0, y.style.justifyContent = "flex-end");
                }
              }
            }
            f.current = m.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), S8 = "SelectGroup", [o$, i$] = xi(S8), xh = "SelectItem", [C8, mS] = xi(xh), E8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: c,
      ...u
    } = t, p = jo(xh, i), f = ed(xh, i), h = p.value === s, [m, y] = w.useState(c ?? ""), [v, b] = w.useState(!1), k = Pn(
      (N) => {
        var D;
        return (D = f.itemRefCallback) == null ? void 0 : D.call(f, N, s, a);
      }
    ), _ = Be(r, k), C = kt(), M = w.useRef("touch");
    function E(N) {
      p.hasConsumerStoppedPropagationRef.current = N.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return Ke(E, "handleSelect"), /* @__PURE__ */ g.jsx(
      C8,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: h,
        onItemTextChange: w.useCallback((N) => {
          y((D) => D || ((N == null ? void 0 : N.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ g.jsx(
          Ju.ItemSlot,
          {
            scope: i,
            value: s,
            disabled: a,
            textValue: m,
            children: /* @__PURE__ */ g.jsx(
              We.div,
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
                ref: _,
                onFocus: je(u.onFocus, () => b(!0)),
                onBlur: je(u.onBlur, () => b(!1)),
                onClick: je(u.onClick, (N) => {
                  a || M.current !== "mouse" && E(N);
                }),
                onPointerUp: je(u.onPointerUp, (N) => {
                  a || M.current === "mouse" && E(N);
                }),
                onPointerDown: je(u.onPointerDown, (N) => {
                  M.current = N.pointerType;
                }),
                onPointerMove: je(u.onPointerMove, (N) => {
                  var D;
                  M.current = N.pointerType, a ? (D = f.onItemLeave) == null || D.call(f) : M.current === "mouse" && N.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: je(u.onPointerLeave, (N) => {
                  var D;
                  N.currentTarget === document.activeElement && ((D = f.onItemLeave) == null || D.call(f));
                }),
                onKeyDown: je(u.onKeyDown, (N) => {
                  var j;
                  a || N.target !== N.currentTarget || ((j = f.searchRef) == null ? void 0 : j.current) !== "" && N.key === " " || (n8.includes(N.key) && E(N), N.key === " " && N.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Oc = "SelectItemText", N8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...c } = t, u = jo(Oc, i), p = ed(Oc, i), f = mS(Oc, i), h = s8(Oc, i), [m, y] = w.useState(null), v = Pn(
      (E) => {
        var N;
        return (N = p.itemTextRefCallback) == null ? void 0 : N.call(p, E, f.value, f.disabled);
      }
    ), b = Be(
      r,
      y,
      f.onItemTextChange,
      v
    ), k = m == null ? void 0 : m.textContent, _ = w.useMemo(
      () => /* @__PURE__ */ g.jsx("option", { value: f.value, disabled: f.disabled, children: k }, f.value),
      [f.disabled, f.value, k]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: M } = h;
    return ft(() => (C(_), () => M(_)), [C, M, _]), /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      /* @__PURE__ */ g.jsx(We.span, { id: f.textId, ...c, ref: b }),
      f.isSelected && u.valueNode && !u.valueNodeHasChildren && !ol(u.value) ? Ss.createPortal(c.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), M8 = "SelectItemIndicator", P8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return mS(M8, i).isSelected ? /* @__PURE__ */ g.jsx(We.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), j8 = "SelectBubbleInput", R8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function({ __scopeSelect: t, ...r }, i) {
    const s = jo(j8, t), { value: a, onValueChange: c, required: u, disabled: p, name: f, autoComplete: h, form: m, userSelection: y } = s, { nativeOptions: v, nativeSelectKey: b } = s, k = w.useRef(null), _ = Be(i, k), C = a ?? "", M = w.useRef(C), E = w.useRef(y), N = w.useRef(!1), D = Array.from(v).some(
      (j) => (j.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const j = k.current;
      if (!j) return;
      const z = window.HTMLSelectElement.prototype, H = Object.getOwnPropertyDescriptor(
        z,
        "value"
      ).set, X = y !== null && y !== E.current;
      E.current = y;
      const U = M.current !== C;
      M.current = C;
      const Q = X && U;
      if (X && !U && y.value !== C && !y.hasConsumerStoppedPropagation && H) {
        N.current = !0;
        try {
          H.call(j, y.value), j.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          N.current = !1, H.call(j, C);
        }
        return;
      }
      const Y = Q && !y.hasConsumerStoppedPropagation;
      if (U && H) {
        const I = new Event("change", { bubbles: Y });
        H.call(j, C), j.dispatchEvent(I);
      }
    }, [C, y]), /* @__PURE__ */ g.jsxs(
      We.select,
      {
        "aria-hidden": !0,
        required: u,
        tabIndex: -1,
        name: f,
        autoComplete: h,
        disabled: p,
        form: m,
        onChange: (j) => {
          N.current || c(j.target.value);
        },
        ...r,
        style: { ...fS, ...r.style },
        ref: _,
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
function gS(e) {
  return typeof e == "function";
}
Ke(gS, "isFunction");
function ol(e) {
  return e === "" || e === void 0;
}
Ke(ol, "shouldShowPlaceholder");
function Om(e) {
  const t = Pn(e), r = w.useRef(""), i = w.useRef(0), s = w.useCallback(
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
Ke(Om, "useTypeaheadSearch");
function Lm(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = yS(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
Ke(Lm, "findNextItem");
function yS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Ke(yS, "wrapArray");
var I8 = Object.defineProperty, _o = (e, t) => I8(e, "name", { value: t, configurable: !0 }), $m = "Switch", [T8, s$] = /* @__PURE__ */ jn($m), [D8, Fm] = T8($m);
function vS(e) {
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
  } = e, [y, v] = Or({
    prop: r,
    defaultProp: s ?? !1,
    onChange: p,
    caller: $m
  }), [b, k] = w.useState(null), [_, C] = w.useState(null), [M, E] = w.useState(null), N = b ? !!c || !!b.closest("form") : (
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
    userClick: M,
    onUserClick: E,
    required: f,
    defaultChecked: s,
    isFormControl: N,
    bubbleInput: _,
    setBubbleInput: C
  };
  return /* @__PURE__ */ g.jsx(D8, { scope: t, ...D, children: xS(m) ? m(D) : i });
}
_o(vS, "SwitchProvider");
var A8 = "SwitchTrigger", z8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ _o(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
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
    } = Fm(A8, t), _ = Be(s, m), C = w.useRef(f);
    return w.useEffect(() => {
      const M = c ? a == null ? void 0 : a.ownerDocument.getElementById(c) : a == null ? void 0 : a.form;
      if (M instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ _o(() => y(C.current), "reset");
        return M.addEventListener("reset", E), () => M.removeEventListener("reset", E);
      }
    }, [a, c, y]), /* @__PURE__ */ g.jsx(
      We.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": f,
        "aria-required": h,
        "data-state": Hm(f),
        "data-disabled": p ? "" : void 0,
        disabled: p,
        value: u,
        ...i,
        ref: _,
        onClick: je(r, (M) => {
          const E = M.isPropagationStopped();
          v({ requestedChecked: !f, hasConsumerStoppedPropagation: E }), y((N) => !N), k && b && (E || M.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), O8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _o(function(t, r) {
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
      vS,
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
            z8,
            {
              ...y,
              ref: r,
              __scopeSwitch: i
            }
          ),
          v && /* @__PURE__ */ g.jsx(
            H8,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), L8 = "SwitchThumb", $8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ _o(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = Fm(L8, i);
    return /* @__PURE__ */ g.jsx(
      We.span,
      {
        "data-state": Hm(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), F8 = "SwitchBubbleInput", H8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _o(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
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
    } = Fm(F8, t), _ = Be(s, k), C = Em(a), M = w.useRef(!1), E = w.useRef(u), N = w.useRef(c), D = w.useRef(null);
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
      const Q = c !== null && c !== N.current;
      if (N.current = c, Q)
        D.current = U ? null : c, U && X.call(z, u), z.dispatchEvent(
          new Event("click", { bubbles: !c.hasConsumerStoppedPropagation })
        );
      else if (U) {
        const Y = D.current;
        D.current = null;
        const I = (Y == null ? void 0 : Y.requestedChecked) === u;
        M.current = !0, X.call(z, u), z.dispatchEvent(
          new Event("click", {
            bubbles: !(I && Y.hasConsumerStoppedPropagation)
          })
        ), M.current = !1;
      }
    }, [b, u, c]);
    const j = w.useRef(u);
    return /* @__PURE__ */ g.jsx(
      We.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: p ?? j.current,
        required: f,
        disabled: h,
        name: m,
        value: y,
        form: v,
        ...i,
        tabIndex: -1,
        ref: _,
        onClick: je(r, (z) => {
          M.current && z.stopPropagation();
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
function xS(e) {
  return typeof e == "function";
}
_o(xS, "isFunction");
function Hm(e) {
  return e ? "checked" : "unchecked";
}
_o(Hm, "getState");
var V8 = Object.defineProperty, bt = (e, t) => V8(e, "name", { value: t, configurable: !0 }), [Vm, a$] = /* @__PURE__ */ jn("Tooltip", [
  Po
]), Bm = Po(), B8 = "TooltipProvider", W8 = 700, wh = "tooltip.open", [U8, Wm] = Vm(B8), Y8 = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = W8,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, c = w.useRef(!0), u = w.useRef(!1), p = w.useRef(0);
  return w.useEffect(() => {
    const f = p.current;
    return () => window.clearTimeout(f);
  }, []), /* @__PURE__ */ g.jsx(
    U8,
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
}, "TooltipProvider"), bh = "Tooltip", [G8, il] = Vm(bh), X8 = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: c,
    delayDuration: u
  } = e, p = Wm(bh, e.__scopeTooltip), f = Bm(t), [h, m] = w.useState(null), [y, v] = w.useState(void 0), b = kt(), k = w.useRef(0), _ = c ?? p.disableHoverableContent, C = u ?? p.delayDuration, M = w.useRef(!1), [E, N] = Or({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ bt((X) => {
      X ? (p.onOpen(), document.dispatchEvent(new CustomEvent(wh))) : p.onClose(), a == null || a(X);
    }, "onChange"),
    caller: bh
  }), D = w.useMemo(() => E ? M.current ? "delayed-open" : "instant-open" : "closed", [E]), j = w.useCallback(() => {
    window.clearTimeout(k.current), k.current = 0, M.current = !1, N(!0);
  }, [N]), z = w.useCallback(() => {
    window.clearTimeout(k.current), k.current = 0, N(!1);
  }, [N]), L = w.useCallback(() => {
    window.clearTimeout(k.current), k.current = window.setTimeout(() => {
      M.current = !0, N(!0), k.current = 0;
    }, C);
  }, [C, N]);
  w.useEffect(() => () => {
    k.current && (window.clearTimeout(k.current), k.current = 0);
  }, []);
  const H = y ?? b;
  return /* @__PURE__ */ g.jsx(Gu, { ...f, children: /* @__PURE__ */ g.jsx(
    G8,
    {
      scope: t,
      contentId: H,
      setContentId: v,
      open: E,
      stateAttribute: D,
      trigger: h,
      onTriggerChange: m,
      onTriggerEnter: w.useCallback(() => {
        p.isOpenDelayedRef.current ? L() : j();
      }, [p.isOpenDelayedRef, L, j]),
      onTriggerLeave: w.useCallback(() => {
        _ ? z() : (window.clearTimeout(k.current), k.current = 0);
      }, [z, _]),
      onOpen: j,
      onClose: z,
      disableHoverableContent: _,
      children: r
    }
  ) });
}, "Tooltip"), Mx = "TooltipTrigger", q8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, c = il(Mx, i), u = Wm(Mx, i), p = Bm(i), f = w.useRef(null), h = Be(r, f, c.onTriggerChange), m = w.useRef(!1), y = w.useRef(!1), v = w.useCallback(() => m.current = !1, []);
    return w.useEffect(() => () => document.removeEventListener("pointerup", v), [v]), /* @__PURE__ */ g.jsx(Xu, { asChild: !0, ...p, children: /* @__PURE__ */ g.jsx(
      We.button,
      {
        "aria-describedby": c.open ? MS(s, c.contentId) : s,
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
          c.open && c.onClose(), m.current = !0, document.addEventListener("pointerup", v, { once: !0 });
        }),
        onFocus: je(t.onFocus, () => {
          m.current || c.onOpen();
        }),
        onBlur: je(t.onBlur, c.onClose),
        onClick: je(t.onClick, c.onClose)
      }
    ) });
  }, "TooltipTrigger")
), wS = "TooltipPortal", [K8, Q8] = Vm(wS, {
  forceMount: void 0
}), Z8 = /* @__PURE__ */ bt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = il(wS, t);
  return /* @__PURE__ */ g.jsx(K8, { scope: t, forceMount: r, children: /* @__PURE__ */ g.jsx(hr, { present: r || a.open, children: /* @__PURE__ */ g.jsx(Ja, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), Ha = "TooltipContent", J8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const i = Q8(Ha, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...c } = t, u = il(Ha, t.__scopeTooltip);
    return /* @__PURE__ */ g.jsx(hr, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ g.jsx(bS, { side: a, ...c, ref: r }) : /* @__PURE__ */ g.jsx(e6, { side: a, ...c, ref: r }) });
  }, "TooltipContent")
), e6 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ bt(function(t, r) {
  const i = il(Ha, t.__scopeTooltip), s = Wm(Ha, t.__scopeTooltip), a = w.useRef(null), c = Be(r, a), [u, p] = w.useState(null), { trigger: f, onClose: h } = i, m = a.current, { onPointerInTransitChange: y } = s, v = w.useCallback(() => {
    p(null), y(!1);
  }, [y]), b = w.useCallback(
    (k, _) => {
      const C = k.currentTarget, M = { x: k.clientX, y: k.clientY }, E = kS(M, C.getBoundingClientRect()), N = _S(M, E), D = SS(_.getBoundingClientRect()), j = ES([...N, ...D]);
      p(j), y(!0);
    },
    [y]
  );
  return w.useEffect(() => () => v(), [v]), w.useEffect(() => {
    if (f && m) {
      const k = /* @__PURE__ */ bt((C) => b(C, m), "handleTriggerLeave"), _ = /* @__PURE__ */ bt((C) => b(C, f), "handleContentLeave");
      return f.addEventListener("pointerleave", k), m.addEventListener("pointerleave", _), () => {
        f.removeEventListener("pointerleave", k), m.removeEventListener("pointerleave", _);
      };
    }
  }, [f, m, b, v]), w.useEffect(() => {
    if (u) {
      const k = /* @__PURE__ */ bt((_) => {
        const C = _.target, M = { x: _.clientX, y: _.clientY }, E = (f == null ? void 0 : f.contains(C)) || (m == null ? void 0 : m.contains(C)), N = !CS(M, u);
        E ? v() : N && (v(), h());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", k), () => document.removeEventListener("pointermove", k);
    }
  }, [f, m, u, h, v]), /* @__PURE__ */ g.jsx(bS, { ...t, ref: c });
}, "TooltipContentHoverable")), t6 = /* @__PURE__ */ Tk("TooltipContent"), bS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ bt(function(t, r) {
    const {
      __scopeTooltip: i,
      children: s,
      "aria-label": a,
      id: c,
      onEscapeKeyDown: u,
      onPointerDownOutside: p,
      ...f
    } = t, h = il(Ha, i), m = Bm(i), { onClose: y } = h, [v, b] = w.useState(null), k = Be(r, b);
    Ou(v), w.useEffect(() => (document.addEventListener(wh, y), () => document.removeEventListener(wh, y)), [y]), w.useEffect(() => {
      if (h.trigger) {
        const C = /* @__PURE__ */ bt((M) => {
          M.target instanceof Node && M.target.contains(h.trigger) && y();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [h.trigger, y]);
    const { setContentId: _ } = h;
    return ft(() => (_(c), () => {
      _(void 0);
    }), [c, _]), /* @__PURE__ */ g.jsx(
      Za,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: p,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: y,
        children: /* @__PURE__ */ g.jsxs(
          qu,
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
              /* @__PURE__ */ g.jsx(t6, { children: s }),
              a ? /* @__PURE__ */ g.jsx(ZO, { id: h.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function kS(e, t) {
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
bt(kS, "getExitSideFromRect");
function _S(e, t, r = 5) {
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
bt(_S, "getPaddedExitPoints");
function SS(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
bt(SS, "getPointsFromRect");
function CS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, h = u.y, m = p.x, y = p.y;
    h > i != y > i && r < (m - f) * (i - h) / (y - h) + f && (s = !s);
  }
  return s;
}
bt(CS, "isPointInPolygon");
function ES(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), NS(t);
}
bt(ES, "getHull");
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
bt(NS, "getHullPresorted");
function MS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
bt(MS, "concatAriaDescribedby");
const Px = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, jx = rk, n6 = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return jx(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, c = Object.keys(s).map((f) => {
    const h = r == null ? void 0 : r[f], m = a == null ? void 0 : a[f];
    if (h === null) return null;
    const y = Px(h) || Px(m);
    return s[f][y];
  }), u = r && Object.entries(r).reduce((f, h) => {
    let [m, y] = h;
    return y === void 0 || (f[m] = y), f;
  }, {}), p = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((f, h) => {
    let { class: m, className: y, ...v } = h;
    return Object.entries(v).every((b) => {
      let [k, _] = b;
      return Array.isArray(_) ? _.includes({
        ...a,
        ...u
      }[k]) : {
        ...a,
        ...u
      }[k] === _;
    }) ? [
      ...f,
      m,
      y
    ] : f;
  }, []);
  return jx(e, c, p, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var Rx = 1, r6 = 0.9, o6 = 0.8, i6 = 0.17, jp = 0.1, Rp = 0.999, s6 = 0.9999, a6 = 0.99, l6 = /[\\\/_+.#"@\[\(\{&]/, c6 = /[\\\/_+.#"@\[\(\{&]/g, u6 = /[\s-]/, PS = /[\s-]/g;
function kh(e, t, r, i, s, a, c) {
  if (a === t.length) return s === e.length ? Rx : a6;
  var u = `${s},${a}`;
  if (c[u] !== void 0) return c[u];
  for (var p = i.charAt(a), f = r.indexOf(p, s), h = 0, m, y, v, b; f >= 0; ) m = kh(e, t, r, i, f + 1, a + 1, c), m > h && (f === s ? m *= Rx : l6.test(e.charAt(f - 1)) ? (m *= o6, v = e.slice(s, f - 1).match(c6), v && s > 0 && (m *= Math.pow(Rp, v.length))) : u6.test(e.charAt(f - 1)) ? (m *= r6, b = e.slice(s, f - 1).match(PS), b && s > 0 && (m *= Math.pow(Rp, b.length))) : (m *= i6, s > 0 && (m *= Math.pow(Rp, f - s))), e.charAt(f) !== t.charAt(a) && (m *= s6)), (m < jp && r.charAt(f - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(f - 1) !== i.charAt(a)) && (y = kh(e, t, r, i, f + 1, a + 2, c), y * jp > m && (m = y * jp)), m > h && (h = m), f = r.indexOf(p, f + 1);
  return c[u] = h, h;
}
function Ix(e) {
  return e.toLowerCase().replace(PS, " ");
}
function d6(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, kh(e, t, Ix(e), Ix(t), 0, 0, {});
}
var ga = '[cmdk-group=""]', Ip = '[cmdk-group-items=""]', f6 = '[cmdk-group-heading=""]', jS = '[cmdk-item=""]', Tx = `${jS}:not([aria-disabled="true"])`, _h = "cmdk-item-select", ns = "data-value", p6 = (e, t, r) => d6(e, t, r), RS = w.createContext(void 0), sl = () => w.useContext(RS), IS = w.createContext(void 0), Um = () => w.useContext(IS), TS = w.createContext(void 0), DS = w.forwardRef((e, t) => {
  let r = rs(() => {
    var A, ee;
    return { search: "", value: (ee = (A = e.value) != null ? A : e.defaultValue) != null ? ee : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = rs(() => /* @__PURE__ */ new Set()), s = rs(() => /* @__PURE__ */ new Map()), a = rs(() => /* @__PURE__ */ new Map()), c = rs(() => /* @__PURE__ */ new Set()), u = AS(e), { label: p, children: f, value: h, onValueChange: m, filter: y, shouldFilter: v, loop: b, disablePointerSelection: k = !1, vimBindings: _ = !0, ...C } = e, M = kt(), E = kt(), N = kt(), D = w.useRef(null), j = S6();
  hi(() => {
    if (h !== void 0) {
      let A = h.trim();
      r.current.value = A, z.emit();
    }
  }, [h]), hi(() => {
    j(6, Y);
  }, []);
  let z = w.useMemo(() => ({ subscribe: (A) => (c.current.add(A), () => c.current.delete(A)), snapshot: () => r.current, setState: (A, ee, ie) => {
    var te, J, le, q;
    if (!Object.is(r.current[A], ee)) {
      if (r.current[A] = ee, A === "search") Q(), X(), j(1, U);
      else if (A === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let oe = document.getElementById(N);
          oe ? oe.focus() : (te = document.getElementById(M)) == null || te.focus();
        }
        if (j(7, () => {
          var oe;
          r.current.selectedItemId = (oe = I()) == null ? void 0 : oe.id, z.emit();
        }), ie || j(5, Y), ((J = u.current) == null ? void 0 : J.value) !== void 0) {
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
    ee !== ((te = a.current.get(A)) == null ? void 0 : te.value) && (a.current.set(A, { value: ee, keywords: ie }), r.current.filtered.items.set(A, H(ee, ie)), j(2, () => {
      X(), z.emit();
    }));
  }, item: (A, ee) => (i.current.add(A), ee && (s.current.has(ee) ? s.current.get(ee).add(A) : s.current.set(ee, /* @__PURE__ */ new Set([A]))), j(3, () => {
    Q(), X(), r.current.value || U(), z.emit();
  }), () => {
    a.current.delete(A), i.current.delete(A), r.current.filtered.items.delete(A);
    let ie = I();
    j(4, () => {
      Q(), (ie == null ? void 0 : ie.getAttribute("id")) === A && U(), z.emit();
    });
  }), group: (A) => (s.current.has(A) || s.current.set(A, /* @__PURE__ */ new Set()), () => {
    a.current.delete(A), s.current.delete(A);
  }), filter: () => u.current.shouldFilter, label: p || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: M, inputId: N, labelId: E, listInnerRef: D }), []);
  function H(A, ee) {
    var ie, te;
    let J = (te = (ie = u.current) == null ? void 0 : ie.filter) != null ? te : p6;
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
      let J = te.closest(Ip);
      J ? J.appendChild(te.parentElement === J ? te : te.closest(`${Ip} > *`)) : ie.appendChild(te.parentElement === ie ? te : te.closest(`${Ip} > *`));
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
    te && (((A = te.parentElement) == null ? void 0 : A.firstChild) === te && ((ie = (ee = te.closest(ga)) == null ? void 0 : ee.querySelector(f6)) == null || ie.scrollIntoView({ block: "nearest" })), te.scrollIntoView({ block: "nearest" }));
  }
  function I() {
    var A;
    return (A = D.current) == null ? void 0 : A.querySelector(`${jS}[aria-selected="true"]`);
  }
  function W() {
    var A;
    return Array.from(((A = D.current) == null ? void 0 : A.querySelectorAll(Tx)) || []);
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
  function R(A) {
    let ee = I(), ie = ee == null ? void 0 : ee.closest(ga), te;
    for (; ie && !te; ) ie = A > 0 ? k6(ie, ga) : _6(ie, ga), te = ie == null ? void 0 : ie.querySelector(Tx);
    te ? z.setState("value", te.getAttribute(ns)) : F(A);
  }
  let $ = () => V(W().length - 1), O = (A) => {
    A.preventDefault(), A.metaKey ? $() : A.altKey ? R(1) : F(1);
  }, T = (A) => {
    A.preventDefault(), A.metaKey ? V(0) : A.altKey ? R(-1) : F(-1);
  };
  return w.createElement(We.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (A) => {
    var ee;
    (ee = C.onKeyDown) == null || ee.call(C, A);
    let ie = A.nativeEvent.isComposing || A.keyCode === 229;
    if (!(A.defaultPrevented || ie)) switch (A.key) {
      case "n":
      case "j": {
        _ && A.ctrlKey && O(A);
        break;
      }
      case "ArrowDown": {
        O(A);
        break;
      }
      case "p":
      case "k": {
        _ && A.ctrlKey && T(A);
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
          let J = new Event(_h);
          te.dispatchEvent(J);
        }
      }
    }
  } }, w.createElement("label", { "cmdk-label": "", htmlFor: L.inputId, id: L.labelId, style: E6 }, p), td(e, (A) => w.createElement(IS.Provider, { value: z }, w.createElement(RS.Provider, { value: L }, A))));
}), h6 = w.forwardRef((e, t) => {
  var r, i;
  let s = kt(), a = w.useRef(null), c = w.useContext(TS), u = sl(), p = AS(e), f = (i = (r = p.current) == null ? void 0 : r.forceMount) != null ? i : c == null ? void 0 : c.forceMount;
  hi(() => {
    if (!f) return u.item(s, c == null ? void 0 : c.id);
  }, [f]);
  let h = zS(s, a, [e.value, e.children, a], e.keywords), m = Um(), y = So((j) => j.value && j.value === h.current), v = So((j) => f || u.filter() === !1 ? !0 : j.search ? j.filtered.items.get(s) > 0 : !0);
  w.useEffect(() => {
    let j = a.current;
    if (!(!j || e.disabled)) return j.addEventListener(_h, b), () => j.removeEventListener(_h, b);
  }, [v, e.onSelect, e.disabled]);
  function b() {
    var j, z;
    k(), (z = (j = p.current).onSelect) == null || z.call(j, h.current);
  }
  function k() {
    m.setState("value", h.current, !0);
  }
  if (!v) return null;
  let { disabled: _, value: C, onSelect: M, forceMount: E, keywords: N, ...D } = e;
  return w.createElement(We.div, { ref: ui(a, t), ...D, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!_, "aria-selected": !!y, "data-disabled": !!_, "data-selected": !!y, onPointerMove: _ || u.getDisablePointerSelection() ? void 0 : k, onClick: _ ? void 0 : b }, e.children);
}), m6 = w.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, c = kt(), u = w.useRef(null), p = w.useRef(null), f = kt(), h = sl(), m = So((v) => s || h.filter() === !1 ? !0 : v.search ? v.filtered.groups.has(c) : !0);
  hi(() => h.group(c), []), zS(c, u, [e.value, e.heading, p]);
  let y = w.useMemo(() => ({ id: c, forceMount: s }), [s]);
  return w.createElement(We.div, { ref: ui(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: m ? void 0 : !0 }, r && w.createElement("div", { ref: p, "cmdk-group-heading": "", "aria-hidden": !0, id: f }, r), td(e, (v) => w.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? f : void 0 }, w.createElement(TS.Provider, { value: y }, v))));
}), g6 = w.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = w.useRef(null), a = So((c) => !c.search);
  return !r && !a ? null : w.createElement(We.div, { ref: ui(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), y6 = w.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = Um(), c = So((f) => f.search), u = So((f) => f.selectedItemId), p = sl();
  return w.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), w.createElement(We.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": p.listId, "aria-labelledby": p.labelId, "aria-activedescendant": u, id: p.inputId, type: "text", value: s ? e.value : c, onChange: (f) => {
    s || a.setState("search", f.target.value), r == null || r(f.target.value);
  } });
}), v6 = w.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = w.useRef(null), c = w.useRef(null), u = So((f) => f.selectedItemId), p = sl();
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
  }, []), w.createElement(We.div, { ref: ui(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: p.listId }, td(e, (f) => w.createElement("div", { ref: ui(c, p.listInnerRef), "cmdk-list-sizer": "" }, f)));
}), x6 = w.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: c, ...u } = e;
  return w.createElement(u_, { open: r, onOpenChange: i }, w.createElement(p_, { container: c }, w.createElement(h_, { "cmdk-overlay": "", className: s }), w.createElement(m_, { "aria-label": e.label, "cmdk-dialog": "", className: a }, w.createElement(DS, { ref: t, ...u }))));
}), w6 = w.forwardRef((e, t) => So((r) => r.filtered.count === 0) ? w.createElement(We.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), b6 = w.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return w.createElement(We.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, td(e, (c) => w.createElement("div", { "aria-hidden": !0 }, c)));
}), js = Object.assign(DS, { List: v6, Item: h6, Input: y6, Group: m6, Separator: g6, Dialog: x6, Empty: w6, Loading: b6 });
function k6(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function _6(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function AS(e) {
  let t = w.useRef(e);
  return hi(() => {
    t.current = e;
  }), t;
}
var hi = typeof window > "u" ? w.useEffect : w.useLayoutEffect;
function rs(e) {
  let t = w.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function So(e) {
  let t = Um(), r = () => e(t.snapshot());
  return w.useSyncExternalStore(t.subscribe, r, r);
}
function zS(e, t, r, i = []) {
  let s = w.useRef(), a = sl();
  return hi(() => {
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
var S6 = () => {
  let [e, t] = w.useState(), r = rs(() => /* @__PURE__ */ new Map());
  return hi(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function C6(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function td({ asChild: e, children: t }, r) {
  return e && w.isValidElement(t) ? w.cloneElement(C6(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var E6 = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const N6 = n6(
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
  const c = i ? lD : "button";
  return /* @__PURE__ */ g.jsx(c, { ref: a, type: "button", className: Fe(N6({ variant: t, size: r }), e), ...s });
}), Ym = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", jt = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ g.jsx("input", { ref: r, className: Fe(Ym, "h-9", e), ...t })
), OS = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ g.jsx("textarea", { ref: r, className: Fe(Ym, "min-h-16 py-2", e), ...t })
);
function jr({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = w.useState(null);
  return /* @__PURE__ */ g.jsx(
    jt,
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
function LS(e) {
  return /* @__PURE__ */ g.jsx(
    O8,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ g.jsx($8, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Gm = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Lc = "__none__";
function Zo({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ g.jsxs(a8, { value: e || Lc, onValueChange: (a) => t(a === Lc ? "" : a), children: [
    /* @__PURE__ */ g.jsxs(
      c8,
      {
        className: Fe(Ym, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ g.jsx(d8, { placeholder: s }),
          /* @__PURE__ */ g.jsx(_N, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ g.jsx(m8, { children: /* @__PURE__ */ g.jsx(
      g8,
      {
        position: "popper",
        sideOffset: 4,
        className: Fe(Gm, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ g.jsx(_8, { className: "p-1", children: r.map((a) => /* @__PURE__ */ g.jsxs(
          E8,
          {
            value: a.value || Lc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ g.jsx(N8, { children: a.label }),
              /* @__PURE__ */ g.jsx(P8, { className: "absolute right-2", children: /* @__PURE__ */ g.jsx(yw, { className: "size-4" }) })
            ]
          },
          a.value || Lc
        )) })
      }
    ) })
  ] });
}
const M6 = LO, P6 = FO;
function j6({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(BO, { children: /* @__PURE__ */ g.jsx(
    WO,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Fe(Gm, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function $S({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(js, { className: Fe("flex flex-col overflow-hidden", e), ...t });
}
function FS(e) {
  return /* @__PURE__ */ g.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ g.jsx(Ih, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ g.jsx(
      js.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function HS({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(js.List, { className: Fe("max-h-72 overflow-y-auto p-1", e), ...t });
}
function VS(e) {
  return /* @__PURE__ */ g.jsx(js.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function R6(e) {
  return /* @__PURE__ */ g.jsx(
    js.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function Sh({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(
    js.Item,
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
  return /* @__PURE__ */ g.jsx(u_, { open: e, onOpenChange: t, children: /* @__PURE__ */ g.jsxs(p_, { children: [
    /* @__PURE__ */ g.jsx(h_, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ g.jsxs(
      m_,
      {
        "aria-describedby": void 0,
        className: Fe(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          c
        ),
        children: [
          /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ g.jsx(wA, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ g.jsx(bA, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ g.jsxs(_A, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ g.jsx(fr, { className: "size-4" }),
            /* @__PURE__ */ g.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const I6 = PO, T6 = RO;
function D6(e) {
  return /* @__PURE__ */ g.jsx(IO, { children: /* @__PURE__ */ g.jsx(DO, { sideOffset: 4, align: "end", className: Fe(Gm, "min-w-48 p-1"), ...e }) });
}
function ya({ className: e, ...t }) {
  return /* @__PURE__ */ g.jsx(
    AO,
    {
      className: Fe(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const A6 = Y8;
function ni({ label: e, children: t }) {
  return /* @__PURE__ */ g.jsxs(X8, { children: [
    /* @__PURE__ */ g.jsx(q8, { asChild: !0, children: t }),
    /* @__PURE__ */ g.jsx(Z8, { children: /* @__PURE__ */ g.jsx(
      J8,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const z6 = {
  entity: wu,
  entities: hN,
  entity_info: HN,
  number_constant: Qc,
  text_constant: Ea,
  bool_constant: bM,
  clock: PN,
  current_value: g1,
  add: gi,
  multiply: fr,
  subtract: qN,
  divide: IN,
  modulo: rM,
  power: pM,
  percentage: QN,
  function: dM,
  round: gM,
  clamp: lN,
  map_range: iM,
  agg_sum: E1,
  agg_mean: wN,
  agg_median: jh,
  agg_min: oN,
  agg_max: sN,
  agg_spread: aN,
  agg_stdev: kN,
  count_true: UN,
  count_available: YN,
  integral: xN,
  window: bN,
  derivative: _M,
  low_pass: NM,
  delta: SM,
  counter: mM,
  on_time: wM,
  on_delay: nN,
  off_delay: xM,
  hysteresis: iN,
  latch: ZN,
  sample_hold: yN,
  time_range: cw,
  tempo: AN,
  compare: EN,
  between: dN,
  and: rN,
  or: $N,
  xor: RN,
  not: cN,
  if: uM,
  lookup: hM,
  default: BN,
  is_available: Sw,
  to_number: fN,
  to_bool: Zc,
  format: mN,
  text_transform: vN,
  text_contains: yM,
  jinja: jN,
  trigger_on: eM,
  trigger_off: JN,
  trigger_press: r1,
  trigger_set: cM,
  when_state: ew,
  when_number: ON,
  when_time: tN,
  when_true: uN,
  call_service: Fp,
  branch: LN,
  wait: FN,
  output: Zw,
  comment: Th
}, O6 = {
  input: wu,
  math: gN,
  stats: E1,
  time: xu,
  schedule: cw,
  logic: lM,
  text: Ea,
  event: Fp,
  action: Fp,
  output: Zw
};
function vu({ type: e, category: t, className: r }) {
  const i = z6[e] ?? O6[t] ?? wu, s = lm[t];
  return /* @__PURE__ */ g.jsx(
    "span",
    {
      className: Fe("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ g.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const L6 = {
  light: WN,
  switch: Zc,
  input_boolean: Zc,
  binary_sensor: jh,
  sensor: xu,
  number: Qc,
  input_number: Qc,
  climate: vM,
  fan: zN,
  lock: XN,
  person: Iy,
  device_tracker: Iy,
  select: $p,
  input_select: $p,
  text: Ea,
  input_text: Ea,
  notify: ew
}, Tp = 80, Dx = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function $6(e, t, r) {
  const i = Dx(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = Dx(r(s));
    return i.every((c) => a.includes(c));
  }) : e;
}
const nd = (e) => String(e.attributes.friendly_name ?? e.entity_id), BS = (e) => Ka(e.state, e.attributes.unit_of_measurement), WS = w.createContext(null);
function US() {
  const e = w.useContext(WS);
  return (t, r) => {
    if (!e) return r ? BS(r) : "?";
    const i = e[t];
    return i ? Ka(i.state, i.unit ?? void 0) : "sans historique";
  };
}
function Xm({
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
  const [f, h] = w.useState(!1), [m, y] = w.useState(""), v = w.useMemo(() => f ? r() : [], [f]), b = w.useMemo(() => $6(v, m, c), [v, m]), k = p && m.trim() && !v.includes(m.trim()) ? m.trim() : null, _ = (C) => {
    i(C), u || h(!1);
  };
  return /* @__PURE__ */ g.jsxs(
    M6,
    {
      open: f,
      onOpenChange: (C) => {
        h(C), y("");
      },
      children: [
        /* @__PURE__ */ g.jsx(P6, { asChild: !0, children: e }),
        /* @__PURE__ */ g.jsx(j6, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ g.jsxs($S, { shouldFilter: !1, children: [
          /* @__PURE__ */ g.jsx(FS, { value: m, onValueChange: y, placeholder: t }),
          /* @__PURE__ */ g.jsxs(HS, { className: "nowheel", children: [
            /* @__PURE__ */ g.jsx(VS, { children: "Aucun résultat" }),
            k && /* @__PURE__ */ g.jsxs(Sh, { value: `custom:${k}`, onSelect: () => _(k), children: [
              "Utiliser « ",
              k,
              " »"
            ] }),
            b.slice(0, Tp).map((C) => /* @__PURE__ */ g.jsxs(Sh, { value: C, onSelect: () => _(C), children: [
              a(C),
              /* @__PURE__ */ g.jsx(yw, { className: Fe("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            b.length > Tp && /* @__PURE__ */ g.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              b.length - Tp,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function YS({ entityId: e }) {
  const t = Mn((i) => i.states[e]), r = L6[e.split(".")[0]] ?? xu;
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ g.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ g.jsx("span", { className: "truncate", children: t ? nd(t) : e }),
      /* @__PURE__ */ g.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ g.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: BS(t) })
  ] });
}
function GS() {
  const e = Mn((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? nd(e.states[t]) : ""}`
  };
}
const qm = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function F6({ value: e, onChange: t }) {
  const r = Mn((a) => a.states[e]), i = GS(), s = US();
  return /* @__PURE__ */ g.jsx(
    Xm,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (a) => a === e,
      render: (a) => /* @__PURE__ */ g.jsx(YS, { entityId: a }),
      trigger: /* @__PURE__ */ g.jsxs(Oe, { variant: "outline", className: qm, children: [
        e ? /* @__PURE__ */ g.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ g.jsx("span", { className: "max-w-full truncate", children: r ? nd(r) : e }),
          /* @__PURE__ */ g.jsx("span", { className: Fe("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${s(e, r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ g.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ g.jsx(Ph, { className: "opacity-50" })
      ] })
    }
  );
}
function H6({ value: e, onChange: t }) {
  const r = GS(), i = Mn((c) => c.states), s = US(), a = (c) => t(e.includes(c) ? e.filter((u) => u !== c) : [...e, c]);
  return /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((c) => /* @__PURE__ */ g.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
      /* @__PURE__ */ g.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: c, children: i[c] ? nd(i[c]) : c }),
      /* @__PURE__ */ g.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: s(c, i[c]) }),
      /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => a(c), children: /* @__PURE__ */ g.jsx(fr, {}) })
    ] }, c)),
    /* @__PURE__ */ g.jsx(
      Xm,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: a,
        isSelected: (c) => e.includes(c),
        render: (c) => /* @__PURE__ */ g.jsx(YS, { entityId: c }),
        trigger: /* @__PURE__ */ g.jsxs(Oe, { variant: "outline", className: qm, children: [
          /* @__PURE__ */ g.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ g.jsx(Ph, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function V6({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = Mn((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ g.jsx(
    Zo,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function B6({ value: e, onChange: t }) {
  const r = Mn((s) => s.services), i = (s) => {
    var u, p;
    const [a, c] = s.split(".");
    return ((p = (u = r[a]) == null ? void 0 : u[c]) == null ? void 0 : p.name) ?? "";
  };
  return /* @__PURE__ */ g.jsx(
    Xm,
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
      trigger: /* @__PURE__ */ g.jsxs(Oe, { variant: "outline", className: qm, children: [
        /* @__PURE__ */ g.jsx("span", { className: Fe("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ g.jsx(Ph, { className: "opacity-50" })
      ] })
    }
  );
}
const Km = w.createContext({ defs: {}, preview: null, duplicate: () => {
}, shared: {}, setShared: () => {
} }), XS = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function rd({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ g.jsx(
    za,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? Re.Left : Re.Right,
      className: Fe(t === "exec" && "exec"),
      style: { background: bk[t] }
    }
  );
}
const Yn = "nodrag h-7 px-2 text-xs";
function Dp({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s,
  literal: a
}) {
  const c = !t && i && (a || e.default !== null && e.default !== void 0);
  return /* @__PURE__ */ g.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ g.jsx(rd, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ g.jsx("span", { className: Fe("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    c && (e.type === "number" ? /* @__PURE__ */ g.jsx(
      jr,
      {
        className: Fe(Yn, "ml-auto w-24 text-right"),
        placeholder: a ? "valeur" : void 0,
        value: r,
        onChange: (u) => i(u ?? void 0)
      }
    ) : a && e.type === "bool" ? /* @__PURE__ */ g.jsx(
      Zo,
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
      jt,
      {
        className: Fe(Yn, "ml-auto w-28"),
        placeholder: a ? "valeur" : void 0,
        value: r ?? "",
        onChange: (u) => i(a ? u.target.value || void 0 : u.target.value)
      }
    ))
  ] });
}
function W6({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ g.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ g.jsx(
      "span",
      {
        className: Fe(
          "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          t == null && "italic text-muted-foreground"
        ),
        title: Nn(t),
        children: Nn(t)
      }
    ),
    /* @__PURE__ */ g.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ g.jsx(rd, { id: e.id, type: e.type, side: "out" })
  ] });
}
function qS(e) {
  const { setEdges: t } = Eo();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function U6({ value: e, onCommit: t }) {
  const [r, i] = w.useState(e);
  return w.useEffect(() => i(e), [e]), /* @__PURE__ */ g.jsx(
    jt,
    {
      className: Yn,
      value: r,
      onChange: (s) => i(s.target.value),
      onBlur: () => t(r.trim()),
      onKeyDown: (s) => s.key === "Enter" && s.currentTarget.blur()
    }
  );
}
function Y6({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = qS(e);
  return /* @__PURE__ */ g.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((c, u) => /* @__PURE__ */ g.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ g.jsx(rd, { id: `attr:${c}`, type: "any", side: "in" }),
      /* @__PURE__ */ g.jsx(
        U6,
        {
          value: c,
          onCommit: (p) => {
            !p || p === c || s.includes(p) || (a(`attr:${c}`, `attr:${p}`), r("attributes", s.map((f, h) => h === u ? p : f)));
          }
        }
      ),
      i.has(`attr:${c}`) && /* @__PURE__ */ g.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ g.jsx(
        Oe,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            a(`attr:${c}`, null), r("attributes", s.filter((p, f) => f !== u));
          },
          children: /* @__PURE__ */ g.jsx(fr, {})
        }
      )
    ] }, `${u}-${c}`)),
    /* @__PURE__ */ g.jsxs(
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
          /* @__PURE__ */ g.jsx(gi, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function G6({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, c) => t(r.id, i.map((u, p) => p === a ? { ...u, ...c } : u));
  return /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, c) => /* @__PURE__ */ g.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ g.jsx(jt, { className: Yn, placeholder: "Si égal à", value: a.key, onChange: (u) => s(c, { key: u.target.value }) }),
      /* @__PURE__ */ g.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ g.jsx(jt, { className: Yn, placeholder: "Alors", value: a.value, onChange: (u) => s(c, { value: u.target.value }) }),
      /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, p) => p !== c)), children: /* @__PURE__ */ g.jsx(fr, {}) })
    ] }, c)),
    /* @__PURE__ */ g.jsxs(Oe, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ g.jsx(gi, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function X6({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", c = Mn((h) => {
    var v, b;
    const [m, y] = a.split(".");
    return (b = (v = h.services[m]) == null ? void 0 : v[y]) == null ? void 0 : b.fields;
  }), u = qS(e), p = `fields-${e}`, f = (h, m) => r("data", s.map((y, v) => v === h ? { ...y, ...m } : y));
  return /* @__PURE__ */ g.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ g.jsx("datalist", { id: p, children: Object.keys(c ?? {}).map((h) => /* @__PURE__ */ g.jsx("option", { value: h }, h)) }),
    s.map((h, m) => /* @__PURE__ */ g.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      h.key && /* @__PURE__ */ g.jsx(rd, { id: `data:${h.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ g.jsx(
        jt,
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
      i.has(`data:${h.key}`) ? /* @__PURE__ */ g.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ g.jsx(jt, { className: Yn, placeholder: "valeur", value: h.value, onChange: (y) => f(m, { value: y.target.value }) }),
      /* @__PURE__ */ g.jsx(
        Oe,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${h.key}`, null), r("data", s.filter((y, v) => v !== m));
          },
          children: /* @__PURE__ */ g.jsx(fr, {})
        }
      )
    ] }, m)),
    /* @__PURE__ */ g.jsxs(Oe, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ g.jsx(gi, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function q6({ value: e, onChange: t }) {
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
function K6({ value: e, onChange: t }) {
  return /* @__PURE__ */ g.jsxs("div", { className: "flex items-start gap-1 border-b bg-amber-500/10 px-3 py-1.5", children: [
    /* @__PURE__ */ g.jsx(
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
    /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-5 shrink-0", title: "Retirer la note", onClick: () => t(void 0), children: /* @__PURE__ */ g.jsx(fr, {}) })
  ] });
}
function Q6(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (c) => i(t.id, c);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ g.jsx(
        F6,
        {
          value: s ?? "",
          onChange: (c) => {
            a(c), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ g.jsx(H6, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ g.jsx(V6, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ g.jsx(B6, { value: s ?? "", onChange: a });
    case "select":
      return /* @__PURE__ */ g.jsx(Zo, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ g.jsx(jr, { className: Yn, value: s, onChange: a });
    case "time":
      return /* @__PURE__ */ g.jsx(jt, { type: "time", className: Yn, value: s ?? "", onChange: (c) => a(c.target.value) });
    case "time_seconds":
      return /* @__PURE__ */ g.jsx(jt, { type: "time", step: 1, className: Yn, value: s ?? "", onChange: (c) => a(c.target.value) });
    case "days":
      return /* @__PURE__ */ g.jsx(q6, { value: s ?? [], onChange: a });
    case "boolean":
      return /* @__PURE__ */ g.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ g.jsx(LS, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ g.jsx(
        OS,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (c) => a(c.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ g.jsx(G6, { ...e });
    case "ports":
      return /* @__PURE__ */ g.jsx(Y6, { ...e });
    case "service_data":
      return /* @__PURE__ */ g.jsx(X6, { ...e });
    default:
      return /* @__PURE__ */ g.jsx(jt, { className: Yn, value: s ?? "", onChange: (c) => a(c.target.value) });
  }
}
const Z6 = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function J6({ id: e, data: t, selected: r }) {
  var Y, I, W, V;
  const { defs: i, preview: s, duplicate: a, unit: c, shared: u, setShared: p, run: f } = w.useContext(Km), { updateNodeData: h, deleteElements: m } = Eo(), y = mI(), v = Ve(
    (F) => F.edges.filter((R) => R.target === e).map((R) => R.targetHandle).sort().join(`
`)
  ), b = new Set(v ? v.split(`
`) : []), k = i[t.type], _ = k ? { ...XS(k), ...t.config } : t.config, C = Object.keys(_).filter((F) => _[F] !== void 0 && _[F] !== ""), M = [...b, ...C].map((F) => {
    var R;
    return (R = /^in(\d+)$/.exec(F)) == null ? void 0 : R[1];
  }).filter(Boolean).map(Number), E = k != null && k.variadic ? Math.max(2, (M.length ? Math.max(...M) + 1 : 0) + 1) : 0, N = `${E}|${JSON.stringify(_.attributes)}|${JSON.stringify((I = (Y = _.data) == null ? void 0 : Y.map) == null ? void 0 : I.call(Y, (F) => F.key))}`, D = w.useRef(N);
  if (w.useEffect(() => {
    D.current !== N && (D.current = N, y(e));
  }, [N]), !k)
    return /* @__PURE__ */ g.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const j = (F, R) => h(e, ($) => ({ config: { ...$.data.config, [F]: R } })), z = lm[k.category], L = (s == null ? void 0 : s.errors[e]) ?? ((W = s == null ? void 0 : s.runtime_errors) == null ? void 0 : W[e]), H = s == null ? void 0 : s.outputs[e], X = k.inputs.filter((F) => F.kind === "exec"), U = k.inputs.filter((F) => F.kind === "value"), Q = t.type === "output" && ((V = s == null ? void 0 : s.result) != null && V.has_value) ? s.result : null;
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
          /* @__PURE__ */ g.jsx(ni, { label: k.description, children: /* @__PURE__ */ g.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: k.label }) }),
          L && /* @__PURE__ */ g.jsx(ni, { label: L, children: /* @__PURE__ */ g.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ g.jsx(U1, { className: "size-4" }) }) }),
          f && k.type.startsWith("when_") && /* @__PURE__ */ g.jsx(
            Oe,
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
            t.config.note === void 0 && /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Ajouter une note", onClick: () => j("note", ""), children: /* @__PURE__ */ g.jsx(Th, {}) }),
            t.type !== "output" && /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ g.jsx(Rh, {}) }),
            /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => m({ nodes: [{ id: e }] }), children: /* @__PURE__ */ g.jsx(fr, {}) })
          ] })
        ] }),
        typeof t.config.note == "string" && /* @__PURE__ */ g.jsx(K6, { value: t.config.note, onChange: (F) => j("note", F) }),
        /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          X.map((F) => /* @__PURE__ */ g.jsx(Dp, { port: F, connected: !0, label: F.label || "Exécuter", value: null }, F.id)),
          U.map((F) => /* @__PURE__ */ g.jsx(
            Dp,
            {
              port: F,
              connected: b.has(F.id),
              label: F.label,
              value: _[F.id],
              onChange: (R) => j(F.id, R)
            },
            F.id
          )),
          Array.from({ length: E }, (F, R) => /* @__PURE__ */ g.jsx(
            Dp,
            {
              port: { id: `in${R}`, type: k.variadic, default: null, optional: !b.has(`in${R}`) },
              connected: b.has(`in${R}`),
              label: Z6(R),
              literal: !0,
              value: _[`in${R}`],
              onChange: ($) => j(`in${R}`, $)
            },
            `in${R}`
          )),
          k.params.length > 0 && /* @__PURE__ */ g.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: k.params.map((F, R) => {
            const $ = F.shared, O = $ ? u[$] : void 0;
            return /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1", children: [
              $ && k.params.findIndex((T) => T.shared === $) === R && /* @__PURE__ */ g.jsxs("span", { className: "rounded-sm bg-muted px-2 py-1 text-[11px] text-muted-foreground", children: [
                "Réglages communs à toutes les cartes « ",
                k.label,
                " », enregistrés immédiatement."
              ] }),
              /* @__PURE__ */ g.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: F.label }),
              /* @__PURE__ */ g.jsx(
                Q6,
                {
                  nodeId: e,
                  param: F,
                  config: O && F.id in O ? { ..._, [F.id]: O[F.id] } : _,
                  set: $ ? (T, A) => p($, T, A) : j,
                  connected: b
                }
              ),
              F.help && /* @__PURE__ */ g.jsx("span", { className: "text-[11px] text-muted-foreground", children: F.help })
            ] }, F.id);
          }) }),
          k.outputs.length > 0 && t.type !== "output" && /* @__PURE__ */ g.jsx("div", { className: Fe("flex flex-col gap-1", (k.params.length > 0 || U.length > 0 || E > 0) && "mt-1 border-t pt-2"), children: k.outputs.map((F) => /* @__PURE__ */ g.jsx(W6, { port: F, value: H == null ? void 0 : H[F.id], hasPreview: !!H }, F.id)) }),
          Q && /* @__PURE__ */ g.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ g.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ g.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: Nn(Q.value), children: Q.available === !1 ? "indisponible" : Sk(Q.value, c) }),
            cm(c) && Q.available !== !1 && typeof Q.value == "number" && /* @__PURE__ */ g.jsxs("div", { className: "font-mono text-[11px] text-muted-foreground", children: [
              Nn(Q.value),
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
const eL = w.memo(J6), KS = ({ note: e, ...t }) => t;
function tL(e) {
  return Object.fromEntries(
    e.nodes.filter((t) => t.type !== "comment").map((t) => {
      const r = e.edges.filter((i) => i.target === t.id).map((i) => `${i.targetHandle}<${i.source}.${i.sourceHandle}`).sort();
      return [t.id, JSON.stringify([t.type, KS(t.config), r])];
    })
  );
}
function nL(e, t, r) {
  var a;
  const i = Object.keys(r).filter((c) => r[c] !== t[c]), s = /* @__PURE__ */ new Set();
  for (; i.length; ) {
    const c = i.pop();
    s.has(c) || (s.add(c), e.edges.filter((u) => u.source === c).forEach((u) => i.push(u.target)), ((a = e.nodes.find((u) => u.id === c)) == null ? void 0 : a.type) === "output" && e.nodes.filter((u) => u.type === "current_value").forEach((u) => i.push(u.id)));
  }
  return [...s];
}
const va = (e, t) => Object.fromEntries(Object.entries(e).filter(([r]) => !t(r)));
function Ax(e, t, r) {
  var y;
  if (t && (t.frames.length !== e.frames.length || t.frames.some((v, b) => Math.abs(v.t - e.frames[b].t) > 0.01)))
    return null;
  const i = new Set(r.nodes.map((v) => v.id)), s = new Set((t == null ? void 0 : t.nodes) ?? []), a = (y = r.nodes.find((v) => v.type === "output")) == null ? void 0 : y.id, c = (v) => !i.has(v) || s.has(v), u = !a || s.has(a), p = new Set(
    r.nodes.flatMap((v) => [v.config.entity_id, ...v.config.entity_ids ?? []]).filter(Boolean)
  ), f = e.frames.map((v, b) => {
    const k = t == null ? void 0 : t.frames[b], _ = va(v.ranges, (M) => M === "result" ? u : c(M.slice(0, M.lastIndexOf(".")))), C = k ? va(k.ranges, (M) => M === "result" && !u) : {};
    return {
      t: v.t,
      outputs: { ...va(v.outputs, c), ...k == null ? void 0 : k.outputs },
      errors: { ...va(v.errors, c), ...k == null ? void 0 : k.errors },
      result: u ? a ? (k == null ? void 0 : k.result) ?? null : null : v.result,
      ranges: { ..._, ...C },
      states: va({ ...v.states, ...k == null ? void 0 : k.states }, (M) => !p.has(M))
    };
  }), h = r.nodes.some((v) => v.type === "jinja"), m = [...e.warnings, ...(t == null ? void 0 : t.warnings) ?? []].filter(
    (v) => v.startsWith("Les templates") ? h : [...p].some((b) => v.endsWith(` ${b}`))
  );
  return { ...e, frames: f, warnings: [...new Set(m)] };
}
const $c = "#3b82f6", xt = { left: 52, right: 14, top: 18, bottom: 24 }, Ap = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 43200, 86400, 172800], Ch = (e) => e.toLocaleString("fr-FR", { maximumFractionDigits: 2 }), QS = (e, t) => cm(t) ? _k(e, t) : t ? `${Ch(e)} ${t}` : Ch(e), xa = (e, t) => typeof e == "number" ? QS(e, t) : Nn(e);
function rL(e, t, r) {
  e === t && (e -= 1, t += 1), e >= 0 && e <= t - e && (e = 0);
  const i = (t - e) / r, s = 10 ** Math.floor(Math.log10(i)), a = s * ([1, 2, 2.5, 5, 10].find((p) => p * s >= i) ?? 10), c = Math.floor(e / a), u = Math.ceil(t / a);
  return Array.from({ length: u - c + 1 }, (p, f) => Number(((c + f) * a).toPrecision(12)));
}
function oL(e, t, r, i = 72) {
  const s = Ap.find((u) => u / (t - e) * r >= i) ?? Ap[Ap.length - 1], a = new Date(t * 1e3).getTimezoneOffset() * 60, c = [];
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
function iL() {
  const e = w.useRef(null), [t, r] = w.useState(0);
  return w.useLayoutEffect(() => {
    const i = e.current, s = new ResizeObserver(() => r(i.clientWidth));
    return s.observe(i), r(i.clientWidth), () => s.disconnect();
  }, []), [e, t];
}
function sL({
  points: e,
  index: t,
  onSeek: r,
  unit: i,
  label: s,
  formatTime: a
}) {
  var V, F;
  const [c, u] = iL(), [p, f] = w.useState(null), h = u < 500 ? 140 : 190, m = Math.max(1, u - xt.left - xt.right), y = h - xt.top - xt.bottom, v = xt.top + y, b = ((V = e[0]) == null ? void 0 : V.t) ?? 0, k = ((F = e[e.length - 1]) == null ? void 0 : F.t) ?? 1, _ = (R) => xt.left + (R - b) / Math.max(1, k - b) * m, C = e.filter((R) => R.value !== null && R.value !== void 0), M = e.some((R) => R.range || typeof R.value == "number") && C.every((R) => typeof R.value == "number"), E = e.map(
    (R) => R.range ?? (typeof R.value == "number" ? [R.value, R.value, R.value] : null)
  ), N = E.filter((R) => R !== null), D = M && N.length ? rL(Math.min(...N.map((R) => R[1])), Math.max(...N.map((R) => R[2])), h < 160 ? 3 : 5) : [], j = D[0] ?? 0, z = D[D.length - 1] ?? 1, L = (R) => v - (R - j) / (z - j || 1) * y;
  let H = "", X = "";
  if (M) {
    let R = [];
    const $ = () => {
      if (R.length) {
        const O = (T, A) => `${_(e[T].t).toFixed(1)},${L(E[T][A]).toFixed(1)}`;
        H += `M${R.map((T) => O(T, 0)).join("L")}`, X += `M${R.map((T) => O(T, 2)).join("L")}L${[...R].reverse().map((T) => O(T, 1)).join("L")}Z`;
      }
      R = [];
    };
    E.forEach((O, T) => O ? R.push(T) : $()), $();
  }
  const U = [];
  M || e.forEach((R, $) => {
    const O = U[U.length - 1];
    O && Nn(O.value) === Nn(R.value) ? O.to = $ : U.push({ from: $, to: $, value: R.value });
  });
  const Q = (R) => {
    const $ = R.currentTarget.getBoundingClientRect(), O = b + (R.clientX - $.left - xt.left) / m * (k - b);
    let T = 0;
    return e.forEach((A, ee) => {
      Math.abs(A.t - O) < Math.abs(e[T].t - O) && (T = ee);
    }), T;
  }, Y = (R) => {
    const $ = R.shiftKey ? 10 : 1, O = {
      ArrowLeft: t - $,
      ArrowRight: t + $,
      Home: 0,
      End: e.length - 1
    }[R.key];
    O !== void 0 && (R.preventDefault(), r(Math.max(0, Math.min(e.length - 1, O))));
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
        onPointerDown: (R) => {
          R.currentTarget.focus(), R.currentTarget.setPointerCapture(R.pointerId), r(Q(R));
        },
        onPointerMove: (R) => {
          const $ = Q(R);
          f($), R.buttons === 1 && r($);
        },
        onPointerLeave: () => f(null),
        children: [
          i && /* @__PURE__ */ g.jsx("text", { x: xt.left - 8, y: 10, textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: i }),
          D.map((R) => /* @__PURE__ */ g.jsxs("g", { children: [
            /* @__PURE__ */ g.jsx("line", { x1: xt.left, x2: u - xt.right, y1: L(R), y2: L(R), stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ g.jsx("text", { x: xt.left - 8, y: L(R), dy: "0.32em", textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: Ch(R) })
          ] }, R)),
          oL(b, k, m).map((R) => /* @__PURE__ */ g.jsxs("g", { children: [
            /* @__PURE__ */ g.jsx("line", { x1: _(R.t), x2: _(R.t), y1: xt.top, y2: v, stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ g.jsx(
              "text",
              {
                x: _(R.t),
                y: v + 16,
                textAnchor: "middle",
                className: R.day ? "fill-foreground text-[11px] font-semibold" : "fill-muted-foreground text-[11px]",
                children: R.label
              }
            )
          ] }, R.t)),
          /* @__PURE__ */ g.jsx("line", { x1: xt.left, x2: u - xt.right, y1: v, y2: v, stroke: "hsl(var(--muted-foreground) / 0.5)" }),
          M ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
            /* @__PURE__ */ g.jsx("path", { d: X, fill: $c, opacity: 0.18 }),
            /* @__PURE__ */ g.jsx("path", { d: H, fill: "none", stroke: $c, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })
          ] }) : U.map((R, $) => {
            if (R.value === null || R.value === void 0) return null;
            const O = _(e[R.from].t), T = _(e[Math.min(R.to + 1, e.length - 1)].t), A = Math.max(1, T - O - 2), ee = R.value === !1;
            return /* @__PURE__ */ g.jsxs("g", { children: [
              /* @__PURE__ */ g.jsx(
                "rect",
                {
                  x: O,
                  y: xt.top + y * 0.2,
                  width: A,
                  height: y * 0.6,
                  rx: Math.min(4, A / 2),
                  fill: ee ? "hsl(var(--muted-foreground))" : $c,
                  opacity: ee ? 0.25 : R.value === !0 || $ % 2 === 0 ? 0.85 : 0.55
                }
              ),
              A > 48 && /* @__PURE__ */ g.jsx("text", { x: O + A / 2, y: xt.top + y / 2, dy: "0.32em", textAnchor: "middle", className: "fill-foreground text-[11px] font-medium", children: Nn(R.value).slice(0, Math.floor(A / 7)) })
            ] }, R.from);
          }),
          W && /* @__PURE__ */ g.jsx("line", { x1: _(W.t), x2: _(W.t), y1: xt.top, y2: v, stroke: "hsl(var(--muted-foreground))", strokeDasharray: "3 3" }),
          I && /* @__PURE__ */ g.jsxs("g", { children: [
            /* @__PURE__ */ g.jsx("line", { x1: _(I.t), x2: _(I.t), y1: xt.top - 4, y2: v, stroke: "hsl(var(--foreground))", strokeWidth: 1.5 }),
            /* @__PURE__ */ g.jsx("path", { d: `M${_(I.t) - 5},${xt.top - 10}h10l-5,7z`, fill: "hsl(var(--foreground))" })
          ] })
        ]
      }
    ),
    W && /* @__PURE__ */ g.jsxs(
      "div",
      {
        className: "pointer-events-none absolute top-1 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-lg",
        style: _(W.t) > u / 2 ? { right: u - _(W.t) + 10 } : { left: _(W.t) + 10 },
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
const aL = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" }
], is = () => Date.now() / 1e3;
function lL(e, t, r = 0) {
  const [i, s] = w.useState(null), [a, c] = w.useState(null), [u, p] = w.useState(0), [f, h] = w.useState(!1), [m, y] = w.useState(null), v = w.useRef(null);
  w.useEffect(() => {
    if (!i) return;
    let k = !1;
    const _ = setTimeout(async () => {
      const { id: C, platform: M, options: E, graph: N } = e(), D = tL(N), j = JSON.stringify([E, r]), z = v.current, L = z && z.query === i && z.options === j ? z : null, H = L ? nL(N, L.nodes, D) : null, X = (Y) => {
        v.current = { query: i, options: j, nodes: D, data: Y }, c(Y), y(null);
      }, U = (Y, I) => Cn({
        type: "hanode/history",
        flow: { id: C ?? null, platform: M, options: E, graph: N },
        ...I,
        ...i.at ? { at: i.at } : {},
        ...Y ? { only: Y } : {}
      }), Q = { start: i.end - i.hours * 3600, end: i.end };
      if (L && H && !H.length) {
        X(Ax(L.data, null, N)), h(!1);
        return;
      }
      h(!0);
      try {
        let Y = null;
        if (L && H) {
          const I = await U(H, { start: L.data.start, end: L.data.end });
          Y = Ax(L.data, I, N);
        }
        if (Y ?? (Y = await U(null, Q)), k) return;
        X(Y);
      } catch (Y) {
        k || y(Fn(Y));
      }
      k || h(!1);
    }, 200);
    return () => {
      k = !0, clearTimeout(_);
    };
  }, [i, t]);
  const b = w.useMemo(() => {
    const k = (a == null ? void 0 : a.frames) ?? [];
    let _ = 0;
    return k.forEach((C, M) => {
      Math.abs(C.t - u) < Math.abs(k[_].t - u) && (_ = M);
    }), _;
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
      const _ = is(), C = Math.max(_ - k * 3600, u);
      p(C), s({ hours: k, end: _, at: C });
    },
    seek(k) {
      const _ = a == null ? void 0 : a.frames[Math.max(0, Math.min(k, a.frames.length - 1))];
      _ && p(_.t);
    },
    goTo(k) {
      if (!i) return;
      const _ = Math.min(k, is()), M = _ >= i.end - i.hours * 3600 && _ <= i.end ? i.end : Math.min(is(), _ + i.hours * 1800);
      p(_), s({ hours: i.hours, end: M, at: _ });
    }
  };
}
const Fc = (e) => String(e).padStart(2, "0"), zx = (e) => {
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
function cL({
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
      /* @__PURE__ */ g.jsx("div", { className: "flex rounded-md border p-0.5", role: "group", "aria-label": "Période", children: aL.map((b) => /* @__PURE__ */ g.jsx(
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
      /* @__PURE__ */ g.jsx(Oe, { variant: "outline", size: "icon-sm", title: "Instant précédent", onClick: () => e.seek(i - 1), children: /* @__PURE__ */ g.jsx(SN, {}) }),
      /* @__PURE__ */ g.jsx(
        jt,
        {
          type: "datetime-local",
          "aria-label": "Aller à la date et l'heure",
          className: "h-7 w-48 px-2 text-xs",
          value: p ?? zx(m),
          max: zx(is()),
          onChange: (b) => {
            f(b.target.value);
            const k = new Date(b.target.value).getTime() / 1e3;
            k > is() - 400 * 86400 && e.goTo(k);
          },
          onBlur: () => f(null)
        }
      ),
      /* @__PURE__ */ g.jsx(Oe, { variant: "outline", size: "icon-sm", title: "Instant suivant", onClick: () => e.seek(i + 1), children: /* @__PURE__ */ g.jsx(CN, {}) }),
      /* @__PURE__ */ g.jsxs("span", { className: "min-w-0 truncate text-xs", children: [
        /* @__PURE__ */ g.jsxs("span", { className: "text-muted-foreground", children: [
          t.label,
          " : "
        ] }),
        /* @__PURE__ */ g.jsx("span", { className: "font-mono font-semibold", children: s ? typeof y == "number" ? QS(y, v) : Nn(y) : "…" })
      ] }),
      e.loading && /* @__PURE__ */ g.jsx("span", { className: "text-xs text-muted-foreground", children: "Calcul…" }),
      !!(r != null && r.warnings.length) && /* @__PURE__ */ g.jsx(ni, { label: r.warnings.map((b) => /* @__PURE__ */ g.jsx("div", { children: b }, b)), children: /* @__PURE__ */ g.jsx("span", { className: "text-amber-500", "aria-label": r.warnings.join(". "), children: /* @__PURE__ */ g.jsx(U1, { className: "size-4" }) }) }),
      /* @__PURE__ */ g.jsxs(Oe, { size: "sm", className: "ml-auto h-7", onClick: e.close, children: [
        /* @__PURE__ */ g.jsx(tM, {}),
        " Retour au direct"
      ] })
    ] }),
    e.error ? /* @__PURE__ */ g.jsx("p", { className: "text-xs text-destructive", children: e.error }) : /* @__PURE__ */ g.jsx(sL, { points: h, index: i, onSeek: e.seek, unit: v, label: t.label, formatTime: ZS }),
    s && Object.keys(s.states).length > 0 && /* @__PURE__ */ g.jsx("div", { className: "flex max-h-14 flex-wrap gap-1 overflow-y-auto", children: Object.entries(s.states).map(([b, k]) => {
      var _;
      return /* @__PURE__ */ g.jsxs("span", { title: b, className: "rounded-sm border px-1.5 py-0.5 text-xs", children: [
        /* @__PURE__ */ g.jsxs("span", { className: "text-muted-foreground", children: [
          ((_ = u[b]) == null ? void 0 : _.attributes.friendly_name) ?? b,
          " "
        ] }),
        /* @__PURE__ */ g.jsx("span", { className: "font-mono font-medium", children: Ka(k.state, k.unit ?? void 0) })
      ] }, b);
    }) })
  ] });
}
const uL = 5;
function dL(e) {
  const [t, r] = w.useState(null), i = w.useRef(!1), s = w.useRef();
  return w.useEffect(() => () => {
    var u;
    return (u = s.current) == null ? void 0 : u.call(s);
  }, []), { ghost: t, start: (u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = s.current) == null || y.call(s), i.current = !1, p.pointerType === "mouse" && p.preventDefault();
    const f = (v) => {
      !i.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < uL || (i.current = !0, r({ def: u, x: v.clientX, y: v.clientY }));
    }, h = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", m), window.removeEventListener("pointercancel", h), r(null);
    }, m = (v) => {
      h(), i.current && e(u.type, v.clientX, v.clientY);
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", m), window.addEventListener("pointercancel", h), s.current = h;
  }, wasDragged: (u) => u > 0 && i.current };
}
const fL = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function pL({
  info: e,
  nodes: t,
  onAdd: r,
  onDrop: i,
  className: s
}) {
  const [a, c] = w.useState(""), u = dL(i);
  return /* @__PURE__ */ g.jsxs("aside", { className: Fe("flex w-52 shrink-0 flex-col border-r bg-background", s), children: [
    /* @__PURE__ */ g.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ g.jsx(Ih, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ g.jsx(jt, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: a, onChange: (p) => c(p.target.value) })
    ] }),
    /* @__PURE__ */ g.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((p) => {
      const f = t.filter((h) => h.category === p.id && fL(h, a));
      return f.length ? /* @__PURE__ */ g.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ g.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: p.label }),
        f.map((h) => /* @__PURE__ */ g.jsx(ni, { label: h.description, children: /* @__PURE__ */ g.jsxs(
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
function hL({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ g.jsx(al, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ g.jsxs(
    $S,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, c, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(c.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ g.jsx(FS, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ g.jsxs(HS, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ g.jsx(VS, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const c = i.filter((u) => u.category === a.id);
            return c.length ? /* @__PURE__ */ g.jsx(R6, { heading: a.label, children: c.map((u) => /* @__PURE__ */ g.jsxs(
              Sh,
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
function mL(e) {
  const [t, r, i] = Qh(e), { deleteElements: s } = Eo(), [a, c] = w.useState(!1), u = w.useRef();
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
    (a || e.selected) && /* @__PURE__ */ g.jsx(hI, { children: /* @__PURE__ */ g.jsx(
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
        children: /* @__PURE__ */ g.jsx(fr, { className: "size-3.5" })
      }
    ) })
  ] });
}
const Eh = "hanode:drop-entity", gL = 5;
function yL() {
  const [e, t] = w.useState(null), r = w.useRef(!1), i = w.useRef();
  return w.useEffect(() => () => {
    var c;
    return (c = i.current) == null ? void 0 : c.call(i);
  }, []), { ghost: e, start: (c, u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = i.current) == null || y.call(i), r.current = !1;
    const f = (v) => {
      !r.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < gL || (r.current = !0, t({ label: u, x: v.clientX, y: v.clientY }));
    }, h = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", m), window.removeEventListener("pointercancel", h), t(null);
    }, m = (v) => {
      h(), r.current && window.dispatchEvent(new CustomEvent(Eh, { detail: { entityId: c, x: v.clientX, y: v.clientY } }));
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", m), window.addEventListener("pointercancel", h), i.current = h;
  }, wasDragged: () => r.current };
}
const vL = 80, xL = 24, wL = 64;
function bL(e, t) {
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
    const m = /* @__PURE__ */ new Map(), y = (M) => (m.has(M) || m.set(M, Math.max(0, ...i.get(M).map((E) => y(E.source) + 1))), m.get(M));
    h.forEach((M) => y(M.id));
    for (const M of [...h].sort((E, N) => m.get(N.id) - m.get(E.id))) {
      const E = s.get(M.id).map((N) => m.get(N.target));
      E.length && m.set(M.id, Math.min(...E) - 1);
    }
    const v = Array.from({ length: Math.max(...m.values()) + 1 }, () => []);
    h.forEach((M) => v[m.get(M.id)].push(M));
    const b = /* @__PURE__ */ new Map();
    for (let M = v.length - 1; M >= 0; M--) {
      const E = (N) => {
        const D = s.get(N.id).map((j) => b.get(j.target) * 1e4 + (r.get(j.target).ports[j.targetHandle] ?? 0));
        return D.length ? Math.min(...D) : 1e9 + N.y;
      };
      v[M].sort((N, D) => E(N) - E(D)), v[M].forEach((N, D) => b.set(N.id, D));
    }
    let k = u, _ = p;
    const C = {};
    for (const M of v) {
      let E = p;
      for (const N of M) {
        const D = i.get(N.id).map((z) => C[z.source] + (r.get(z.source).ports[z.sourceHandle] ?? 0) - (N.ports[z.targetHandle] ?? 0)), j = Math.max(E, D.length ? D.reduce((z, L) => z + L) / D.length : E);
        C[N.id] = j, f[N.id] = { x: Math.round(k), y: Math.round(j) }, E = j + N.height + xL, _ = Math.max(_, j + N.height);
      }
      k += Math.max(0, ...M.map((N) => N.width)) + vL;
    }
    p = _ + wL;
  }
  return f;
}
const Ox = { width: 260, height: 140 };
function kL({ id: e, data: t, selected: r }) {
  const { duplicate: i } = w.useContext(Km), { updateNodeData: s, deleteElements: a } = Eo();
  return /* @__PURE__ */ g.jsxs(
    "div",
    {
      className: Fe(
        "group flex h-full w-full flex-col rounded-lg border border-amber-500/50 bg-amber-500/10 text-foreground shadow-sm",
        r && "border-amber-500 ring-2 ring-amber-500/30"
      ),
      children: [
        /* @__PURE__ */ g.jsx(GI, { isVisible: r, minWidth: 160, minHeight: 80, color: "#f59e0b" }),
        /* @__PURE__ */ g.jsxs("div", { className: "flex h-7 shrink-0 items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium text-muted-foreground", children: [
          /* @__PURE__ */ g.jsx(Th, { className: "size-3.5 text-amber-500" }),
          /* @__PURE__ */ g.jsx("span", { className: "flex-1", children: "Commentaire" }),
          /* @__PURE__ */ g.jsxs("span", { className: Fe("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => i(e), children: /* @__PURE__ */ g.jsx(Rh, {}) }),
            /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => a({ nodes: [{ id: e }] }), children: /* @__PURE__ */ g.jsx(fr, {}) })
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
const _L = w.memo(kL), SL = {
  running: { label: "En cours", icon: GN, color: "text-sky-500", spin: !0 },
  ok: { label: "Terminée", icon: Sw, color: "text-emerald-500" },
  error: { label: "Échec", icon: NN, color: "text-destructive" },
  skipped: { label: "Ignorée", icon: MN, color: "text-muted-foreground" },
  interrupted: { label: "Interrompue", icon: fM, color: "text-amber-500" }
};
function CL({ open: e, onClose: t, automationId: r, name: i }) {
  const [s, a] = w.useState(null), [c, u] = w.useState(null), p = w.useCallback(async () => {
    if (r)
      try {
        a(await Cn({ type: "hanode/automations/journal", automation_id: r })), u(null);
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
      const { label: m, icon: y, color: v, spin: b } = SL[f.status];
      return /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1.5 rounded-md border p-3", children: [
        /* @__PURE__ */ g.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ g.jsx(y, { className: Fe("mt-0.5 size-4 shrink-0", v, b && "animate-spin") }),
          /* @__PURE__ */ g.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ g.jsx("div", { className: "text-sm font-medium", children: f.trigger }),
            /* @__PURE__ */ g.jsxs("div", { className: "text-xs text-muted-foreground", title: Qv(f.t), children: [
              m,
              " · ",
              um(f.t),
              " · ",
              Qv(f.t)
            ] })
          ] })
        ] }),
        f.steps.length > 0 && /* @__PURE__ */ g.jsx("ol", { className: "ml-6 list-decimal text-xs text-muted-foreground", children: f.steps.map((k, _) => /* @__PURE__ */ g.jsx("li", { children: k }, _)) }),
        f.steps.length === 0 && f.status === "ok" && /* @__PURE__ */ g.jsx("p", { className: "ml-6 text-xs text-muted-foreground", children: "Aucune action n'est reliée à ce déclencheur." }),
        f.error && /* @__PURE__ */ g.jsx("p", { className: "ml-6 text-xs text-destructive", children: f.error })
      ] }, `${f.t}-${h}`);
    }),
    /* @__PURE__ */ g.jsxs(Oe, { variant: "outline", size: "sm", className: "self-start", onClick: p, children: [
      /* @__PURE__ */ g.jsx(v1, {}),
      " Actualiser"
    ] })
  ] }) });
}
const Lx = [
  { value: "single", label: "Une seule exécution à la fois", help: "Un déclenchement qui arrive pendant une exécution est ignoré." },
  { value: "restart", label: "Relancer", help: "Un nouveau déclenchement interrompt l'exécution en cours et repart de zéro." },
  { value: "parallel", label: "En parallèle", help: "Les exécutions se chevauchent sans s'attendre." }
], EL = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"];
function NL({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: c } = r, u = a === "automation", p = Lx.find((v) => v.value === (r.mode ?? "single")), f = (v) => s({ options: { ...c, ...v } }), h = i.device_classes[a], m = (v) => [{ value: "", label: "Aucune" }, ...v.map((b) => ({ value: b, label: b }))], y = a === "sensor" || a === "number";
  return /* @__PURE__ */ g.jsxs(
    al,
    {
      side: !0,
      open: e,
      onOpenChange: (v) => !v && t(),
      title: u ? "Réglages de l'automatisation" : "Réglages de l'entité",
      description: `${am(a).label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ g.jsx(Ht, { label: "Nom", children: /* @__PURE__ */ g.jsx(jt, { value: r.name, onChange: (v) => s({ name: v.target.value }) }) }),
        u && /* @__PURE__ */ g.jsx(Ht, { label: "Si elle se déclenche pendant qu'elle s'exécute", help: p.help, children: /* @__PURE__ */ g.jsx(Zo, { value: p.value, onChange: (v) => s({ mode: v }), options: Lx }) }),
        !u && /* @__PURE__ */ g.jsx(Ht, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ g.jsx(jt, { value: c.icon ?? "", placeholder: "mdi:…", onChange: (v) => f({ icon: v.target.value }) }) }),
        h && /* @__PURE__ */ g.jsx(Ht, { label: "Classe d'appareil", children: /* @__PURE__ */ g.jsx(Zo, { value: c.device_class ?? "", onChange: (v) => f({ device_class: v || null }), options: m(h) }) }),
        y && /* @__PURE__ */ g.jsxs(Ht, { label: "Unité", children: [
          /* @__PURE__ */ g.jsx(jt, { list: "hanode-units", value: c.unit_of_measurement ?? "", onChange: (v) => f({ unit_of_measurement: v.target.value }) }),
          /* @__PURE__ */ g.jsx("datalist", { id: "hanode-units", children: EL.map((v) => /* @__PURE__ */ g.jsx("option", { value: v }, v)) })
        ] }),
        a === "sensor" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsx(Ht, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ g.jsx(Zo, { value: c.state_class ?? "", onChange: (v) => f({ state_class: v || null }), options: m(i.state_classes) }) }),
          /* @__PURE__ */ g.jsx(Ht, { label: "Décimales affichées", children: /* @__PURE__ */ g.jsx(jr, { value: c.precision, onChange: (v) => f({ precision: v === null ? null : Math.max(0, Math.min(10, Math.round(v))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ g.jsx(Ht, { label: "Minimum", children: /* @__PURE__ */ g.jsx(jr, { value: c.min, placeholder: "0", onChange: (v) => f({ min: v }) }) }),
            /* @__PURE__ */ g.jsx(Ht, { label: "Maximum", children: /* @__PURE__ */ g.jsx(jr, { value: c.max, placeholder: "100", onChange: (v) => f({ max: v }) }) }),
            /* @__PURE__ */ g.jsx(Ht, { label: "Pas", children: /* @__PURE__ */ g.jsx(jr, { value: c.step, placeholder: "1", onChange: (v) => f({ step: v }) }) })
          ] }),
          /* @__PURE__ */ g.jsx(Ht, { label: "Affichage", children: /* @__PURE__ */ g.jsx(
            Zo,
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
          OS,
          {
            className: "min-h-32",
            value: (c.options ?? []).join(`
`),
            onChange: (v) => f({ options: v.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ g.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ g.jsx(Ht, { label: "Longueur min.", children: /* @__PURE__ */ g.jsx(jr, { value: c.min_length, placeholder: "0", onChange: (v) => f({ min_length: v }) }) }),
          /* @__PURE__ */ g.jsx(Ht, { label: "Longueur max.", children: /* @__PURE__ */ g.jsx(jr, { value: c.max_length, placeholder: "255", onChange: (v) => f({ max_length: v }) }) })
        ] }),
        !u && /* @__PURE__ */ g.jsx(Ht, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ g.jsx(jr, { value: c.update_interval, placeholder: "10", onChange: (v) => f({ update_interval: v }) }) }),
        /* @__PURE__ */ g.jsx(Oe, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const ML = { hanode: eL, comment: _L }, JS = (e, t = {}) => e === "comment" ? { type: "comment", width: t.width ?? Ox.width, height: t.height ?? Ox.height } : { type: "hanode" }, PL = { removable: mL }, zp = (e) => e.nodes.map((t) => ({
  id: t.id,
  ...JS(t.type, t.config),
  position: t.position,
  data: { type: t.type, config: t.config }
})), jL = (e, t) => ({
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
}), Qm = (e) => JSON.stringify([e.name, e.options, e.graph, e.mode ?? null]);
function RL(e) {
  const t = new Set(Object.values(e ?? {}).map((r) => r.unit));
  return t.size === 1 ? [...t][0] ?? void 0 : void 0;
}
let Op = null;
function IL(e, t, r, i) {
  var a, c;
  const s = t.find((u) => u.id === r);
  return ((c = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : c.type) ?? "any";
}
function TL(e) {
  var Ur, Yr;
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: c, narrow: u } = e, p = w.useMemo(() => Object.fromEntries(t.catalog.nodes.map((fe) => [fe.type, fe])), [t]), f = w.useMemo(
    () => t.catalog.nodes.filter((fe) => !fe.platforms || fe.platforms.includes(r.platform)),
    [t, r.platform]
  ), [h, m, y] = gI(zp(r.graph)), [v, b, k] = yI(r.graph.edges), { screenToFlowPosition: _, getInternalNode: C, fitView: M } = Eo(), E = w.useRef(null), [N, D] = w.useState(!1), [j, z] = w.useState(!1), [L, H] = w.useState(!1), X = r.platform === "automation", [U, Q] = w.useState(null), [Y, I] = w.useState(null), [W, V] = w.useState(null), F = w.useMemo(() => jL(h, v), [h, v]), R = JSON.stringify(F);
  w.useEffect(() => {
    R !== JSON.stringify(r.graph) && a({ ...r, graph: F });
  }, [R]);
  const $ = w.useRef(r);
  $.current = { ...r, graph: F };
  const O = w.useCallback(async () => {
    const { id: fe, platform: ye, options: we, graph: Pe } = $.current;
    try {
      I(await Cn({ type: "hanode/preview", flow: { id: fe ?? null, platform: ye, options: we, graph: Pe } })), V(null);
    } catch (ze) {
      I(null), V(Fn(ze));
    }
  }, []), T = JSON.stringify([
    F.nodes.filter((fe) => fe.type !== "comment").map((fe) => [fe.id, fe.type, KS(fe.config)]),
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
  const A = lL(() => $.current, T, e.sharedVersion), ee = A.frame, ie = w.useMemo(
    () => A.active ? ee && { ...ee, action_error: null } : Y,
    [A.active, ee, Y]
  ), te = h.find((fe) => fe.selected && fe.data.type !== "output"), J = (Ur = p[(te == null ? void 0 : te.data.type) ?? ""]) == null ? void 0 : Ur.outputs.find((fe) => fe.kind === "value"), le = te && J ? {
    label: `${p[te.data.type].label} (${J.label.toLowerCase()})`,
    key: `${te.id}.${J.id}`,
    // Seule la lecture d'une entité a une unité connue.
    unit: te.data.type === "entity" ? ((Yr = ee == null ? void 0 : ee.states[te.data.config.entity_id]) == null ? void 0 : Yr.unit) ?? void 0 : void 0,
    pick: (fe) => {
      var ye;
      return (ye = fe.outputs[te.id]) == null ? void 0 : ye[J.id];
    }
  } : {
    label: "Résultat",
    key: "result",
    // À défaut d'unité réglée, celle commune à toutes les entrées.
    unit: r.options.unit_of_measurement || RL(ee == null ? void 0 : ee.states),
    pick: (fe) => {
      var ye;
      return (ye = fe.result) == null ? void 0 : ye.value;
    }
  }, q = w.useRef({ past: [], future: [], current: R }), [, oe] = w.useState(0);
  w.useEffect(() => {
    const fe = setTimeout(() => {
      const ye = q.current;
      ye.current !== R && (ye.past = [...ye.past.slice(-99), ye.current], ye.future = [], ye.current = R, oe((we) => we + 1));
    }, 350);
    return () => clearTimeout(fe);
  }, [R]);
  const K = w.useCallback((fe) => {
    const ye = q.current, Pe = (fe === "undo" ? ye.past : ye.future).pop();
    if (Pe === void 0) return;
    (fe === "undo" ? ye.future : ye.past).push(ye.current), ye.current = Pe;
    const ze = JSON.parse(Pe);
    m(zp(ze)), b(ze.edges), oe((He) => He + 1);
  }, []), de = () => {
    const fe = E.current.getBoundingClientRect();
    return _({ x: fe.x + fe.width / 2, y: fe.y + fe.height / 2 });
  }, ue = (fe, ye, we, Pe) => {
    var Rt, Xt, bi, Qn;
    const ze = p[fe];
    if (fe === "output" && h.some((St) => St.data.type === "output")) return;
    const He = ye ?? de(), Wt = ye ? 0 : h.length % 6 * 24, gn = {
      id: Un(),
      ...JS(fe),
      position: { x: He.x - (ye ? 0 : 128) + Wt, y: He.y - (ye ? 20 : 80) + Wt },
      data: { type: fe, config: { ...XS(ze), ...Pe } },
      selected: !0
    };
    if (m((St) => [...St.map((Gr) => ({ ...Gr, selected: !1 })), gn]), !we) return;
    const yn = h.find((St) => St.id === we.node), vn = we.handle === "exec" || ((Xt = (Rt = p[(yn == null ? void 0 : yn.data.type) ?? ""]) == null ? void 0 : Rt.outputs.find((St) => St.id === we.handle)) == null ? void 0 : Xt.kind) === "exec", Gt = we.side === "source" ? ((bi = ze.inputs.find((St) => St.kind === "exec" === vn)) == null ? void 0 : bi.id) ?? (!vn && ze.variadic ? "in0" : void 0) : (Qn = ze.outputs.find((St) => St.kind === "exec" === vn)) == null ? void 0 : Qn.id;
    Gt && se(
      we.side === "source" ? { source: we.node, sourceHandle: we.handle, target: gn.id, targetHandle: Gt } : { source: gn.id, sourceHandle: Gt, target: we.node, targetHandle: we.handle },
      vn
    );
  }, ce = (fe, ye) => {
    var we, Pe, ze;
    return ((ze = (Pe = p[((we = h.find((He) => He.id === fe)) == null ? void 0 : we.data.type) ?? ""]) == null ? void 0 : Pe.outputs.find((He) => He.id === ye)) == null ? void 0 : ze.kind) === "exec";
  }, se = (fe, ye = ce(fe.source, fe.sourceHandle)) => b(
    (we) => C2(
      { ...fe, id: Un() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      ye ? we : we.filter((Pe) => !(Pe.target === fe.target && Pe.targetHandle === fe.targetHandle))
    )
  ), xe = (fe) => {
    var vn, Gt;
    const { source: ye, target: we, sourceHandle: Pe, targetHandle: ze } = fe;
    if (!ye || !we || !Pe || !ze || ye === we) return !1;
    const He = p[((vn = h.find((Rt) => Rt.id === we)) == null ? void 0 : vn.data.type) ?? ""], Wt = ((Gt = He == null ? void 0 : He.inputs.find((Rt) => Rt.id === ze)) == null ? void 0 : Gt.kind) === "exec";
    if (!!ce(ye, Pe) !== Wt) return !1;
    const gn = [we], yn = /* @__PURE__ */ new Set();
    for (; gn.length; ) {
      const Rt = gn.pop();
      if (Rt === ye) return !1;
      yn.has(Rt) || (yn.add(Rt), v.filter((Xt) => Xt.source === Rt).forEach((Xt) => gn.push(Xt.target)));
    }
    return !0;
  }, Ee = w.useRef(null), Ie = (fe, ye) => {
    Ee.current && (Ee.current.done = !0), b((we) => we.filter((Pe) => Pe.id !== fe.id)), se(ye);
  }, Je = (fe, ye) => {
    Ee.current && !Ee.current.done && b((we) => we.filter((Pe) => Pe.id !== ye.id)), Ee.current = null;
  }, Xe = (fe, ye) => {
    if (Ee.current || ye.isValid || ye.toNode || !ye.fromNode || !ye.fromHandle) return;
    const we = "changedTouches" in fe ? fe.changedTouches[0] : fe;
    Q({
      position: _({ x: we.clientX, y: we.clientY }),
      from: { node: ye.fromNode.id, handle: ye.fromHandle.id, side: ye.fromHandle.type }
    });
  }, rt = (fe) => {
    const ye = F.nodes.filter((Pe) => fe.includes(Pe.id) && Pe.type !== "output"), we = new Set(ye.map((Pe) => Pe.id));
    return structuredClone({ nodes: ye, edges: F.edges.filter((Pe) => we.has(Pe.source) && we.has(Pe.target)) });
  }, qe = (fe) => {
    const ye = fe.nodes.filter((ze) => f.some((He) => He.type === ze.type)), we = new Map(ye.map((ze) => [ze.id, Un()])), Pe = ye.map((ze) => ({
      ...structuredClone(ze),
      id: we.get(ze.id),
      position: { x: ze.position.x + 32, y: ze.position.y + 32 }
    }));
    m((ze) => [
      ...ze.map((He) => ({ ...He, selected: !1 })),
      ...zp({ nodes: Pe }).map((He) => ({ ...He, selected: !0 }))
    ]), b((ze) => [
      ...ze,
      ...fe.edges.filter((He) => we.has(He.source) && we.has(He.target)).map((He) => ({ ...He, id: Un(), source: we.get(He.source), target: we.get(He.target) }))
    ]);
  }, _t = () => {
    const fe = h.filter((we) => we.data.type !== "comment").map((we) => {
      const Pe = C(we.id), ze = Pe == null ? void 0 : Pe.internals.handleBounds, He = [...(ze == null ? void 0 : ze.source) ?? [], ...(ze == null ? void 0 : ze.target) ?? []];
      return {
        id: we.id,
        ...we.position,
        width: (Pe == null ? void 0 : Pe.measured.width) ?? 256,
        height: (Pe == null ? void 0 : Pe.measured.height) ?? 150,
        ports: Object.fromEntries(He.map((Wt) => [Wt.id, Wt.y]))
      };
    }), ye = bL(fe, F.edges);
    m((we) => we.map((Pe) => ({ ...Pe, position: ye[Pe.id] ?? Pe.position }))), setTimeout(() => M({ maxZoom: 1, padding: 0.2, duration: 300 }), 50);
  }, nn = () => h.filter((fe) => fe.selected).map((fe) => fe.id), rn = w.useRef(() => {
  });
  rn.current = (fe) => {
    const ye = fe.ctrlKey || fe.metaKey, we = fe.key.toLowerCase();
    if (ye && we === "s") {
      fe.preventDefault(), i && c();
      return;
    }
    const Pe = fe.target;
    if (!Pe.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (ye && we === "z") K(fe.shiftKey ? "redo" : "undo");
      else if (ye && we === "y") K("redo");
      else if (ye && we === "c") Op = rt(nn());
      else if (ye && we === "v" && Op) qe(Op);
      else if (ye && we === "d") qe(rt(nn()));
      else if (fe.key === "Tab" && Pe === document.body) Q({});
      else return;
      fe.preventDefault();
    }
  }, w.useEffect(() => {
    const fe = (ye) => rn.current(ye);
    return window.addEventListener("keydown", fe), () => window.removeEventListener("keydown", fe);
  }, []);
  const At = (fe, ye, we) => {
    var ze;
    if (!((ze = E.current) != null && ze.contains(document.elementFromPoint(ye, we)))) return;
    const Pe = _({ x: ye, y: we });
    ue(fe, { x: Pe.x - 128, y: Pe.y - 20 });
  };
  w.useEffect(() => {
    const fe = (ye) => {
      var Wt;
      const { entityId: we, x: Pe, y: ze } = ye.detail;
      if (we === r.entity_id || !((Wt = E.current) != null && Wt.contains(document.elementFromPoint(Pe, ze)))) return;
      const He = _({ x: Pe, y: ze });
      ue("entity", { x: He.x - 128, y: He.y - 20 }, void 0, { entity_id: we });
    };
    return window.addEventListener(Eh, fe), () => window.removeEventListener(Eh, fe);
  });
  const Vt = w.useCallback((fe) => qe(rt([fe])), [R]), zt = r.platform === "sensor" || r.platform === "number" ? r.options.unit_of_measurement : null, Bt = X && !!r.id && !i, Br = w.useMemo(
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
      const ye = IL(p, h, fe.source, fe.sourceHandle);
      return { ...fe, type: "removable", animated: ye === "exec", style: { stroke: bk[ye] } };
    }),
    [v, p, h.map((fe) => fe.id).join()]
  ), gr = Mn((fe) => {
    var ye;
    return !!((ye = fe.themes) != null && ye.darkMode);
  }), Ro = Mn((fe) => r.entity_id ? fe.states[r.entity_id] : void 0), wi = am(r.platform).icon, Io = w.useRef(null), [yr, In] = w.useState(null), Wr = W ?? (Y == null ? void 0 : Y.action_error);
  return /* @__PURE__ */ g.jsx(Km.Provider, { value: Br, children: /* @__PURE__ */ g.jsxs(WS.Provider, { value: A.active ? (ee == null ? void 0 : ee.states) ?? {} : null, children: [
    /* @__PURE__ */ g.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ g.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ g.jsx(e1, {}) }),
        /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: X ? "Liste des automatisations" : "Liste des entités", children: /* @__PURE__ */ g.jsx(KN, {}) }),
        /* @__PURE__ */ g.jsx(wi, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ g.jsx(
          jt,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (fe) => a({ ...r, name: fe.target.value })
          }
        ),
        /* @__PURE__ */ g.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: X ? r.id ? /* @__PURE__ */ g.jsx("span", { className: "truncate text-sm text-muted-foreground", children: r.enabled === !1 ? "Désactivée" : r.last_triggered ? `Dernière exécution ${um(r.last_triggered)}` : "Aucune exécution" }) : /* @__PURE__ */ g.jsx(Ca, { children: "brouillon" }) : r.entity_id ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsx(Ca, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ g.jsx("span", { className: "truncate text-sm text-muted-foreground", children: Ro ? Ka(Ro.state, Ro.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ g.jsx(Ca, { children: "brouillon" }) }),
        /* @__PURE__ */ g.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ g.jsx(ni, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !q.current.past.length, onClick: () => K("undo"), children: /* @__PURE__ */ g.jsx(CM, {}) }) }),
          /* @__PURE__ */ g.jsx(ni, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !q.current.future.length, onClick: () => K("redo"), children: /* @__PURE__ */ g.jsx(nM, {}) }) }),
          X && r.id && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
            /* @__PURE__ */ g.jsx(ni, { label: r.enabled === !1 ? "Activer l'automatisation" : "Désactiver l'automatisation", children: /* @__PURE__ */ g.jsx("span", { className: "mr-1 flex items-center", children: /* @__PURE__ */ g.jsx(LS, { "aria-label": "Activée", checked: r.enabled !== !1, onCheckedChange: e.onEnable }) }) }),
            /* @__PURE__ */ g.jsxs(Oe, { variant: "outline", size: "sm", onClick: () => z(!0), children: [
              /* @__PURE__ */ g.jsx(sM, {}),
              /* @__PURE__ */ g.jsx("span", { className: "hidden md:inline", children: "Journal" })
            ] })
          ] }),
          /* @__PURE__ */ g.jsxs(Oe, { variant: "outline", size: "sm", onClick: () => D(!0), children: [
            /* @__PURE__ */ g.jsx(aM, {}),
            /* @__PURE__ */ g.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ g.jsxs(I6, { children: [
            /* @__PURE__ */ g.jsx(T6, { asChild: !0, children: /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon", children: /* @__PURE__ */ g.jsx(DN, {}) }) }),
            /* @__PURE__ */ g.jsxs(D6, { children: [
              /* @__PURE__ */ g.jsxs(ya, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ g.jsx(Rh, {}),
                " ",
                X ? "Dupliquer l'automatisation" : "Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ g.jsxs(ya, { onSelect: () => YT(r.name, { name: r.name, platform: r.platform, options: r.options, mode: r.mode, graph: F }), children: [
                /* @__PURE__ */ g.jsx(TN, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ g.jsxs(ya, { onSelect: () => {
                var fe;
                return (fe = Io.current) == null ? void 0 : fe.click();
              }, children: [
                /* @__PURE__ */ g.jsx(EM, {}),
                " Importer un JSON"
              ] }),
              !X && /* @__PURE__ */ g.jsxs(ya, { disabled: !r.id, onSelect: () => In("reset"), children: [
                /* @__PURE__ */ g.jsx(v1, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ g.jsxs(ya, { className: "text-destructive", onSelect: () => In("delete"), children: [
                /* @__PURE__ */ g.jsx(kM, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ g.jsxs(Oe, { size: "sm", disabled: !i || s, onClick: c, title: "Ctrl+S", children: [
            /* @__PURE__ */ g.jsx(oM, {}),
            /* @__PURE__ */ g.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ g.jsx(
          "input",
          {
            ref: Io,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            onChange: async (fe) => {
              var we;
              const ye = (we = fe.target.files) == null ? void 0 : we[0];
              fe.target.value = "", ye && e.onImport(await ye.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ g.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ g.jsx(pL, { info: t, nodes: f, onAdd: (fe) => ue(fe), onDrop: At, className: Fe("hidden md:flex", L && "flex") }),
        /* @__PURE__ */ g.jsxs("div", { ref: E, className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ g.jsxs(
            fI,
            {
              nodes: h,
              edges: Rn,
              nodeTypes: ML,
              onNodesChange: y,
              onEdgesChange: k,
              onConnect: (fe) => se(fe),
              onConnectEnd: Xe,
              edgeTypes: PL,
              onReconnect: Ie,
              reconnectRadius: 22,
              onReconnectStart: () => Ee.current = { done: !1 },
              onReconnectEnd: Je,
              isValidConnection: xe,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: gr ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ g.jsx(kI, { variant: Tr.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ g.jsx(PI, { showInteractive: !1 }),
                !u && !A.active && /* @__PURE__ */ g.jsx(BI, { pannable: !0, zoomable: !0, nodeColor: (fe) => {
                  var ye;
                  return lm[(ye = p[fe.data.type]) == null ? void 0 : ye.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ g.jsxs("div", { className: "absolute left-3 top-3 flex gap-2", children: [
            /* @__PURE__ */ g.jsxs(Oe, { variant: "outline", size: "sm", onClick: () => Q({}), children: [
              /* @__PURE__ */ g.jsx(gi, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ g.jsx(Oe, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => H((fe) => !fe), children: "Palette" }),
            /* @__PURE__ */ g.jsxs(
              Oe,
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
            /* @__PURE__ */ g.jsxs(Oe, { variant: "outline", size: "sm", title: "Ranger les nœuds automatiquement", onClick: _t, children: [
              /* @__PURE__ */ g.jsx(VN, {}),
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
          Wr && /* @__PURE__ */ g.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: Wr })
        ] })
      ] }),
      A.active && /* @__PURE__ */ g.jsx(cL, { timeline: A, series: le })
    ] }),
    /* @__PURE__ */ g.jsx(
      hL,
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
    /* @__PURE__ */ g.jsx(CL, { open: j, onClose: () => z(!1), automationId: r.id, name: r.name }),
    /* @__PURE__ */ g.jsx(NL, { open: N, onClose: () => D(!1), flow: r, info: t, onChange: (fe) => a({ ...r, graph: F, ...fe }) }),
    /* @__PURE__ */ g.jsx(
      al,
      {
        open: yr !== null,
        onOpenChange: (fe) => !fe && In(null),
        title: yr === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: yr === "delete" ? X ? "L'automatisation et son graphe seront définitivement supprimés." : "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ g.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ g.jsx(Oe, { variant: "outline", onClick: () => In(null), children: "Annuler" }),
          /* @__PURE__ */ g.jsx(
            Oe,
            {
              variant: "destructive",
              onClick: () => {
                (yr === "delete" ? e.onDelete : e.onReset)(), In(null);
              },
              children: yr === "delete" ? "Supprimer" : "Vider"
            }
          )
        ] })
      }
    )
  ] }) });
}
function DL(e) {
  return /* @__PURE__ */ g.jsx(Z2, { children: /* @__PURE__ */ g.jsx(TL, { ...e }) });
}
const ss = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), Nh = (e, t, r, i) => ({
  id: Un(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function AL(e) {
  const t = ss("output", "output", 420, 80), r = (a, c) => {
    const u = ss(Un(), a, 40, c), p = ss(Un(), "call_service", 420, c);
    return { nodes: [u, p], edges: [Nh(u.id, "exec", p.id, "exec")] };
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
      return { nodes: [a, t], edges: [Nh(a.id, "value", "output", "value")] };
    }
  }
}
function zL() {
  const e = ss(Un(), "when_state", 40, 80), t = ss(Un(), "call_service", 460, 80);
  return { nodes: [e, t], edges: [Nh(e.id, "exec", t.id, "exec")] };
}
const OL = [
  { id: "entities", label: "Entités" },
  { id: "automations", label: "Automatisations" }
], eC = (e) => e.platform === "automation", as = (e) => eC(e) ? "automations" : "entities", LL = (e) => ({ key: e.id, flow: e, saved: Qm(e) }), Mh = (e) => e.saved !== Qm(e.flow);
function $L({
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
      children: /* @__PURE__ */ g.jsx(FL, { automation: e === "automations", onCreate: i })
    }
  );
}
function FL({ automation: e, onCreate: t }) {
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
          jt,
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
        /* @__PURE__ */ g.jsx(Oe, { type: "submit", disabled: !r.trim(), children: "Continuer" })
      ]
    }
  );
}
function HL({ tab: e, onTab: t, drafts: r }) {
  return /* @__PURE__ */ g.jsx("div", { role: "tablist", className: "grid grid-cols-2 gap-1 border-b p-2", children: OL.map(({ id: i, label: s }) => {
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
function VL({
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
  const [f, h] = w.useState(""), m = yL(), y = Mn((k) => k.states), v = r.filter((k) => as(k.flow) === e).filter((k) => `${k.flow.name} ${k.flow.entity_id ?? ""}`.toLowerCase().includes(f.toLowerCase())).sort((k, _) => k.flow.name.localeCompare(_.flow.name)), b = (k, _, C) => {
    const M = _;
    return /* @__PURE__ */ g.jsxs(
      "button",
      {
        type: "button",
        onPointerDown: (E) => k.flow.entity_id && m.start(k.flow.entity_id, k.flow.name, E),
        onClick: () => !m.wasDragged() && s(k.key),
        className: Fe(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
          k.key === i && "bg-accent font-medium"
        ),
        children: [
          /* @__PURE__ */ g.jsx(M, { className: "size-4 shrink-0 text-muted-foreground" }),
          /* @__PURE__ */ g.jsx("span", { className: "min-w-0 flex-1 truncate", children: k.flow.name }),
          k.flow.id ? Mh(k) ? /* @__PURE__ */ g.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : C : /* @__PURE__ */ g.jsx(Ca, { children: "brouillon" })
        ]
      },
      k.key
    );
  };
  return /* @__PURE__ */ g.jsxs("nav", { className: Fe("flex w-72 shrink-0 flex-col border-r bg-card", c), children: [
    m.ghost && /* @__PURE__ */ g.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: m.ghost.x + 8, top: m.ghost.y + 8 },
        children: [
          /* @__PURE__ */ g.jsx(wu, { className: "size-4 text-muted-foreground" }),
          m.ghost.label
        ]
      }
    ),
    /* @__PURE__ */ g.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      u && /* @__PURE__ */ g.jsx(Oe, { variant: "ghost", size: "icon", onClick: p, title: "Menu Home Assistant", children: /* @__PURE__ */ g.jsx(e1, {}) }),
      /* @__PURE__ */ g.jsx(J1, { className: "size-5" }),
      /* @__PURE__ */ g.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ g.jsxs(Oe, { size: "sm", className: "ml-auto", onClick: a, children: [
        /* @__PURE__ */ g.jsx(gi, {}),
        " ",
        e === "automations" ? "Automatisation" : "Entité"
      ] })
    ] }),
    /* @__PURE__ */ g.jsx(HL, { tab: e, onTab: t, drafts: r }),
    /* @__PURE__ */ g.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ g.jsx(Ih, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ g.jsx(jt, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: f, onChange: (k) => h(k.target.value) })
    ] }),
    /* @__PURE__ */ g.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      e === "automations" ? v.map(
        (k) => b(
          k,
          wk.icon,
          k.flow.enabled === !1 ? /* @__PURE__ */ g.jsx(Ca, { children: "désactivée" }) : k.flow.last_triggered && /* @__PURE__ */ g.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: um(k.flow.last_triggered) })
        )
      ) : Object.keys(bs).map((k) => {
        const _ = v.filter((E) => E.flow.platform === k);
        if (!_.length) return null;
        const { label: C, icon: M } = bs[k];
        return /* @__PURE__ */ g.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ g.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: C }),
          _.map((E) => {
            const N = E.flow.entity_id ? y[E.flow.entity_id] : void 0;
            return b(
              E,
              M,
              k !== "button" && /* @__PURE__ */ g.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: N ? Ka(N.state, N.attributes.unit_of_measurement) : "" })
            );
          })
        ] }, k);
      }),
      !v.length && /* @__PURE__ */ g.jsx("p", { className: "px-2 py-4 text-center text-xs text-muted-foreground", children: e === "automations" ? "Aucune automatisation pour l'instant." : "Aucune entité pour l'instant." })
    ] })
  ] });
}
function BL({ narrow: e, onMenu: t }) {
  const [r, i] = w.useState(null), [s, a] = w.useState({}), [c, u] = w.useState(0), p = w.useRef({}), [f, h] = w.useState([]), [m, y] = w.useState("entities"), [v, b] = w.useState({ entities: null, automations: null }), k = v[m], [_, C] = w.useState(!1), [M, E] = w.useState(!1), [N, D] = w.useState(!0), [j, z] = w.useState(null), [L, H] = w.useState(null), [X, U] = w.useState(0), Q = w.useRef(), Y = Mn((K) => {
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
          Cn({ type: "hanode/info" }),
          Cn({ type: "hanode/flows/list" }),
          Cn({ type: "hanode/automations/list" })
        ]);
        i(ue), a(ue.shared), h([...ce, ...se].map(LL)), b({ entities: ((K = ce[0]) == null ? void 0 : K.id) ?? null, automations: ((de = se[0]) == null ? void 0 : de.id) ?? null }), !ce.length && se.length && y("automations");
      } catch (ue) {
        z(Fn(ue));
      }
    })();
  }, []);
  const W = f.some(Mh);
  w.useEffect(() => {
    if (!W) return;
    const K = (de) => de.preventDefault();
    return window.addEventListener("beforeunload", K), () => window.removeEventListener("beforeunload", K);
  }, [W]);
  const V = (K, de, ue) => {
    var se;
    a((xe) => ({ ...xe, [K]: { ...xe[K], [de]: ue } }));
    const ce = (se = p.current)[K] ?? (se[K] = { values: {} });
    ce.values[de] = ue, clearTimeout(ce.timer), ce.timer = setTimeout(async () => {
      const xe = ce.values;
      ce.values = {};
      try {
        await Cn({ type: "hanode/settings/save", group: K, values: xe }), u((Ee) => Ee + 1);
      } catch (Ee) {
        I(Fn(Ee), !0);
      }
    }, 400);
  }, F = (K, de = m) => b((ue) => ({ ...ue, [de]: K })), R = f.find((K) => K.key === k && as(K.flow) === m) ?? null, $ = (K) => {
    const de = `draft-${Un()}`;
    h((ue) => [...ue, { key: de, flow: K, saved: null }]), y(as(K)), F(de, as(K)), e && D(!1);
  }, O = (K, de) => {
    $(de === "automation" ? { name: K, platform: de, options: {}, mode: "single", graph: zL() } : { name: K, platform: de, options: de === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: AL(de) }), C(!1);
  }, T = (K, de) => h((ue) => ue.map((ce) => ce.key === K ? { ...ce, flow: de } : ce)), A = async (K) => {
    E(!0);
    const { id: de, name: ue, platform: ce, options: se, graph: xe, mode: Ee } = K.flow, Ie = ce === "automation", Je = se.options ? { ...se, options: se.options.map((Xe) => Xe.trim()).filter(Boolean) } : se;
    try {
      const Xe = await Cn(
        Ie ? { type: "hanode/automations/save", automation: { id: de ?? null, name: ue, mode: Ee, graph: xe } } : { type: "hanode/flows/save", flow: { id: de ?? null, name: ue, platform: ce, options: Je, graph: xe } }
      );
      h(
        (rt) => rt.map((qe) => {
          if (qe.key !== K.key) return qe;
          const _t = { ...qe.flow, id: Xe.id, entity_id: Xe.entity_id, enabled: Xe.enabled, name: qe.flow.name.trim() };
          return { key: qe.key, flow: _t, saved: Qm({ ...K.flow, name: K.flow.name.trim() }) };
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
      K.flow.id && await Cn(
        de ? { type: "hanode/automations/delete", automation_id: K.flow.id } : { type: "hanode/flows/delete", flow_id: K.flow.id }
      );
      const ce = f.filter((se) => se.key !== K.key);
      h(ce), F(((ue = ce.find((se) => as(se.flow) === m)) == null ? void 0 : ue.key) ?? null), I(de ? "Automatisation supprimée" : "Entité supprimée");
    } catch (ce) {
      I(Fn(ce), !0);
    }
  }, ie = async (K, de) => {
    try {
      const ue = await Cn({ type: "hanode/automations/enable", automation_id: K.flow.id, enabled: de });
      h((ce) => ce.map((se) => se.key === K.key ? { ...se, flow: { ...se.flow, enabled: ue.enabled } } : se)), I(ue.enabled ? "Automatisation activée" : "Automatisation désactivée");
    } catch (ue) {
      I(Fn(ue), !0);
    }
  }, te = async (K, de) => {
    try {
      const ue = await Cn({ type: "hanode/automations/run", automation_id: K.flow.id, node_id: de });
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
      }) : (T(K.key, { ...K.flow, options: se.options ?? {}, mode: se.mode ?? K.flow.mode, graph: se.graph }), U((xe) => xe + 1)), I("Graphe importé : vérifiez puis enregistrez");
    } catch (se) {
      I(`Fichier invalide : ${Fn(se)}`, !0);
    }
  };
  if (j) return /* @__PURE__ */ g.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    j
  ] });
  if (!r) return /* @__PURE__ */ g.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const le = N || !R, q = m === "automations", oe = q ? am("automation").icon : J1;
  return /* @__PURE__ */ g.jsxs(A6, { delayDuration: 400, children: [
    /* @__PURE__ */ g.jsxs("div", { className: "flex h-full", children: [
      le && /* @__PURE__ */ g.jsx(
        VL,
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
      e && le ? null : R ? /* @__PURE__ */ g.jsx(
        DL,
        {
          info: r,
          shared: s,
          sharedVersion: c,
          onShared: V,
          flow: R.flow,
          dirty: Mh(R),
          saving: M,
          narrow: e,
          onMenu: t,
          onToggleList: () => D((K) => !K),
          onChange: (K) => T(R.key, K),
          onSave: () => A(R),
          onDelete: () => ee(R),
          onEnable: (K) => ie(R, K),
          onRun: (K) => te(R, K),
          onDuplicate: () => {
            const { name: K, platform: de, options: ue, graph: ce, mode: se } = R.flow;
            $(structuredClone({ name: `${K} (copie)`, platform: de, options: ue, graph: ce, mode: se }));
          },
          onImport: (K) => J(R, K),
          onReset: async () => {
            try {
              await Cn({ type: "hanode/flows/reset", flow_id: R.flow.id }), I("Mémoire vidée");
            } catch (K) {
              I(Fn(K), !0);
            }
          }
        },
        `${R.key}-${X}`
      ) : /* @__PURE__ */ g.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ g.jsx(oe, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ g.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ g.jsx("h1", { className: "text-lg font-semibold", children: q ? "Créez votre première automatisation" : "Créez votre première entité" }),
          /* @__PURE__ */ g.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: q ? "Choisissez ce qui la déclenche (un changement, une heure, une condition), ajoutez des conditions, puis enchaînez des actions." : "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ g.jsxs(Oe, { onClick: () => C(!0), children: [
          /* @__PURE__ */ g.jsx(gi, {}),
          " ",
          q ? "Nouvelle automatisation" : "Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ g.jsx($L, { tab: m, open: _, onClose: () => C(!1), onCreate: O }),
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
const WL = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-3{right:12px}.right-4{right:16px}.top-1{top:4px}.top-1\\/2{top:50%}.top-14{top:56px}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-6{margin-left:24px}.ml-auto{margin-left:auto}.mr-1{margin-right:4px}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-3\\.5{width:14px;height:14px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-14{max-height:56px}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-5{min-height:20px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-48{width:192px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-28{max-width:112px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.touch-pan-y{--tw-pan-y: pan-y;touch-action:var(--tw-pan-x) var(--tw-pan-y) var(--tw-pinch-zoom)}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-none{resize:none}.resize{resize:both}.list-decimal{list-style-type:decimal}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/50{border-color:#f59e0b80}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.fill-foreground{fill:hsl(var(--foreground) / 1)}.fill-muted-foreground{fill:hsl(var(--muted-foreground) / 1)}.p-0\\.5{padding:2px}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-4{padding:16px}.p-6{padding:24px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.text-accent-foreground{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-foreground{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.text-sky-500{--tw-text-opacity: 1;color:rgb(14 165 233 / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/30{--tw-ring-color: rgb(245 158 11 / .3)}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.\\[field-sizing\\:content\\]{field-sizing:content}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-destructive:hover{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-accent\\/50:hover{background-color:hsl(var(--accent) / .5)}.hover\\:bg-destructive:hover{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-destructive-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:top-3{top:12px}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class UL extends HTMLElement {
  constructor() {
    super(...arguments);
    yc(this, "root", null);
    yc(this, "ready", !1);
    yc(this, "isNarrow", !1);
  }
  set hass(r) {
    WT(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = $E + WL, document.head.appendChild(r);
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
        BL,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", UL);
