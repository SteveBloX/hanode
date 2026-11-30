var tE = Object.defineProperty;
var fy = (e) => {
  throw TypeError(e);
};
var nE = (e, t, r) => t in e ? tE(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var fc = (e, t, r) => nE(e, typeof t != "symbol" ? t + "" : t, r), py = (e, t, r) => t.has(e) || fy("Cannot " + r);
var It = (e, t, r) => (py(e, t, "read from private field"), r ? r.call(e) : t.get(e)), hy = (e, t, r) => t.has(e) ? fy("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Uf = (e, t, r, i) => (py(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function rE(e, t) {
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
function Nx(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Yf = { exports: {} }, ca = {}, Gf = { exports: {} }, Oe = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var my;
function oE() {
  if (my) return Oe;
  my = 1;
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
  function S(T, O, J) {
    this.props = T, this.context = O, this.refs = _, this.updater = J || x;
  }
  S.prototype.isReactComponent = {}, S.prototype.setState = function(T, O) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, O, "setState");
  }, S.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function C() {
  }
  C.prototype = S.prototype;
  function N(T, O, J) {
    this.props = T, this.context = O, this.refs = _, this.updater = J || x;
  }
  var E = N.prototype = new C();
  E.constructor = N, b(E, S.prototype), E.isPureReactComponent = !0;
  var M = Array.isArray, A = Object.prototype.hasOwnProperty, R = { current: null }, z = { key: !0, ref: !0, __self: !0, __source: !0 };
  function L(T, O, J) {
    var oe, ee = {}, Z = null, se = null;
    if (O != null) for (oe in O.ref !== void 0 && (se = O.ref), O.key !== void 0 && (Z = "" + O.key), O) A.call(O, oe) && !z.hasOwnProperty(oe) && (ee[oe] = O[oe]);
    var Q = arguments.length - 2;
    if (Q === 1) ee.children = J;
    else if (1 < Q) {
      for (var re = Array(Q), ae = 0; ae < Q; ae++) re[ae] = arguments[ae + 2];
      ee.children = re;
    }
    if (T && T.defaultProps) for (oe in Q = T.defaultProps, Q) ee[oe] === void 0 && (ee[oe] = Q[oe]);
    return { $$typeof: e, type: T, key: Z, ref: se, props: ee, _owner: R.current };
  }
  function B(T, O) {
    return { $$typeof: e, type: T.type, key: O, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function K(T) {
    return typeof T == "object" && T !== null && T.$$typeof === e;
  }
  function U(T) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(J) {
      return O[J];
    });
  }
  var G = /\/+/g;
  function X(T, O) {
    return typeof T == "object" && T !== null && T.key != null ? U("" + T.key) : O.toString(36);
  }
  function P(T, O, J, oe, ee) {
    var Z = typeof T;
    (Z === "undefined" || Z === "boolean") && (T = null);
    var se = !1;
    if (T === null) se = !0;
    else switch (Z) {
      case "string":
      case "number":
        se = !0;
        break;
      case "object":
        switch (T.$$typeof) {
          case e:
          case t:
            se = !0;
        }
    }
    if (se) return se = T, ee = ee(se), T = oe === "" ? "." + X(se, 0) : oe, M(ee) ? (J = "", T != null && (J = T.replace(G, "$&/") + "/"), P(ee, O, J, "", function(ae) {
      return ae;
    })) : ee != null && (K(ee) && (ee = B(ee, J + (!ee.key || se && se.key === ee.key ? "" : ("" + ee.key).replace(G, "$&/") + "/") + T)), O.push(ee)), 1;
    if (se = 0, oe = oe === "" ? "." : oe + ":", M(T)) for (var Q = 0; Q < T.length; Q++) {
      Z = T[Q];
      var re = oe + X(Z, Q);
      se += P(Z, O, J, re, ee);
    }
    else if (re = g(T), typeof re == "function") for (T = re.call(T), Q = 0; !(Z = T.next()).done; ) Z = Z.value, re = oe + X(Z, Q++), se += P(Z, O, J, re, ee);
    else if (Z === "object") throw O = String(T), Error("Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead.");
    return se;
  }
  function V(T, O, J) {
    if (T == null) return T;
    var oe = [], ee = 0;
    return P(T, oe, "", "", function(Z) {
      return O.call(J, Z, ee++);
    }), oe;
  }
  function $(T) {
    if (T._status === -1) {
      var O = T._result;
      O = O(), O.then(function(J) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = J);
      }, function(J) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = J);
      }), T._status === -1 && (T._status = 0, T._result = O);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var H = { current: null }, I = { transition: null }, F = { ReactCurrentDispatcher: H, ReactCurrentBatchConfig: I, ReactCurrentOwner: R };
  function D() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Oe.Children = { map: V, forEach: function(T, O, J) {
    V(T, function() {
      O.apply(this, arguments);
    }, J);
  }, count: function(T) {
    var O = 0;
    return V(T, function() {
      O++;
    }), O;
  }, toArray: function(T) {
    return V(T, function(O) {
      return O;
    }) || [];
  }, only: function(T) {
    if (!K(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Oe.Component = S, Oe.Fragment = r, Oe.Profiler = s, Oe.PureComponent = N, Oe.StrictMode = i, Oe.Suspense = f, Oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = F, Oe.act = D, Oe.cloneElement = function(T, O, J) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var oe = b({}, T.props), ee = T.key, Z = T.ref, se = T._owner;
    if (O != null) {
      if (O.ref !== void 0 && (Z = O.ref, se = R.current), O.key !== void 0 && (ee = "" + O.key), T.type && T.type.defaultProps) var Q = T.type.defaultProps;
      for (re in O) A.call(O, re) && !z.hasOwnProperty(re) && (oe[re] = O[re] === void 0 && Q !== void 0 ? Q[re] : O[re]);
    }
    var re = arguments.length - 2;
    if (re === 1) oe.children = J;
    else if (1 < re) {
      Q = Array(re);
      for (var ae = 0; ae < re; ae++) Q[ae] = arguments[ae + 2];
      oe.children = Q;
    }
    return { $$typeof: e, type: T.type, key: ee, ref: Z, props: oe, _owner: se };
  }, Oe.createContext = function(T) {
    return T = { $$typeof: c, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: a, _context: T }, T.Consumer = T;
  }, Oe.createElement = L, Oe.createFactory = function(T) {
    var O = L.bind(null, T);
    return O.type = T, O;
  }, Oe.createRef = function() {
    return { current: null };
  }, Oe.forwardRef = function(T) {
    return { $$typeof: u, render: T };
  }, Oe.isValidElement = K, Oe.lazy = function(T) {
    return { $$typeof: m, _payload: { _status: -1, _result: T }, _init: $ };
  }, Oe.memo = function(T, O) {
    return { $$typeof: p, type: T, compare: O === void 0 ? null : O };
  }, Oe.startTransition = function(T) {
    var O = I.transition;
    I.transition = {};
    try {
      T();
    } finally {
      I.transition = O;
    }
  }, Oe.unstable_act = D, Oe.useCallback = function(T, O) {
    return H.current.useCallback(T, O);
  }, Oe.useContext = function(T) {
    return H.current.useContext(T);
  }, Oe.useDebugValue = function() {
  }, Oe.useDeferredValue = function(T) {
    return H.current.useDeferredValue(T);
  }, Oe.useEffect = function(T, O) {
    return H.current.useEffect(T, O);
  }, Oe.useId = function() {
    return H.current.useId();
  }, Oe.useImperativeHandle = function(T, O, J) {
    return H.current.useImperativeHandle(T, O, J);
  }, Oe.useInsertionEffect = function(T, O) {
    return H.current.useInsertionEffect(T, O);
  }, Oe.useLayoutEffect = function(T, O) {
    return H.current.useLayoutEffect(T, O);
  }, Oe.useMemo = function(T, O) {
    return H.current.useMemo(T, O);
  }, Oe.useReducer = function(T, O, J) {
    return H.current.useReducer(T, O, J);
  }, Oe.useRef = function(T) {
    return H.current.useRef(T);
  }, Oe.useState = function(T) {
    return H.current.useState(T);
  }, Oe.useSyncExternalStore = function(T, O, J) {
    return H.current.useSyncExternalStore(T, O, J);
  }, Oe.useTransition = function() {
    return H.current.useTransition();
  }, Oe.version = "18.3.1", Oe;
}
var gy;
function Oa() {
  return gy || (gy = 1, Gf.exports = oE()), Gf.exports;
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
var yy;
function iE() {
  if (yy) return ca;
  yy = 1;
  var e = Oa(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(u, f, p) {
    var m, h = {}, g = null, x = null;
    p !== void 0 && (g = "" + p), f.key !== void 0 && (g = "" + f.key), f.ref !== void 0 && (x = f.ref);
    for (m in f) i.call(f, m) && !a.hasOwnProperty(m) && (h[m] = f[m]);
    if (u && u.defaultProps) for (m in f = u.defaultProps, f) h[m] === void 0 && (h[m] = f[m]);
    return { $$typeof: t, type: u, key: g, ref: x, props: h, _owner: s.current };
  }
  return ca.Fragment = r, ca.jsx = c, ca.jsxs = c, ca;
}
var vy;
function sE() {
  return vy || (vy = 1, Yf.exports = iE()), Yf.exports;
}
var v = sE();
const aE = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var pc = {}, Xf = { exports: {} }, Jt = {}, Kf = { exports: {} }, qf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xy;
function lE() {
  return xy || (xy = 1, (function(e) {
    function t(I, F) {
      var D = I.length;
      I.push(F);
      e: for (; 0 < D; ) {
        var T = D - 1 >>> 1, O = I[T];
        if (0 < s(O, F)) I[T] = F, I[D] = O, D = T;
        else break e;
      }
    }
    function r(I) {
      return I.length === 0 ? null : I[0];
    }
    function i(I) {
      if (I.length === 0) return null;
      var F = I[0], D = I.pop();
      if (D !== F) {
        I[0] = D;
        e: for (var T = 0, O = I.length, J = O >>> 1; T < J; ) {
          var oe = 2 * (T + 1) - 1, ee = I[oe], Z = oe + 1, se = I[Z];
          if (0 > s(ee, D)) Z < O && 0 > s(se, ee) ? (I[T] = se, I[Z] = D, T = Z) : (I[T] = ee, I[oe] = D, T = oe);
          else if (Z < O && 0 > s(se, D)) I[T] = se, I[Z] = D, T = Z;
          else break e;
        }
      }
      return F;
    }
    function s(I, F) {
      var D = I.sortIndex - F.sortIndex;
      return D !== 0 ? D : I.id - F.id;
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
    function E(I) {
      for (var F = r(p); F !== null; ) {
        if (F.callback === null) i(p);
        else if (F.startTime <= I) i(p), F.sortIndex = F.expirationTime, t(f, F);
        else break;
        F = r(p);
      }
    }
    function M(I) {
      if (_ = !1, E(I), !b) if (r(f) !== null) b = !0, $(A);
      else {
        var F = r(p);
        F !== null && H(M, F.startTime - I);
      }
    }
    function A(I, F) {
      b = !1, _ && (_ = !1, C(L), L = -1), x = !0;
      var D = g;
      try {
        for (E(F), h = r(f); h !== null && (!(h.expirationTime > F) || I && !U()); ) {
          var T = h.callback;
          if (typeof T == "function") {
            h.callback = null, g = h.priorityLevel;
            var O = T(h.expirationTime <= F);
            F = e.unstable_now(), typeof O == "function" ? h.callback = O : h === r(f) && i(f), E(F);
          } else i(f);
          h = r(f);
        }
        if (h !== null) var J = !0;
        else {
          var oe = r(p);
          oe !== null && H(M, oe.startTime - F), J = !1;
        }
        return J;
      } finally {
        h = null, g = D, x = !1;
      }
    }
    var R = !1, z = null, L = -1, B = 5, K = -1;
    function U() {
      return !(e.unstable_now() - K < B);
    }
    function G() {
      if (z !== null) {
        var I = e.unstable_now();
        K = I;
        var F = !0;
        try {
          F = z(!0, I);
        } finally {
          F ? X() : (R = !1, z = null);
        }
      } else R = !1;
    }
    var X;
    if (typeof N == "function") X = function() {
      N(G);
    };
    else if (typeof MessageChannel < "u") {
      var P = new MessageChannel(), V = P.port2;
      P.port1.onmessage = G, X = function() {
        V.postMessage(null);
      };
    } else X = function() {
      S(G, 0);
    };
    function $(I) {
      z = I, R || (R = !0, X());
    }
    function H(I, F) {
      L = S(function() {
        I(e.unstable_now());
      }, F);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(I) {
      I.callback = null;
    }, e.unstable_continueExecution = function() {
      b || x || (b = !0, $(A));
    }, e.unstable_forceFrameRate = function(I) {
      0 > I || 125 < I ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < I ? Math.floor(1e3 / I) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return g;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(f);
    }, e.unstable_next = function(I) {
      switch (g) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = g;
      }
      var D = g;
      g = F;
      try {
        return I();
      } finally {
        g = D;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(I, F) {
      switch (I) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          I = 3;
      }
      var D = g;
      g = I;
      try {
        return F();
      } finally {
        g = D;
      }
    }, e.unstable_scheduleCallback = function(I, F, D) {
      var T = e.unstable_now();
      switch (typeof D == "object" && D !== null ? (D = D.delay, D = typeof D == "number" && 0 < D ? T + D : T) : D = T, I) {
        case 1:
          var O = -1;
          break;
        case 2:
          O = 250;
          break;
        case 5:
          O = 1073741823;
          break;
        case 4:
          O = 1e4;
          break;
        default:
          O = 5e3;
      }
      return O = D + O, I = { id: m++, callback: F, priorityLevel: I, startTime: D, expirationTime: O, sortIndex: -1 }, D > T ? (I.sortIndex = D, t(p, I), r(f) === null && I === r(p) && (_ ? (C(L), L = -1) : _ = !0, H(M, D - T))) : (I.sortIndex = O, t(f, I), b || x || (b = !0, $(A))), I;
    }, e.unstable_shouldYield = U, e.unstable_wrapCallback = function(I) {
      var F = g;
      return function() {
        var D = g;
        g = F;
        try {
          return I.apply(this, arguments);
        } finally {
          g = D;
        }
      };
    };
  })(qf)), qf;
}
var wy;
function cE() {
  return wy || (wy = 1, Kf.exports = lE()), Kf.exports;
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
var by;
function uE() {
  if (by) return Jt;
  by = 1;
  var e = Oa(), t = cE();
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
  function _(n, o, l, d, y, k, j) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = y, this.mustUseProperty = l, this.propertyName = n, this.type = o, this.sanitizeURL = k, this.removeEmptyString = j;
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
    var y = S.hasOwnProperty(o) ? S[o] : null;
    (y !== null ? y.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (b(o, l, y, d) && (l = null), d || y === null ? g(o) && (l === null ? n.removeAttribute(o) : n.setAttribute(o, "" + l)) : y.mustUseProperty ? n[y.propertyName] = l === null ? y.type === 3 ? !1 : "" : l : (o = y.attributeName, d = y.attributeNamespace, l === null ? n.removeAttribute(o) : (y = y.type, l = y === 3 || y === 4 && l === !0 ? "" : "" + l, d ? n.setAttributeNS(d, o, l) : n.setAttribute(o, l))));
  }
  var M = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, A = Symbol.for("react.element"), R = Symbol.for("react.portal"), z = Symbol.for("react.fragment"), L = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), K = Symbol.for("react.provider"), U = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), X = Symbol.for("react.suspense"), P = Symbol.for("react.suspense_list"), V = Symbol.for("react.memo"), $ = Symbol.for("react.lazy"), H = Symbol.for("react.offscreen"), I = Symbol.iterator;
  function F(n) {
    return n === null || typeof n != "object" ? null : (n = I && n[I] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var D = Object.assign, T;
  function O(n) {
    if (T === void 0) try {
      throw Error();
    } catch (l) {
      var o = l.stack.trim().match(/\n( *(at )?)/);
      T = o && o[1] || "";
    }
    return `
` + T + n;
  }
  var J = !1;
  function oe(n, o) {
    if (!n || J) return "";
    J = !0;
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
        } catch (ie) {
          var d = ie;
        }
        Reflect.construct(n, [], o);
      } else {
        try {
          o.call();
        } catch (ie) {
          d = ie;
        }
        n.call(o.prototype);
      }
      else {
        try {
          throw Error();
        } catch (ie) {
          d = ie;
        }
        n();
      }
    } catch (ie) {
      if (ie && d && typeof ie.stack == "string") {
        for (var y = ie.stack.split(`
`), k = d.stack.split(`
`), j = y.length - 1, W = k.length - 1; 1 <= j && 0 <= W && y[j] !== k[W]; ) W--;
        for (; 1 <= j && 0 <= W; j--, W--) if (y[j] !== k[W]) {
          if (j !== 1 || W !== 1)
            do
              if (j--, W--, 0 > W || y[j] !== k[W]) {
                var Y = `
` + y[j].replace(" at new ", " at ");
                return n.displayName && Y.includes("<anonymous>") && (Y = Y.replace("<anonymous>", n.displayName)), Y;
              }
            while (1 <= j && 0 <= W);
          break;
        }
      }
    } finally {
      J = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? O(n) : "";
  }
  function ee(n) {
    switch (n.tag) {
      case 5:
        return O(n.type);
      case 16:
        return O("Lazy");
      case 13:
        return O("Suspense");
      case 19:
        return O("SuspenseList");
      case 0:
      case 2:
      case 15:
        return n = oe(n.type, !1), n;
      case 11:
        return n = oe(n.type.render, !1), n;
      case 1:
        return n = oe(n.type, !0), n;
      default:
        return "";
    }
  }
  function Z(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case z:
        return "Fragment";
      case R:
        return "Portal";
      case B:
        return "Profiler";
      case L:
        return "StrictMode";
      case X:
        return "Suspense";
      case P:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case U:
        return (n.displayName || "Context") + ".Consumer";
      case K:
        return (n._context.displayName || "Context") + ".Provider";
      case G:
        var o = n.render;
        return n = n.displayName, n || (n = o.displayName || o.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case V:
        return o = n.displayName || null, o !== null ? o : Z(n.type) || "Memo";
      case $:
        o = n._payload, n = n._init;
        try {
          return Z(n(o));
        } catch {
        }
    }
    return null;
  }
  function se(n) {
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
        return Z(o);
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
      var y = l.get, k = l.set;
      return Object.defineProperty(n, o, { configurable: !0, get: function() {
        return y.call(this);
      }, set: function(j) {
        d = "" + j, k.call(this, j);
      } }), Object.defineProperty(n, o, { enumerable: l.enumerable }), { getValue: function() {
        return d;
      }, setValue: function(j) {
        d = "" + j;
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
  function fe(n, o) {
    var l = o.checked;
    return D({}, o, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function xe(n, o) {
    var l = o.defaultValue == null ? "" : o.defaultValue, d = o.checked != null ? o.checked : o.defaultChecked;
    l = Q(o.value != null ? o.value : l), n._wrapperState = { initialChecked: d, initialValue: l, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function Re(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function je(n, o) {
    Re(n, o);
    var l = Q(o.value), d = o.type;
    if (l != null) d === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (d === "submit" || d === "reset") {
      n.removeAttribute("value");
      return;
    }
    o.hasOwnProperty("value") ? kt(n, o.type, l) : o.hasOwnProperty("defaultValue") && kt(n, o.type, Q(o.defaultValue)), o.checked == null && o.defaultChecked != null && (n.defaultChecked = !!o.defaultChecked);
  }
  function et(n, o, l) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var d = o.type;
      if (!(d !== "submit" && d !== "reset" || o.value !== void 0 && o.value !== null)) return;
      o = "" + n._wrapperState.initialValue, l || o === n.value || (n.value = o), n.defaultValue = o;
    }
    l = n.name, l !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, l !== "" && (n.name = l);
  }
  function kt(n, o, l) {
    (o !== "number" || ce(n.ownerDocument) !== n) && (l == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + l && (n.defaultValue = "" + l));
  }
  var at = Array.isArray;
  function lt(n, o, l, d) {
    if (n = n.options, o) {
      o = {};
      for (var y = 0; y < l.length; y++) o["$" + l[y]] = !0;
      for (l = 0; l < n.length; l++) y = o.hasOwnProperty("$" + n[l].value), n[l].selected !== y && (n[l].selected = y), y && d && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + Q(l), o = null, y = 0; y < n.length; y++) {
        if (n[y].value === l) {
          n[y].selected = !0, d && (n[y].defaultSelected = !0);
          return;
        }
        o !== null || n[y].disabled || (o = n[y]);
      }
      o !== null && (o.selected = !0);
    }
  }
  function Tt(n, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return D({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function hn(n, o) {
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
  function mn(n, o) {
    var l = Q(o.value), d = Q(o.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), o.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), d != null && (n.defaultValue = "" + d);
  }
  function _t(n) {
    var o = n.textContent;
    o === n._wrapperState.initialValue && o !== "" && o !== null && (n.value = o);
  }
  function Gt(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Dt(n, o) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? Gt(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var St, gn = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, l, d, y) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(o, l, d, y);
      });
    } : n;
  })(function(n, o) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = o;
    else {
      for (St = St || document.createElement("div"), St.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = St.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; o.firstChild; ) n.appendChild(o.firstChild);
    }
  });
  function yn(n, o) {
    if (o) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = o;
        return;
      }
    }
    n.textContent = o;
  }
  var Yn = {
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
  }, hi = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Yn).forEach(function(n) {
    hi.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), Yn[o] = Yn[n];
    });
  });
  function le(n, o, l) {
    return o == null || typeof o == "boolean" || o === "" ? "" : l || typeof o != "number" || o === 0 || Yn.hasOwnProperty(n) && Yn[n] ? ("" + o).trim() : o + "px";
  }
  function ve(n, o) {
    n = n.style;
    for (var l in o) if (o.hasOwnProperty(l)) {
      var d = l.indexOf("--") === 0, y = le(l, o[l], d);
      l === "float" && (l = "cssFloat"), d ? n.setProperty(l, y) : n[l] = y;
    }
  }
  var Me = D({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Ae(n, o) {
    if (o) {
      if (Me[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function Le(n, o) {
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
  var Ye = null;
  function Pn(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var tn = null, At = null, Bt = null;
  function Gn(n) {
    if (n = Xs(n)) {
      if (typeof tn != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = Ml(o), tn(n.stateNode, n.type, o));
    }
  }
  function zt(n) {
    At ? Bt ? Bt.push(n) : Bt = [n] : At = n;
  }
  function Rn() {
    if (At) {
      var n = At, o = Bt;
      if (Bt = At = null, Gn(n), o) for (n = 0; n < o.length; n++) Gn(o[n]);
    }
  }
  function bo(n, o) {
    return n(o);
  }
  function Ot() {
  }
  var ko = !1;
  function nl(n, o, l) {
    if (ko) return n(o, l);
    ko = !0;
    try {
      return bo(n, o, l);
    } finally {
      ko = !1, (At !== null || Bt !== null) && (Ot(), Rn());
    }
  }
  function _o(n, o) {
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
  var Es = !1;
  if (u) try {
    var So = {};
    Object.defineProperty(So, "passive", { get: function() {
      Es = !0;
    } }), window.addEventListener("test", So, So), window.removeEventListener("test", So, So);
  } catch {
    Es = !1;
  }
  function ed(n, o, l, d, y, k, j, W, Y) {
    var ie = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(l, ie);
    } catch (de) {
      this.onError(de);
    }
  }
  var Co = !1, mi = null, gi = !1, Ms = null, td = { onError: function(n) {
    Co = !0, mi = n;
  } };
  function nd(n, o, l, d, y, k, j, W, Y) {
    Co = !1, mi = null, ed.apply(td, arguments);
  }
  function rd(n, o, l, d, y, k, j, W, Y) {
    if (nd.apply(this, arguments), Co) {
      if (Co) {
        var ie = mi;
        Co = !1, mi = null;
      } else throw Error(r(198));
      gi || (gi = !0, Ms = ie);
    }
  }
  function Xn(n) {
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
  function Ns(n) {
    if (n.tag === 13) {
      var o = n.memoizedState;
      if (o === null && (n = n.alternate, n !== null && (o = n.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function Ps(n) {
    if (Xn(n) !== n) throw Error(r(188));
  }
  function od(n) {
    var o = n.alternate;
    if (!o) {
      if (o = Xn(n), o === null) throw Error(r(188));
      return o !== n ? null : n;
    }
    for (var l = n, d = o; ; ) {
      var y = l.return;
      if (y === null) break;
      var k = y.alternate;
      if (k === null) {
        if (d = y.return, d !== null) {
          l = d;
          continue;
        }
        break;
      }
      if (y.child === k.child) {
        for (k = y.child; k; ) {
          if (k === l) return Ps(y), n;
          if (k === d) return Ps(y), o;
          k = k.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== d.return) l = y, d = k;
      else {
        for (var j = !1, W = y.child; W; ) {
          if (W === l) {
            j = !0, l = y, d = k;
            break;
          }
          if (W === d) {
            j = !0, d = y, l = k;
            break;
          }
          W = W.sibling;
        }
        if (!j) {
          for (W = k.child; W; ) {
            if (W === l) {
              j = !0, l = k, d = y;
              break;
            }
            if (W === d) {
              j = !0, d = k, l = y;
              break;
            }
            W = W.sibling;
          }
          if (!j) throw Error(r(189));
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
  var il = t.unstable_scheduleCallback, sl = t.unstable_cancelCallback, id = t.unstable_shouldYield, al = t.unstable_requestPaint, nt = t.unstable_now, sd = t.unstable_getCurrentPriorityLevel, Rs = t.unstable_ImmediatePriority, ll = t.unstable_UserBlockingPriority, yi = t.unstable_NormalPriority, ad = t.unstable_LowPriority, cl = t.unstable_IdlePriority, vi = null, nn = null;
  function ld(n) {
    if (nn && typeof nn.onCommitFiberRoot == "function") try {
      nn.onCommitFiberRoot(vi, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var rn = Math.clz32 ? Math.clz32 : dd, cd = Math.log, ud = Math.LN2;
  function dd(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (cd(n) / ud | 0) | 0;
  }
  var xi = 64, wi = 4194304;
  function Eo(n) {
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
  function dr(n, o) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var d = 0, y = n.suspendedLanes, k = n.pingedLanes, j = l & 268435455;
    if (j !== 0) {
      var W = j & ~y;
      W !== 0 ? d = Eo(W) : (k &= j, k !== 0 && (d = Eo(k)));
    } else j = l & ~y, j !== 0 ? d = Eo(j) : k !== 0 && (d = Eo(k));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & y) === 0 && (y = d & -d, k = o & -o, y >= k || y === 16 && (k & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= l & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) l = 31 - rn(o), y = 1 << l, d |= n[l], o &= ~y;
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
    for (var l = n.suspendedLanes, d = n.pingedLanes, y = n.expirationTimes, k = n.pendingLanes; 0 < k; ) {
      var j = 31 - rn(k), W = 1 << j, Y = y[j];
      Y === -1 ? ((W & l) === 0 || (W & d) !== 0) && (y[j] = fd(W, o)) : Y <= o && (n.expiredLanes |= W), k &= ~W;
    }
  }
  function js(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function dl() {
    var n = xi;
    return xi <<= 1, (xi & 4194240) === 0 && (xi = 64), n;
  }
  function Mo(n) {
    for (var o = [], l = 0; 31 > l; l++) o.push(n);
    return o;
  }
  function No(n, o, l) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - rn(o), n[o] = l;
  }
  function pd(n, o) {
    var l = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var y = 31 - rn(l), k = 1 << y;
      o[y] = 0, d[y] = -1, n[y] = -1, l &= ~k;
    }
  }
  function bi(n, o) {
    var l = n.entangledLanes |= o;
    for (n = n.entanglements; l; ) {
      var d = 31 - rn(l), y = 1 << d;
      y & o | n[d] & o && (n[d] |= o), l &= ~y;
    }
  }
  var Ge = 0;
  function Wm(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Um, hd, Ym, Gm, Xm, md = !1, fl = [], Lr = null, $r = null, Fr = null, Is = /* @__PURE__ */ new Map(), Ts = /* @__PURE__ */ new Map(), Hr = [], _S = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Km(n, o) {
    switch (n) {
      case "focusin":
      case "focusout":
        Lr = null;
        break;
      case "dragenter":
      case "dragleave":
        $r = null;
        break;
      case "mouseover":
      case "mouseout":
        Fr = null;
        break;
      case "pointerover":
      case "pointerout":
        Is.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Ts.delete(o.pointerId);
    }
  }
  function Ds(n, o, l, d, y, k) {
    return n === null || n.nativeEvent !== k ? (n = { blockedOn: o, domEventName: l, eventSystemFlags: d, nativeEvent: k, targetContainers: [y] }, o !== null && (o = Xs(o), o !== null && hd(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, y !== null && o.indexOf(y) === -1 && o.push(y), n);
  }
  function SS(n, o, l, d, y) {
    switch (o) {
      case "focusin":
        return Lr = Ds(Lr, n, o, l, d, y), !0;
      case "dragenter":
        return $r = Ds($r, n, o, l, d, y), !0;
      case "mouseover":
        return Fr = Ds(Fr, n, o, l, d, y), !0;
      case "pointerover":
        var k = y.pointerId;
        return Is.set(k, Ds(Is.get(k) || null, n, o, l, d, y)), !0;
      case "gotpointercapture":
        return k = y.pointerId, Ts.set(k, Ds(Ts.get(k) || null, n, o, l, d, y)), !0;
    }
    return !1;
  }
  function qm(n) {
    var o = Po(n.target);
    if (o !== null) {
      var l = Xn(o);
      if (l !== null) {
        if (o = l.tag, o === 13) {
          if (o = Ns(l), o !== null) {
            n.blockedOn = o, Xm(n.priority, function() {
              Ym(l);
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
        Ye = d, l.target.dispatchEvent(d), Ye = null;
      } else return o = Xs(l), o !== null && hd(o), n.blockedOn = l, !1;
      o.shift();
    }
    return !0;
  }
  function Qm(n, o, l) {
    pl(n) && l.delete(o);
  }
  function CS() {
    md = !1, Lr !== null && pl(Lr) && (Lr = null), $r !== null && pl($r) && ($r = null), Fr !== null && pl(Fr) && (Fr = null), Is.forEach(Qm), Ts.forEach(Qm);
  }
  function As(n, o) {
    n.blockedOn === o && (n.blockedOn = null, md || (md = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, CS)));
  }
  function zs(n) {
    function o(y) {
      return As(y, n);
    }
    if (0 < fl.length) {
      As(fl[0], n);
      for (var l = 1; l < fl.length; l++) {
        var d = fl[l];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (Lr !== null && As(Lr, n), $r !== null && As($r, n), Fr !== null && As(Fr, n), Is.forEach(o), Ts.forEach(o), l = 0; l < Hr.length; l++) d = Hr[l], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < Hr.length && (l = Hr[0], l.blockedOn === null); ) qm(l), l.blockedOn === null && Hr.shift();
  }
  var ki = M.ReactCurrentBatchConfig, hl = !0;
  function ES(n, o, l, d) {
    var y = Ge, k = ki.transition;
    ki.transition = null;
    try {
      Ge = 1, gd(n, o, l, d);
    } finally {
      Ge = y, ki.transition = k;
    }
  }
  function MS(n, o, l, d) {
    var y = Ge, k = ki.transition;
    ki.transition = null;
    try {
      Ge = 4, gd(n, o, l, d);
    } finally {
      Ge = y, ki.transition = k;
    }
  }
  function gd(n, o, l, d) {
    if (hl) {
      var y = yd(n, o, l, d);
      if (y === null) Dd(n, o, d, ml, l), Km(n, d);
      else if (SS(y, n, o, l, d)) d.stopPropagation();
      else if (Km(n, d), o & 4 && -1 < _S.indexOf(n)) {
        for (; y !== null; ) {
          var k = Xs(y);
          if (k !== null && Um(k), k = yd(n, o, l, d), k === null && Dd(n, o, d, ml, l), k === y) break;
          y = k;
        }
        y !== null && d.stopPropagation();
      } else Dd(n, o, d, null, l);
    }
  }
  var ml = null;
  function yd(n, o, l, d) {
    if (ml = null, n = Pn(d), n = Po(n), n !== null) if (o = Xn(n), o === null) n = null;
    else if (l = o.tag, l === 13) {
      if (n = Ns(o), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return ml = n, null;
  }
  function Zm(n) {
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
          case Rs:
            return 1;
          case ll:
            return 4;
          case yi:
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
  var Vr = null, vd = null, gl = null;
  function Jm() {
    if (gl) return gl;
    var n, o = vd, l = o.length, d, y = "value" in Vr ? Vr.value : Vr.textContent, k = y.length;
    for (n = 0; n < l && o[n] === y[n]; n++) ;
    var j = l - n;
    for (d = 1; d <= j && o[l - d] === y[k - d]; d++) ;
    return gl = y.slice(n, 1 < d ? 1 - d : void 0);
  }
  function yl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function vl() {
    return !0;
  }
  function eg() {
    return !1;
  }
  function on(n) {
    function o(l, d, y, k, j) {
      this._reactName = l, this._targetInst = y, this.type = d, this.nativeEvent = k, this.target = j, this.currentTarget = null;
      for (var W in n) n.hasOwnProperty(W) && (l = n[W], this[W] = l ? l(k) : k[W]);
      return this.isDefaultPrevented = (k.defaultPrevented != null ? k.defaultPrevented : k.returnValue === !1) ? vl : eg, this.isPropagationStopped = eg, this;
    }
    return D(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = vl);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = vl);
    }, persist: function() {
    }, isPersistent: vl }), o;
  }
  var _i = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, xd = on(_i), Os = D({}, _i, { view: 0, detail: 0 }), NS = on(Os), wd, bd, Ls, xl = D({}, Os, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: _d, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Ls && (Ls && n.type === "mousemove" ? (wd = n.screenX - Ls.screenX, bd = n.screenY - Ls.screenY) : bd = wd = 0, Ls = n), wd);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : bd;
  } }), tg = on(xl), PS = D({}, xl, { dataTransfer: 0 }), RS = on(PS), jS = D({}, Os, { relatedTarget: 0 }), kd = on(jS), IS = D({}, _i, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), TS = on(IS), DS = D({}, _i, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), AS = on(DS), zS = D({}, _i, { data: 0 }), ng = on(zS), OS = {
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
  }, LS = {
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
  }, $S = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function FS(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = $S[n]) ? !!o[n] : !1;
  }
  function _d() {
    return FS;
  }
  var HS = D({}, Os, { key: function(n) {
    if (n.key) {
      var o = OS[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = yl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? LS[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: _d, charCode: function(n) {
    return n.type === "keypress" ? yl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? yl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), VS = on(HS), BS = D({}, xl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), rg = on(BS), WS = D({}, Os, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: _d }), US = on(WS), YS = D({}, _i, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), GS = on(YS), XS = D({}, xl, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), KS = on(XS), qS = [9, 13, 27, 32], Sd = u && "CompositionEvent" in window, $s = null;
  u && "documentMode" in document && ($s = document.documentMode);
  var QS = u && "TextEvent" in window && !$s, og = u && (!Sd || $s && 8 < $s && 11 >= $s), ig = " ", sg = !1;
  function ag(n, o) {
    switch (n) {
      case "keyup":
        return qS.indexOf(o.keyCode) !== -1;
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
  function lg(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Si = !1;
  function ZS(n, o) {
    switch (n) {
      case "compositionend":
        return lg(o);
      case "keypress":
        return o.which !== 32 ? null : (sg = !0, ig);
      case "textInput":
        return n = o.data, n === ig && sg ? null : n;
      default:
        return null;
    }
  }
  function JS(n, o) {
    if (Si) return n === "compositionend" || !Sd && ag(n, o) ? (n = Jm(), gl = vd = Vr = null, Si = !1, n) : null;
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
        return og && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var eC = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function cg(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!eC[n.type] : o === "textarea";
  }
  function ug(n, o, l, d) {
    zt(d), o = Sl(o, "onChange"), 0 < o.length && (l = new xd("onChange", "change", null, l, d), n.push({ event: l, listeners: o }));
  }
  var Fs = null, Hs = null;
  function tC(n) {
    Ng(n, 0);
  }
  function wl(n) {
    var o = Pi(n);
    if (ge(o)) return n;
  }
  function nC(n, o) {
    if (n === "change") return o;
  }
  var dg = !1;
  if (u) {
    var Cd;
    if (u) {
      var Ed = "oninput" in document;
      if (!Ed) {
        var fg = document.createElement("div");
        fg.setAttribute("oninput", "return;"), Ed = typeof fg.oninput == "function";
      }
      Cd = Ed;
    } else Cd = !1;
    dg = Cd && (!document.documentMode || 9 < document.documentMode);
  }
  function pg() {
    Fs && (Fs.detachEvent("onpropertychange", hg), Hs = Fs = null);
  }
  function hg(n) {
    if (n.propertyName === "value" && wl(Hs)) {
      var o = [];
      ug(o, Hs, n, Pn(n)), nl(tC, o);
    }
  }
  function rC(n, o, l) {
    n === "focusin" ? (pg(), Fs = o, Hs = l, Fs.attachEvent("onpropertychange", hg)) : n === "focusout" && pg();
  }
  function oC(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return wl(Hs);
  }
  function iC(n, o) {
    if (n === "click") return wl(o);
  }
  function sC(n, o) {
    if (n === "input" || n === "change") return wl(o);
  }
  function aC(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var jn = typeof Object.is == "function" ? Object.is : aC;
  function Vs(n, o) {
    if (jn(n, o)) return !0;
    if (typeof n != "object" || n === null || typeof o != "object" || o === null) return !1;
    var l = Object.keys(n), d = Object.keys(o);
    if (l.length !== d.length) return !1;
    for (d = 0; d < l.length; d++) {
      var y = l[d];
      if (!f.call(o, y) || !jn(n[y], o[y])) return !1;
    }
    return !0;
  }
  function mg(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function gg(n, o) {
    var l = mg(n);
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
      l = mg(l);
    }
  }
  function yg(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? yg(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function vg() {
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
  function lC(n) {
    var o = vg(), l = n.focusedElem, d = n.selectionRange;
    if (o !== l && l && l.ownerDocument && yg(l.ownerDocument.documentElement, l)) {
      if (d !== null && Md(l)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in l) l.selectionStart = o, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (o = l.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var y = l.textContent.length, k = Math.min(d.start, y);
          d = d.end === void 0 ? k : Math.min(d.end, y), !n.extend && k > d && (y = d, d = k, k = y), y = gg(l, k);
          var j = gg(
            l,
            d
          );
          y && j && (n.rangeCount !== 1 || n.anchorNode !== y.node || n.anchorOffset !== y.offset || n.focusNode !== j.node || n.focusOffset !== j.offset) && (o = o.createRange(), o.setStart(y.node, y.offset), n.removeAllRanges(), k > d ? (n.addRange(o), n.extend(j.node, j.offset)) : (o.setEnd(j.node, j.offset), n.addRange(o)));
        }
      }
      for (o = [], n = l; n = n.parentNode; ) n.nodeType === 1 && o.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < o.length; l++) n = o[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var cC = u && "documentMode" in document && 11 >= document.documentMode, Ci = null, Nd = null, Bs = null, Pd = !1;
  function xg(n, o, l) {
    var d = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Pd || Ci == null || Ci !== ce(d) || (d = Ci, "selectionStart" in d && Md(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Bs && Vs(Bs, d) || (Bs = d, d = Sl(Nd, "onSelect"), 0 < d.length && (o = new xd("onSelect", "select", null, o, l), n.push({ event: o, listeners: d }), o.target = Ci)));
  }
  function bl(n, o) {
    var l = {};
    return l[n.toLowerCase()] = o.toLowerCase(), l["Webkit" + n] = "webkit" + o, l["Moz" + n] = "moz" + o, l;
  }
  var Ei = { animationend: bl("Animation", "AnimationEnd"), animationiteration: bl("Animation", "AnimationIteration"), animationstart: bl("Animation", "AnimationStart"), transitionend: bl("Transition", "TransitionEnd") }, Rd = {}, wg = {};
  u && (wg = document.createElement("div").style, "AnimationEvent" in window || (delete Ei.animationend.animation, delete Ei.animationiteration.animation, delete Ei.animationstart.animation), "TransitionEvent" in window || delete Ei.transitionend.transition);
  function kl(n) {
    if (Rd[n]) return Rd[n];
    if (!Ei[n]) return n;
    var o = Ei[n], l;
    for (l in o) if (o.hasOwnProperty(l) && l in wg) return Rd[n] = o[l];
    return n;
  }
  var bg = kl("animationend"), kg = kl("animationiteration"), _g = kl("animationstart"), Sg = kl("transitionend"), Cg = /* @__PURE__ */ new Map(), Eg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Br(n, o) {
    Cg.set(n, o), a(o, [n]);
  }
  for (var jd = 0; jd < Eg.length; jd++) {
    var Id = Eg[jd], uC = Id.toLowerCase(), dC = Id[0].toUpperCase() + Id.slice(1);
    Br(uC, "on" + dC);
  }
  Br(bg, "onAnimationEnd"), Br(kg, "onAnimationIteration"), Br(_g, "onAnimationStart"), Br("dblclick", "onDoubleClick"), Br("focusin", "onFocus"), Br("focusout", "onBlur"), Br(Sg, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var Ws = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), fC = new Set("cancel close invalid load scroll toggle".split(" ").concat(Ws));
  function Mg(n, o, l) {
    var d = n.type || "unknown-event";
    n.currentTarget = l, rd(d, o, void 0, n), n.currentTarget = null;
  }
  function Ng(n, o) {
    o = (o & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var d = n[l], y = d.event;
      d = d.listeners;
      e: {
        var k = void 0;
        if (o) for (var j = d.length - 1; 0 <= j; j--) {
          var W = d[j], Y = W.instance, ie = W.currentTarget;
          if (W = W.listener, Y !== k && y.isPropagationStopped()) break e;
          Mg(y, W, ie), k = Y;
        }
        else for (j = 0; j < d.length; j++) {
          if (W = d[j], Y = W.instance, ie = W.currentTarget, W = W.listener, Y !== k && y.isPropagationStopped()) break e;
          Mg(y, W, ie), k = Y;
        }
      }
    }
    if (gi) throw n = Ms, gi = !1, Ms = null, n;
  }
  function Qe(n, o) {
    var l = o[Fd];
    l === void 0 && (l = o[Fd] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    l.has(d) || (Pg(o, n, 2, !1), l.add(d));
  }
  function Td(n, o, l) {
    var d = 0;
    o && (d |= 4), Pg(l, n, d, o);
  }
  var _l = "_reactListening" + Math.random().toString(36).slice(2);
  function Us(n) {
    if (!n[_l]) {
      n[_l] = !0, i.forEach(function(l) {
        l !== "selectionchange" && (fC.has(l) || Td(l, !1, n), Td(l, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[_l] || (o[_l] = !0, Td("selectionchange", !1, o));
    }
  }
  function Pg(n, o, l, d) {
    switch (Zm(o)) {
      case 1:
        var y = ES;
        break;
      case 4:
        y = MS;
        break;
      default:
        y = gd;
    }
    l = y.bind(null, o, l, n), y = void 0, !Es || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (y = !0), d ? y !== void 0 ? n.addEventListener(o, l, { capture: !0, passive: y }) : n.addEventListener(o, l, !0) : y !== void 0 ? n.addEventListener(o, l, { passive: y }) : n.addEventListener(o, l, !1);
  }
  function Dd(n, o, l, d, y) {
    var k = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null) e: for (; ; ) {
      if (d === null) return;
      var j = d.tag;
      if (j === 3 || j === 4) {
        var W = d.stateNode.containerInfo;
        if (W === y || W.nodeType === 8 && W.parentNode === y) break;
        if (j === 4) for (j = d.return; j !== null; ) {
          var Y = j.tag;
          if ((Y === 3 || Y === 4) && (Y = j.stateNode.containerInfo, Y === y || Y.nodeType === 8 && Y.parentNode === y)) return;
          j = j.return;
        }
        for (; W !== null; ) {
          if (j = Po(W), j === null) return;
          if (Y = j.tag, Y === 5 || Y === 6) {
            d = k = j;
            continue e;
          }
          W = W.parentNode;
        }
      }
      d = d.return;
    }
    nl(function() {
      var ie = k, de = Pn(l), he = [];
      e: {
        var ue = Cg.get(n);
        if (ue !== void 0) {
          var we = xd, Se = n;
          switch (n) {
            case "keypress":
              if (yl(l) === 0) break e;
            case "keydown":
            case "keyup":
              we = VS;
              break;
            case "focusin":
              Se = "focus", we = kd;
              break;
            case "focusout":
              Se = "blur", we = kd;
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
              we = tg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              we = RS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              we = US;
              break;
            case bg:
            case kg:
            case _g:
              we = TS;
              break;
            case Sg:
              we = GS;
              break;
            case "scroll":
              we = NS;
              break;
            case "wheel":
              we = KS;
              break;
            case "copy":
            case "cut":
            case "paste":
              we = AS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              we = rg;
          }
          var Ce = (o & 4) !== 0, ct = !Ce && n === "scroll", te = Ce ? ue !== null ? ue + "Capture" : null : ue;
          Ce = [];
          for (var q = ie, ne; q !== null; ) {
            ne = q;
            var ye = ne.stateNode;
            if (ne.tag === 5 && ye !== null && (ne = ye, te !== null && (ye = _o(q, te), ye != null && Ce.push(Ys(q, ye, ne)))), ct) break;
            q = q.return;
          }
          0 < Ce.length && (ue = new we(ue, Se, null, l, de), he.push({ event: ue, listeners: Ce }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (ue = n === "mouseover" || n === "pointerover", we = n === "mouseout" || n === "pointerout", ue && l !== Ye && (Se = l.relatedTarget || l.fromElement) && (Po(Se) || Se[fr])) break e;
          if ((we || ue) && (ue = de.window === de ? de : (ue = de.ownerDocument) ? ue.defaultView || ue.parentWindow : window, we ? (Se = l.relatedTarget || l.toElement, we = ie, Se = Se ? Po(Se) : null, Se !== null && (ct = Xn(Se), Se !== ct || Se.tag !== 5 && Se.tag !== 6) && (Se = null)) : (we = null, Se = ie), we !== Se)) {
            if (Ce = tg, ye = "onMouseLeave", te = "onMouseEnter", q = "mouse", (n === "pointerout" || n === "pointerover") && (Ce = rg, ye = "onPointerLeave", te = "onPointerEnter", q = "pointer"), ct = we == null ? ue : Pi(we), ne = Se == null ? ue : Pi(Se), ue = new Ce(ye, q + "leave", we, l, de), ue.target = ct, ue.relatedTarget = ne, ye = null, Po(de) === ie && (Ce = new Ce(te, q + "enter", Se, l, de), Ce.target = ne, Ce.relatedTarget = ct, ye = Ce), ct = ye, we && Se) t: {
              for (Ce = we, te = Se, q = 0, ne = Ce; ne; ne = Mi(ne)) q++;
              for (ne = 0, ye = te; ye; ye = Mi(ye)) ne++;
              for (; 0 < q - ne; ) Ce = Mi(Ce), q--;
              for (; 0 < ne - q; ) te = Mi(te), ne--;
              for (; q--; ) {
                if (Ce === te || te !== null && Ce === te.alternate) break t;
                Ce = Mi(Ce), te = Mi(te);
              }
              Ce = null;
            }
            else Ce = null;
            we !== null && Rg(he, ue, we, Ce, !1), Se !== null && ct !== null && Rg(he, ct, Se, Ce, !0);
          }
        }
        e: {
          if (ue = ie ? Pi(ie) : window, we = ue.nodeName && ue.nodeName.toLowerCase(), we === "select" || we === "input" && ue.type === "file") var Ee = nC;
          else if (cg(ue)) if (dg) Ee = sC;
          else {
            Ee = oC;
            var Ie = rC;
          }
          else (we = ue.nodeName) && we.toLowerCase() === "input" && (ue.type === "checkbox" || ue.type === "radio") && (Ee = iC);
          if (Ee && (Ee = Ee(n, ie))) {
            ug(he, Ee, l, de);
            break e;
          }
          Ie && Ie(n, ue, ie), n === "focusout" && (Ie = ue._wrapperState) && Ie.controlled && ue.type === "number" && kt(ue, "number", ue.value);
        }
        switch (Ie = ie ? Pi(ie) : window, n) {
          case "focusin":
            (cg(Ie) || Ie.contentEditable === "true") && (Ci = Ie, Nd = ie, Bs = null);
            break;
          case "focusout":
            Bs = Nd = Ci = null;
            break;
          case "mousedown":
            Pd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Pd = !1, xg(he, l, de);
            break;
          case "selectionchange":
            if (cC) break;
          case "keydown":
          case "keyup":
            xg(he, l, de);
        }
        var Te;
        if (Sd) e: {
          switch (n) {
            case "compositionstart":
              var De = "onCompositionStart";
              break e;
            case "compositionend":
              De = "onCompositionEnd";
              break e;
            case "compositionupdate":
              De = "onCompositionUpdate";
              break e;
          }
          De = void 0;
        }
        else Si ? ag(n, l) && (De = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (De = "onCompositionStart");
        De && (og && l.locale !== "ko" && (Si || De !== "onCompositionStart" ? De === "onCompositionEnd" && Si && (Te = Jm()) : (Vr = de, vd = "value" in Vr ? Vr.value : Vr.textContent, Si = !0)), Ie = Sl(ie, De), 0 < Ie.length && (De = new ng(De, n, null, l, de), he.push({ event: De, listeners: Ie }), Te ? De.data = Te : (Te = lg(l), Te !== null && (De.data = Te)))), (Te = QS ? ZS(n, l) : JS(n, l)) && (ie = Sl(ie, "onBeforeInput"), 0 < ie.length && (de = new ng("onBeforeInput", "beforeinput", null, l, de), he.push({ event: de, listeners: ie }), de.data = Te));
      }
      Ng(he, o);
    });
  }
  function Ys(n, o, l) {
    return { instance: n, listener: o, currentTarget: l };
  }
  function Sl(n, o) {
    for (var l = o + "Capture", d = []; n !== null; ) {
      var y = n, k = y.stateNode;
      y.tag === 5 && k !== null && (y = k, k = _o(n, l), k != null && d.unshift(Ys(n, k, y)), k = _o(n, o), k != null && d.push(Ys(n, k, y))), n = n.return;
    }
    return d;
  }
  function Mi(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function Rg(n, o, l, d, y) {
    for (var k = o._reactName, j = []; l !== null && l !== d; ) {
      var W = l, Y = W.alternate, ie = W.stateNode;
      if (Y !== null && Y === d) break;
      W.tag === 5 && ie !== null && (W = ie, y ? (Y = _o(l, k), Y != null && j.unshift(Ys(l, Y, W))) : y || (Y = _o(l, k), Y != null && j.push(Ys(l, Y, W)))), l = l.return;
    }
    j.length !== 0 && n.push({ event: o, listeners: j });
  }
  var pC = /\r\n?/g, hC = /\u0000|\uFFFD/g;
  function jg(n) {
    return (typeof n == "string" ? n : "" + n).replace(pC, `
`).replace(hC, "");
  }
  function Cl(n, o, l) {
    if (o = jg(o), jg(n) !== o && l) throw Error(r(425));
  }
  function El() {
  }
  var Ad = null, zd = null;
  function Od(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Ld = typeof setTimeout == "function" ? setTimeout : void 0, mC = typeof clearTimeout == "function" ? clearTimeout : void 0, Ig = typeof Promise == "function" ? Promise : void 0, gC = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ig < "u" ? function(n) {
    return Ig.resolve(null).then(n).catch(yC);
  } : Ld;
  function yC(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function $d(n, o) {
    var l = o, d = 0;
    do {
      var y = l.nextSibling;
      if (n.removeChild(l), y && y.nodeType === 8) if (l = y.data, l === "/$") {
        if (d === 0) {
          n.removeChild(y), zs(o);
          return;
        }
        d--;
      } else l !== "$" && l !== "$?" && l !== "$!" || d++;
      l = y;
    } while (l);
    zs(o);
  }
  function Wr(n) {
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
  function Tg(n) {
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
  var Ni = Math.random().toString(36).slice(2), Kn = "__reactFiber$" + Ni, Gs = "__reactProps$" + Ni, fr = "__reactContainer$" + Ni, Fd = "__reactEvents$" + Ni, vC = "__reactListeners$" + Ni, xC = "__reactHandles$" + Ni;
  function Po(n) {
    var o = n[Kn];
    if (o) return o;
    for (var l = n.parentNode; l; ) {
      if (o = l[fr] || l[Kn]) {
        if (l = o.alternate, o.child !== null || l !== null && l.child !== null) for (n = Tg(n); n !== null; ) {
          if (l = n[Kn]) return l;
          n = Tg(n);
        }
        return o;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function Xs(n) {
    return n = n[Kn] || n[fr], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Pi(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function Ml(n) {
    return n[Gs] || null;
  }
  var Hd = [], Ri = -1;
  function Ur(n) {
    return { current: n };
  }
  function Ze(n) {
    0 > Ri || (n.current = Hd[Ri], Hd[Ri] = null, Ri--);
  }
  function Ke(n, o) {
    Ri++, Hd[Ri] = n.current, n.current = o;
  }
  var Yr = {}, Lt = Ur(Yr), Xt = Ur(!1), Ro = Yr;
  function ji(n, o) {
    var l = n.type.contextTypes;
    if (!l) return Yr;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var y = {}, k;
    for (k in l) y[k] = o[k];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = y), y;
  }
  function Kt(n) {
    return n = n.childContextTypes, n != null;
  }
  function Nl() {
    Ze(Xt), Ze(Lt);
  }
  function Dg(n, o, l) {
    if (Lt.current !== Yr) throw Error(r(168));
    Ke(Lt, o), Ke(Xt, l);
  }
  function Ag(n, o, l) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return l;
    d = d.getChildContext();
    for (var y in d) if (!(y in o)) throw Error(r(108, se(n) || "Unknown", y));
    return D({}, l, d);
  }
  function Pl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || Yr, Ro = Lt.current, Ke(Lt, n), Ke(Xt, Xt.current), !0;
  }
  function zg(n, o, l) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    l ? (n = Ag(n, o, Ro), d.__reactInternalMemoizedMergedChildContext = n, Ze(Xt), Ze(Lt), Ke(Lt, n)) : Ze(Xt), Ke(Xt, l);
  }
  var pr = null, Rl = !1, Vd = !1;
  function Og(n) {
    pr === null ? pr = [n] : pr.push(n);
  }
  function wC(n) {
    Rl = !0, Og(n);
  }
  function Gr() {
    if (!Vd && pr !== null) {
      Vd = !0;
      var n = 0, o = Ge;
      try {
        var l = pr;
        for (Ge = 1; n < l.length; n++) {
          var d = l[n];
          do
            d = d(!0);
          while (d !== null);
        }
        pr = null, Rl = !1;
      } catch (y) {
        throw pr !== null && (pr = pr.slice(n + 1)), il(Rs, Gr), y;
      } finally {
        Ge = o, Vd = !1;
      }
    }
    return null;
  }
  var Ii = [], Ti = 0, jl = null, Il = 0, vn = [], xn = 0, jo = null, hr = 1, mr = "";
  function Io(n, o) {
    Ii[Ti++] = Il, Ii[Ti++] = jl, jl = n, Il = o;
  }
  function Lg(n, o, l) {
    vn[xn++] = hr, vn[xn++] = mr, vn[xn++] = jo, jo = n;
    var d = hr;
    n = mr;
    var y = 32 - rn(d) - 1;
    d &= ~(1 << y), l += 1;
    var k = 32 - rn(o) + y;
    if (30 < k) {
      var j = y - y % 5;
      k = (d & (1 << j) - 1).toString(32), d >>= j, y -= j, hr = 1 << 32 - rn(o) + y | l << y | d, mr = k + n;
    } else hr = 1 << k | l << y | d, mr = n;
  }
  function Bd(n) {
    n.return !== null && (Io(n, 1), Lg(n, 1, 0));
  }
  function Wd(n) {
    for (; n === jl; ) jl = Ii[--Ti], Ii[Ti] = null, Il = Ii[--Ti], Ii[Ti] = null;
    for (; n === jo; ) jo = vn[--xn], vn[xn] = null, mr = vn[--xn], vn[xn] = null, hr = vn[--xn], vn[xn] = null;
  }
  var sn = null, an = null, tt = !1, In = null;
  function $g(n, o) {
    var l = _n(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = o, l.return = n, o = n.deletions, o === null ? (n.deletions = [l], n.flags |= 16) : o.push(l);
  }
  function Fg(n, o) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return o = o.nodeType !== 1 || l.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (n.stateNode = o, sn = n, an = Wr(o.firstChild), !0) : !1;
      case 6:
        return o = n.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (n.stateNode = o, sn = n, an = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (l = jo !== null ? { id: hr, overflow: mr } : null, n.memoizedState = { dehydrated: o, treeContext: l, retryLane: 1073741824 }, l = _n(18, null, null, 0), l.stateNode = o, l.return = n, n.child = l, sn = n, an = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Ud(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Yd(n) {
    if (tt) {
      var o = an;
      if (o) {
        var l = o;
        if (!Fg(n, o)) {
          if (Ud(n)) throw Error(r(418));
          o = Wr(l.nextSibling);
          var d = sn;
          o && Fg(n, o) ? $g(d, l) : (n.flags = n.flags & -4097 | 2, tt = !1, sn = n);
        }
      } else {
        if (Ud(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, tt = !1, sn = n;
      }
    }
  }
  function Hg(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    sn = n;
  }
  function Tl(n) {
    if (n !== sn) return !1;
    if (!tt) return Hg(n), tt = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !Od(n.type, n.memoizedProps)), o && (o = an)) {
      if (Ud(n)) throw Vg(), Error(r(418));
      for (; o; ) $g(n, o), o = Wr(o.nextSibling);
    }
    if (Hg(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
      e: {
        for (n = n.nextSibling, o = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (o === 0) {
                an = Wr(n.nextSibling);
                break e;
              }
              o--;
            } else l !== "$" && l !== "$!" && l !== "$?" || o++;
          }
          n = n.nextSibling;
        }
        an = null;
      }
    } else an = sn ? Wr(n.stateNode.nextSibling) : null;
    return !0;
  }
  function Vg() {
    for (var n = an; n; ) n = Wr(n.nextSibling);
  }
  function Di() {
    an = sn = null, tt = !1;
  }
  function Gd(n) {
    In === null ? In = [n] : In.push(n);
  }
  var bC = M.ReactCurrentBatchConfig;
  function Ks(n, o, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(r(309));
          var d = l.stateNode;
        }
        if (!d) throw Error(r(147, n));
        var y = d, k = "" + n;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === k ? o.ref : (o = function(j) {
          var W = y.refs;
          j === null ? delete W[k] : W[k] = j;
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
  function Bg(n) {
    var o = n._init;
    return o(n._payload);
  }
  function Wg(n) {
    function o(te, q) {
      if (n) {
        var ne = te.deletions;
        ne === null ? (te.deletions = [q], te.flags |= 16) : ne.push(q);
      }
    }
    function l(te, q) {
      if (!n) return null;
      for (; q !== null; ) o(te, q), q = q.sibling;
      return null;
    }
    function d(te, q) {
      for (te = /* @__PURE__ */ new Map(); q !== null; ) q.key !== null ? te.set(q.key, q) : te.set(q.index, q), q = q.sibling;
      return te;
    }
    function y(te, q) {
      return te = to(te, q), te.index = 0, te.sibling = null, te;
    }
    function k(te, q, ne) {
      return te.index = ne, n ? (ne = te.alternate, ne !== null ? (ne = ne.index, ne < q ? (te.flags |= 2, q) : ne) : (te.flags |= 2, q)) : (te.flags |= 1048576, q);
    }
    function j(te) {
      return n && te.alternate === null && (te.flags |= 2), te;
    }
    function W(te, q, ne, ye) {
      return q === null || q.tag !== 6 ? (q = $f(ne, te.mode, ye), q.return = te, q) : (q = y(q, ne), q.return = te, q);
    }
    function Y(te, q, ne, ye) {
      var Ee = ne.type;
      return Ee === z ? de(te, q, ne.props.children, ye, ne.key) : q !== null && (q.elementType === Ee || typeof Ee == "object" && Ee !== null && Ee.$$typeof === $ && Bg(Ee) === q.type) ? (ye = y(q, ne.props), ye.ref = Ks(te, q, ne), ye.return = te, ye) : (ye = oc(ne.type, ne.key, ne.props, null, te.mode, ye), ye.ref = Ks(te, q, ne), ye.return = te, ye);
    }
    function ie(te, q, ne, ye) {
      return q === null || q.tag !== 4 || q.stateNode.containerInfo !== ne.containerInfo || q.stateNode.implementation !== ne.implementation ? (q = Ff(ne, te.mode, ye), q.return = te, q) : (q = y(q, ne.children || []), q.return = te, q);
    }
    function de(te, q, ne, ye, Ee) {
      return q === null || q.tag !== 7 ? (q = Fo(ne, te.mode, ye, Ee), q.return = te, q) : (q = y(q, ne), q.return = te, q);
    }
    function he(te, q, ne) {
      if (typeof q == "string" && q !== "" || typeof q == "number") return q = $f("" + q, te.mode, ne), q.return = te, q;
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case A:
            return ne = oc(q.type, q.key, q.props, null, te.mode, ne), ne.ref = Ks(te, null, q), ne.return = te, ne;
          case R:
            return q = Ff(q, te.mode, ne), q.return = te, q;
          case $:
            var ye = q._init;
            return he(te, ye(q._payload), ne);
        }
        if (at(q) || F(q)) return q = Fo(q, te.mode, ne, null), q.return = te, q;
        Dl(te, q);
      }
      return null;
    }
    function ue(te, q, ne, ye) {
      var Ee = q !== null ? q.key : null;
      if (typeof ne == "string" && ne !== "" || typeof ne == "number") return Ee !== null ? null : W(te, q, "" + ne, ye);
      if (typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case A:
            return ne.key === Ee ? Y(te, q, ne, ye) : null;
          case R:
            return ne.key === Ee ? ie(te, q, ne, ye) : null;
          case $:
            return Ee = ne._init, ue(
              te,
              q,
              Ee(ne._payload),
              ye
            );
        }
        if (at(ne) || F(ne)) return Ee !== null ? null : de(te, q, ne, ye, null);
        Dl(te, ne);
      }
      return null;
    }
    function we(te, q, ne, ye, Ee) {
      if (typeof ye == "string" && ye !== "" || typeof ye == "number") return te = te.get(ne) || null, W(q, te, "" + ye, Ee);
      if (typeof ye == "object" && ye !== null) {
        switch (ye.$$typeof) {
          case A:
            return te = te.get(ye.key === null ? ne : ye.key) || null, Y(q, te, ye, Ee);
          case R:
            return te = te.get(ye.key === null ? ne : ye.key) || null, ie(q, te, ye, Ee);
          case $:
            var Ie = ye._init;
            return we(te, q, ne, Ie(ye._payload), Ee);
        }
        if (at(ye) || F(ye)) return te = te.get(ne) || null, de(q, te, ye, Ee, null);
        Dl(q, ye);
      }
      return null;
    }
    function Se(te, q, ne, ye) {
      for (var Ee = null, Ie = null, Te = q, De = q = 0, Mt = null; Te !== null && De < ne.length; De++) {
        Te.index > De ? (Mt = Te, Te = null) : Mt = Te.sibling;
        var We = ue(te, Te, ne[De], ye);
        if (We === null) {
          Te === null && (Te = Mt);
          break;
        }
        n && Te && We.alternate === null && o(te, Te), q = k(We, q, De), Ie === null ? Ee = We : Ie.sibling = We, Ie = We, Te = Mt;
      }
      if (De === ne.length) return l(te, Te), tt && Io(te, De), Ee;
      if (Te === null) {
        for (; De < ne.length; De++) Te = he(te, ne[De], ye), Te !== null && (q = k(Te, q, De), Ie === null ? Ee = Te : Ie.sibling = Te, Ie = Te);
        return tt && Io(te, De), Ee;
      }
      for (Te = d(te, Te); De < ne.length; De++) Mt = we(Te, te, De, ne[De], ye), Mt !== null && (n && Mt.alternate !== null && Te.delete(Mt.key === null ? De : Mt.key), q = k(Mt, q, De), Ie === null ? Ee = Mt : Ie.sibling = Mt, Ie = Mt);
      return n && Te.forEach(function(no) {
        return o(te, no);
      }), tt && Io(te, De), Ee;
    }
    function Ce(te, q, ne, ye) {
      var Ee = F(ne);
      if (typeof Ee != "function") throw Error(r(150));
      if (ne = Ee.call(ne), ne == null) throw Error(r(151));
      for (var Ie = Ee = null, Te = q, De = q = 0, Mt = null, We = ne.next(); Te !== null && !We.done; De++, We = ne.next()) {
        Te.index > De ? (Mt = Te, Te = null) : Mt = Te.sibling;
        var no = ue(te, Te, We.value, ye);
        if (no === null) {
          Te === null && (Te = Mt);
          break;
        }
        n && Te && no.alternate === null && o(te, Te), q = k(no, q, De), Ie === null ? Ee = no : Ie.sibling = no, Ie = no, Te = Mt;
      }
      if (We.done) return l(
        te,
        Te
      ), tt && Io(te, De), Ee;
      if (Te === null) {
        for (; !We.done; De++, We = ne.next()) We = he(te, We.value, ye), We !== null && (q = k(We, q, De), Ie === null ? Ee = We : Ie.sibling = We, Ie = We);
        return tt && Io(te, De), Ee;
      }
      for (Te = d(te, Te); !We.done; De++, We = ne.next()) We = we(Te, te, De, We.value, ye), We !== null && (n && We.alternate !== null && Te.delete(We.key === null ? De : We.key), q = k(We, q, De), Ie === null ? Ee = We : Ie.sibling = We, Ie = We);
      return n && Te.forEach(function(eE) {
        return o(te, eE);
      }), tt && Io(te, De), Ee;
    }
    function ct(te, q, ne, ye) {
      if (typeof ne == "object" && ne !== null && ne.type === z && ne.key === null && (ne = ne.props.children), typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case A:
            e: {
              for (var Ee = ne.key, Ie = q; Ie !== null; ) {
                if (Ie.key === Ee) {
                  if (Ee = ne.type, Ee === z) {
                    if (Ie.tag === 7) {
                      l(te, Ie.sibling), q = y(Ie, ne.props.children), q.return = te, te = q;
                      break e;
                    }
                  } else if (Ie.elementType === Ee || typeof Ee == "object" && Ee !== null && Ee.$$typeof === $ && Bg(Ee) === Ie.type) {
                    l(te, Ie.sibling), q = y(Ie, ne.props), q.ref = Ks(te, Ie, ne), q.return = te, te = q;
                    break e;
                  }
                  l(te, Ie);
                  break;
                } else o(te, Ie);
                Ie = Ie.sibling;
              }
              ne.type === z ? (q = Fo(ne.props.children, te.mode, ye, ne.key), q.return = te, te = q) : (ye = oc(ne.type, ne.key, ne.props, null, te.mode, ye), ye.ref = Ks(te, q, ne), ye.return = te, te = ye);
            }
            return j(te);
          case R:
            e: {
              for (Ie = ne.key; q !== null; ) {
                if (q.key === Ie) if (q.tag === 4 && q.stateNode.containerInfo === ne.containerInfo && q.stateNode.implementation === ne.implementation) {
                  l(te, q.sibling), q = y(q, ne.children || []), q.return = te, te = q;
                  break e;
                } else {
                  l(te, q);
                  break;
                }
                else o(te, q);
                q = q.sibling;
              }
              q = Ff(ne, te.mode, ye), q.return = te, te = q;
            }
            return j(te);
          case $:
            return Ie = ne._init, ct(te, q, Ie(ne._payload), ye);
        }
        if (at(ne)) return Se(te, q, ne, ye);
        if (F(ne)) return Ce(te, q, ne, ye);
        Dl(te, ne);
      }
      return typeof ne == "string" && ne !== "" || typeof ne == "number" ? (ne = "" + ne, q !== null && q.tag === 6 ? (l(te, q.sibling), q = y(q, ne), q.return = te, te = q) : (l(te, q), q = $f(ne, te.mode, ye), q.return = te, te = q), j(te)) : l(te, q);
    }
    return ct;
  }
  var Ai = Wg(!0), Ug = Wg(!1), Al = Ur(null), zl = null, zi = null, Xd = null;
  function Kd() {
    Xd = zi = zl = null;
  }
  function qd(n) {
    var o = Al.current;
    Ze(Al), n._currentValue = o;
  }
  function Qd(n, o, l) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === l) break;
      n = n.return;
    }
  }
  function Oi(n, o) {
    zl = n, Xd = zi = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (qt = !0), n.firstContext = null);
  }
  function wn(n) {
    var o = n._currentValue;
    if (Xd !== n) if (n = { context: n, memoizedValue: o, next: null }, zi === null) {
      if (zl === null) throw Error(r(308));
      zi = n, zl.dependencies = { lanes: 0, firstContext: n };
    } else zi = zi.next = n;
    return o;
  }
  var To = null;
  function Zd(n) {
    To === null ? To = [n] : To.push(n);
  }
  function Yg(n, o, l, d) {
    var y = o.interleaved;
    return y === null ? (l.next = l, Zd(o)) : (l.next = y.next, y.next = l), o.interleaved = l, gr(n, d);
  }
  function gr(n, o) {
    n.lanes |= o;
    var l = n.alternate;
    for (l !== null && (l.lanes |= o), l = n, n = n.return; n !== null; ) n.childLanes |= o, l = n.alternate, l !== null && (l.childLanes |= o), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Xr = !1;
  function Jd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Gg(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function yr(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function Kr(n, o, l) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (Ve & 2) !== 0) {
      var y = d.pending;
      return y === null ? o.next = o : (o.next = y.next, y.next = o), d.pending = o, gr(n, l);
    }
    return y = d.interleaved, y === null ? (o.next = o, Zd(d)) : (o.next = y.next, y.next = o), d.interleaved = o, gr(n, l);
  }
  function Ol(n, o, l) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (l & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, bi(n, l);
    }
  }
  function Xg(n, o) {
    var l = n.updateQueue, d = n.alternate;
    if (d !== null && (d = d.updateQueue, l === d)) {
      var y = null, k = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var j = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          k === null ? y = k = j : k = k.next = j, l = l.next;
        } while (l !== null);
        k === null ? y = k = o : k = k.next = o;
      } else y = k = o;
      l = { baseState: d.baseState, firstBaseUpdate: y, lastBaseUpdate: k, shared: d.shared, effects: d.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = o : n.next = o, l.lastBaseUpdate = o;
  }
  function Ll(n, o, l, d) {
    var y = n.updateQueue;
    Xr = !1;
    var k = y.firstBaseUpdate, j = y.lastBaseUpdate, W = y.shared.pending;
    if (W !== null) {
      y.shared.pending = null;
      var Y = W, ie = Y.next;
      Y.next = null, j === null ? k = ie : j.next = ie, j = Y;
      var de = n.alternate;
      de !== null && (de = de.updateQueue, W = de.lastBaseUpdate, W !== j && (W === null ? de.firstBaseUpdate = ie : W.next = ie, de.lastBaseUpdate = Y));
    }
    if (k !== null) {
      var he = y.baseState;
      j = 0, de = ie = Y = null, W = k;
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
            var Se = n, Ce = W;
            switch (ue = o, we = l, Ce.tag) {
              case 1:
                if (Se = Ce.payload, typeof Se == "function") {
                  he = Se.call(we, he, ue);
                  break e;
                }
                he = Se;
                break e;
              case 3:
                Se.flags = Se.flags & -65537 | 128;
              case 0:
                if (Se = Ce.payload, ue = typeof Se == "function" ? Se.call(we, he, ue) : Se, ue == null) break e;
                he = D({}, he, ue);
                break e;
              case 2:
                Xr = !0;
            }
          }
          W.callback !== null && W.lane !== 0 && (n.flags |= 64, ue = y.effects, ue === null ? y.effects = [W] : ue.push(W));
        } else we = { eventTime: we, lane: ue, tag: W.tag, payload: W.payload, callback: W.callback, next: null }, de === null ? (ie = de = we, Y = he) : de = de.next = we, j |= ue;
        if (W = W.next, W === null) {
          if (W = y.shared.pending, W === null) break;
          ue = W, W = ue.next, ue.next = null, y.lastBaseUpdate = ue, y.shared.pending = null;
        }
      } while (!0);
      if (de === null && (Y = he), y.baseState = Y, y.firstBaseUpdate = ie, y.lastBaseUpdate = de, o = y.shared.interleaved, o !== null) {
        y = o;
        do
          j |= y.lane, y = y.next;
        while (y !== o);
      } else k === null && (y.shared.lanes = 0);
      zo |= j, n.lanes = j, n.memoizedState = he;
    }
  }
  function Kg(n, o, l) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], y = d.callback;
      if (y !== null) {
        if (d.callback = null, d = l, typeof y != "function") throw Error(r(191, y));
        y.call(d);
      }
    }
  }
  var qs = {}, qn = Ur(qs), Qs = Ur(qs), Zs = Ur(qs);
  function Do(n) {
    if (n === qs) throw Error(r(174));
    return n;
  }
  function ef(n, o) {
    switch (Ke(Zs, o), Ke(Qs, n), Ke(qn, qs), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : Dt(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = Dt(o, n);
    }
    Ze(qn), Ke(qn, o);
  }
  function Li() {
    Ze(qn), Ze(Qs), Ze(Zs);
  }
  function qg(n) {
    Do(Zs.current);
    var o = Do(qn.current), l = Dt(o, n.type);
    o !== l && (Ke(Qs, n), Ke(qn, l));
  }
  function tf(n) {
    Qs.current === n && (Ze(qn), Ze(Qs));
  }
  var rt = Ur(0);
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
  var Fl = M.ReactCurrentDispatcher, of = M.ReactCurrentBatchConfig, Ao = 0, ot = null, mt = null, Ct = null, Hl = !1, Js = !1, ea = 0, kC = 0;
  function $t() {
    throw Error(r(321));
  }
  function sf(n, o) {
    if (o === null) return !1;
    for (var l = 0; l < o.length && l < n.length; l++) if (!jn(n[l], o[l])) return !1;
    return !0;
  }
  function af(n, o, l, d, y, k) {
    if (Ao = k, ot = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, Fl.current = n === null || n.memoizedState === null ? EC : MC, n = l(d, y), Js) {
      k = 0;
      do {
        if (Js = !1, ea = 0, 25 <= k) throw Error(r(301));
        k += 1, Ct = mt = null, o.updateQueue = null, Fl.current = NC, n = l(d, y);
      } while (Js);
    }
    if (Fl.current = Wl, o = mt !== null && mt.next !== null, Ao = 0, Ct = mt = ot = null, Hl = !1, o) throw Error(r(300));
    return n;
  }
  function lf() {
    var n = ea !== 0;
    return ea = 0, n;
  }
  function Qn() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Ct === null ? ot.memoizedState = Ct = n : Ct = Ct.next = n, Ct;
  }
  function bn() {
    if (mt === null) {
      var n = ot.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = mt.next;
    var o = Ct === null ? ot.memoizedState : Ct.next;
    if (o !== null) Ct = o, mt = n;
    else {
      if (n === null) throw Error(r(310));
      mt = n, n = { memoizedState: mt.memoizedState, baseState: mt.baseState, baseQueue: mt.baseQueue, queue: mt.queue, next: null }, Ct === null ? ot.memoizedState = Ct = n : Ct = Ct.next = n;
    }
    return Ct;
  }
  function ta(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function cf(n) {
    var o = bn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = mt, y = d.baseQueue, k = l.pending;
    if (k !== null) {
      if (y !== null) {
        var j = y.next;
        y.next = k.next, k.next = j;
      }
      d.baseQueue = y = k, l.pending = null;
    }
    if (y !== null) {
      k = y.next, d = d.baseState;
      var W = j = null, Y = null, ie = k;
      do {
        var de = ie.lane;
        if ((Ao & de) === de) Y !== null && (Y = Y.next = { lane: 0, action: ie.action, hasEagerState: ie.hasEagerState, eagerState: ie.eagerState, next: null }), d = ie.hasEagerState ? ie.eagerState : n(d, ie.action);
        else {
          var he = {
            lane: de,
            action: ie.action,
            hasEagerState: ie.hasEagerState,
            eagerState: ie.eagerState,
            next: null
          };
          Y === null ? (W = Y = he, j = d) : Y = Y.next = he, ot.lanes |= de, zo |= de;
        }
        ie = ie.next;
      } while (ie !== null && ie !== k);
      Y === null ? j = d : Y.next = W, jn(d, o.memoizedState) || (qt = !0), o.memoizedState = d, o.baseState = j, o.baseQueue = Y, l.lastRenderedState = d;
    }
    if (n = l.interleaved, n !== null) {
      y = n;
      do
        k = y.lane, ot.lanes |= k, zo |= k, y = y.next;
      while (y !== n);
    } else y === null && (l.lanes = 0);
    return [o.memoizedState, l.dispatch];
  }
  function uf(n) {
    var o = bn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = l.dispatch, y = l.pending, k = o.memoizedState;
    if (y !== null) {
      l.pending = null;
      var j = y = y.next;
      do
        k = n(k, j.action), j = j.next;
      while (j !== y);
      jn(k, o.memoizedState) || (qt = !0), o.memoizedState = k, o.baseQueue === null && (o.baseState = k), l.lastRenderedState = k;
    }
    return [k, d];
  }
  function Qg() {
  }
  function Zg(n, o) {
    var l = ot, d = bn(), y = o(), k = !jn(d.memoizedState, y);
    if (k && (d.memoizedState = y, qt = !0), d = d.queue, df(t0.bind(null, l, d, n), [n]), d.getSnapshot !== o || k || Ct !== null && Ct.memoizedState.tag & 1) {
      if (l.flags |= 2048, na(9, e0.bind(null, l, d, y, o), void 0, null), Et === null) throw Error(r(349));
      (Ao & 30) !== 0 || Jg(l, o, y);
    }
    return y;
  }
  function Jg(n, o, l) {
    n.flags |= 16384, n = { getSnapshot: o, value: l }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.stores = [n]) : (l = o.stores, l === null ? o.stores = [n] : l.push(n));
  }
  function e0(n, o, l, d) {
    o.value = l, o.getSnapshot = d, n0(o) && r0(n);
  }
  function t0(n, o, l) {
    return l(function() {
      n0(o) && r0(n);
    });
  }
  function n0(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var l = o();
      return !jn(n, l);
    } catch {
      return !0;
    }
  }
  function r0(n) {
    var o = gr(n, 1);
    o !== null && zn(o, n, 1, -1);
  }
  function o0(n) {
    var o = Qn();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: ta, lastRenderedState: n }, o.queue = n, n = n.dispatch = CC.bind(null, ot, n), [o.memoizedState, n];
  }
  function na(n, o, l, d) {
    return n = { tag: n, create: o, destroy: l, deps: d, next: null }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.lastEffect = n.next = n) : (l = o.lastEffect, l === null ? o.lastEffect = n.next = n : (d = l.next, l.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function i0() {
    return bn().memoizedState;
  }
  function Vl(n, o, l, d) {
    var y = Qn();
    ot.flags |= n, y.memoizedState = na(1 | o, l, void 0, d === void 0 ? null : d);
  }
  function Bl(n, o, l, d) {
    var y = bn();
    d = d === void 0 ? null : d;
    var k = void 0;
    if (mt !== null) {
      var j = mt.memoizedState;
      if (k = j.destroy, d !== null && sf(d, j.deps)) {
        y.memoizedState = na(o, l, k, d);
        return;
      }
    }
    ot.flags |= n, y.memoizedState = na(1 | o, l, k, d);
  }
  function s0(n, o) {
    return Vl(8390656, 8, n, o);
  }
  function df(n, o) {
    return Bl(2048, 8, n, o);
  }
  function a0(n, o) {
    return Bl(4, 2, n, o);
  }
  function l0(n, o) {
    return Bl(4, 4, n, o);
  }
  function c0(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function u0(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Bl(4, 4, c0.bind(null, o, n), l);
  }
  function ff() {
  }
  function d0(n, o) {
    var l = bn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && sf(o, d[1]) ? d[0] : (l.memoizedState = [n, o], n);
  }
  function f0(n, o) {
    var l = bn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && sf(o, d[1]) ? d[0] : (n = n(), l.memoizedState = [n, o], n);
  }
  function p0(n, o, l) {
    return (Ao & 21) === 0 ? (n.baseState && (n.baseState = !1, qt = !0), n.memoizedState = l) : (jn(l, o) || (l = dl(), ot.lanes |= l, zo |= l, n.baseState = !0), o);
  }
  function _C(n, o) {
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
  function h0() {
    return bn().memoizedState;
  }
  function SC(n, o, l) {
    var d = Jr(n);
    if (l = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null }, m0(n)) g0(o, l);
    else if (l = Yg(n, o, l, d), l !== null) {
      var y = Ut();
      zn(l, n, d, y), y0(l, o, d);
    }
  }
  function CC(n, o, l) {
    var d = Jr(n), y = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (m0(n)) g0(o, y);
    else {
      var k = n.alternate;
      if (n.lanes === 0 && (k === null || k.lanes === 0) && (k = o.lastRenderedReducer, k !== null)) try {
        var j = o.lastRenderedState, W = k(j, l);
        if (y.hasEagerState = !0, y.eagerState = W, jn(W, j)) {
          var Y = o.interleaved;
          Y === null ? (y.next = y, Zd(o)) : (y.next = Y.next, Y.next = y), o.interleaved = y;
          return;
        }
      } catch {
      } finally {
      }
      l = Yg(n, o, y, d), l !== null && (y = Ut(), zn(l, n, d, y), y0(l, o, d));
    }
  }
  function m0(n) {
    var o = n.alternate;
    return n === ot || o !== null && o === ot;
  }
  function g0(n, o) {
    Js = Hl = !0;
    var l = n.pending;
    l === null ? o.next = o : (o.next = l.next, l.next = o), n.pending = o;
  }
  function y0(n, o, l) {
    if ((l & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, bi(n, l);
    }
  }
  var Wl = { readContext: wn, useCallback: $t, useContext: $t, useEffect: $t, useImperativeHandle: $t, useInsertionEffect: $t, useLayoutEffect: $t, useMemo: $t, useReducer: $t, useRef: $t, useState: $t, useDebugValue: $t, useDeferredValue: $t, useTransition: $t, useMutableSource: $t, useSyncExternalStore: $t, useId: $t, unstable_isNewReconciler: !1 }, EC = { readContext: wn, useCallback: function(n, o) {
    return Qn().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: wn, useEffect: s0, useImperativeHandle: function(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Vl(
      4194308,
      4,
      c0.bind(null, o, n),
      l
    );
  }, useLayoutEffect: function(n, o) {
    return Vl(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return Vl(4, 2, n, o);
  }, useMemo: function(n, o) {
    var l = Qn();
    return o = o === void 0 ? null : o, n = n(), l.memoizedState = [n, o], n;
  }, useReducer: function(n, o, l) {
    var d = Qn();
    return o = l !== void 0 ? l(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = SC.bind(null, ot, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = Qn();
    return n = { current: n }, o.memoizedState = n;
  }, useState: o0, useDebugValue: ff, useDeferredValue: function(n) {
    return Qn().memoizedState = n;
  }, useTransition: function() {
    var n = o0(!1), o = n[0];
    return n = _C.bind(null, n[1]), Qn().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, l) {
    var d = ot, y = Qn();
    if (tt) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else {
      if (l = o(), Et === null) throw Error(r(349));
      (Ao & 30) !== 0 || Jg(d, o, l);
    }
    y.memoizedState = l;
    var k = { value: l, getSnapshot: o };
    return y.queue = k, s0(t0.bind(
      null,
      d,
      k,
      n
    ), [n]), d.flags |= 2048, na(9, e0.bind(null, d, k, l, o), void 0, null), l;
  }, useId: function() {
    var n = Qn(), o = Et.identifierPrefix;
    if (tt) {
      var l = mr, d = hr;
      l = (d & ~(1 << 32 - rn(d) - 1)).toString(32) + l, o = ":" + o + "R" + l, l = ea++, 0 < l && (o += "H" + l.toString(32)), o += ":";
    } else l = kC++, o = ":" + o + "r" + l.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, MC = {
    readContext: wn,
    useCallback: d0,
    useContext: wn,
    useEffect: df,
    useImperativeHandle: u0,
    useInsertionEffect: a0,
    useLayoutEffect: l0,
    useMemo: f0,
    useReducer: cf,
    useRef: i0,
    useState: function() {
      return cf(ta);
    },
    useDebugValue: ff,
    useDeferredValue: function(n) {
      var o = bn();
      return p0(o, mt.memoizedState, n);
    },
    useTransition: function() {
      var n = cf(ta)[0], o = bn().memoizedState;
      return [n, o];
    },
    useMutableSource: Qg,
    useSyncExternalStore: Zg,
    useId: h0,
    unstable_isNewReconciler: !1
  }, NC = { readContext: wn, useCallback: d0, useContext: wn, useEffect: df, useImperativeHandle: u0, useInsertionEffect: a0, useLayoutEffect: l0, useMemo: f0, useReducer: uf, useRef: i0, useState: function() {
    return uf(ta);
  }, useDebugValue: ff, useDeferredValue: function(n) {
    var o = bn();
    return mt === null ? o.memoizedState = n : p0(o, mt.memoizedState, n);
  }, useTransition: function() {
    var n = uf(ta)[0], o = bn().memoizedState;
    return [n, o];
  }, useMutableSource: Qg, useSyncExternalStore: Zg, useId: h0, unstable_isNewReconciler: !1 };
  function Tn(n, o) {
    if (n && n.defaultProps) {
      o = D({}, o), n = n.defaultProps;
      for (var l in n) o[l] === void 0 && (o[l] = n[l]);
      return o;
    }
    return o;
  }
  function pf(n, o, l, d) {
    o = n.memoizedState, l = l(d, o), l = l == null ? o : D({}, o, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var Ul = { isMounted: function(n) {
    return (n = n._reactInternals) ? Xn(n) === n : !1;
  }, enqueueSetState: function(n, o, l) {
    n = n._reactInternals;
    var d = Ut(), y = Jr(n), k = yr(d, y);
    k.payload = o, l != null && (k.callback = l), o = Kr(n, k, y), o !== null && (zn(o, n, y, d), Ol(o, n, y));
  }, enqueueReplaceState: function(n, o, l) {
    n = n._reactInternals;
    var d = Ut(), y = Jr(n), k = yr(d, y);
    k.tag = 1, k.payload = o, l != null && (k.callback = l), o = Kr(n, k, y), o !== null && (zn(o, n, y, d), Ol(o, n, y));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var l = Ut(), d = Jr(n), y = yr(l, d);
    y.tag = 2, o != null && (y.callback = o), o = Kr(n, y, d), o !== null && (zn(o, n, d, l), Ol(o, n, d));
  } };
  function v0(n, o, l, d, y, k, j) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, k, j) : o.prototype && o.prototype.isPureReactComponent ? !Vs(l, d) || !Vs(y, k) : !0;
  }
  function x0(n, o, l) {
    var d = !1, y = Yr, k = o.contextType;
    return typeof k == "object" && k !== null ? k = wn(k) : (y = Kt(o) ? Ro : Lt.current, d = o.contextTypes, k = (d = d != null) ? ji(n, y) : Yr), o = new o(l, k), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Ul, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = y, n.__reactInternalMemoizedMaskedChildContext = k), o;
  }
  function w0(n, o, l, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(l, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(l, d), o.state !== n && Ul.enqueueReplaceState(o, o.state, null);
  }
  function hf(n, o, l, d) {
    var y = n.stateNode;
    y.props = l, y.state = n.memoizedState, y.refs = {}, Jd(n);
    var k = o.contextType;
    typeof k == "object" && k !== null ? y.context = wn(k) : (k = Kt(o) ? Ro : Lt.current, y.context = ji(n, k)), y.state = n.memoizedState, k = o.getDerivedStateFromProps, typeof k == "function" && (pf(n, o, k, l), y.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof y.getSnapshotBeforeUpdate == "function" || typeof y.UNSAFE_componentWillMount != "function" && typeof y.componentWillMount != "function" || (o = y.state, typeof y.componentWillMount == "function" && y.componentWillMount(), typeof y.UNSAFE_componentWillMount == "function" && y.UNSAFE_componentWillMount(), o !== y.state && Ul.enqueueReplaceState(y, y.state, null), Ll(n, l, y, d), y.state = n.memoizedState), typeof y.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function $i(n, o) {
    try {
      var l = "", d = o;
      do
        l += ee(d), d = d.return;
      while (d);
      var y = l;
    } catch (k) {
      y = `
Error generating stack: ` + k.message + `
` + k.stack;
    }
    return { value: n, source: o, stack: y, digest: null };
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
  var PC = typeof WeakMap == "function" ? WeakMap : Map;
  function b0(n, o, l) {
    l = yr(-1, l), l.tag = 3, l.payload = { element: null };
    var d = o.value;
    return l.callback = function() {
      Zl || (Zl = !0, jf = d), gf(n, o);
    }, l;
  }
  function k0(n, o, l) {
    l = yr(-1, l), l.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var y = o.value;
      l.payload = function() {
        return d(y);
      }, l.callback = function() {
        gf(n, o);
      };
    }
    var k = n.stateNode;
    return k !== null && typeof k.componentDidCatch == "function" && (l.callback = function() {
      gf(n, o), typeof d != "function" && (Qr === null ? Qr = /* @__PURE__ */ new Set([this]) : Qr.add(this));
      var j = o.stack;
      this.componentDidCatch(o.value, { componentStack: j !== null ? j : "" });
    }), l;
  }
  function _0(n, o, l) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new PC();
      var y = /* @__PURE__ */ new Set();
      d.set(o, y);
    } else y = d.get(o), y === void 0 && (y = /* @__PURE__ */ new Set(), d.set(o, y));
    y.has(l) || (y.add(l), n = BC.bind(null, n, o, l), o.then(n, n));
  }
  function S0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function C0(n, o, l, d, y) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (o = yr(-1, 1), o.tag = 2, Kr(l, o, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = y, n);
  }
  var RC = M.ReactCurrentOwner, qt = !1;
  function Wt(n, o, l, d) {
    o.child = n === null ? Ug(o, null, l, d) : Ai(o, n.child, l, d);
  }
  function E0(n, o, l, d, y) {
    l = l.render;
    var k = o.ref;
    return Oi(o, y), d = af(n, o, l, d, k, y), l = lf(), n !== null && !qt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~y, vr(n, o, y)) : (tt && l && Bd(o), o.flags |= 1, Wt(n, o, d, y), o.child);
  }
  function M0(n, o, l, d, y) {
    if (n === null) {
      var k = l.type;
      return typeof k == "function" && !Lf(k) && k.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (o.tag = 15, o.type = k, N0(n, o, k, d, y)) : (n = oc(l.type, null, d, o, o.mode, y), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (k = n.child, (n.lanes & y) === 0) {
      var j = k.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Vs, l(j, d) && n.ref === o.ref) return vr(n, o, y);
    }
    return o.flags |= 1, n = to(k, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function N0(n, o, l, d, y) {
    if (n !== null) {
      var k = n.memoizedProps;
      if (Vs(k, d) && n.ref === o.ref) if (qt = !1, o.pendingProps = d = k, (n.lanes & y) !== 0) (n.flags & 131072) !== 0 && (qt = !0);
      else return o.lanes = n.lanes, vr(n, o, y);
    }
    return yf(n, o, l, d, y);
  }
  function P0(n, o, l) {
    var d = o.pendingProps, y = d.children, k = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, Ke(Hi, ln), ln |= l;
    else {
      if ((l & 1073741824) === 0) return n = k !== null ? k.baseLanes | l : l, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, Ke(Hi, ln), ln |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = k !== null ? k.baseLanes : l, Ke(Hi, ln), ln |= d;
    }
    else k !== null ? (d = k.baseLanes | l, o.memoizedState = null) : d = l, Ke(Hi, ln), ln |= d;
    return Wt(n, o, y, l), o.child;
  }
  function R0(n, o) {
    var l = o.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (o.flags |= 512, o.flags |= 2097152);
  }
  function yf(n, o, l, d, y) {
    var k = Kt(l) ? Ro : Lt.current;
    return k = ji(o, k), Oi(o, y), l = af(n, o, l, d, k, y), d = lf(), n !== null && !qt ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~y, vr(n, o, y)) : (tt && d && Bd(o), o.flags |= 1, Wt(n, o, l, y), o.child);
  }
  function j0(n, o, l, d, y) {
    if (Kt(l)) {
      var k = !0;
      Pl(o);
    } else k = !1;
    if (Oi(o, y), o.stateNode === null) Gl(n, o), x0(o, l, d), hf(o, l, d, y), d = !0;
    else if (n === null) {
      var j = o.stateNode, W = o.memoizedProps;
      j.props = W;
      var Y = j.context, ie = l.contextType;
      typeof ie == "object" && ie !== null ? ie = wn(ie) : (ie = Kt(l) ? Ro : Lt.current, ie = ji(o, ie));
      var de = l.getDerivedStateFromProps, he = typeof de == "function" || typeof j.getSnapshotBeforeUpdate == "function";
      he || typeof j.UNSAFE_componentWillReceiveProps != "function" && typeof j.componentWillReceiveProps != "function" || (W !== d || Y !== ie) && w0(o, j, d, ie), Xr = !1;
      var ue = o.memoizedState;
      j.state = ue, Ll(o, d, j, y), Y = o.memoizedState, W !== d || ue !== Y || Xt.current || Xr ? (typeof de == "function" && (pf(o, l, de, d), Y = o.memoizedState), (W = Xr || v0(o, l, W, d, ue, Y, ie)) ? (he || typeof j.UNSAFE_componentWillMount != "function" && typeof j.componentWillMount != "function" || (typeof j.componentWillMount == "function" && j.componentWillMount(), typeof j.UNSAFE_componentWillMount == "function" && j.UNSAFE_componentWillMount()), typeof j.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof j.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = Y), j.props = d, j.state = Y, j.context = ie, d = W) : (typeof j.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      j = o.stateNode, Gg(n, o), W = o.memoizedProps, ie = o.type === o.elementType ? W : Tn(o.type, W), j.props = ie, he = o.pendingProps, ue = j.context, Y = l.contextType, typeof Y == "object" && Y !== null ? Y = wn(Y) : (Y = Kt(l) ? Ro : Lt.current, Y = ji(o, Y));
      var we = l.getDerivedStateFromProps;
      (de = typeof we == "function" || typeof j.getSnapshotBeforeUpdate == "function") || typeof j.UNSAFE_componentWillReceiveProps != "function" && typeof j.componentWillReceiveProps != "function" || (W !== he || ue !== Y) && w0(o, j, d, Y), Xr = !1, ue = o.memoizedState, j.state = ue, Ll(o, d, j, y);
      var Se = o.memoizedState;
      W !== he || ue !== Se || Xt.current || Xr ? (typeof we == "function" && (pf(o, l, we, d), Se = o.memoizedState), (ie = Xr || v0(o, l, ie, d, ue, Se, Y) || !1) ? (de || typeof j.UNSAFE_componentWillUpdate != "function" && typeof j.componentWillUpdate != "function" || (typeof j.componentWillUpdate == "function" && j.componentWillUpdate(d, Se, Y), typeof j.UNSAFE_componentWillUpdate == "function" && j.UNSAFE_componentWillUpdate(d, Se, Y)), typeof j.componentDidUpdate == "function" && (o.flags |= 4), typeof j.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof j.componentDidUpdate != "function" || W === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof j.getSnapshotBeforeUpdate != "function" || W === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Se), j.props = d, j.state = Se, j.context = Y, d = ie) : (typeof j.componentDidUpdate != "function" || W === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof j.getSnapshotBeforeUpdate != "function" || W === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return vf(n, o, l, d, k, y);
  }
  function vf(n, o, l, d, y, k) {
    R0(n, o);
    var j = (o.flags & 128) !== 0;
    if (!d && !j) return y && zg(o, l, !1), vr(n, o, k);
    d = o.stateNode, RC.current = o;
    var W = j && typeof l.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && j ? (o.child = Ai(o, n.child, null, k), o.child = Ai(o, null, W, k)) : Wt(n, o, W, k), o.memoizedState = d.state, y && zg(o, l, !0), o.child;
  }
  function I0(n) {
    var o = n.stateNode;
    o.pendingContext ? Dg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && Dg(n, o.context, !1), ef(n, o.containerInfo);
  }
  function T0(n, o, l, d, y) {
    return Di(), Gd(y), o.flags |= 256, Wt(n, o, l, d), o.child;
  }
  var xf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function wf(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function D0(n, o, l) {
    var d = o.pendingProps, y = rt.current, k = !1, j = (o.flags & 128) !== 0, W;
    if ((W = j) || (W = n !== null && n.memoizedState === null ? !1 : (y & 2) !== 0), W ? (k = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (y |= 1), Ke(rt, y & 1), n === null)
      return Yd(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (j = d.children, n = d.fallback, k ? (d = o.mode, k = o.child, j = { mode: "hidden", children: j }, (d & 1) === 0 && k !== null ? (k.childLanes = 0, k.pendingProps = j) : k = ic(j, d, 0, null), n = Fo(n, d, l, null), k.return = o, n.return = o, k.sibling = n, o.child = k, o.child.memoizedState = wf(l), o.memoizedState = xf, n) : bf(o, j));
    if (y = n.memoizedState, y !== null && (W = y.dehydrated, W !== null)) return jC(n, o, j, d, W, y, l);
    if (k) {
      k = d.fallback, j = o.mode, y = n.child, W = y.sibling;
      var Y = { mode: "hidden", children: d.children };
      return (j & 1) === 0 && o.child !== y ? (d = o.child, d.childLanes = 0, d.pendingProps = Y, o.deletions = null) : (d = to(y, Y), d.subtreeFlags = y.subtreeFlags & 14680064), W !== null ? k = to(W, k) : (k = Fo(k, j, l, null), k.flags |= 2), k.return = o, d.return = o, d.sibling = k, o.child = d, d = k, k = o.child, j = n.child.memoizedState, j = j === null ? wf(l) : { baseLanes: j.baseLanes | l, cachePool: null, transitions: j.transitions }, k.memoizedState = j, k.childLanes = n.childLanes & ~l, o.memoizedState = xf, d;
    }
    return k = n.child, n = k.sibling, d = to(k, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = l), d.return = o, d.sibling = null, n !== null && (l = o.deletions, l === null ? (o.deletions = [n], o.flags |= 16) : l.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function bf(n, o) {
    return o = ic({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function Yl(n, o, l, d) {
    return d !== null && Gd(d), Ai(o, n.child, null, l), n = bf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function jC(n, o, l, d, y, k, j) {
    if (l)
      return o.flags & 256 ? (o.flags &= -257, d = mf(Error(r(422))), Yl(n, o, j, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (k = d.fallback, y = o.mode, d = ic({ mode: "visible", children: d.children }, y, 0, null), k = Fo(k, y, j, null), k.flags |= 2, d.return = o, k.return = o, d.sibling = k, o.child = d, (o.mode & 1) !== 0 && Ai(o, n.child, null, j), o.child.memoizedState = wf(j), o.memoizedState = xf, k);
    if ((o.mode & 1) === 0) return Yl(n, o, j, null);
    if (y.data === "$!") {
      if (d = y.nextSibling && y.nextSibling.dataset, d) var W = d.dgst;
      return d = W, k = Error(r(419)), d = mf(k, d, void 0), Yl(n, o, j, d);
    }
    if (W = (j & n.childLanes) !== 0, qt || W) {
      if (d = Et, d !== null) {
        switch (j & -j) {
          case 4:
            y = 2;
            break;
          case 16:
            y = 8;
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
            y = 32;
            break;
          case 536870912:
            y = 268435456;
            break;
          default:
            y = 0;
        }
        y = (y & (d.suspendedLanes | j)) !== 0 ? 0 : y, y !== 0 && y !== k.retryLane && (k.retryLane = y, gr(n, y), zn(d, n, y, -1));
      }
      return Of(), d = mf(Error(r(421))), Yl(n, o, j, d);
    }
    return y.data === "$?" ? (o.flags |= 128, o.child = n.child, o = WC.bind(null, n), y._reactRetry = o, null) : (n = k.treeContext, an = Wr(y.nextSibling), sn = o, tt = !0, In = null, n !== null && (vn[xn++] = hr, vn[xn++] = mr, vn[xn++] = jo, hr = n.id, mr = n.overflow, jo = o), o = bf(o, d.children), o.flags |= 4096, o);
  }
  function A0(n, o, l) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), Qd(n.return, o, l);
  }
  function kf(n, o, l, d, y) {
    var k = n.memoizedState;
    k === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: l, tailMode: y } : (k.isBackwards = o, k.rendering = null, k.renderingStartTime = 0, k.last = d, k.tail = l, k.tailMode = y);
  }
  function z0(n, o, l) {
    var d = o.pendingProps, y = d.revealOrder, k = d.tail;
    if (Wt(n, o, d.children, l), d = rt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && A0(n, l, o);
        else if (n.tag === 19) A0(n, l, o);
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
    else switch (y) {
      case "forwards":
        for (l = o.child, y = null; l !== null; ) n = l.alternate, n !== null && $l(n) === null && (y = l), l = l.sibling;
        l = y, l === null ? (y = o.child, o.child = null) : (y = l.sibling, l.sibling = null), kf(o, !1, y, l, k);
        break;
      case "backwards":
        for (l = null, y = o.child, o.child = null; y !== null; ) {
          if (n = y.alternate, n !== null && $l(n) === null) {
            o.child = y;
            break;
          }
          n = y.sibling, y.sibling = l, l = y, y = n;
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
  function vr(n, o, l) {
    if (n !== null && (o.dependencies = n.dependencies), zo |= o.lanes, (l & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, l = to(n, n.pendingProps), o.child = l, l.return = o; n.sibling !== null; ) n = n.sibling, l = l.sibling = to(n, n.pendingProps), l.return = o;
      l.sibling = null;
    }
    return o.child;
  }
  function IC(n, o, l) {
    switch (o.tag) {
      case 3:
        I0(o), Di();
        break;
      case 5:
        qg(o);
        break;
      case 1:
        Kt(o.type) && Pl(o);
        break;
      case 4:
        ef(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, y = o.memoizedProps.value;
        Ke(Al, d._currentValue), d._currentValue = y;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (Ke(rt, rt.current & 1), o.flags |= 128, null) : (l & o.child.childLanes) !== 0 ? D0(n, o, l) : (Ke(rt, rt.current & 1), n = vr(n, o, l), n !== null ? n.sibling : null);
        Ke(rt, rt.current & 1);
        break;
      case 19:
        if (d = (l & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return z0(n, o, l);
          o.flags |= 128;
        }
        if (y = o.memoizedState, y !== null && (y.rendering = null, y.tail = null, y.lastEffect = null), Ke(rt, rt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, P0(n, o, l);
    }
    return vr(n, o, l);
  }
  var O0, _f, L0, $0;
  O0 = function(n, o) {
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
  }, L0 = function(n, o, l, d) {
    var y = n.memoizedProps;
    if (y !== d) {
      n = o.stateNode, Do(qn.current);
      var k = null;
      switch (l) {
        case "input":
          y = fe(n, y), d = fe(n, d), k = [];
          break;
        case "select":
          y = D({}, y, { value: void 0 }), d = D({}, d, { value: void 0 }), k = [];
          break;
        case "textarea":
          y = Tt(n, y), d = Tt(n, d), k = [];
          break;
        default:
          typeof y.onClick != "function" && typeof d.onClick == "function" && (n.onclick = El);
      }
      Ae(l, d);
      var j;
      l = null;
      for (ie in y) if (!d.hasOwnProperty(ie) && y.hasOwnProperty(ie) && y[ie] != null) if (ie === "style") {
        var W = y[ie];
        for (j in W) W.hasOwnProperty(j) && (l || (l = {}), l[j] = "");
      } else ie !== "dangerouslySetInnerHTML" && ie !== "children" && ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && ie !== "autoFocus" && (s.hasOwnProperty(ie) ? k || (k = []) : (k = k || []).push(ie, null));
      for (ie in d) {
        var Y = d[ie];
        if (W = y != null ? y[ie] : void 0, d.hasOwnProperty(ie) && Y !== W && (Y != null || W != null)) if (ie === "style") if (W) {
          for (j in W) !W.hasOwnProperty(j) || Y && Y.hasOwnProperty(j) || (l || (l = {}), l[j] = "");
          for (j in Y) Y.hasOwnProperty(j) && W[j] !== Y[j] && (l || (l = {}), l[j] = Y[j]);
        } else l || (k || (k = []), k.push(
          ie,
          l
        )), l = Y;
        else ie === "dangerouslySetInnerHTML" ? (Y = Y ? Y.__html : void 0, W = W ? W.__html : void 0, Y != null && W !== Y && (k = k || []).push(ie, Y)) : ie === "children" ? typeof Y != "string" && typeof Y != "number" || (k = k || []).push(ie, "" + Y) : ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && (s.hasOwnProperty(ie) ? (Y != null && ie === "onScroll" && Qe("scroll", n), k || W === Y || (k = [])) : (k = k || []).push(ie, Y));
      }
      l && (k = k || []).push("style", l);
      var ie = k;
      (o.updateQueue = ie) && (o.flags |= 4);
    }
  }, $0 = function(n, o, l, d) {
    l !== d && (o.flags |= 4);
  };
  function ra(n, o) {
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
    if (o) for (var y = n.child; y !== null; ) l |= y.lanes | y.childLanes, d |= y.subtreeFlags & 14680064, d |= y.flags & 14680064, y.return = n, y = y.sibling;
    else for (y = n.child; y !== null; ) l |= y.lanes | y.childLanes, d |= y.subtreeFlags, d |= y.flags, y.return = n, y = y.sibling;
    return n.subtreeFlags |= d, n.childLanes = l, o;
  }
  function TC(n, o, l) {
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
        return Kt(o.type) && Nl(), Ft(o), null;
      case 3:
        return d = o.stateNode, Li(), Ze(Xt), Ze(Lt), rf(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Tl(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, In !== null && (Df(In), In = null))), _f(n, o), Ft(o), null;
      case 5:
        tf(o);
        var y = Do(Zs.current);
        if (l = o.type, n !== null && o.stateNode != null) L0(n, o, l, d, y), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return Ft(o), null;
          }
          if (n = Do(qn.current), Tl(o)) {
            d = o.stateNode, l = o.type;
            var k = o.memoizedProps;
            switch (d[Kn] = o, d[Gs] = k, n = (o.mode & 1) !== 0, l) {
              case "dialog":
                Qe("cancel", d), Qe("close", d);
                break;
              case "iframe":
              case "object":
              case "embed":
                Qe("load", d);
                break;
              case "video":
              case "audio":
                for (y = 0; y < Ws.length; y++) Qe(Ws[y], d);
                break;
              case "source":
                Qe("error", d);
                break;
              case "img":
              case "image":
              case "link":
                Qe(
                  "error",
                  d
                ), Qe("load", d);
                break;
              case "details":
                Qe("toggle", d);
                break;
              case "input":
                xe(d, k), Qe("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!k.multiple }, Qe("invalid", d);
                break;
              case "textarea":
                hn(d, k), Qe("invalid", d);
            }
            Ae(l, k), y = null;
            for (var j in k) if (k.hasOwnProperty(j)) {
              var W = k[j];
              j === "children" ? typeof W == "string" ? d.textContent !== W && (k.suppressHydrationWarning !== !0 && Cl(d.textContent, W, n), y = ["children", W]) : typeof W == "number" && d.textContent !== "" + W && (k.suppressHydrationWarning !== !0 && Cl(
                d.textContent,
                W,
                n
              ), y = ["children", "" + W]) : s.hasOwnProperty(j) && W != null && j === "onScroll" && Qe("scroll", d);
            }
            switch (l) {
              case "input":
                pe(d), et(d, k, !0);
                break;
              case "textarea":
                pe(d), _t(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof k.onClick == "function" && (d.onclick = El);
            }
            d = y, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            j = y.nodeType === 9 ? y : y.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = Gt(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = j.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = j.createElement(l, { is: d.is }) : (n = j.createElement(l), l === "select" && (j = n, d.multiple ? j.multiple = !0 : d.size && (j.size = d.size))) : n = j.createElementNS(n, l), n[Kn] = o, n[Gs] = d, O0(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (j = Le(l, d), l) {
                case "dialog":
                  Qe("cancel", n), Qe("close", n), y = d;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Qe("load", n), y = d;
                  break;
                case "video":
                case "audio":
                  for (y = 0; y < Ws.length; y++) Qe(Ws[y], n);
                  y = d;
                  break;
                case "source":
                  Qe("error", n), y = d;
                  break;
                case "img":
                case "image":
                case "link":
                  Qe(
                    "error",
                    n
                  ), Qe("load", n), y = d;
                  break;
                case "details":
                  Qe("toggle", n), y = d;
                  break;
                case "input":
                  xe(n, d), y = fe(n, d), Qe("invalid", n);
                  break;
                case "option":
                  y = d;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!d.multiple }, y = D({}, d, { value: void 0 }), Qe("invalid", n);
                  break;
                case "textarea":
                  hn(n, d), y = Tt(n, d), Qe("invalid", n);
                  break;
                default:
                  y = d;
              }
              Ae(l, y), W = y;
              for (k in W) if (W.hasOwnProperty(k)) {
                var Y = W[k];
                k === "style" ? ve(n, Y) : k === "dangerouslySetInnerHTML" ? (Y = Y ? Y.__html : void 0, Y != null && gn(n, Y)) : k === "children" ? typeof Y == "string" ? (l !== "textarea" || Y !== "") && yn(n, Y) : typeof Y == "number" && yn(n, "" + Y) : k !== "suppressContentEditableWarning" && k !== "suppressHydrationWarning" && k !== "autoFocus" && (s.hasOwnProperty(k) ? Y != null && k === "onScroll" && Qe("scroll", n) : Y != null && E(n, k, Y, j));
              }
              switch (l) {
                case "input":
                  pe(n), et(n, d, !1);
                  break;
                case "textarea":
                  pe(n), _t(n);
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
                  typeof y.onClick == "function" && (n.onclick = El);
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
        if (n && o.stateNode != null) $0(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (l = Do(Zs.current), Do(qn.current), Tl(o)) {
            if (d = o.stateNode, l = o.memoizedProps, d[Kn] = o, (k = d.nodeValue !== l) && (n = sn, n !== null)) switch (n.tag) {
              case 3:
                Cl(d.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && Cl(d.nodeValue, l, (n.mode & 1) !== 0);
            }
            k && (o.flags |= 4);
          } else d = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(d), d[Kn] = o, o.stateNode = d;
        }
        return Ft(o), null;
      case 13:
        if (Ze(rt), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (tt && an !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) Vg(), Di(), o.flags |= 98560, k = !1;
          else if (k = Tl(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!k) throw Error(r(318));
              if (k = o.memoizedState, k = k !== null ? k.dehydrated : null, !k) throw Error(r(317));
              k[Kn] = o;
            } else Di(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            Ft(o), k = !1;
          } else In !== null && (Df(In), In = null), k = !0;
          if (!k) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = l, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (rt.current & 1) !== 0 ? gt === 0 && (gt = 3) : Of())), o.updateQueue !== null && (o.flags |= 4), Ft(o), null);
      case 4:
        return Li(), _f(n, o), n === null && Us(o.stateNode.containerInfo), Ft(o), null;
      case 10:
        return qd(o.type._context), Ft(o), null;
      case 17:
        return Kt(o.type) && Nl(), Ft(o), null;
      case 19:
        if (Ze(rt), k = o.memoizedState, k === null) return Ft(o), null;
        if (d = (o.flags & 128) !== 0, j = k.rendering, j === null) if (d) ra(k, !1);
        else {
          if (gt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (j = $l(n), j !== null) {
              for (o.flags |= 128, ra(k, !1), d = j.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = l, l = o.child; l !== null; ) k = l, n = d, k.flags &= 14680066, j = k.alternate, j === null ? (k.childLanes = 0, k.lanes = n, k.child = null, k.subtreeFlags = 0, k.memoizedProps = null, k.memoizedState = null, k.updateQueue = null, k.dependencies = null, k.stateNode = null) : (k.childLanes = j.childLanes, k.lanes = j.lanes, k.child = j.child, k.subtreeFlags = 0, k.deletions = null, k.memoizedProps = j.memoizedProps, k.memoizedState = j.memoizedState, k.updateQueue = j.updateQueue, k.type = j.type, n = j.dependencies, k.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return Ke(rt, rt.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          k.tail !== null && nt() > Vi && (o.flags |= 128, d = !0, ra(k, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = $l(j), n !== null) {
            if (o.flags |= 128, d = !0, l = n.updateQueue, l !== null && (o.updateQueue = l, o.flags |= 4), ra(k, !0), k.tail === null && k.tailMode === "hidden" && !j.alternate && !tt) return Ft(o), null;
          } else 2 * nt() - k.renderingStartTime > Vi && l !== 1073741824 && (o.flags |= 128, d = !0, ra(k, !1), o.lanes = 4194304);
          k.isBackwards ? (j.sibling = o.child, o.child = j) : (l = k.last, l !== null ? l.sibling = j : o.child = j, k.last = j);
        }
        return k.tail !== null ? (o = k.tail, k.rendering = o, k.tail = o.sibling, k.renderingStartTime = nt(), o.sibling = null, l = rt.current, Ke(rt, d ? l & 1 | 2 : l & 1), o) : (Ft(o), null);
      case 22:
      case 23:
        return zf(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (ln & 1073741824) !== 0 && (Ft(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : Ft(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function DC(n, o) {
    switch (Wd(o), o.tag) {
      case 1:
        return Kt(o.type) && Nl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return Li(), Ze(Xt), Ze(Lt), rf(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return tf(o), null;
      case 13:
        if (Ze(rt), n = o.memoizedState, n !== null && n.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          Di();
        }
        return n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 19:
        return Ze(rt), null;
      case 4:
        return Li(), null;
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
  var Xl = !1, Ht = !1, AC = typeof WeakSet == "function" ? WeakSet : Set, ke = null;
  function Fi(n, o) {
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
  var F0 = !1;
  function zC(n, o) {
    if (Ad = hl, n = vg(), Md(n)) {
      if ("selectionStart" in n) var l = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        l = (l = n.ownerDocument) && l.defaultView || window;
        var d = l.getSelection && l.getSelection();
        if (d && d.rangeCount !== 0) {
          l = d.anchorNode;
          var y = d.anchorOffset, k = d.focusNode;
          d = d.focusOffset;
          try {
            l.nodeType, k.nodeType;
          } catch {
            l = null;
            break e;
          }
          var j = 0, W = -1, Y = -1, ie = 0, de = 0, he = n, ue = null;
          t: for (; ; ) {
            for (var we; he !== l || y !== 0 && he.nodeType !== 3 || (W = j + y), he !== k || d !== 0 && he.nodeType !== 3 || (Y = j + d), he.nodeType === 3 && (j += he.nodeValue.length), (we = he.firstChild) !== null; )
              ue = he, he = we;
            for (; ; ) {
              if (he === n) break t;
              if (ue === l && ++ie === y && (W = j), ue === k && ++de === d && (Y = j), (we = he.nextSibling) !== null) break;
              he = ue, ue = he.parentNode;
            }
            he = we;
          }
          l = W === -1 || Y === -1 ? null : { start: W, end: Y };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (zd = { focusedElem: n, selectionRange: l }, hl = !1, ke = o; ke !== null; ) if (o = ke, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, ke = n;
    else for (; ke !== null; ) {
      o = ke;
      try {
        var Se = o.alternate;
        if ((o.flags & 1024) !== 0) switch (o.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Se !== null) {
              var Ce = Se.memoizedProps, ct = Se.memoizedState, te = o.stateNode, q = te.getSnapshotBeforeUpdate(o.elementType === o.type ? Ce : Tn(o.type, Ce), ct);
              te.__reactInternalSnapshotBeforeUpdate = q;
            }
            break;
          case 3:
            var ne = o.stateNode.containerInfo;
            ne.nodeType === 1 ? ne.textContent = "" : ne.nodeType === 9 && ne.documentElement && ne.removeChild(ne.documentElement);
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
        n.return = o.return, ke = n;
        break;
      }
      ke = o.return;
    }
    return Se = F0, F0 = !1, Se;
  }
  function oa(n, o, l) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var y = d = d.next;
      do {
        if ((y.tag & n) === n) {
          var k = y.destroy;
          y.destroy = void 0, k !== void 0 && Sf(o, l, k);
        }
        y = y.next;
      } while (y !== d);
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
  function H0(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, H0(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[Kn], delete o[Gs], delete o[Fd], delete o[vC], delete o[xC])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function V0(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function B0(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || V0(n.return)) return null;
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
  function qr(n, o, l) {
    for (l = l.child; l !== null; ) W0(n, o, l), l = l.sibling;
  }
  function W0(n, o, l) {
    if (nn && typeof nn.onCommitFiberUnmount == "function") try {
      nn.onCommitFiberUnmount(vi, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        Ht || Fi(l, o);
      case 6:
        var d = Rt, y = Dn;
        Rt = null, qr(n, o, l), Rt = d, Dn = y, Rt !== null && (Dn ? (n = Rt, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : Rt.removeChild(l.stateNode));
        break;
      case 18:
        Rt !== null && (Dn ? (n = Rt, l = l.stateNode, n.nodeType === 8 ? $d(n.parentNode, l) : n.nodeType === 1 && $d(n, l), zs(n)) : $d(Rt, l.stateNode));
        break;
      case 4:
        d = Rt, y = Dn, Rt = l.stateNode.containerInfo, Dn = !0, qr(n, o, l), Rt = d, Dn = y;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ht && (d = l.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          y = d = d.next;
          do {
            var k = y, j = k.destroy;
            k = k.tag, j !== void 0 && ((k & 2) !== 0 || (k & 4) !== 0) && Sf(l, o, j), y = y.next;
          } while (y !== d);
        }
        qr(n, o, l);
        break;
      case 1:
        if (!Ht && (Fi(l, o), d = l.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = l.memoizedProps, d.state = l.memoizedState, d.componentWillUnmount();
        } catch (W) {
          st(l, o, W);
        }
        qr(n, o, l);
        break;
      case 21:
        qr(n, o, l);
        break;
      case 22:
        l.mode & 1 ? (Ht = (d = Ht) || l.memoizedState !== null, qr(n, o, l), Ht = d) : qr(n, o, l);
        break;
      default:
        qr(n, o, l);
    }
  }
  function U0(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new AC()), o.forEach(function(d) {
        var y = UC.bind(null, n, d);
        l.has(d) || (l.add(d), d.then(y, y));
      });
    }
  }
  function An(n, o) {
    var l = o.deletions;
    if (l !== null) for (var d = 0; d < l.length; d++) {
      var y = l[d];
      try {
        var k = n, j = o, W = j;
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
        W0(k, j, y), Rt = null, Dn = !1;
        var Y = y.alternate;
        Y !== null && (Y.return = null), y.return = null;
      } catch (ie) {
        st(y, o, ie);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) Y0(o, n), o = o.sibling;
  }
  function Y0(n, o) {
    var l = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (An(o, n), Zn(n), d & 4) {
          try {
            oa(3, n, n.return), Kl(3, n);
          } catch (Ce) {
            st(n, n.return, Ce);
          }
          try {
            oa(5, n, n.return);
          } catch (Ce) {
            st(n, n.return, Ce);
          }
        }
        break;
      case 1:
        An(o, n), Zn(n), d & 512 && l !== null && Fi(l, l.return);
        break;
      case 5:
        if (An(o, n), Zn(n), d & 512 && l !== null && Fi(l, l.return), n.flags & 32) {
          var y = n.stateNode;
          try {
            yn(y, "");
          } catch (Ce) {
            st(n, n.return, Ce);
          }
        }
        if (d & 4 && (y = n.stateNode, y != null)) {
          var k = n.memoizedProps, j = l !== null ? l.memoizedProps : k, W = n.type, Y = n.updateQueue;
          if (n.updateQueue = null, Y !== null) try {
            W === "input" && k.type === "radio" && k.name != null && Re(y, k), Le(W, j);
            var ie = Le(W, k);
            for (j = 0; j < Y.length; j += 2) {
              var de = Y[j], he = Y[j + 1];
              de === "style" ? ve(y, he) : de === "dangerouslySetInnerHTML" ? gn(y, he) : de === "children" ? yn(y, he) : E(y, de, he, ie);
            }
            switch (W) {
              case "input":
                je(y, k);
                break;
              case "textarea":
                mn(y, k);
                break;
              case "select":
                var ue = y._wrapperState.wasMultiple;
                y._wrapperState.wasMultiple = !!k.multiple;
                var we = k.value;
                we != null ? lt(y, !!k.multiple, we, !1) : ue !== !!k.multiple && (k.defaultValue != null ? lt(
                  y,
                  !!k.multiple,
                  k.defaultValue,
                  !0
                ) : lt(y, !!k.multiple, k.multiple ? [] : "", !1));
            }
            y[Gs] = k;
          } catch (Ce) {
            st(n, n.return, Ce);
          }
        }
        break;
      case 6:
        if (An(o, n), Zn(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          y = n.stateNode, k = n.memoizedProps;
          try {
            y.nodeValue = k;
          } catch (Ce) {
            st(n, n.return, Ce);
          }
        }
        break;
      case 3:
        if (An(o, n), Zn(n), d & 4 && l !== null && l.memoizedState.isDehydrated) try {
          zs(o.containerInfo);
        } catch (Ce) {
          st(n, n.return, Ce);
        }
        break;
      case 4:
        An(o, n), Zn(n);
        break;
      case 13:
        An(o, n), Zn(n), y = n.child, y.flags & 8192 && (k = y.memoizedState !== null, y.stateNode.isHidden = k, !k || y.alternate !== null && y.alternate.memoizedState !== null || (Rf = nt())), d & 4 && U0(n);
        break;
      case 22:
        if (de = l !== null && l.memoizedState !== null, n.mode & 1 ? (Ht = (ie = Ht) || de, An(o, n), Ht = ie) : An(o, n), Zn(n), d & 8192) {
          if (ie = n.memoizedState !== null, (n.stateNode.isHidden = ie) && !de && (n.mode & 1) !== 0) for (ke = n, de = n.child; de !== null; ) {
            for (he = ke = de; ke !== null; ) {
              switch (ue = ke, we = ue.child, ue.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  oa(4, ue, ue.return);
                  break;
                case 1:
                  Fi(ue, ue.return);
                  var Se = ue.stateNode;
                  if (typeof Se.componentWillUnmount == "function") {
                    d = ue, l = ue.return;
                    try {
                      o = d, Se.props = o.memoizedProps, Se.state = o.memoizedState, Se.componentWillUnmount();
                    } catch (Ce) {
                      st(d, l, Ce);
                    }
                  }
                  break;
                case 5:
                  Fi(ue, ue.return);
                  break;
                case 22:
                  if (ue.memoizedState !== null) {
                    K0(he);
                    continue;
                  }
              }
              we !== null ? (we.return = ue, ke = we) : K0(he);
            }
            de = de.sibling;
          }
          e: for (de = null, he = n; ; ) {
            if (he.tag === 5) {
              if (de === null) {
                de = he;
                try {
                  y = he.stateNode, ie ? (k = y.style, typeof k.setProperty == "function" ? k.setProperty("display", "none", "important") : k.display = "none") : (W = he.stateNode, Y = he.memoizedProps.style, j = Y != null && Y.hasOwnProperty("display") ? Y.display : null, W.style.display = le("display", j));
                } catch (Ce) {
                  st(n, n.return, Ce);
                }
              }
            } else if (he.tag === 6) {
              if (de === null) try {
                he.stateNode.nodeValue = ie ? "" : he.memoizedProps;
              } catch (Ce) {
                st(n, n.return, Ce);
              }
            } else if ((he.tag !== 22 && he.tag !== 23 || he.memoizedState === null || he === n) && he.child !== null) {
              he.child.return = he, he = he.child;
              continue;
            }
            if (he === n) break e;
            for (; he.sibling === null; ) {
              if (he.return === null || he.return === n) break e;
              de === he && (de = null), he = he.return;
            }
            de === he && (de = null), he.sibling.return = he.return, he = he.sibling;
          }
        }
        break;
      case 19:
        An(o, n), Zn(n), d & 4 && U0(n);
        break;
      case 21:
        break;
      default:
        An(
          o,
          n
        ), Zn(n);
    }
  }
  function Zn(n) {
    var o = n.flags;
    if (o & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (V0(l)) {
              var d = l;
              break e;
            }
            l = l.return;
          }
          throw Error(r(160));
        }
        switch (d.tag) {
          case 5:
            var y = d.stateNode;
            d.flags & 32 && (yn(y, ""), d.flags &= -33);
            var k = B0(n);
            Mf(n, k, y);
            break;
          case 3:
          case 4:
            var j = d.stateNode.containerInfo, W = B0(n);
            Ef(n, W, j);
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
  function OC(n, o, l) {
    ke = n, G0(n);
  }
  function G0(n, o, l) {
    for (var d = (n.mode & 1) !== 0; ke !== null; ) {
      var y = ke, k = y.child;
      if (y.tag === 22 && d) {
        var j = y.memoizedState !== null || Xl;
        if (!j) {
          var W = y.alternate, Y = W !== null && W.memoizedState !== null || Ht;
          W = Xl;
          var ie = Ht;
          if (Xl = j, (Ht = Y) && !ie) for (ke = y; ke !== null; ) j = ke, Y = j.child, j.tag === 22 && j.memoizedState !== null ? q0(y) : Y !== null ? (Y.return = j, ke = Y) : q0(y);
          for (; k !== null; ) ke = k, G0(k), k = k.sibling;
          ke = y, Xl = W, Ht = ie;
        }
        X0(n);
      } else (y.subtreeFlags & 8772) !== 0 && k !== null ? (k.return = y, ke = k) : X0(n);
    }
  }
  function X0(n) {
    for (; ke !== null; ) {
      var o = ke;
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
                var y = o.elementType === o.type ? l.memoizedProps : Tn(o.type, l.memoizedProps);
                d.componentDidUpdate(y, l.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var k = o.updateQueue;
              k !== null && Kg(o, k, d);
              break;
            case 3:
              var j = o.updateQueue;
              if (j !== null) {
                if (l = null, o.child !== null) switch (o.child.tag) {
                  case 5:
                    l = o.child.stateNode;
                    break;
                  case 1:
                    l = o.child.stateNode;
                }
                Kg(o, j, l);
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
                var ie = o.alternate;
                if (ie !== null) {
                  var de = ie.memoizedState;
                  if (de !== null) {
                    var he = de.dehydrated;
                    he !== null && zs(he);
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
        ke = null;
        break;
      }
      if (l = o.sibling, l !== null) {
        l.return = o.return, ke = l;
        break;
      }
      ke = o.return;
    }
  }
  function K0(n) {
    for (; ke !== null; ) {
      var o = ke;
      if (o === n) {
        ke = null;
        break;
      }
      var l = o.sibling;
      if (l !== null) {
        l.return = o.return, ke = l;
        break;
      }
      ke = o.return;
    }
  }
  function q0(n) {
    for (; ke !== null; ) {
      var o = ke;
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
              var y = o.return;
              try {
                d.componentDidMount();
              } catch (Y) {
                st(o, y, Y);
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
            var j = o.return;
            try {
              Cf(o);
            } catch (Y) {
              st(o, j, Y);
            }
        }
      } catch (Y) {
        st(o, o.return, Y);
      }
      if (o === n) {
        ke = null;
        break;
      }
      var W = o.sibling;
      if (W !== null) {
        W.return = o.return, ke = W;
        break;
      }
      ke = o.return;
    }
  }
  var LC = Math.ceil, ql = M.ReactCurrentDispatcher, Nf = M.ReactCurrentOwner, kn = M.ReactCurrentBatchConfig, Ve = 0, Et = null, ft = null, jt = 0, ln = 0, Hi = Ur(0), gt = 0, ia = null, zo = 0, Ql = 0, Pf = 0, sa = null, Qt = null, Rf = 0, Vi = 1 / 0, xr = null, Zl = !1, jf = null, Qr = null, Jl = !1, Zr = null, ec = 0, aa = 0, If = null, tc = -1, nc = 0;
  function Ut() {
    return (Ve & 6) !== 0 ? nt() : tc !== -1 ? tc : tc = nt();
  }
  function Jr(n) {
    return (n.mode & 1) === 0 ? 1 : (Ve & 2) !== 0 && jt !== 0 ? jt & -jt : bC.transition !== null ? (nc === 0 && (nc = dl()), nc) : (n = Ge, n !== 0 || (n = window.event, n = n === void 0 ? 16 : Zm(n.type)), n);
  }
  function zn(n, o, l, d) {
    if (50 < aa) throw aa = 0, If = null, Error(r(185));
    No(n, l, d), ((Ve & 2) === 0 || n !== Et) && (n === Et && ((Ve & 2) === 0 && (Ql |= l), gt === 4 && eo(n, jt)), Zt(n, d), l === 1 && Ve === 0 && (o.mode & 1) === 0 && (Vi = nt() + 500, Rl && Gr()));
  }
  function Zt(n, o) {
    var l = n.callbackNode;
    ul(n, o);
    var d = dr(n, n === Et ? jt : 0);
    if (d === 0) l !== null && sl(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (l != null && sl(l), o === 1) n.tag === 0 ? wC(Z0.bind(null, n)) : Og(Z0.bind(null, n)), gC(function() {
        (Ve & 6) === 0 && Gr();
      }), l = null;
      else {
        switch (Wm(d)) {
          case 1:
            l = Rs;
            break;
          case 4:
            l = ll;
            break;
          case 16:
            l = yi;
            break;
          case 536870912:
            l = cl;
            break;
          default:
            l = yi;
        }
        l = sy(l, Q0.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = l;
    }
  }
  function Q0(n, o) {
    if (tc = -1, nc = 0, (Ve & 6) !== 0) throw Error(r(327));
    var l = n.callbackNode;
    if (Bi() && n.callbackNode !== l) return null;
    var d = dr(n, n === Et ? jt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = rc(n, d);
    else {
      o = d;
      var y = Ve;
      Ve |= 2;
      var k = ey();
      (Et !== n || jt !== o) && (xr = null, Vi = nt() + 500, Lo(n, o));
      do
        try {
          HC();
          break;
        } catch (W) {
          J0(n, W);
        }
      while (!0);
      Kd(), ql.current = k, Ve = y, ft !== null ? o = 0 : (Et = null, jt = 0, o = gt);
    }
    if (o !== 0) {
      if (o === 2 && (y = js(n), y !== 0 && (d = y, o = Tf(n, y))), o === 1) throw l = ia, Lo(n, 0), eo(n, d), Zt(n, nt()), l;
      if (o === 6) eo(n, d);
      else {
        if (y = n.current.alternate, (d & 30) === 0 && !$C(y) && (o = rc(n, d), o === 2 && (k = js(n), k !== 0 && (d = k, o = Tf(n, k))), o === 1)) throw l = ia, Lo(n, 0), eo(n, d), Zt(n, nt()), l;
        switch (n.finishedWork = y, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            $o(n, Qt, xr);
            break;
          case 3:
            if (eo(n, d), (d & 130023424) === d && (o = Rf + 500 - nt(), 10 < o)) {
              if (dr(n, 0) !== 0) break;
              if (y = n.suspendedLanes, (y & d) !== d) {
                Ut(), n.pingedLanes |= n.suspendedLanes & y;
                break;
              }
              n.timeoutHandle = Ld($o.bind(null, n, Qt, xr), o);
              break;
            }
            $o(n, Qt, xr);
            break;
          case 4:
            if (eo(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, y = -1; 0 < d; ) {
              var j = 31 - rn(d);
              k = 1 << j, j = o[j], j > y && (y = j), d &= ~k;
            }
            if (d = y, d = nt() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * LC(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Ld($o.bind(null, n, Qt, xr), d);
              break;
            }
            $o(n, Qt, xr);
            break;
          case 5:
            $o(n, Qt, xr);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return Zt(n, nt()), n.callbackNode === l ? Q0.bind(null, n) : null;
  }
  function Tf(n, o) {
    var l = sa;
    return n.current.memoizedState.isDehydrated && (Lo(n, o).flags |= 256), n = rc(n, o), n !== 2 && (o = Qt, Qt = l, o !== null && Df(o)), n;
  }
  function Df(n) {
    Qt === null ? Qt = n : Qt.push.apply(Qt, n);
  }
  function $C(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var l = o.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var d = 0; d < l.length; d++) {
          var y = l[d], k = y.getSnapshot;
          y = y.value;
          try {
            if (!jn(k(), y)) return !1;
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
  function eo(n, o) {
    for (o &= ~Pf, o &= ~Ql, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var l = 31 - rn(o), d = 1 << l;
      n[l] = -1, o &= ~d;
    }
  }
  function Z0(n) {
    if ((Ve & 6) !== 0) throw Error(r(327));
    Bi();
    var o = dr(n, 0);
    if ((o & 1) === 0) return Zt(n, nt()), null;
    var l = rc(n, o);
    if (n.tag !== 0 && l === 2) {
      var d = js(n);
      d !== 0 && (o = d, l = Tf(n, d));
    }
    if (l === 1) throw l = ia, Lo(n, 0), eo(n, o), Zt(n, nt()), l;
    if (l === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, $o(n, Qt, xr), Zt(n, nt()), null;
  }
  function Af(n, o) {
    var l = Ve;
    Ve |= 1;
    try {
      return n(o);
    } finally {
      Ve = l, Ve === 0 && (Vi = nt() + 500, Rl && Gr());
    }
  }
  function Oo(n) {
    Zr !== null && Zr.tag === 0 && (Ve & 6) === 0 && Bi();
    var o = Ve;
    Ve |= 1;
    var l = kn.transition, d = Ge;
    try {
      if (kn.transition = null, Ge = 1, n) return n();
    } finally {
      Ge = d, kn.transition = l, Ve = o, (Ve & 6) === 0 && Gr();
    }
  }
  function zf() {
    ln = Hi.current, Ze(Hi);
  }
  function Lo(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, mC(l)), ft !== null) for (l = ft.return; l !== null; ) {
      var d = l;
      switch (Wd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && Nl();
          break;
        case 3:
          Li(), Ze(Xt), Ze(Lt), rf();
          break;
        case 5:
          tf(d);
          break;
        case 4:
          Li();
          break;
        case 13:
          Ze(rt);
          break;
        case 19:
          Ze(rt);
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
    if (Et = n, ft = n = to(n.current, null), jt = ln = o, gt = 0, ia = null, Pf = Ql = zo = 0, Qt = sa = null, To !== null) {
      for (o = 0; o < To.length; o++) if (l = To[o], d = l.interleaved, d !== null) {
        l.interleaved = null;
        var y = d.next, k = l.pending;
        if (k !== null) {
          var j = k.next;
          k.next = y, d.next = j;
        }
        l.pending = d;
      }
      To = null;
    }
    return n;
  }
  function J0(n, o) {
    do {
      var l = ft;
      try {
        if (Kd(), Fl.current = Wl, Hl) {
          for (var d = ot.memoizedState; d !== null; ) {
            var y = d.queue;
            y !== null && (y.pending = null), d = d.next;
          }
          Hl = !1;
        }
        if (Ao = 0, Ct = mt = ot = null, Js = !1, ea = 0, Nf.current = null, l === null || l.return === null) {
          gt = 1, ia = o, ft = null;
          break;
        }
        e: {
          var k = n, j = l.return, W = l, Y = o;
          if (o = jt, W.flags |= 32768, Y !== null && typeof Y == "object" && typeof Y.then == "function") {
            var ie = Y, de = W, he = de.tag;
            if ((de.mode & 1) === 0 && (he === 0 || he === 11 || he === 15)) {
              var ue = de.alternate;
              ue ? (de.updateQueue = ue.updateQueue, de.memoizedState = ue.memoizedState, de.lanes = ue.lanes) : (de.updateQueue = null, de.memoizedState = null);
            }
            var we = S0(j);
            if (we !== null) {
              we.flags &= -257, C0(we, j, W, k, o), we.mode & 1 && _0(k, ie, o), o = we, Y = ie;
              var Se = o.updateQueue;
              if (Se === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(Y), o.updateQueue = Ce;
              } else Se.add(Y);
              break e;
            } else {
              if ((o & 1) === 0) {
                _0(k, ie, o), Of();
                break e;
              }
              Y = Error(r(426));
            }
          } else if (tt && W.mode & 1) {
            var ct = S0(j);
            if (ct !== null) {
              (ct.flags & 65536) === 0 && (ct.flags |= 256), C0(ct, j, W, k, o), Gd($i(Y, W));
              break e;
            }
          }
          k = Y = $i(Y, W), gt !== 4 && (gt = 2), sa === null ? sa = [k] : sa.push(k), k = j;
          do {
            switch (k.tag) {
              case 3:
                k.flags |= 65536, o &= -o, k.lanes |= o;
                var te = b0(k, Y, o);
                Xg(k, te);
                break e;
              case 1:
                W = Y;
                var q = k.type, ne = k.stateNode;
                if ((k.flags & 128) === 0 && (typeof q.getDerivedStateFromError == "function" || ne !== null && typeof ne.componentDidCatch == "function" && (Qr === null || !Qr.has(ne)))) {
                  k.flags |= 65536, o &= -o, k.lanes |= o;
                  var ye = k0(k, W, o);
                  Xg(k, ye);
                  break e;
                }
            }
            k = k.return;
          } while (k !== null);
        }
        ny(l);
      } catch (Ee) {
        o = Ee, ft === l && l !== null && (ft = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ey() {
    var n = ql.current;
    return ql.current = Wl, n === null ? Wl : n;
  }
  function Of() {
    (gt === 0 || gt === 3 || gt === 2) && (gt = 4), Et === null || (zo & 268435455) === 0 && (Ql & 268435455) === 0 || eo(Et, jt);
  }
  function rc(n, o) {
    var l = Ve;
    Ve |= 2;
    var d = ey();
    (Et !== n || jt !== o) && (xr = null, Lo(n, o));
    do
      try {
        FC();
        break;
      } catch (y) {
        J0(n, y);
      }
    while (!0);
    if (Kd(), Ve = l, ql.current = d, ft !== null) throw Error(r(261));
    return Et = null, jt = 0, gt;
  }
  function FC() {
    for (; ft !== null; ) ty(ft);
  }
  function HC() {
    for (; ft !== null && !id(); ) ty(ft);
  }
  function ty(n) {
    var o = iy(n.alternate, n, ln);
    n.memoizedProps = n.pendingProps, o === null ? ny(n) : ft = o, Nf.current = null;
  }
  function ny(n) {
    var o = n;
    do {
      var l = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (l = TC(l, o, ln), l !== null) {
          ft = l;
          return;
        }
      } else {
        if (l = DC(l, o), l !== null) {
          l.flags &= 32767, ft = l;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          gt = 6, ft = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        ft = o;
        return;
      }
      ft = o = n;
    } while (o !== null);
    gt === 0 && (gt = 5);
  }
  function $o(n, o, l) {
    var d = Ge, y = kn.transition;
    try {
      kn.transition = null, Ge = 1, VC(n, o, l, d);
    } finally {
      kn.transition = y, Ge = d;
    }
    return null;
  }
  function VC(n, o, l, d) {
    do
      Bi();
    while (Zr !== null);
    if ((Ve & 6) !== 0) throw Error(r(327));
    l = n.finishedWork;
    var y = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var k = l.lanes | l.childLanes;
    if (pd(n, k), n === Et && (ft = Et = null, jt = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || Jl || (Jl = !0, sy(yi, function() {
      return Bi(), null;
    })), k = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || k) {
      k = kn.transition, kn.transition = null;
      var j = Ge;
      Ge = 1;
      var W = Ve;
      Ve |= 4, Nf.current = null, zC(n, l), Y0(l, n), lC(zd), hl = !!Ad, zd = Ad = null, n.current = l, OC(l), al(), Ve = W, Ge = j, kn.transition = k;
    } else n.current = l;
    if (Jl && (Jl = !1, Zr = n, ec = y), k = n.pendingLanes, k === 0 && (Qr = null), ld(l.stateNode), Zt(n, nt()), o !== null) for (d = n.onRecoverableError, l = 0; l < o.length; l++) y = o[l], d(y.value, { componentStack: y.stack, digest: y.digest });
    if (Zl) throw Zl = !1, n = jf, jf = null, n;
    return (ec & 1) !== 0 && n.tag !== 0 && Bi(), k = n.pendingLanes, (k & 1) !== 0 ? n === If ? aa++ : (aa = 0, If = n) : aa = 0, Gr(), null;
  }
  function Bi() {
    if (Zr !== null) {
      var n = Wm(ec), o = kn.transition, l = Ge;
      try {
        if (kn.transition = null, Ge = 16 > n ? 16 : n, Zr === null) var d = !1;
        else {
          if (n = Zr, Zr = null, ec = 0, (Ve & 6) !== 0) throw Error(r(331));
          var y = Ve;
          for (Ve |= 4, ke = n.current; ke !== null; ) {
            var k = ke, j = k.child;
            if ((ke.flags & 16) !== 0) {
              var W = k.deletions;
              if (W !== null) {
                for (var Y = 0; Y < W.length; Y++) {
                  var ie = W[Y];
                  for (ke = ie; ke !== null; ) {
                    var de = ke;
                    switch (de.tag) {
                      case 0:
                      case 11:
                      case 15:
                        oa(8, de, k);
                    }
                    var he = de.child;
                    if (he !== null) he.return = de, ke = he;
                    else for (; ke !== null; ) {
                      de = ke;
                      var ue = de.sibling, we = de.return;
                      if (H0(de), de === ie) {
                        ke = null;
                        break;
                      }
                      if (ue !== null) {
                        ue.return = we, ke = ue;
                        break;
                      }
                      ke = we;
                    }
                  }
                }
                var Se = k.alternate;
                if (Se !== null) {
                  var Ce = Se.child;
                  if (Ce !== null) {
                    Se.child = null;
                    do {
                      var ct = Ce.sibling;
                      Ce.sibling = null, Ce = ct;
                    } while (Ce !== null);
                  }
                }
                ke = k;
              }
            }
            if ((k.subtreeFlags & 2064) !== 0 && j !== null) j.return = k, ke = j;
            else e: for (; ke !== null; ) {
              if (k = ke, (k.flags & 2048) !== 0) switch (k.tag) {
                case 0:
                case 11:
                case 15:
                  oa(9, k, k.return);
              }
              var te = k.sibling;
              if (te !== null) {
                te.return = k.return, ke = te;
                break e;
              }
              ke = k.return;
            }
          }
          var q = n.current;
          for (ke = q; ke !== null; ) {
            j = ke;
            var ne = j.child;
            if ((j.subtreeFlags & 2064) !== 0 && ne !== null) ne.return = j, ke = ne;
            else e: for (j = q; ke !== null; ) {
              if (W = ke, (W.flags & 2048) !== 0) try {
                switch (W.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Kl(9, W);
                }
              } catch (Ee) {
                st(W, W.return, Ee);
              }
              if (W === j) {
                ke = null;
                break e;
              }
              var ye = W.sibling;
              if (ye !== null) {
                ye.return = W.return, ke = ye;
                break e;
              }
              ke = W.return;
            }
          }
          if (Ve = y, Gr(), nn && typeof nn.onPostCommitFiberRoot == "function") try {
            nn.onPostCommitFiberRoot(vi, n);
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
  function ry(n, o, l) {
    o = $i(l, o), o = b0(n, o, 1), n = Kr(n, o, 1), o = Ut(), n !== null && (No(n, 1, o), Zt(n, o));
  }
  function st(n, o, l) {
    if (n.tag === 3) ry(n, n, l);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        ry(o, n, l);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (Qr === null || !Qr.has(d))) {
          n = $i(l, n), n = k0(o, n, 1), o = Kr(o, n, 1), n = Ut(), o !== null && (No(o, 1, n), Zt(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function BC(n, o, l) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = Ut(), n.pingedLanes |= n.suspendedLanes & l, Et === n && (jt & l) === l && (gt === 4 || gt === 3 && (jt & 130023424) === jt && 500 > nt() - Rf ? Lo(n, 0) : Pf |= l), Zt(n, o);
  }
  function oy(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = wi, wi <<= 1, (wi & 130023424) === 0 && (wi = 4194304)));
    var l = Ut();
    n = gr(n, o), n !== null && (No(n, o, l), Zt(n, l));
  }
  function WC(n) {
    var o = n.memoizedState, l = 0;
    o !== null && (l = o.retryLane), oy(n, l);
  }
  function UC(n, o) {
    var l = 0;
    switch (n.tag) {
      case 13:
        var d = n.stateNode, y = n.memoizedState;
        y !== null && (l = y.retryLane);
        break;
      case 19:
        d = n.stateNode;
        break;
      default:
        throw Error(r(314));
    }
    d !== null && d.delete(o), oy(n, l);
  }
  var iy;
  iy = function(n, o, l) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || Xt.current) qt = !0;
    else {
      if ((n.lanes & l) === 0 && (o.flags & 128) === 0) return qt = !1, IC(n, o, l);
      qt = (n.flags & 131072) !== 0;
    }
    else qt = !1, tt && (o.flags & 1048576) !== 0 && Lg(o, Il, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        Gl(n, o), n = o.pendingProps;
        var y = ji(o, Lt.current);
        Oi(o, l), y = af(null, o, d, n, y, l);
        var k = lf();
        return o.flags |= 1, typeof y == "object" && y !== null && typeof y.render == "function" && y.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, Kt(d) ? (k = !0, Pl(o)) : k = !1, o.memoizedState = y.state !== null && y.state !== void 0 ? y.state : null, Jd(o), y.updater = Ul, o.stateNode = y, y._reactInternals = o, hf(o, d, n, l), o = vf(null, o, d, !0, k, l)) : (o.tag = 0, tt && k && Bd(o), Wt(null, o, y, l), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (Gl(n, o), n = o.pendingProps, y = d._init, d = y(d._payload), o.type = d, y = o.tag = GC(d), n = Tn(d, n), y) {
            case 0:
              o = yf(null, o, d, n, l);
              break e;
            case 1:
              o = j0(null, o, d, n, l);
              break e;
            case 11:
              o = E0(null, o, d, n, l);
              break e;
            case 14:
              o = M0(null, o, d, Tn(d.type, n), l);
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
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : Tn(d, y), yf(n, o, d, y, l);
      case 1:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : Tn(d, y), j0(n, o, d, y, l);
      case 3:
        e: {
          if (I0(o), n === null) throw Error(r(387));
          d = o.pendingProps, k = o.memoizedState, y = k.element, Gg(n, o), Ll(o, d, null, l);
          var j = o.memoizedState;
          if (d = j.element, k.isDehydrated) if (k = { element: d, isDehydrated: !1, cache: j.cache, pendingSuspenseBoundaries: j.pendingSuspenseBoundaries, transitions: j.transitions }, o.updateQueue.baseState = k, o.memoizedState = k, o.flags & 256) {
            y = $i(Error(r(423)), o), o = T0(n, o, d, l, y);
            break e;
          } else if (d !== y) {
            y = $i(Error(r(424)), o), o = T0(n, o, d, l, y);
            break e;
          } else for (an = Wr(o.stateNode.containerInfo.firstChild), sn = o, tt = !0, In = null, l = Ug(o, null, d, l), o.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (Di(), d === y) {
              o = vr(n, o, l);
              break e;
            }
            Wt(n, o, d, l);
          }
          o = o.child;
        }
        return o;
      case 5:
        return qg(o), n === null && Yd(o), d = o.type, y = o.pendingProps, k = n !== null ? n.memoizedProps : null, j = y.children, Od(d, y) ? j = null : k !== null && Od(d, k) && (o.flags |= 32), R0(n, o), Wt(n, o, j, l), o.child;
      case 6:
        return n === null && Yd(o), null;
      case 13:
        return D0(n, o, l);
      case 4:
        return ef(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = Ai(o, null, d, l) : Wt(n, o, d, l), o.child;
      case 11:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : Tn(d, y), E0(n, o, d, y, l);
      case 7:
        return Wt(n, o, o.pendingProps, l), o.child;
      case 8:
        return Wt(n, o, o.pendingProps.children, l), o.child;
      case 12:
        return Wt(n, o, o.pendingProps.children, l), o.child;
      case 10:
        e: {
          if (d = o.type._context, y = o.pendingProps, k = o.memoizedProps, j = y.value, Ke(Al, d._currentValue), d._currentValue = j, k !== null) if (jn(k.value, j)) {
            if (k.children === y.children && !Xt.current) {
              o = vr(n, o, l);
              break e;
            }
          } else for (k = o.child, k !== null && (k.return = o); k !== null; ) {
            var W = k.dependencies;
            if (W !== null) {
              j = k.child;
              for (var Y = W.firstContext; Y !== null; ) {
                if (Y.context === d) {
                  if (k.tag === 1) {
                    Y = yr(-1, l & -l), Y.tag = 2;
                    var ie = k.updateQueue;
                    if (ie !== null) {
                      ie = ie.shared;
                      var de = ie.pending;
                      de === null ? Y.next = Y : (Y.next = de.next, de.next = Y), ie.pending = Y;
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
            } else if (k.tag === 10) j = k.type === o.type ? null : k.child;
            else if (k.tag === 18) {
              if (j = k.return, j === null) throw Error(r(341));
              j.lanes |= l, W = j.alternate, W !== null && (W.lanes |= l), Qd(j, l, o), j = k.sibling;
            } else j = k.child;
            if (j !== null) j.return = k;
            else for (j = k; j !== null; ) {
              if (j === o) {
                j = null;
                break;
              }
              if (k = j.sibling, k !== null) {
                k.return = j.return, j = k;
                break;
              }
              j = j.return;
            }
            k = j;
          }
          Wt(n, o, y.children, l), o = o.child;
        }
        return o;
      case 9:
        return y = o.type, d = o.pendingProps.children, Oi(o, l), y = wn(y), d = d(y), o.flags |= 1, Wt(n, o, d, l), o.child;
      case 14:
        return d = o.type, y = Tn(d, o.pendingProps), y = Tn(d.type, y), M0(n, o, d, y, l);
      case 15:
        return N0(n, o, o.type, o.pendingProps, l);
      case 17:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : Tn(d, y), Gl(n, o), o.tag = 1, Kt(d) ? (n = !0, Pl(o)) : n = !1, Oi(o, l), x0(o, d, y), hf(o, d, y, l), vf(null, o, d, !0, n, l);
      case 19:
        return z0(n, o, l);
      case 22:
        return P0(n, o, l);
    }
    throw Error(r(156, o.tag));
  };
  function sy(n, o) {
    return il(n, o);
  }
  function YC(n, o, l, d) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function _n(n, o, l, d) {
    return new YC(n, o, l, d);
  }
  function Lf(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function GC(n) {
    if (typeof n == "function") return Lf(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === G) return 11;
      if (n === V) return 14;
    }
    return 2;
  }
  function to(n, o) {
    var l = n.alternate;
    return l === null ? (l = _n(n.tag, o, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = o, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, o = n.dependencies, l.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function oc(n, o, l, d, y, k) {
    var j = 2;
    if (d = n, typeof n == "function") Lf(n) && (j = 1);
    else if (typeof n == "string") j = 5;
    else e: switch (n) {
      case z:
        return Fo(l.children, y, k, o);
      case L:
        j = 8, y |= 8;
        break;
      case B:
        return n = _n(12, l, o, y | 2), n.elementType = B, n.lanes = k, n;
      case X:
        return n = _n(13, l, o, y), n.elementType = X, n.lanes = k, n;
      case P:
        return n = _n(19, l, o, y), n.elementType = P, n.lanes = k, n;
      case H:
        return ic(l, y, k, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case K:
            j = 10;
            break e;
          case U:
            j = 9;
            break e;
          case G:
            j = 11;
            break e;
          case V:
            j = 14;
            break e;
          case $:
            j = 16, d = null;
            break e;
        }
        throw Error(r(130, n == null ? n : typeof n, ""));
    }
    return o = _n(j, l, o, y), o.elementType = n, o.type = d, o.lanes = k, o;
  }
  function Fo(n, o, l, d) {
    return n = _n(7, n, d, o), n.lanes = l, n;
  }
  function ic(n, o, l, d) {
    return n = _n(22, n, d, o), n.elementType = H, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function $f(n, o, l) {
    return n = _n(6, n, null, o), n.lanes = l, n;
  }
  function Ff(n, o, l) {
    return o = _n(4, n.children !== null ? n.children : [], n.key, o), o.lanes = l, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function XC(n, o, l, d, y) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Mo(0), this.expirationTimes = Mo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Mo(0), this.identifierPrefix = d, this.onRecoverableError = y, this.mutableSourceEagerHydrationData = null;
  }
  function Hf(n, o, l, d, y, k, j, W, Y) {
    return n = new XC(n, o, l, W, Y), o === 1 ? (o = 1, k === !0 && (o |= 8)) : o = 0, k = _n(3, null, null, o), n.current = k, k.stateNode = n, k.memoizedState = { element: d, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Jd(k), n;
  }
  function KC(n, o, l) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: R, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: l };
  }
  function ay(n) {
    if (!n) return Yr;
    n = n._reactInternals;
    e: {
      if (Xn(n) !== n || n.tag !== 1) throw Error(r(170));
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
      if (Kt(l)) return Ag(n, l, o);
    }
    return o;
  }
  function ly(n, o, l, d, y, k, j, W, Y) {
    return n = Hf(l, d, !0, n, y, k, j, W, Y), n.context = ay(null), l = n.current, d = Ut(), y = Jr(l), k = yr(d, y), k.callback = o ?? null, Kr(l, k, y), n.current.lanes = y, No(n, y, d), Zt(n, d), n;
  }
  function sc(n, o, l, d) {
    var y = o.current, k = Ut(), j = Jr(y);
    return l = ay(l), o.context === null ? o.context = l : o.pendingContext = l, o = yr(k, j), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = Kr(y, o, j), n !== null && (zn(n, y, j, k), Ol(n, y, j)), j;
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
  function cy(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < o ? l : o;
    }
  }
  function Vf(n, o) {
    cy(n, o), (n = n.alternate) && cy(n, o);
  }
  function qC() {
    return null;
  }
  var uy = typeof reportError == "function" ? reportError : function(n) {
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
      Oo(function() {
        sc(null, n, null, null);
      }), o[fr] = null;
    }
  };
  function lc(n) {
    this._internalRoot = n;
  }
  lc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = Gm();
      n = { blockedOn: null, target: n, priority: o };
      for (var l = 0; l < Hr.length && o !== 0 && o < Hr[l].priority; l++) ;
      Hr.splice(l, 0, n), l === 0 && qm(n);
    }
  };
  function Wf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function cc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function dy() {
  }
  function QC(n, o, l, d, y) {
    if (y) {
      if (typeof d == "function") {
        var k = d;
        d = function() {
          var ie = ac(j);
          k.call(ie);
        };
      }
      var j = ly(o, d, n, 0, null, !1, !1, "", dy);
      return n._reactRootContainer = j, n[fr] = j.current, Us(n.nodeType === 8 ? n.parentNode : n), Oo(), j;
    }
    for (; y = n.lastChild; ) n.removeChild(y);
    if (typeof d == "function") {
      var W = d;
      d = function() {
        var ie = ac(Y);
        W.call(ie);
      };
    }
    var Y = Hf(n, 0, !1, null, null, !1, !1, "", dy);
    return n._reactRootContainer = Y, n[fr] = Y.current, Us(n.nodeType === 8 ? n.parentNode : n), Oo(function() {
      sc(o, Y, l, d);
    }), Y;
  }
  function uc(n, o, l, d, y) {
    var k = l._reactRootContainer;
    if (k) {
      var j = k;
      if (typeof y == "function") {
        var W = y;
        y = function() {
          var Y = ac(j);
          W.call(Y);
        };
      }
      sc(o, j, n, y);
    } else j = QC(l, o, n, y, d);
    return ac(j);
  }
  Um = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var l = Eo(o.pendingLanes);
          l !== 0 && (bi(o, l | 1), Zt(o, nt()), (Ve & 6) === 0 && (Vi = nt() + 500, Gr()));
        }
        break;
      case 13:
        Oo(function() {
          var d = gr(n, 1);
          if (d !== null) {
            var y = Ut();
            zn(d, n, 1, y);
          }
        }), Vf(n, 1);
    }
  }, hd = function(n) {
    if (n.tag === 13) {
      var o = gr(n, 134217728);
      if (o !== null) {
        var l = Ut();
        zn(o, n, 134217728, l);
      }
      Vf(n, 134217728);
    }
  }, Ym = function(n) {
    if (n.tag === 13) {
      var o = Jr(n), l = gr(n, o);
      if (l !== null) {
        var d = Ut();
        zn(l, n, o, d);
      }
      Vf(n, o);
    }
  }, Gm = function() {
    return Ge;
  }, Xm = function(n, o) {
    var l = Ge;
    try {
      return Ge = n, o();
    } finally {
      Ge = l;
    }
  }, tn = function(n, o, l) {
    switch (o) {
      case "input":
        if (je(n, l), o = l.name, l.type === "radio" && o != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < l.length; o++) {
            var d = l[o];
            if (d !== n && d.form === n.form) {
              var y = Ml(d);
              if (!y) throw Error(r(90));
              ge(d), je(d, y);
            }
          }
        }
        break;
      case "textarea":
        mn(n, l);
        break;
      case "select":
        o = l.value, o != null && lt(n, !!l.multiple, o, !1);
    }
  }, bo = Af, Ot = Oo;
  var ZC = { usingClientEntryPoint: !1, Events: [Xs, Pi, Ml, zt, Rn, Af] }, la = { findFiberByHostInstance: Po, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, JC = { bundleType: la.bundleType, version: la.version, rendererPackageName: la.rendererPackageName, rendererConfig: la.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: M.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = rl(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: la.findFiberByHostInstance || qC, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var dc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!dc.isDisabled && dc.supportsFiber) try {
      vi = dc.inject(JC), nn = dc;
    } catch {
    }
  }
  return Jt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ZC, Jt.createPortal = function(n, o) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Wf(o)) throw Error(r(200));
    return KC(n, o, null, l);
  }, Jt.createRoot = function(n, o) {
    if (!Wf(n)) throw Error(r(299));
    var l = !1, d = "", y = uy;
    return o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (y = o.onRecoverableError)), o = Hf(n, 1, !1, null, null, l, !1, d, y), n[fr] = o.current, Us(n.nodeType === 8 ? n.parentNode : n), new Bf(o);
  }, Jt.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = rl(o), n = n === null ? null : n.stateNode, n;
  }, Jt.flushSync = function(n) {
    return Oo(n);
  }, Jt.hydrate = function(n, o, l) {
    if (!cc(o)) throw Error(r(200));
    return uc(null, n, o, !0, l);
  }, Jt.hydrateRoot = function(n, o, l) {
    if (!Wf(n)) throw Error(r(405));
    var d = l != null && l.hydratedSources || null, y = !1, k = "", j = uy;
    if (l != null && (l.unstable_strictMode === !0 && (y = !0), l.identifierPrefix !== void 0 && (k = l.identifierPrefix), l.onRecoverableError !== void 0 && (j = l.onRecoverableError)), o = ly(o, null, n, 1, l ?? null, y, !1, k, j), n[fr] = o.current, Us(n), d) for (n = 0; n < d.length; n++) l = d[n], y = l._getVersion, y = y(l._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [l, y] : o.mutableSourceEagerHydrationData.push(
      l,
      y
    );
    return new lc(o);
  }, Jt.render = function(n, o, l) {
    if (!cc(o)) throw Error(r(200));
    return uc(null, n, o, !1, l);
  }, Jt.unmountComponentAtNode = function(n) {
    if (!cc(n)) throw Error(r(40));
    return n._reactRootContainer ? (Oo(function() {
      uc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[fr] = null;
      });
    }), !0) : !1;
  }, Jt.unstable_batchedUpdates = Af, Jt.unstable_renderSubtreeIntoContainer = function(n, o, l, d) {
    if (!cc(l)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return uc(n, o, l, !1, d);
  }, Jt.version = "18.3.1-next-f1338f8080-20240426", Jt;
}
var ky;
function Px() {
  if (ky) return Xf.exports;
  ky = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), Xf.exports = uE(), Xf.exports;
}
var _y;
function dE() {
  if (_y) return pc;
  _y = 1;
  var e = Px();
  return pc.createRoot = e.createRoot, pc.hydrateRoot = e.hydrateRoot, pc;
}
var fE = dE(), w = Oa();
const Rx = /* @__PURE__ */ Nx(w), li = /* @__PURE__ */ rE({
  __proto__: null,
  default: Rx
}, [w]), pE = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function hE(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: pE(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const mE = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, gE = (e) => {
  const t = mE(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Ap = (...e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of r.split(/\s+/))
        i && t.add(i);
  return [...t].join(" ");
}, Wi = {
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
function yE(e, t = {}) {
  var g, x;
  const r = t.attributeNames ?? {}, i = (b) => r[b] ?? b, s = e.size ?? e.width ?? Wi.width, a = e.size ?? e.height ?? Wi.height, c = ((g = e.aliases) == null ? void 0 : g.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...c], f = ((x = t.className) == null ? void 0 : x.split(" ").filter(Boolean)) ?? [], p = t.includeDefaultClasses === !1 ? Ap(...f) : Ap("lucide", ...u, ...f);
  let m = t.strokeWidth ?? Wi["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const b = Number(m) * Number(e.size ?? e.width ?? Wi.width) / Number(t.size ?? t.width ?? Wi.width);
    Number.isFinite(b) && (m = b);
  }
  return [
    "svg",
    {
      ...Object.entries(Wi).reduce((b, [_, S]) => (b[i(_)] = S, b), {}),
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
function vE(e, t = {}) {
  return yE(e, {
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
const xE = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, wE = w.createContext({}), bE = () => w.useContext(wE), kE = w.forwardRef(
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
    } = bE() ?? {}, E = !!f || xE(h), [M, A, R = []] = vE(m, {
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
        ...R.map(([z, L]) => w.createElement(z, L)),
        ...Array.isArray(f) ? f : [f]
      ]
    );
  }
);
function me(e, t = [], r = []) {
  const i = typeof e == "string" ? hE(e, t, r) : e, s = w.forwardRef(
    ({ className: a, ...c }, u) => w.createElement(kE, {
      ref: u,
      icon: i,
      className: a,
      ...c
    })
  );
  return i.name && (s.displayName = gE(i.name)), s;
}
const jx = {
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
jx.node;
const mu = me(jx), Ix = {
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
Ix.node;
const _E = me(Ix), Tx = {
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
Tx.node;
const SE = me(Tx), Dx = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
Dx.node;
const CE = me(Dx), Ax = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
Ax.node;
const EE = me(Ax), zx = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
zx.node;
const ME = me(zx), Ox = {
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
Ox.node;
const NE = me(Ox), Lx = {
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
Lx.node;
const PE = me(Lx), $x = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
$x.node;
const RE = me($x), Fx = {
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
Fx.node;
const jE = me(Fx), Hx = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
Hx.node;
const IE = me(Hx), Vx = {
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
Vx.node;
const TE = me(Vx), Bx = {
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
Bx.node;
const Ch = me(Bx), Wx = {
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
Wx.node;
const DE = me(Wx), Ux = {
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
Ux.node;
const AE = me(Ux), Yx = {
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
Yx.node;
const zE = me(Yx), Gx = {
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
Gx.node;
const OE = me(Gx), Xx = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
Xx.node;
const LE = me(Xx), Kx = {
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
Kx.node;
const $E = me(Kx), qx = {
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
qx.node;
const FE = me(qx), Qx = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
Qx.node;
const HE = me(Qx), Zx = {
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
Zx.node;
const VE = me(Zx), Jx = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Jx.node;
const ew = me(Jx), tw = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
tw.node;
const BE = me(tw), nw = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
nw.node;
const WE = me(nw), rw = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
rw.node;
const UE = me(rw), ow = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
ow.node;
const YE = me(ow), iw = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
iw.node;
const Eh = me(iw), sw = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
sw.node;
const GE = me(sw), aw = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
aw.node;
const Mh = me(aw), lw = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
lw.node;
const XE = me(lw), cw = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
cw.node;
const KE = me(cw), uw = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
uw.node;
const dw = me(uw), fw = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
fw.node;
const qE = me(fw), pw = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
pw.node;
const QE = me(pw), hw = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
hw.node;
const ZE = me(hw), mw = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
mw.node;
const JE = me(mw), gw = {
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
gw.node;
const eM = me(gw), yw = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
yw.node;
const tM = me(yw), vw = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
vw.node;
const nM = me(vw), xw = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
xw.node;
const Gc = me(xw), ww = {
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
ww.node;
const rM = me(ww), bw = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
bw.node;
const oM = me(bw), kw = {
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
kw.node;
const iM = me(kw), _w = {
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
_w.node;
const sM = me(_w), Sw = {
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
Sw.node;
const aM = me(Sw), Cw = {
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
Cw.node;
const lM = me(Cw), Ew = {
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
Ew.node;
const zp = me(Ew), Mw = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
Mw.node;
const cM = me(Mw), Nw = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
Nw.node;
const Pw = me(Nw), Rw = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Rw.node;
const jw = me(Rw), Iw = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
Iw.node;
const uM = me(Iw), Tw = {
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
Tw.node;
const Dw = me(Tw), Aw = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
Aw.node;
const dM = me(Aw), zw = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
zw.node;
const fM = me(zw), Ow = {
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
Ow.node;
const pM = me(Ow), Lw = {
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
Lw.node;
const hM = me(Lw), $w = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
$w.node;
const ci = me($w), Fw = {
  name: "power-off",
  size: 24,
  node: [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
Fw.node;
const mM = me(Fw), Hw = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
Hw.node;
const gM = me(Hw), Vw = {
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
Vw.node;
const yM = me(Vw), Bw = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
Bw.node;
const vM = me(Bw), Ww = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
Ww.node;
const xM = me(Ww), Uw = {
  name: "rotate-ccw-clock",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ],
  aliases: ["history"]
};
Uw.node;
const Yw = me(Uw), Gw = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
Gw.node;
const wM = me(Gw), Xw = {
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
Xw.node;
const bM = me(Xw), Kw = {
  name: "scaling",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]
};
Kw.node;
const kM = me(Kw), qw = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
qw.node;
const Nh = me(qw), Qw = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
Qw.node;
const _M = me(Qw), Zw = {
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
Zw.node;
const SM = me(Zw), Jw = {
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
Jw.node;
const e1 = me(Jw), t1 = {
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
t1.node;
const CM = me(t1), n1 = {
  name: "split",
  size: 24,
  node: [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]
};
n1.node;
const EM = me(n1), r1 = {
  name: "square-function",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ],
  aliases: ["function-square"]
};
r1.node;
const MM = me(r1), o1 = {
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
o1.node;
const NM = me(o1), i1 = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
i1.node;
const PM = me(i1), s1 = {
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
s1.node;
const RM = me(s1), a1 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
a1.node;
const jM = me(a1), l1 = {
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
l1.node;
const IM = me(l1), c1 = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
c1.node;
const TM = me(c1), u1 = {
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
u1.node;
const DM = me(u1), d1 = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
d1.node;
const AM = me(d1), f1 = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
f1.node;
const zM = me(f1), p1 = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
p1.node;
const Xc = me(p1), h1 = {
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
h1.node;
const OM = me(h1), m1 = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
m1.node;
const LM = me(m1), g1 = {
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
g1.node;
const y1 = me(g1), v1 = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
v1.node;
const $M = me(v1), x1 = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
x1.node;
const ba = me(x1), w1 = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
w1.node;
const FM = me(w1), b1 = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
b1.node;
const HM = me(b1), k1 = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
k1.node;
const Sy = me(k1), _1 = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
_1.node;
const VM = me(_1), S1 = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
S1.node;
const C1 = me(S1), E1 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
E1.node;
const mo = me(E1), M1 = {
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
M1.node;
const Op = me(M1);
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
var BM = { value: () => {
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
function WM(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Oc.prototype = gu.prototype = {
  constructor: Oc,
  on: function(e, t) {
    var r = this._, i = WM(e + "", r), s, a = -1, c = i.length;
    if (arguments.length < 2) {
      for (; ++a < c; ) if ((s = (e = i[a]).type) && (s = UM(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < c; )
      if (s = (e = i[a]).type) r[s] = Cy(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = Cy(r[s], e.name, null);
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
function UM(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function Cy(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = BM, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Lp = "http://www.w3.org/1999/xhtml", Ey = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Lp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function yu(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), Ey.hasOwnProperty(t) ? { space: Ey[t], local: e } : e;
}
function YM(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Lp && t.documentElement.namespaceURI === Lp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function GM(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function N1(e) {
  var t = yu(e);
  return (t.local ? GM : YM)(t);
}
function XM() {
}
function Ph(e) {
  return e == null ? XM : function() {
    return this.querySelector(e);
  };
}
function KM(e) {
  typeof e != "function" && (e = Ph(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = new Array(c), f, p, m = 0; m < c; ++m)
      (f = a[m]) && (p = e.call(f, f.__data__, m, a)) && ("__data__" in f && (p.__data__ = f.__data__), u[m] = p);
  return new dn(i, this._parents);
}
function qM(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function QM() {
  return [];
}
function P1(e) {
  return e == null ? QM : function() {
    return this.querySelectorAll(e);
  };
}
function ZM(e) {
  return function() {
    return qM(e.apply(this, arguments));
  };
}
function JM(e) {
  typeof e == "function" ? e = ZM(e) : e = P1(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var c = t[a], u = c.length, f, p = 0; p < u; ++p)
      (f = c[p]) && (i.push(e.call(f, f.__data__, p, c)), s.push(f));
  return new dn(i, s);
}
function R1(e) {
  return function() {
    return this.matches(e);
  };
}
function j1(e) {
  return function(t) {
    return t.matches(e);
  };
}
var eN = Array.prototype.find;
function tN(e) {
  return function() {
    return eN.call(this.children, e);
  };
}
function nN() {
  return this.firstElementChild;
}
function rN(e) {
  return this.select(e == null ? nN : tN(typeof e == "function" ? e : j1(e)));
}
var oN = Array.prototype.filter;
function iN() {
  return Array.from(this.children);
}
function sN(e) {
  return function() {
    return oN.call(this.children, e);
  };
}
function aN(e) {
  return this.selectAll(e == null ? iN : sN(typeof e == "function" ? e : j1(e)));
}
function lN(e) {
  typeof e != "function" && (e = R1(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], f, p = 0; p < c; ++p)
      (f = a[p]) && e.call(f, f.__data__, p, a) && u.push(f);
  return new dn(i, this._parents);
}
function I1(e) {
  return new Array(e.length);
}
function cN() {
  return new dn(this._enter || this._groups.map(I1), this._parents);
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
function uN(e) {
  return function() {
    return e;
  };
}
function dN(e, t, r, i, s, a) {
  for (var c = 0, u, f = t.length, p = a.length; c < p; ++c)
    (u = t[c]) ? (u.__data__ = a[c], i[c] = u) : r[c] = new Kc(e, a[c]);
  for (; c < f; ++c)
    (u = t[c]) && (s[c] = u);
}
function fN(e, t, r, i, s, a, c) {
  var u, f, p = /* @__PURE__ */ new Map(), m = t.length, h = a.length, g = new Array(m), x;
  for (u = 0; u < m; ++u)
    (f = t[u]) && (g[u] = x = c.call(f, f.__data__, u, t) + "", p.has(x) ? s[u] = f : p.set(x, f));
  for (u = 0; u < h; ++u)
    x = c.call(e, a[u], u, a) + "", (f = p.get(x)) ? (i[u] = f, f.__data__ = a[u], p.delete(x)) : r[u] = new Kc(e, a[u]);
  for (u = 0; u < m; ++u)
    (f = t[u]) && p.get(g[u]) === f && (s[u] = f);
}
function pN(e) {
  return e.__data__;
}
function hN(e, t) {
  if (!arguments.length) return Array.from(this, pN);
  var r = t ? fN : dN, i = this._parents, s = this._groups;
  typeof e != "function" && (e = uN(e));
  for (var a = s.length, c = new Array(a), u = new Array(a), f = new Array(a), p = 0; p < a; ++p) {
    var m = i[p], h = s[p], g = h.length, x = mN(e.call(m, m && m.__data__, p, i)), b = x.length, _ = u[p] = new Array(b), S = c[p] = new Array(b), C = f[p] = new Array(g);
    r(m, h, _, S, C, x, t);
    for (var N = 0, E = 0, M, A; N < b; ++N)
      if (M = _[N]) {
        for (N >= E && (E = N + 1); !(A = S[E]) && ++E < b; ) ;
        M._next = A || null;
      }
  }
  return c = new dn(c, i), c._enter = u, c._exit = f, c;
}
function mN(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function gN() {
  return new dn(this._exit || this._groups.map(I1), this._parents);
}
function yN(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function vN(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, c = Math.min(s, a), u = new Array(s), f = 0; f < c; ++f)
    for (var p = r[f], m = i[f], h = p.length, g = u[f] = new Array(h), x, b = 0; b < h; ++b)
      (x = p[b] || m[b]) && (g[b] = x);
  for (; f < s; ++f)
    u[f] = r[f];
  return new dn(u, this._parents);
}
function xN() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], c; --s >= 0; )
      (c = i[s]) && (a && c.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(c, a), a = c);
  return this;
}
function wN(e) {
  e || (e = bN);
  function t(h, g) {
    return h && g ? e(h.__data__, g.__data__) : !h - !g;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), a = 0; a < i; ++a) {
    for (var c = r[a], u = c.length, f = s[a] = new Array(u), p, m = 0; m < u; ++m)
      (p = c[m]) && (f[m] = p);
    f.sort(t);
  }
  return new dn(s, this._parents).order();
}
function bN(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function kN() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function _N() {
  return Array.from(this);
}
function SN() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var c = i[s];
      if (c) return c;
    }
  return null;
}
function CN() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function EN() {
  return !this.node();
}
function MN(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, c = s.length, u; a < c; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function NN(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function PN(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function RN(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function jN(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function IN(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function TN(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function DN(e, t) {
  var r = yu(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? PN : NN : typeof t == "function" ? r.local ? TN : IN : r.local ? jN : RN)(r, t));
}
function T1(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function AN(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function zN(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function ON(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function LN(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? AN : typeof t == "function" ? ON : zN)(e, t, r ?? "")) : ls(this.node(), e);
}
function ls(e, t) {
  return e.style.getPropertyValue(t) || T1(e).getComputedStyle(e, null).getPropertyValue(t);
}
function $N(e) {
  return function() {
    delete this[e];
  };
}
function FN(e, t) {
  return function() {
    this[e] = t;
  };
}
function HN(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function VN(e, t) {
  return arguments.length > 1 ? this.each((t == null ? $N : typeof t == "function" ? HN : FN)(e, t)) : this.node()[e];
}
function D1(e) {
  return e.trim().split(/^|\s+/);
}
function Rh(e) {
  return e.classList || new A1(e);
}
function A1(e) {
  this._node = e, this._names = D1(e.getAttribute("class") || "");
}
A1.prototype = {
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
function z1(e, t) {
  for (var r = Rh(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function O1(e, t) {
  for (var r = Rh(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function BN(e) {
  return function() {
    z1(this, e);
  };
}
function WN(e) {
  return function() {
    O1(this, e);
  };
}
function UN(e, t) {
  return function() {
    (t.apply(this, arguments) ? z1 : O1)(this, e);
  };
}
function YN(e, t) {
  var r = D1(e + "");
  if (arguments.length < 2) {
    for (var i = Rh(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? UN : t ? BN : WN)(r, t));
}
function GN() {
  this.textContent = "";
}
function XN(e) {
  return function() {
    this.textContent = e;
  };
}
function KN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function qN(e) {
  return arguments.length ? this.each(e == null ? GN : (typeof e == "function" ? KN : XN)(e)) : this.node().textContent;
}
function QN() {
  this.innerHTML = "";
}
function ZN(e) {
  return function() {
    this.innerHTML = e;
  };
}
function JN(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function eP(e) {
  return arguments.length ? this.each(e == null ? QN : (typeof e == "function" ? JN : ZN)(e)) : this.node().innerHTML;
}
function tP() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function nP() {
  return this.each(tP);
}
function rP() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function oP() {
  return this.each(rP);
}
function iP(e) {
  var t = typeof e == "function" ? e : N1(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function sP() {
  return null;
}
function aP(e, t) {
  var r = typeof e == "function" ? e : N1(e), i = t == null ? sP : typeof t == "function" ? t : Ph(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function lP() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function cP() {
  return this.each(lP);
}
function uP() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function dP() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function fP(e) {
  return this.select(e ? dP : uP);
}
function pP(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function hP(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function mP(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function gP(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function yP(e, t, r) {
  return function() {
    var i = this.__on, s, a = hP(t);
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
function vP(e, t, r) {
  var i = mP(e + ""), s, a = i.length, c;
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
  for (u = t ? yP : gP, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function L1(e, t, r) {
  var i = T1(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function xP(e, t) {
  return function() {
    return L1(this, e, t);
  };
}
function wP(e, t) {
  return function() {
    return L1(this, e, t.apply(this, arguments));
  };
}
function bP(e, t) {
  return this.each((typeof t == "function" ? wP : xP)(e, t));
}
function* kP() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, c; s < a; ++s)
      (c = i[s]) && (yield c);
}
var $1 = [null];
function dn(e, t) {
  this._groups = e, this._parents = t;
}
function La() {
  return new dn([[document.documentElement]], $1);
}
function _P() {
  return this;
}
dn.prototype = La.prototype = {
  constructor: dn,
  select: KM,
  selectAll: JM,
  selectChild: rN,
  selectChildren: aN,
  filter: lN,
  data: hN,
  enter: cN,
  exit: gN,
  join: yN,
  merge: vN,
  selection: _P,
  order: xN,
  sort: wN,
  call: kN,
  nodes: _N,
  node: SN,
  size: CN,
  empty: EN,
  each: MN,
  attr: DN,
  style: LN,
  property: VN,
  classed: YN,
  text: qN,
  html: eP,
  raise: nP,
  lower: oP,
  append: iP,
  insert: aP,
  remove: cP,
  clone: fP,
  datum: pP,
  on: vP,
  dispatch: bP,
  [Symbol.iterator]: kP
};
function un(e) {
  return typeof e == "string" ? new dn([[document.querySelector(e)]], [document.documentElement]) : new dn([[e]], $1);
}
var SP = 0;
function My() {
  this._ = "@" + (++SP).toString(36);
}
My.prototype = {
  constructor: My,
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
function CP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Ln(e, t) {
  if (e = CP(e), t === void 0 && (t = e.currentTarget), t) {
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
const EP = { passive: !1 }, ka = { capture: !0, passive: !1 };
function Zf(e) {
  e.stopImmediatePropagation();
}
function ts(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function F1(e) {
  var t = e.document.documentElement, r = un(e).on("dragstart.drag", ts, ka);
  "onselectstart" in t ? r.on("selectstart.drag", ts, ka) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function H1(e, t) {
  var r = e.document.documentElement, i = un(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ts, ka), setTimeout(function() {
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
function MP(e) {
  return !e.ctrlKey && !e.button;
}
function NP() {
  return this.parentNode;
}
function PP(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function RP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function V1() {
  var e = MP, t = NP, r = PP, i = RP, s = {}, a = gu("start", "drag", "end"), c = 0, u, f, p, m, h = 0;
  function g(M) {
    M.on("mousedown.drag", x).filter(i).on("touchstart.drag", S).on("touchmove.drag", C, EP).on("touchend.drag touchcancel.drag", N).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function x(M, A) {
    if (!(m || !e.call(this, M, A))) {
      var R = E(this, t.call(this, M, A), M, A, "mouse");
      R && (un(M.view).on("mousemove.drag", b, ka).on("mouseup.drag", _, ka), F1(M.view), Zf(M), p = !1, u = M.clientX, f = M.clientY, R("start", M));
    }
  }
  function b(M) {
    if (ts(M), !p) {
      var A = M.clientX - u, R = M.clientY - f;
      p = A * A + R * R > h;
    }
    s.mouse("drag", M);
  }
  function _(M) {
    un(M.view).on("mousemove.drag mouseup.drag", null), H1(M.view, p), ts(M), s.mouse("end", M);
  }
  function S(M, A) {
    if (e.call(this, M, A)) {
      var R = M.changedTouches, z = t.call(this, M, A), L = R.length, B, K;
      for (B = 0; B < L; ++B)
        (K = E(this, z, M, A, R[B].identifier, R[B])) && (Zf(M), K("start", M, R[B]));
    }
  }
  function C(M) {
    var A = M.changedTouches, R = A.length, z, L;
    for (z = 0; z < R; ++z)
      (L = s[A[z].identifier]) && (ts(M), L("drag", M, A[z]));
  }
  function N(M) {
    var A = M.changedTouches, R = A.length, z, L;
    for (m && clearTimeout(m), m = setTimeout(function() {
      m = null;
    }, 500), z = 0; z < R; ++z)
      (L = s[A[z].identifier]) && (Zf(M), L("end", M, A[z]));
  }
  function E(M, A, R, z, L, B) {
    var K = a.copy(), U = Ln(B || R, A), G, X, P;
    if ((P = r.call(M, new $p("beforestart", {
      sourceEvent: R,
      target: g,
      identifier: L,
      active: c,
      x: U[0],
      y: U[1],
      dx: 0,
      dy: 0,
      dispatch: K
    }), z)) != null)
      return G = P.x - U[0] || 0, X = P.y - U[1] || 0, function V($, H, I) {
        var F = U, D;
        switch ($) {
          case "start":
            s[L] = V, D = c++;
            break;
          case "end":
            delete s[L], --c;
          // falls through
          case "drag":
            U = Ln(I || H, A), D = c;
            break;
        }
        K.call(
          $,
          M,
          new $p($, {
            sourceEvent: H,
            subject: P,
            target: g,
            identifier: L,
            active: D,
            x: U[0] + G,
            y: U[1] + X,
            dx: U[0] - F[0],
            dy: U[1] - F[1],
            dispatch: K
          }),
          z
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
function vs(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function $a(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function go() {
}
var qo = 0.7, cs = 1 / qo, ns = "\\s*([+-]?\\d+)\\s*", _a = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", or = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", jP = /^#([0-9a-f]{3,8})$/, IP = new RegExp(`^rgb\\(${ns},${ns},${ns}\\)$`), TP = new RegExp(`^rgb\\(${or},${or},${or}\\)$`), DP = new RegExp(`^rgba\\(${ns},${ns},${ns},${_a}\\)$`), AP = new RegExp(`^rgba\\(${or},${or},${or},${_a}\\)$`), zP = new RegExp(`^hsl\\(${_a},${or},${or}\\)$`), OP = new RegExp(`^hsla\\(${_a},${or},${or},${_a}\\)$`), Ny = {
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
vs(go, Qo, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Py,
  // Deprecated! Use color.formatHex.
  formatHex: Py,
  formatHex8: LP,
  formatHsl: $P,
  formatRgb: Ry,
  toString: Ry
});
function Py() {
  return this.rgb().formatHex();
}
function LP() {
  return this.rgb().formatHex8();
}
function $P() {
  return B1(this).formatHsl();
}
function Ry() {
  return this.rgb().formatRgb();
}
function Qo(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = jP.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? jy(t) : r === 3 ? new Pt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? mc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? mc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = IP.exec(e)) ? new Pt(t[1], t[2], t[3], 1) : (t = TP.exec(e)) ? new Pt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = DP.exec(e)) ? mc(t[1], t[2], t[3], t[4]) : (t = AP.exec(e)) ? mc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = zP.exec(e)) ? Dy(t[1], t[2] / 100, t[3] / 100, 1) : (t = OP.exec(e)) ? Dy(t[1], t[2] / 100, t[3] / 100, t[4]) : Ny.hasOwnProperty(e) ? jy(Ny[e]) : e === "transparent" ? new Pt(NaN, NaN, NaN, 0) : null;
}
function jy(e) {
  return new Pt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function mc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Pt(e, t, r, i);
}
function jh(e) {
  return e instanceof go || (e = Qo(e)), e ? (e = e.rgb(), new Pt(e.r, e.g, e.b, e.opacity)) : new Pt();
}
function Fp(e, t, r, i) {
  return arguments.length === 1 ? jh(e) : new Pt(e, t, r, i ?? 1);
}
function Pt(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
vs(Pt, Fp, $a(go, {
  brighter(e) {
    return e = e == null ? cs : Math.pow(cs, e), new Pt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? qo : Math.pow(qo, e), new Pt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Pt(Go(this.r), Go(this.g), Go(this.b), qc(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Iy,
  // Deprecated! Use color.formatHex.
  formatHex: Iy,
  formatHex8: FP,
  formatRgb: Ty,
  toString: Ty
}));
function Iy() {
  return `#${Yo(this.r)}${Yo(this.g)}${Yo(this.b)}`;
}
function FP() {
  return `#${Yo(this.r)}${Yo(this.g)}${Yo(this.b)}${Yo((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Ty() {
  const e = qc(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Go(this.r)}, ${Go(this.g)}, ${Go(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function qc(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Go(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Yo(e) {
  return e = Go(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Dy(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new $n(e, t, r, i);
}
function B1(e) {
  if (e instanceof $n) return new $n(e.h, e.s, e.l, e.opacity);
  if (e instanceof go || (e = Qo(e)), !e) return new $n();
  if (e instanceof $n) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), c = NaN, u = a - s, f = (a + s) / 2;
  return u ? (t === a ? c = (r - i) / u + (r < i) * 6 : r === a ? c = (i - t) / u + 2 : c = (t - r) / u + 4, u /= f < 0.5 ? a + s : 2 - a - s, c *= 60) : u = f > 0 && f < 1 ? 0 : c, new $n(c, u, f, e.opacity);
}
function HP(e, t, r, i) {
  return arguments.length === 1 ? B1(e) : new $n(e, t, r, i ?? 1);
}
function $n(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
vs($n, HP, $a(go, {
  brighter(e) {
    return e = e == null ? cs : Math.pow(cs, e), new $n(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? qo : Math.pow(qo, e), new $n(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new Pt(
      Jf(e >= 240 ? e - 240 : e + 120, s, i),
      Jf(e, s, i),
      Jf(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new $n(Ay(this.h), gc(this.s), gc(this.l), qc(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = qc(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ay(this.h)}, ${gc(this.s) * 100}%, ${gc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ay(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function gc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Jf(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const W1 = Math.PI / 180, U1 = 180 / Math.PI, Qc = 18, Y1 = 0.96422, G1 = 1, X1 = 0.82521, K1 = 4 / 29, rs = 6 / 29, q1 = 3 * rs * rs, VP = rs * rs * rs;
function Q1(e) {
  if (e instanceof ir) return new ir(e.l, e.a, e.b, e.opacity);
  if (e instanceof Sr) return Z1(e);
  e instanceof Pt || (e = jh(e));
  var t = rp(e.r), r = rp(e.g), i = rp(e.b), s = ep((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / G1), a, c;
  return t === r && r === i ? a = c = s : (a = ep((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / Y1), c = ep((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / X1)), new ir(116 * s - 16, 500 * (a - s), 200 * (s - c), e.opacity);
}
function BP(e, t, r, i) {
  return arguments.length === 1 ? Q1(e) : new ir(e, t, r, i ?? 1);
}
function ir(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
vs(ir, BP, $a(go, {
  brighter(e) {
    return new ir(this.l + Qc * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new ir(this.l - Qc * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = Y1 * tp(t), e = G1 * tp(e), r = X1 * tp(r), new Pt(
      np(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      np(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      np(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function ep(e) {
  return e > VP ? Math.pow(e, 1 / 3) : e / q1 + K1;
}
function tp(e) {
  return e > rs ? e * e * e : q1 * (e - K1);
}
function np(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function rp(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function WP(e) {
  if (e instanceof Sr) return new Sr(e.h, e.c, e.l, e.opacity);
  if (e instanceof ir || (e = Q1(e)), e.a === 0 && e.b === 0) return new Sr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * U1;
  return new Sr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function UP(e, t, r, i) {
  return arguments.length === 1 ? WP(e) : new Sr(e, t, r, i ?? 1);
}
function Sr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function Z1(e) {
  if (isNaN(e.h)) return new ir(e.l, 0, 0, e.opacity);
  var t = e.h * W1;
  return new ir(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
vs(Sr, UP, $a(go, {
  brighter(e) {
    return new Sr(this.h, this.c, this.l + Qc * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new Sr(this.h, this.c, this.l - Qc * (e ?? 1), this.opacity);
  },
  rgb() {
    return Z1(this).rgb();
  }
}));
var J1 = -0.14861, Ih = 1.78277, Th = -0.29227, vu = -0.90649, Sa = 1.97294, zy = Sa * vu, Oy = Sa * Ih, Ly = Ih * Th - vu * J1;
function YP(e) {
  if (e instanceof Xo) return new Xo(e.h, e.s, e.l, e.opacity);
  e instanceof Pt || (e = jh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Ly * i + zy * t - Oy * r) / (Ly + zy - Oy), a = i - s, c = (Sa * (r - s) - Th * a) / vu, u = Math.sqrt(c * c + a * a) / (Sa * s * (1 - s)), f = u ? Math.atan2(c, a) * U1 - 120 : NaN;
  return new Xo(f < 0 ? f + 360 : f, u, s, e.opacity);
}
function Hp(e, t, r, i) {
  return arguments.length === 1 ? YP(e) : new Xo(e, t, r, i ?? 1);
}
function Xo(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
vs(Xo, Hp, $a(go, {
  brighter(e) {
    return e = e == null ? cs : Math.pow(cs, e), new Xo(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? qo : Math.pow(qo, e), new Xo(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * W1, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new Pt(
      255 * (t + r * (J1 * i + Ih * s)),
      255 * (t + r * (Th * i + vu * s)),
      255 * (t + r * (Sa * i)),
      this.opacity
    );
  }
}));
var xu = (e) => () => e;
function eb(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function GP(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function XP(e, t) {
  var r = t - e;
  return r ? eb(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : xu(isNaN(e) ? t : e);
}
function KP(e) {
  return (e = +e) == 1 ? os : function(t, r) {
    return r - t ? GP(t, r, e) : xu(isNaN(t) ? r : t);
  };
}
function os(e, t) {
  var r = t - e;
  return r ? eb(e, r) : xu(isNaN(e) ? t : e);
}
var Zc = (function e(t) {
  var r = KP(t);
  function i(s, a) {
    var c = r((s = Fp(s)).r, (a = Fp(a)).r), u = r(s.g, a.g), f = r(s.b, a.b), p = os(s.opacity, a.opacity);
    return function(m) {
      return s.r = c(m), s.g = u(m), s.b = f(m), s.opacity = p(m), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function qP(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function QP(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function ZP(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), c;
  for (c = 0; c < i; ++c) s[c] = xa(e[c], t[c]);
  for (; c < r; ++c) a[c] = t[c];
  return function(u) {
    for (c = 0; c < i; ++c) a[c] = s[c](u);
    return a;
  };
}
function JP(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return r.setTime(e * (1 - i) + t * i), r;
  };
}
function tr(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function e4(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = xa(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Vp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, op = new RegExp(Vp.source, "g");
function t4(e) {
  return function() {
    return e;
  };
}
function n4(e) {
  return function(t) {
    return e(t) + "";
  };
}
function tb(e, t) {
  var r = Vp.lastIndex = op.lastIndex = 0, i, s, a, c = -1, u = [], f = [];
  for (e = e + "", t = t + ""; (i = Vp.exec(e)) && (s = op.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[c] ? u[c] += a : u[++c] = a), (i = i[0]) === (s = s[0]) ? u[c] ? u[c] += s : u[++c] = s : (u[++c] = null, f.push({ i: c, x: tr(i, s) })), r = op.lastIndex;
  return r < t.length && (a = t.slice(r), u[c] ? u[c] += a : u[++c] = a), u.length < 2 ? f[0] ? n4(f[0].x) : t4(t) : (t = f.length, function(p) {
    for (var m = 0, h; m < t; ++m) u[(h = f[m]).i] = h.x(p);
    return u.join("");
  });
}
function xa(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? xu(t) : (r === "number" ? tr : r === "string" ? (i = Qo(t)) ? (t = i, Zc) : tb : t instanceof Qo ? Zc : t instanceof Date ? JP : QP(t) ? qP : Array.isArray(t) ? ZP : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? e4 : tr)(e, t);
}
var $y = 180 / Math.PI, Bp = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function nb(e, t, r, i, s, a) {
  var c, u, f;
  return (c = Math.sqrt(e * e + t * t)) && (e /= c, t /= c), (f = e * r + t * i) && (r -= e * f, i -= t * f), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, f /= u), e * i < t * r && (e = -e, t = -t, f = -f, c = -c), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * $y,
    skewX: Math.atan(f) * $y,
    scaleX: c,
    scaleY: u
  };
}
var yc;
function r4(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Bp : nb(t.a, t.b, t.c, t.d, t.e, t.f);
}
function o4(e) {
  return e == null || (yc || (yc = document.createElementNS("http://www.w3.org/2000/svg", "g")), yc.setAttribute("transform", e), !(e = yc.transform.baseVal.consolidate())) ? Bp : (e = e.matrix, nb(e.a, e.b, e.c, e.d, e.e, e.f));
}
function rb(e, t, r, i) {
  function s(p) {
    return p.length ? p.pop() + " " : "";
  }
  function a(p, m, h, g, x, b) {
    if (p !== h || m !== g) {
      var _ = x.push("translate(", null, t, null, r);
      b.push({ i: _ - 4, x: tr(p, h) }, { i: _ - 2, x: tr(m, g) });
    } else (h || g) && x.push("translate(" + h + t + g + r);
  }
  function c(p, m, h, g) {
    p !== m ? (p - m > 180 ? m += 360 : m - p > 180 && (p += 360), g.push({ i: h.push(s(h) + "rotate(", null, i) - 2, x: tr(p, m) })) : m && h.push(s(h) + "rotate(" + m + i);
  }
  function u(p, m, h, g) {
    p !== m ? g.push({ i: h.push(s(h) + "skewX(", null, i) - 2, x: tr(p, m) }) : m && h.push(s(h) + "skewX(" + m + i);
  }
  function f(p, m, h, g, x, b) {
    if (p !== h || m !== g) {
      var _ = x.push(s(x) + "scale(", null, ",", null, ")");
      b.push({ i: _ - 4, x: tr(p, h) }, { i: _ - 2, x: tr(m, g) });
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
var i4 = rb(r4, "px, ", "px)", "deg)"), s4 = rb(o4, ", ", ")", ")"), a4 = 1e-12;
function Fy(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function l4(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function c4(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Lc = (function e(t, r, i) {
  function s(a, c) {
    var u = a[0], f = a[1], p = a[2], m = c[0], h = c[1], g = c[2], x = m - u, b = h - f, _ = x * x + b * b, S, C;
    if (_ < a4)
      C = Math.log(g / p) / t, S = function(z) {
        return [
          u + z * x,
          f + z * b,
          p * Math.exp(t * z * C)
        ];
      };
    else {
      var N = Math.sqrt(_), E = (g * g - p * p + i * _) / (2 * p * r * N), M = (g * g - p * p - i * _) / (2 * g * r * N), A = Math.log(Math.sqrt(E * E + 1) - E), R = Math.log(Math.sqrt(M * M + 1) - M);
      C = (R - A) / t, S = function(z) {
        var L = z * C, B = Fy(A), K = p / (r * N) * (B * c4(t * L + A) - l4(A));
        return [
          u + K * x,
          f + K * b,
          p * B / Fy(t * L + A)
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
function ob(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var c = e((s = Hp(s)).h, (a = Hp(a)).h), u = os(s.s, a.s), f = os(s.l, a.l), p = os(s.opacity, a.opacity);
      return function(m) {
        return s.h = c(m), s.s = u(m), s.l = f(Math.pow(m, r)), s.opacity = p(m), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
ob(XP);
ob(os);
var us = 0, ga = 0, ua = 0, ib = 1e3, Jc, ya, eu = 0, Zo = 0, wu = 0, Ca = typeof performance == "object" && performance.now ? performance : Date, sb = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Dh() {
  return Zo || (sb(u4), Zo = Ca.now() + wu);
}
function u4() {
  Zo = 0;
}
function tu() {
  this._call = this._time = this._next = null;
}
tu.prototype = ab.prototype = {
  constructor: tu,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Dh() : +r) + (t == null ? 0 : +t), !this._next && ya !== this && (ya ? ya._next = this : Jc = this, ya = this), this._call = e, this._time = r, Wp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Wp());
  }
};
function ab(e, t, r) {
  var i = new tu();
  return i.restart(e, t, r), i;
}
function d4() {
  Dh(), ++us;
  for (var e = Jc, t; e; )
    (t = Zo - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --us;
}
function Hy() {
  Zo = (eu = Ca.now()) + wu, us = ga = 0;
  try {
    d4();
  } finally {
    us = 0, p4(), Zo = 0;
  }
}
function f4() {
  var e = Ca.now(), t = e - eu;
  t > ib && (wu -= t, eu = e);
}
function p4() {
  for (var e, t = Jc, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : Jc = r);
  ya = e, Wp(i);
}
function Wp(e) {
  if (!us) {
    ga && (ga = clearTimeout(ga));
    var t = e - Zo;
    t > 24 ? (e < 1 / 0 && (ga = setTimeout(Hy, Math.ceil(e - Ca.now() - wu) + 1)), ua && (ua = clearInterval(ua))) : (ua || (eu = Ca.now(), ua = setInterval(f4, ib)), us = 1, sb(Hy));
  }
}
function Vy(e, t, r) {
  var i = new tu();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function h4(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Ah = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(Ah);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(Ah);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(Ah);
function nu(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var zh = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(zh);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(zh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(zh);
var ds = 2 * Math.PI, Oh = 1, Lh = 0.3;
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= ds);
  function s(a) {
    return t * nu(- --a) * Math.sin((i - a) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * ds);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Oh, Lh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= ds);
  function s(a) {
    return 1 - t * nu(a = +a) * Math.sin((a + i) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * ds);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Oh, Lh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= ds);
  function s(a) {
    return ((a = a * 2 - 1) < 0 ? t * nu(-a) * Math.sin((i - a) / r) : 2 - t * nu(a) * Math.sin((i + a) / r)) / 2;
  }
  return s.amplitude = function(a) {
    return e(a, r * ds);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Oh, Lh);
var m4 = gu("start", "end", "cancel", "interrupt"), g4 = [], lb = 0, By = 1, Up = 2, $c = 3, Wy = 4, Yp = 5, Fc = 6;
function bu(e, t, r, i, s, a) {
  var c = e.__transition;
  if (!c) e.__transition = {};
  else if (r in c) return;
  y4(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: m4,
    tween: g4,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: lb
  });
}
function $h(e, t) {
  var r = Wn(e, t);
  if (r.state > lb) throw new Error("too late; already scheduled");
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
function y4(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = ab(a, 0, r.time);
  function a(p) {
    r.state = By, r.timer.restart(c, r.delay, r.time), r.delay <= p && c(p - r.delay);
  }
  function c(p) {
    var m, h, g, x;
    if (r.state !== By) return f();
    for (m in i)
      if (x = i[m], x.name === r.name) {
        if (x.state === $c) return Vy(c);
        x.state === Wy ? (x.state = Fc, x.timer.stop(), x.on.call("interrupt", e, e.__data__, x.index, x.group), delete i[m]) : +m < t && (x.state = Fc, x.timer.stop(), x.on.call("cancel", e, e.__data__, x.index, x.group), delete i[m]);
      }
    if (Vy(function() {
      r.state === $c && (r.state = Wy, r.timer.restart(u, r.delay, r.time), u(p));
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
function v4(e) {
  return this.each(function() {
    Hc(this, e);
  });
}
function x4(e, t) {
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
function w4(e, t, r) {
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
function b4(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = Wn(this.node(), r).tween, s = 0, a = i.length, c; s < a; ++s)
      if ((c = i[s]).name === e)
        return c.value;
    return null;
  }
  return this.each((t == null ? x4 : w4)(r, e, t));
}
function Fh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = lr(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return Wn(s, i).value[t];
  };
}
function cb(e, t) {
  var r;
  return (typeof t == "number" ? tr : t instanceof Qo ? Zc : (r = Qo(t)) ? (t = r, Zc) : tb)(e, t);
}
function k4(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function _4(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function S4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttribute(e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function C4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttributeNS(e.space, e.local);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function E4(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), f;
    return u == null ? void this.removeAttribute(e) : (c = this.getAttribute(e), f = u + "", c === f ? null : c === i && f === s ? a : (s = f, a = t(i = c, u)));
  };
}
function M4(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), f;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (c = this.getAttributeNS(e.space, e.local), f = u + "", c === f ? null : c === i && f === s ? a : (s = f, a = t(i = c, u)));
  };
}
function N4(e, t) {
  var r = yu(e), i = r === "transform" ? s4 : cb;
  return this.attrTween(e, typeof t == "function" ? (r.local ? M4 : E4)(r, i, Fh(this, "attr." + e, t)) : t == null ? (r.local ? _4 : k4)(r) : (r.local ? C4 : S4)(r, i, t));
}
function P4(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function R4(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function j4(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && R4(e, a)), r;
  }
  return s._value = t, s;
}
function I4(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && P4(e, a)), r;
  }
  return s._value = t, s;
}
function T4(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = yu(e);
  return this.tween(r, (i.local ? j4 : I4)(i, t));
}
function D4(e, t) {
  return function() {
    $h(this, e).delay = +t.apply(this, arguments);
  };
}
function A4(e, t) {
  return t = +t, function() {
    $h(this, e).delay = t;
  };
}
function z4(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? D4 : A4)(t, e)) : Wn(this.node(), t).delay;
}
function O4(e, t) {
  return function() {
    lr(this, e).duration = +t.apply(this, arguments);
  };
}
function L4(e, t) {
  return t = +t, function() {
    lr(this, e).duration = t;
  };
}
function $4(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? O4 : L4)(t, e)) : Wn(this.node(), t).duration;
}
function F4(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    lr(this, e).ease = t;
  };
}
function H4(e) {
  var t = this._id;
  return arguments.length ? this.each(F4(t, e)) : Wn(this.node(), t).ease;
}
function V4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    lr(this, e).ease = r;
  };
}
function B4(e) {
  if (typeof e != "function") throw new Error();
  return this.each(V4(this._id, e));
}
function W4(e) {
  typeof e != "function" && (e = R1(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], f, p = 0; p < c; ++p)
      (f = a[p]) && e.call(f, f.__data__, p, a) && u.push(f);
  return new Rr(i, this._parents, this._name, this._id);
}
function U4(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), c = new Array(i), u = 0; u < a; ++u)
    for (var f = t[u], p = r[u], m = f.length, h = c[u] = new Array(m), g, x = 0; x < m; ++x)
      (g = f[x] || p[x]) && (h[x] = g);
  for (; u < i; ++u)
    c[u] = t[u];
  return new Rr(c, this._parents, this._name, this._id);
}
function Y4(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function G4(e, t, r) {
  var i, s, a = Y4(t) ? $h : lr;
  return function() {
    var c = a(this, e), u = c.on;
    u !== i && (s = (i = u).copy()).on(t, r), c.on = s;
  };
}
function X4(e, t) {
  var r = this._id;
  return arguments.length < 2 ? Wn(this.node(), r).on.on(e) : this.each(G4(r, e, t));
}
function K4(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function q4() {
  return this.on("end.remove", K4(this._id));
}
function Q4(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Ph(e));
  for (var i = this._groups, s = i.length, a = new Array(s), c = 0; c < s; ++c)
    for (var u = i[c], f = u.length, p = a[c] = new Array(f), m, h, g = 0; g < f; ++g)
      (m = u[g]) && (h = e.call(m, m.__data__, g, u)) && ("__data__" in m && (h.__data__ = m.__data__), p[g] = h, bu(p[g], t, r, g, p, Wn(m, r)));
  return new Rr(a, this._parents, t, r);
}
function Z4(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = P1(e));
  for (var i = this._groups, s = i.length, a = [], c = [], u = 0; u < s; ++u)
    for (var f = i[u], p = f.length, m, h = 0; h < p; ++h)
      if (m = f[h]) {
        for (var g = e.call(m, m.__data__, h, f), x, b = Wn(m, r), _ = 0, S = g.length; _ < S; ++_)
          (x = g[_]) && bu(x, t, r, _, g, b);
        a.push(g), c.push(m);
      }
  return new Rr(a, c, t, r);
}
var J4 = La.prototype.constructor;
function eR() {
  return new J4(this._groups, this._parents);
}
function tR(e, t) {
  var r, i, s;
  return function() {
    var a = ls(this, e), c = (this.style.removeProperty(e), ls(this, e));
    return a === c ? null : a === r && c === i ? s : s = t(r = a, i = c);
  };
}
function ub(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function nR(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = ls(this, e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function rR(e, t, r) {
  var i, s, a;
  return function() {
    var c = ls(this, e), u = r(this), f = u + "";
    return u == null && (f = u = (this.style.removeProperty(e), ls(this, e))), c === f ? null : c === i && f === s ? a : (s = f, a = t(i = c, u));
  };
}
function oR(e, t) {
  var r, i, s, a = "style." + t, c = "end." + a, u;
  return function() {
    var f = lr(this, e), p = f.on, m = f.value[a] == null ? u || (u = ub(t)) : void 0;
    (p !== r || s !== m) && (i = (r = p).copy()).on(c, s = m), f.on = i;
  };
}
function iR(e, t, r) {
  var i = (e += "") == "transform" ? i4 : cb;
  return t == null ? this.styleTween(e, tR(e, i)).on("end.style." + e, ub(e)) : typeof t == "function" ? this.styleTween(e, rR(e, i, Fh(this, "style." + e, t))).each(oR(this._id, e)) : this.styleTween(e, nR(e, i, t), r).on("end.style." + e, null);
}
function sR(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function aR(e, t, r) {
  var i, s;
  function a() {
    var c = t.apply(this, arguments);
    return c !== s && (i = (s = c) && sR(e, c, r)), i;
  }
  return a._value = t, a;
}
function lR(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, aR(e, t, r ?? ""));
}
function cR(e) {
  return function() {
    this.textContent = e;
  };
}
function uR(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function dR(e) {
  return this.tween("text", typeof e == "function" ? uR(Fh(this, "text", e)) : cR(e == null ? "" : e + ""));
}
function fR(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function pR(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && fR(s)), t;
  }
  return i._value = e, i;
}
function hR(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, pR(e));
}
function mR() {
  for (var e = this._name, t = this._id, r = db(), i = this._groups, s = i.length, a = 0; a < s; ++a)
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
  return new Rr(i, this._parents, e, r);
}
function gR() {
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
var yR = 0;
function Rr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function db() {
  return ++yR;
}
var wr = La.prototype;
Rr.prototype = {
  constructor: Rr,
  select: Q4,
  selectAll: Z4,
  selectChild: wr.selectChild,
  selectChildren: wr.selectChildren,
  filter: W4,
  merge: U4,
  selection: eR,
  transition: mR,
  call: wr.call,
  nodes: wr.nodes,
  node: wr.node,
  size: wr.size,
  empty: wr.empty,
  each: wr.each,
  on: X4,
  attr: N4,
  attrTween: T4,
  style: iR,
  styleTween: lR,
  text: dR,
  textTween: hR,
  remove: q4,
  tween: b4,
  delay: z4,
  duration: $4,
  ease: H4,
  easeVarying: B4,
  end: gR,
  [Symbol.iterator]: wr[Symbol.iterator]
};
var vR = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: h4
};
function xR(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function wR(e) {
  var t, r;
  e instanceof Rr ? (t = e._id, e = e._name) : (t = db(), (r = vR).time = Dh(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, f, p = 0; p < u; ++p)
      (f = c[p]) && bu(f, e, t, p, c, r || xR(f, t));
  return new Rr(i, this._parents, e, t);
}
La.prototype.interrupt = v4;
La.prototype.transition = wR;
var vc = (e) => () => e;
function bR(e, {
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
function Cr(e, t, r) {
  this.k = e, this.x = t, this.y = r;
}
Cr.prototype = {
  constructor: Cr,
  scale: function(e) {
    return e === 1 ? this : new Cr(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new Cr(this.k, this.x + this.k * e, this.y + this.k * t);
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
var ku = new Cr(1, 0, 0);
fb.prototype = Cr.prototype;
function fb(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return ku;
  return e.__zoom;
}
function ip(e) {
  e.stopImmediatePropagation();
}
function da(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function kR(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function _R() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Uy() {
  return this.__zoom || ku;
}
function SR(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function CR() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function ER(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], c = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    c > a ? (a + c) / 2 : Math.min(0, a) || Math.max(0, c)
  );
}
function pb() {
  var e = kR, t = _R, r = ER, i = SR, s = CR, a = [0, 1 / 0], c = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, f = Lc, p = gu("start", "zoom", "end"), m, h, g, x = 500, b = 150, _ = 0, S = 10;
  function C(P) {
    P.property("__zoom", Uy).on("wheel.zoom", L, { passive: !1 }).on("mousedown.zoom", B).on("dblclick.zoom", K).filter(s).on("touchstart.zoom", U).on("touchmove.zoom", G).on("touchend.zoom touchcancel.zoom", X).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(P, V, $, H) {
    var I = P.selection ? P.selection() : P;
    I.property("__zoom", Uy), P !== I ? A(P, V, $, H) : I.interrupt().each(function() {
      R(this, arguments).event(H).start().zoom(null, typeof V == "function" ? V.apply(this, arguments) : V).end();
    });
  }, C.scaleBy = function(P, V, $, H) {
    C.scaleTo(P, function() {
      var I = this.__zoom.k, F = typeof V == "function" ? V.apply(this, arguments) : V;
      return I * F;
    }, $, H);
  }, C.scaleTo = function(P, V, $, H) {
    C.transform(P, function() {
      var I = t.apply(this, arguments), F = this.__zoom, D = $ == null ? M(I) : typeof $ == "function" ? $.apply(this, arguments) : $, T = F.invert(D), O = typeof V == "function" ? V.apply(this, arguments) : V;
      return r(E(N(F, O), D, T), I, c);
    }, $, H);
  }, C.translateBy = function(P, V, $, H) {
    C.transform(P, function() {
      return r(this.__zoom.translate(
        typeof V == "function" ? V.apply(this, arguments) : V,
        typeof $ == "function" ? $.apply(this, arguments) : $
      ), t.apply(this, arguments), c);
    }, null, H);
  }, C.translateTo = function(P, V, $, H, I) {
    C.transform(P, function() {
      var F = t.apply(this, arguments), D = this.__zoom, T = H == null ? M(F) : typeof H == "function" ? H.apply(this, arguments) : H;
      return r(ku.translate(T[0], T[1]).scale(D.k).translate(
        typeof V == "function" ? -V.apply(this, arguments) : -V,
        typeof $ == "function" ? -$.apply(this, arguments) : -$
      ), F, c);
    }, H, I);
  };
  function N(P, V) {
    return V = Math.max(a[0], Math.min(a[1], V)), V === P.k ? P : new Cr(V, P.x, P.y);
  }
  function E(P, V, $) {
    var H = V[0] - $[0] * P.k, I = V[1] - $[1] * P.k;
    return H === P.x && I === P.y ? P : new Cr(P.k, H, I);
  }
  function M(P) {
    return [(+P[0][0] + +P[1][0]) / 2, (+P[0][1] + +P[1][1]) / 2];
  }
  function A(P, V, $, H) {
    P.on("start.zoom", function() {
      R(this, arguments).event(H).start();
    }).on("interrupt.zoom end.zoom", function() {
      R(this, arguments).event(H).end();
    }).tween("zoom", function() {
      var I = this, F = arguments, D = R(I, F).event(H), T = t.apply(I, F), O = $ == null ? M(T) : typeof $ == "function" ? $.apply(I, F) : $, J = Math.max(T[1][0] - T[0][0], T[1][1] - T[0][1]), oe = I.__zoom, ee = typeof V == "function" ? V.apply(I, F) : V, Z = f(oe.invert(O).concat(J / oe.k), ee.invert(O).concat(J / ee.k));
      return function(se) {
        if (se === 1) se = ee;
        else {
          var Q = Z(se), re = J / Q[2];
          se = new Cr(re, O[0] - Q[0] * re, O[1] - Q[1] * re);
        }
        D.zoom(null, se);
      };
    });
  }
  function R(P, V, $) {
    return !$ && P.__zooming || new z(P, V);
  }
  function z(P, V) {
    this.that = P, this.args = V, this.active = 0, this.sourceEvent = null, this.extent = t.apply(P, V), this.taps = 0;
  }
  z.prototype = {
    event: function(P) {
      return P && (this.sourceEvent = P), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(P, V) {
      return this.mouse && P !== "mouse" && (this.mouse[1] = V.invert(this.mouse[0])), this.touch0 && P !== "touch" && (this.touch0[1] = V.invert(this.touch0[0])), this.touch1 && P !== "touch" && (this.touch1[1] = V.invert(this.touch1[0])), this.that.__zoom = V, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(P) {
      var V = un(this.that).datum();
      p.call(
        P,
        this.that,
        new bR(P, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: p
        }),
        V
      );
    }
  };
  function L(P, ...V) {
    if (!e.apply(this, arguments)) return;
    var $ = R(this, V).event(P), H = this.__zoom, I = Math.max(a[0], Math.min(a[1], H.k * Math.pow(2, i.apply(this, arguments)))), F = Ln(P);
    if ($.wheel)
      ($.mouse[0][0] !== F[0] || $.mouse[0][1] !== F[1]) && ($.mouse[1] = H.invert($.mouse[0] = F)), clearTimeout($.wheel);
    else {
      if (H.k === I) return;
      $.mouse = [F, H.invert(F)], Hc(this), $.start();
    }
    da(P), $.wheel = setTimeout(D, b), $.zoom("mouse", r(E(N(H, I), $.mouse[0], $.mouse[1]), $.extent, c));
    function D() {
      $.wheel = null, $.end();
    }
  }
  function B(P, ...V) {
    if (g || !e.apply(this, arguments)) return;
    var $ = P.currentTarget, H = R(this, V, !0).event(P), I = un(P.view).on("mousemove.zoom", O, !0).on("mouseup.zoom", J, !0), F = Ln(P, $), D = P.clientX, T = P.clientY;
    F1(P.view), ip(P), H.mouse = [F, this.__zoom.invert(F)], Hc(this), H.start();
    function O(oe) {
      if (da(oe), !H.moved) {
        var ee = oe.clientX - D, Z = oe.clientY - T;
        H.moved = ee * ee + Z * Z > _;
      }
      H.event(oe).zoom("mouse", r(E(H.that.__zoom, H.mouse[0] = Ln(oe, $), H.mouse[1]), H.extent, c));
    }
    function J(oe) {
      I.on("mousemove.zoom mouseup.zoom", null), H1(oe.view, H.moved), da(oe), H.event(oe).end();
    }
  }
  function K(P, ...V) {
    if (e.apply(this, arguments)) {
      var $ = this.__zoom, H = Ln(P.changedTouches ? P.changedTouches[0] : P, this), I = $.invert(H), F = $.k * (P.shiftKey ? 0.5 : 2), D = r(E(N($, F), H, I), t.apply(this, V), c);
      da(P), u > 0 ? un(this).transition().duration(u).call(A, D, H, P) : un(this).call(C.transform, D, H, P);
    }
  }
  function U(P, ...V) {
    if (e.apply(this, arguments)) {
      var $ = P.touches, H = $.length, I = R(this, V, P.changedTouches.length === H).event(P), F, D, T, O;
      for (ip(P), D = 0; D < H; ++D)
        T = $[D], O = Ln(T, this), O = [O, this.__zoom.invert(O), T.identifier], I.touch0 ? !I.touch1 && I.touch0[2] !== O[2] && (I.touch1 = O, I.taps = 0) : (I.touch0 = O, F = !0, I.taps = 1 + !!m);
      m && (m = clearTimeout(m)), F && (I.taps < 2 && (h = O[0], m = setTimeout(function() {
        m = null;
      }, x)), Hc(this), I.start());
    }
  }
  function G(P, ...V) {
    if (this.__zooming) {
      var $ = R(this, V).event(P), H = P.changedTouches, I = H.length, F, D, T, O;
      for (da(P), F = 0; F < I; ++F)
        D = H[F], T = Ln(D, this), $.touch0 && $.touch0[2] === D.identifier ? $.touch0[0] = T : $.touch1 && $.touch1[2] === D.identifier && ($.touch1[0] = T);
      if (D = $.that.__zoom, $.touch1) {
        var J = $.touch0[0], oe = $.touch0[1], ee = $.touch1[0], Z = $.touch1[1], se = (se = ee[0] - J[0]) * se + (se = ee[1] - J[1]) * se, Q = (Q = Z[0] - oe[0]) * Q + (Q = Z[1] - oe[1]) * Q;
        D = N(D, Math.sqrt(se / Q)), T = [(J[0] + ee[0]) / 2, (J[1] + ee[1]) / 2], O = [(oe[0] + Z[0]) / 2, (oe[1] + Z[1]) / 2];
      } else if ($.touch0) T = $.touch0[0], O = $.touch0[1];
      else return;
      $.zoom("touch", r(E(D, T, O), $.extent, c));
    }
  }
  function X(P, ...V) {
    if (this.__zooming) {
      var $ = R(this, V).event(P), H = P.changedTouches, I = H.length, F, D;
      for (ip(P), g && clearTimeout(g), g = setTimeout(function() {
        g = null;
      }, x), F = 0; F < I; ++F)
        D = H[F], $.touch0 && $.touch0[2] === D.identifier ? delete $.touch0 : $.touch1 && $.touch1[2] === D.identifier && delete $.touch1;
      if ($.touch1 && !$.touch0 && ($.touch0 = $.touch1, delete $.touch1), $.touch0) $.touch0[1] = this.__zoom.invert($.touch0[0]);
      else if ($.end(), $.taps === 2 && (D = Ln(D, this), Math.hypot(h[0] - D[0], h[1] - D[1]) < S)) {
        var T = un(this).on("dblclick.zoom");
        T && T.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(P) {
    return arguments.length ? (i = typeof P == "function" ? P : vc(+P), C) : i;
  }, C.filter = function(P) {
    return arguments.length ? (e = typeof P == "function" ? P : vc(!!P), C) : e;
  }, C.touchable = function(P) {
    return arguments.length ? (s = typeof P == "function" ? P : vc(!!P), C) : s;
  }, C.extent = function(P) {
    return arguments.length ? (t = typeof P == "function" ? P : vc([[+P[0][0], +P[0][1]], [+P[1][0], +P[1][1]]]), C) : t;
  }, C.scaleExtent = function(P) {
    return arguments.length ? (a[0] = +P[0], a[1] = +P[1], C) : [a[0], a[1]];
  }, C.translateExtent = function(P) {
    return arguments.length ? (c[0][0] = +P[0][0], c[1][0] = +P[1][0], c[0][1] = +P[0][1], c[1][1] = +P[1][1], C) : [[c[0][0], c[0][1]], [c[1][0], c[1][1]]];
  }, C.constrain = function(P) {
    return arguments.length ? (r = P, C) : r;
  }, C.duration = function(P) {
    return arguments.length ? (u = +P, C) : u;
  }, C.interpolate = function(P) {
    return arguments.length ? (f = P, C) : f;
  }, C.on = function() {
    var P = p.on.apply(p, arguments);
    return P === p ? C : P;
  }, C.clickDistance = function(P) {
    return arguments.length ? (_ = (P = +P) * P, C) : Math.sqrt(_);
  }, C.tapDistance = function(P) {
    return arguments.length ? (S = +P, C) : S;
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
}, Ea = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], hb = ["Enter", " ", "Escape"], mb = {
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
var fs;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(fs || (fs = {}));
var Ko;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(Ko || (Ko = {}));
var Ma;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(Ma || (Ma = {}));
const gb = {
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
var ao;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(ao || (ao = {}));
var ru;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(ru || (ru = {}));
var Pe;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(Pe || (Pe = {}));
const Yy = {
  [Pe.Left]: Pe.Right,
  [Pe.Right]: Pe.Left,
  [Pe.Top]: Pe.Bottom,
  [Pe.Bottom]: Pe.Top
}, yb = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, MR = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Hh = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), Fa = (e, t = [0, 0]) => {
  const { width: r, height: i } = Un(e), s = e.origin ?? t, a = r * s[0], c = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - c
  };
}, NR = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const c = typeof a == "string";
    let u = !t.nodeLookup && !c ? a : void 0;
    return t.nodeLookup && (u = c ? t.nodeLookup.get(a) : Hh(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, _u(s, ou(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? Su(i) : { x: 0, y: 0, width: 0, height: 0 };
}, Ha = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = _u(r, ou(s)), i = !0);
  }), i ? Su(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Vh = (e, t, [r, i, s] = [0, 0, 1], a = !1, c = !1) => {
  const u = (t.x - r) / s, f = (t.y - i) / s, p = t.width / s, m = t.height / s, h = [];
  for (const g of e.values()) {
    const { measured: x, selectable: b = !0, hidden: _ = !1 } = g;
    if (c && !b || _)
      continue;
    const S = x.width ?? g.width ?? g.initialWidth ?? 0, C = x.height ?? g.height ?? g.initialHeight ?? 0, { x: N, y: E } = g.internals.positionAbsolute, M = bb(u, f, p, m, N, E, S, C), A = S * C, R = a && M > 0;
    (!g.internals.handleBounds || R || M >= A || g.dragging) && h.push(g);
  }
  return h;
}, PR = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function RR(e, t) {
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
async function jR({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, c) {
  if (e.size === 0)
    return !0;
  const u = RR(e, c), f = Ha(u), p = Wh(f, t, r, (c == null ? void 0 : c.minZoom) ?? s, (c == null ? void 0 : c.maxZoom) ?? a, (c == null ? void 0 : c.padding) ?? 0.1);
  return await i.setViewport(p, {
    duration: c == null ? void 0 : c.duration,
    ease: c == null ? void 0 : c.ease,
    interpolate: c == null ? void 0 : c.interpolate
  }), !0;
}
function vb({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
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
  else u && ei(c.extent) && (h = [
    [c.extent[0][0] + f, c.extent[0][1] + p],
    [c.extent[1][0] + f, c.extent[1][1] + p]
  ]);
  const g = ei(h) ? Jo(t, h, c.measured) : t;
  return (c.measured.width === void 0 || c.measured.height === void 0) && (a == null || a("015", Vn.error015())), {
    position: {
      x: g.x - f + (c.measured.width ?? 0) * m[0],
      y: g.y - p + (c.measured.height ?? 0) * m[1]
    },
    positionAbsolute: g
  };
}
async function IR({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((g) => g.id)), c = [];
  for (const g of r) {
    if (g.deletable === !1)
      continue;
    const x = a.has(g.id), b = !x && g.parentId && c.find((_) => _.id === g.parentId);
    (x || b) && c.push(g);
  }
  const u = new Set(t.map((g) => g.id)), f = i.filter((g) => g.deletable !== !1), m = PR(c, f);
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
const ps = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), Jo = (e = { x: 0, y: 0 }, t, r) => ({
  x: ps(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: ps(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function xb(e, t, r) {
  const { width: i, height: s } = Un(r), { x: a, y: c } = r.internals.positionAbsolute;
  return Jo(e, [
    [a, c],
    [a + i, c + s]
  ], t);
}
const Gy = (e, t, r) => e < t ? ps(Math.abs(e - t), 1, t) / t : e > r ? -ps(Math.abs(e - r), 1, t) / t : 0, Bh = (e, t, r = 15, i = 40) => {
  const s = Gy(e.x, i, t.width - i) * r, a = Gy(e.y, i, t.height - i) * r;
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
}), Na = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Hh(e) ? e.internals.positionAbsolute : Fa(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, ou = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Hh(e) ? e.internals.positionAbsolute : Fa(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, wb = (e, t) => Su(_u(Gp(e), Gp(t))), bb = (e, t, r, i, s, a, c, u) => {
  const f = Math.max(0, Math.min(e + r, s + c) - Math.max(e, s)), p = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(f * p);
}, iu = (e, t) => bb(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), Xy = (e) => Fn(e.width) && Fn(e.height) && Fn(e.x) && Fn(e.y), Fn = (e) => !isNaN(e) && isFinite(e), kb = (e, t) => (r, i) => {
}, Va = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), Ba = ({ x: e, y: t }, [r, i, s], a = !1, c = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? Va(u, c) : u;
}, hs = ({ x: e, y: t }, [r, i, s]) => ({
  x: e * s + r,
  y: t * s + i
});
function Ui(e, t) {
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
function TR(e, t, r) {
  if (typeof e == "string" || typeof e == "number") {
    const i = Ui(e, r), s = Ui(e, t);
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
    const i = Ui(e.top ?? e.y ?? 0, r), s = Ui(e.bottom ?? e.y ?? 0, r), a = Ui(e.left ?? e.x ?? 0, t), c = Ui(e.right ?? e.x ?? 0, t);
    return { top: i, right: c, bottom: s, left: a, x: a + c, y: i + s };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function DR(e, t, r, i, s, a) {
  const { x: c, y: u } = hs(e, [t, r, i]), { x: f, y: p } = hs({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), m = s - f, h = a - p;
  return {
    left: Math.floor(c),
    top: Math.floor(u),
    right: Math.floor(m),
    bottom: Math.floor(h)
  };
}
const Wh = (e, t, r, i, s, a) => {
  const c = TR(a, t, r), u = (t - c.x) / e.width, f = (r - c.y) / e.height, p = Math.min(u, f), m = ps(p, i, s), h = e.x + e.width / 2, g = e.y + e.height / 2, x = t / 2 - h * m, b = r / 2 - g * m, _ = DR(e, x, b, m, t, r), S = {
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
}, Pa = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function ei(e) {
  return e != null && e !== "parent";
}
function Un(e) {
  var t, r;
  return {
    width: ((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight ?? 0
  };
}
function _b(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function Sb(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, c = i.get(r);
  if (c) {
    const u = c.origin || s;
    a.x += c.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += c.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function Ky(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function AR() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function zR(e) {
  return { ...mb, ...e || {} };
}
function Cb(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function wa(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: c } = Hn(e), u = Ba({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: c - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: f, y: p } = r ? Va(u, t) : u;
  return {
    xSnapped: f,
    ySnapped: p,
    ...u
  };
}
const Uh = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), Eb = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, OR = ["INPUT", "SELECT", "TEXTAREA"];
function Mb(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : OR.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const Nb = (e) => "clientX" in e, Hn = (e, t) => {
  var a, c;
  const r = Nb(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (c = e.touches) == null ? void 0 : c[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, qy = (e, t, r, i, s) => {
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
      ...Uh(c)
    };
  });
};
function Pb({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: c, targetControlY: u }) {
  const f = e * 0.125 + s * 0.375 + c * 0.375 + r * 0.125, p = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, m = Math.abs(f - e), h = Math.abs(p - t);
  return [f, p, m, h];
}
function xc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Qy({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case Pe.Left:
      return [t - xc(t - i, a), r];
    case Pe.Right:
      return [t + xc(i - t, a), r];
    case Pe.Top:
      return [t, r - xc(r - s, a)];
    case Pe.Bottom:
      return [t, r + xc(s - r, a)];
  }
}
function Yh({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top, curvature: c = 0.25 }) {
  const [u, f] = Qy({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c
  }), [p, m] = Qy({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c
  }), [h, g, x, b] = Pb({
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
function Rb({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, c = Math.abs(i - t) / 2, u = i < t ? i + c : i - c;
  return [a, u, s, c];
}
function LR({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const c = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return c + u;
}
function $R({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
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
const FR = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, HR = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), VR = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", Vn.error006()), t;
  const i = r.getEdgeId || FR;
  let s;
  return yb(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, HR(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function jb({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, c, u] = Rb({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, c, u];
}
const Zy = {
  [Pe.Left]: { x: -1, y: 0 },
  [Pe.Right]: { x: 1, y: 0 },
  [Pe.Top]: { x: 0, y: -1 },
  [Pe.Bottom]: { x: 0, y: 1 }
}, BR = ({ source: e, sourcePosition: t = Pe.Bottom, target: r }) => t === Pe.Left || t === Pe.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, Jy = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), WR = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function UR({ source: e, sourcePosition: t = Pe.Bottom, target: r, targetPosition: i = Pe.Top, center: s, offset: a, stepPosition: c }) {
  const u = Zy[t], f = Zy[i], p = { x: e.x + u.x * a, y: e.y + u.y * a }, m = { x: r.x + f.x * a, y: r.y + f.y * a }, h = BR({
    source: p,
    sourcePosition: t,
    target: m
  }), g = h.x !== 0 ? "x" : "y", x = h[g];
  let b = [], _, S;
  const C = { x: 0, y: 0 }, N = { x: 0, y: 0 }, [, , E, M] = Rb({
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
    ], B = [
      { x: p.x, y: S },
      { x: m.x, y: S }
    ];
    u[g] === x ? b = g === "x" ? L : B : b = g === "x" ? B : L;
  } else {
    const L = [{ x: p.x, y: m.y }], B = [{ x: m.x, y: p.y }];
    if (g === "x" ? b = u.x === x ? B : L : b = u.y === x ? L : B, t === i) {
      const P = Math.abs(e[g] - r[g]);
      if (P <= a) {
        const V = Math.min(a - 1, a - P);
        u[g] === x ? C[g] = (p[g] > e[g] ? -1 : 1) * V : N[g] = (m[g] > r[g] ? -1 : 1) * V;
      }
    }
    if (t !== i) {
      const P = g === "x" ? "y" : "x", V = u[g] === f[P], $ = p[P] > m[P], H = p[P] < m[P];
      (u[g] === 1 && (!V && $ || V && H) || u[g] !== 1 && (!V && H || V && $)) && (b = g === "x" ? L : B);
    }
    const K = { x: p.x + C.x, y: p.y + C.y }, U = { x: m.x + N.x, y: m.y + N.y }, G = Math.max(Math.abs(K.x - b[0].x), Math.abs(U.x - b[0].x)), X = Math.max(Math.abs(K.y - b[0].y), Math.abs(U.y - b[0].y));
    G >= X ? (_ = (K.x + U.x) / 2, S = b[0].y) : (_ = b[0].x, S = (K.y + U.y) / 2);
  }
  const A = { x: p.x + C.x, y: p.y + C.y }, R = { x: m.x + N.x, y: m.y + N.y }, z = [];
  for (const L of [e, A, ...b, R, r]) {
    const [B, K] = z.slice(-2);
    K && WR(B, K, L) && z.pop(), z.push(L);
  }
  return [z, _, S, E, M];
}
function YR(e, t, r, i) {
  const s = Math.min(Jy(e, t) / 2, Jy(t, r) / 2, i), { x: a, y: c } = t;
  if (e.x === a && a === r.x || e.y === c && c === r.y)
    return `L${a} ${c}`;
  if (e.y === c) {
    const p = e.x < r.x ? -1 : 1, m = e.y < r.y ? 1 : -1;
    return `L ${a + s * p},${c}Q ${a},${c} ${a},${c + s * m}`;
  }
  const u = e.x < r.x ? 1 : -1, f = e.y < r.y ? -1 : 1;
  return `L ${a},${c + s * f}Q ${a},${c} ${a + s * u},${c}`;
}
function Xp({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top, borderRadius: c = 5, centerX: u, centerY: f, offset: p = 20, stepPosition: m = 0.5 }) {
  const [h, g, x, b, _] = UR({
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
    S += YR(h[C - 1], h[C], h[C + 1], c);
  return S += `L${h[h.length - 1].x} ${h[h.length - 1].y}`, [S, g, x, b, _];
}
function ev(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function GR(e) {
  var h;
  const { sourceNode: t, targetNode: r } = e;
  if (!ev(t) || !ev(r))
    return null;
  const i = t.internals.handleBounds || tv(t.handles), s = r.internals.handleBounds || tv(r.handles), a = nv((i == null ? void 0 : i.source) ?? [], e.sourceHandle), c = nv(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === fs.Strict ? (s == null ? void 0 : s.target) ?? [] : ((s == null ? void 0 : s.target) ?? []).concat((s == null ? void 0 : s.source) ?? []),
    e.targetHandle
  );
  if (!a || !c)
    return (h = e.onError) == null || h.call(e, "008", Vn.error008(a ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const u = (a == null ? void 0 : a.position) || Pe.Bottom, f = (c == null ? void 0 : c.position) || Pe.Top, p = ti(t, a, u), m = ti(r, c, f);
  return {
    sourceX: p.x,
    sourceY: p.y,
    targetX: m.x,
    targetY: m.y,
    sourcePosition: u,
    targetPosition: f
  };
}
function tv(e) {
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
function ti(e, t, r = Pe.Left, i = !1) {
  const s = ((t == null ? void 0 : t.x) ?? 0) + e.internals.positionAbsolute.x, a = ((t == null ? void 0 : t.y) ?? 0) + e.internals.positionAbsolute.y, { width: c, height: u } = t ?? Un(e);
  if (i)
    return { x: s + c / 2, y: a + u / 2 };
  switch ((t == null ? void 0 : t.position) ?? r) {
    case Pe.Top:
      return { x: s + c / 2, y: a };
    case Pe.Right:
      return { x: s + c, y: a + u / 2 };
    case Pe.Bottom:
      return { x: s + c / 2, y: a + u };
    case Pe.Left:
      return { x: s, y: a + u / 2 };
  }
}
function nv(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function Kp(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function XR(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((c, u) => ([u.markerStart || i, u.markerEnd || s].forEach((f) => {
    if (f && typeof f == "object") {
      const p = Kp(f, t);
      a.has(p) || (c.push({ id: p, color: f.color || r, ...f }), a.add(p));
    }
  }), c), []).sort((c, u) => c.id.localeCompare(u.id));
}
const Ib = 1e3, KR = 10, Gh = {
  nodeOrigin: [0, 0],
  nodeExtent: Ea,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, qR = {
  ...Gh,
  checkEquality: !0
};
function Xh(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function QR(e, t, r) {
  const i = Xh(Gh, r);
  for (const s of e.values())
    if (s.parentId)
      qh(s, e, t, i);
    else {
      const a = Fa(s, i.nodeOrigin), c = ei(s.extent) ? s.extent : i.nodeExtent, u = Jo(a, c, Un(s));
      s.internals.positionAbsolute = u;
    }
}
function ZR(e, t) {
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
function Kh(e) {
  return e === "manual";
}
function qp(e, t, r, i = {}) {
  var m, h;
  const s = Xh(qR, i), a = { i: 0 }, c = new Map(t), u = s != null && s.elevateNodesOnSelect && !Kh(s.zIndexMode) ? Ib : 0;
  let f = e.length > 0, p = !1;
  t.clear(), r.clear();
  for (const g of e) {
    let x = c.get(g.id);
    if (s.checkEquality && g === (x == null ? void 0 : x.internals.userNode))
      t.set(g.id, x);
    else {
      const b = Fa(g, s.nodeOrigin), _ = ei(g.extent) ? g.extent : s.nodeExtent, S = Jo(b, _, Un(g));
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
          handleBounds: ZR(g, x),
          z: Tb(g, u, s.zIndexMode),
          userNode: g
        }
      }, t.set(g.id, x);
    }
    (x.measured === void 0 || x.measured.width === void 0 || x.measured.height === void 0) && !x.hidden && (f = !1), g.parentId && qh(x, t, r, i, a), p || (p = g.selected ?? !1);
  }
  return { nodesInitialized: f, hasSelectedNodes: p };
}
function JR(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function qh(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: c, nodeExtent: u, zIndexMode: f } = Xh(Gh, i), p = e.parentId, m = t.get(p);
  if (!m) {
    console.warn(`Parent node ${p} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  JR(e, r), s && !m.parentId && m.internals.rootParentIndex === void 0 && f === "auto" && (m.internals.rootParentIndex = ++s.i, m.internals.z = m.internals.z + s.i * KR), s && m.internals.rootParentIndex !== void 0 && (s.i = m.internals.rootParentIndex);
  const h = a && !Kh(f) ? Ib : 0, { x: g, y: x, z: b } = e5(e, m, c, u, h, f), { positionAbsolute: _ } = e.internals, S = g !== _.x || x !== _.y;
  (S || b !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: S ? { x: g, y: x } : _,
      z: b
    }
  });
}
function Tb(e, t, r) {
  const i = Fn(e.zIndex) ? e.zIndex : 0;
  return Kh(r) ? i : i + (e.selected ? t : 0);
}
function e5(e, t, r, i, s, a) {
  const { x: c, y: u } = t.internals.positionAbsolute, f = Un(e), p = Fa(e, r), m = ei(e.extent) ? Jo(p, e.extent, f) : p;
  let h = Jo({ x: c + m.x, y: u + m.y }, i, f);
  e.extent === "parent" && (h = xb(h, f, t));
  const g = Tb(e, s, a), x = t.internals.z ?? 0;
  return {
    x: h.x,
    y: h.y,
    z: x >= g ? x + 1 : g
  };
}
function Qh(e, t, r, i = [0, 0]) {
  var c;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const f = t.get(u.parentId);
    if (!f)
      continue;
    const p = ((c = a.get(u.parentId)) == null ? void 0 : c.expandedRect) ?? Na(f), m = wb(p, u.rect);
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
function t5(e, t, r, i, s, a, c) {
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
    const _ = Uh(x.nodeElement), S = b.measured.width !== _.width || b.measured.height !== _.height;
    if (!!(_.width && _.height && (S || !b.internals.handleBounds || x.force))) {
      const N = x.nodeElement.getBoundingClientRect(), E = ei(b.extent) ? b.extent : a;
      let { positionAbsolute: M } = b.internals;
      if (b.parentId && b.extent === "parent") {
        const R = t.get(b.parentId);
        R && (M = xb(M, _, R));
      } else E && (M = Jo(M, E, _));
      const A = {
        ...b,
        measured: _,
        internals: {
          ...b.internals,
          positionAbsolute: M,
          handleBounds: {
            source: qy("source", x.nodeElement, N, h, b.id),
            target: qy("target", x.nodeElement, N, h, b.id)
          }
        }
      };
      t.set(b.id, A), b.parentId && qh(A, t, r, { nodeOrigin: s, zIndexMode: c }), f = !0, S && (p.push({
        id: b.id,
        type: "dimensions",
        dimensions: _
      }), b.expandParent && b.parentId && g.push({
        id: b.id,
        parentId: b.parentId,
        rect: Na(A, s)
      }));
    }
  }
  if (g.length > 0) {
    const x = Qh(g, t, r, s);
    p.push(...x);
  }
  return { changes: p, updatedInternals: f };
}
async function n5({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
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
function rv(e, t, r, i, s, a) {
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
function Db(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: c = null, targetHandle: u = null } = i, f = { edgeId: i.id, source: s, target: a, sourceHandle: c, targetHandle: u }, p = `${s}-${c}--${a}-${u}`, m = `${a}-${u}--${s}-${c}`;
    rv("source", f, m, e, s, c), rv("target", f, p, e, a, u), t.set(i.id, i);
  }
}
function Ab(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : Ab(r, t) : !1;
}
function ov(e, t, r) {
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
function r5(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [c, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !Ab(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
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
function o5({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, c = Va(a, t);
  return {
    x: c.x - a.x,
    y: c.y - a.y
  };
}
function i5({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, c = 0, u = /* @__PURE__ */ new Map(), f = !1, p = { x: 0, y: 0 }, m = null, h = !1, g = null, x = !1, b = !1, _ = null;
  function S({ noDragClassName: N, handleSelector: E, domNode: M, isSelectable: A, nodeId: R, nodeClickDistance: z = 0 }) {
    g = un(M);
    function L({ x: G, y: X }) {
      const { nodeLookup: P, nodeExtent: V, snapGrid: $, snapToGrid: H, nodeOrigin: I, onNodeDrag: F, onSelectionDrag: D, onError: T, updateNodePositions: O } = t();
      a = { x: G, y: X };
      let J = !1;
      const oe = u.size > 1, ee = oe && V ? Gp(Ha(u)) : null, Z = oe && H ? o5({
        dragItems: u,
        snapGrid: $,
        x: G,
        y: X
      }) : null;
      for (const [se, Q] of u) {
        if (!P.has(se))
          continue;
        let re = { x: G - Q.distance.x, y: X - Q.distance.y };
        H && (re = Z ? {
          x: Math.round(re.x + Z.x),
          y: Math.round(re.y + Z.y)
        } : Va(re, $));
        let ae = null;
        if (oe && V && !Q.extent && ee) {
          const { positionAbsolute: ce } = Q.internals, fe = ce.x - ee.x + V[0][0], xe = ce.x + Q.measured.width - ee.x2 + V[1][0], Re = ce.y - ee.y + V[0][1], je = ce.y + Q.measured.height - ee.y2 + V[1][1];
          ae = [
            [fe, Re],
            [xe, je]
          ];
        }
        const { position: pe, positionAbsolute: ge } = vb({
          nodeId: se,
          nextPosition: re,
          nodeLookup: P,
          nodeExtent: ae || V,
          nodeOrigin: I,
          onError: T
        });
        J = J || Q.position.x !== pe.x || Q.position.y !== pe.y, Q.position = pe, Q.internals.positionAbsolute = ge;
      }
      if (b = b || J, !!J && (O(u, !0), _ && (i || F || !R && D))) {
        const [se, Q] = sp({
          nodeId: R,
          dragItems: u,
          nodeLookup: P
        });
        i == null || i(_, u, se, Q), F == null || F(_, se, Q), R || D == null || D(_, Q);
      }
    }
    async function B() {
      if (!m)
        return;
      const { transform: G, panBy: X, autoPanSpeed: P, autoPanOnNodeDrag: V } = t();
      if (!V) {
        f = !1, cancelAnimationFrame(c);
        return;
      }
      const [$, H] = Bh(p, m, P);
      ($ !== 0 || H !== 0) && (a.x = (a.x ?? 0) - $ / G[2], a.y = (a.y ?? 0) - H / G[2], await X({ x: $, y: H }) && L(a)), c = requestAnimationFrame(B);
    }
    function K(G) {
      var ee, Z;
      const { nodeLookup: X, multiSelectionActive: P, nodesDraggable: V, transform: $, snapGrid: H, snapToGrid: I, selectNodesOnDrag: F, onNodeDragStart: D, onSelectionDragStart: T, unselectNodesAndEdges: O } = t();
      h = !0;
      const J = !!R && !P && !((ee = X.get(R)) != null && ee.selected);
      (!F || !A) && !P && R && ((Z = X.get(R)) != null && Z.selected || O()), A && F && R && (e == null || e(R));
      const oe = wa(G.sourceEvent, { transform: $, snapGrid: H, snapToGrid: I, containerBounds: m });
      if (a = oe, u = r5(X, V, oe, R, J), u.size > 0 && (r || D || !R && T)) {
        const [se, Q] = sp({
          nodeId: R,
          dragItems: u,
          nodeLookup: X
        });
        r == null || r(G.sourceEvent, u, se, Q), D == null || D(G.sourceEvent, se, Q), R || T == null || T(G.sourceEvent, Q);
      }
    }
    const U = V1().clickDistance(z).on("start", (G) => {
      const { domNode: X, nodeDragThreshold: P, transform: V, snapGrid: $, snapToGrid: H } = t();
      m = (X == null ? void 0 : X.getBoundingClientRect()) || null, x = !1, b = !1, _ = G.sourceEvent, P === 0 && K(G), a = wa(G.sourceEvent, { transform: V, snapGrid: $, snapToGrid: H, containerBounds: m }), p = Hn(G.sourceEvent, m);
    }).on("drag", (G) => {
      const { autoPanOnNodeDrag: X, transform: P, snapGrid: V, snapToGrid: $, nodeDragThreshold: H, nodeLookup: I } = t(), F = wa(G.sourceEvent, { transform: P, snapGrid: V, snapToGrid: $, containerBounds: m });
      if (_ = G.sourceEvent, (G.sourceEvent.type === "touchmove" && G.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      R && !I.has(R)) && (x = !0), !x) {
        if (!f && X && h && (f = !0, B()), !h) {
          const D = Hn(G.sourceEvent, m), T = D.x - p.x, O = D.y - p.y;
          Math.sqrt(T * T + O * O) > H && K(G);
        }
        (a.x !== F.xSnapped || a.y !== F.ySnapped) && u && h && (p = Hn(G.sourceEvent, m), L(F));
      }
    }).on("end", (G) => {
      if (!h || x) {
        x && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (f = !1, h = !1, cancelAnimationFrame(c), u.size > 0) {
        const { nodeLookup: X, updateNodePositions: P, onNodeDragStop: V, onSelectionDragStop: $ } = t();
        if (b && (P(u, !1), b = !1), s || V || !R && $) {
          const [H, I] = sp({
            nodeId: R,
            dragItems: u,
            nodeLookup: X,
            dragging: !1
          });
          s == null || s(G.sourceEvent, u, H, I), V == null || V(G.sourceEvent, H, I), R || $ == null || $(G.sourceEvent, I);
        }
      }
    }).filter((G) => {
      const X = G.target;
      return !G.button && (!N || !ov(X, `.${N}`, M)) && (!E || ov(X, E, M));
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
function s5(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    iu(s, Na(a)) > 0 && i.push(a);
  return i;
}
const a5 = 250;
function l5(e, t, r, i) {
  var u, f;
  let s = [], a = 1 / 0;
  const c = s5(e, r, t + a5);
  for (const p of c) {
    const m = [...((u = p.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((f = p.internals.handleBounds) == null ? void 0 : f.target) ?? []];
    for (const h of m) {
      if (i.nodeId === h.nodeId && i.type === h.type && i.id === h.id)
        continue;
      const { x: g, y: x } = ti(p, h, h.position, !0), b = Math.sqrt(Math.pow(g - e.x, 2) + Math.pow(x - e.y, 2));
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
function zb(e, t, r, i, s, a = !1) {
  var p, m, h;
  const c = i.get(e);
  if (!c)
    return null;
  const u = s === "strict" ? (p = c.internals.handleBounds) == null ? void 0 : p[t] : [...((m = c.internals.handleBounds) == null ? void 0 : m.source) ?? [], ...((h = c.internals.handleBounds) == null ? void 0 : h.target) ?? []], f = (r ? u == null ? void 0 : u.find((g) => g.id === r) : u == null ? void 0 : u[0]) ?? null;
  return f && a ? { ...f, ...ti(c, f, f.position, !0) } : f;
}
function Ob(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function c5(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const Lb = () => !0;
function u5(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: c, domNode: u, nodeLookup: f, lib: p, autoPanOnConnect: m, flowId: h, panBy: g, cancelConnection: x, onConnectStart: b, onConnect: _, onConnectEnd: S, isValidConnection: C = Lb, onReconnectEnd: N, updateConnection: E, getTransform: M, getFromHandle: A, autoPanSpeed: R, dragThreshold: z = 1, handleDomNode: L }) {
  const B = Eb(e.target);
  let K = 0, U;
  const { x: G, y: X } = Hn(e), P = Ob(a, L), V = u == null ? void 0 : u.getBoundingClientRect();
  let $ = !1;
  if (!V || !P)
    return;
  const H = zb(s, P, i, f, t);
  if (!H)
    return;
  let I = Hn(e, V), F = !1, D = null, T = !1, O = null;
  function J() {
    if (!m || !V)
      return;
    const [pe, ge] = Bh(I, V, R);
    g({ x: pe, y: ge }), K = requestAnimationFrame(J);
  }
  const oe = {
    ...H,
    nodeId: s,
    type: P,
    position: H.position
  }, ee = f.get(s);
  let se = {
    inProgress: !0,
    isValid: null,
    from: ti(ee, oe, Pe.Left, !0),
    fromHandle: oe,
    fromPosition: oe.position,
    fromNode: ee,
    to: I,
    toHandle: null,
    toPosition: Yy[oe.position],
    toNode: null,
    pointer: I
  };
  function Q() {
    $ = !0, E(se), b == null || b(e, { nodeId: s, handleId: i, handleType: P });
  }
  z === 0 && Q();
  function re(pe) {
    if (!$) {
      const { x: je, y: et } = Hn(pe), kt = je - G, at = et - X;
      if (!(kt * kt + at * at > z * z))
        return;
      Q();
    }
    if (!A() || !oe) {
      ae(pe);
      return;
    }
    const ge = M();
    I = Hn(pe, V), U = l5(Ba(I, ge, !1, [1, 1]), r, f, oe), F || (J(), F = !0);
    const ce = $b(pe, {
      handle: U,
      connectionMode: t,
      fromNodeId: s,
      fromHandleId: i,
      fromType: c ? "target" : "source",
      isValidConnection: C,
      doc: B,
      lib: p,
      flowId: h,
      nodeLookup: f
    });
    O = ce.handleDomNode, D = ce.connection, T = c5(!!U, ce.isValid);
    const fe = f.get(s), xe = fe ? ti(fe, oe, Pe.Left, !0) : se.from, Re = {
      ...se,
      from: xe,
      isValid: T,
      to: ce.toHandle && T ? hs({ x: ce.toHandle.x, y: ce.toHandle.y }, ge) : I,
      toHandle: ce.toHandle,
      toPosition: T && ce.toHandle ? ce.toHandle.position : Yy[oe.position],
      toNode: ce.toHandle ? f.get(ce.toHandle.nodeId) : null,
      pointer: I
    };
    E(Re), se = Re;
  }
  function ae(pe) {
    if (!("touches" in pe && pe.touches.length > 0)) {
      if ($) {
        (U || O) && D && T && (_ == null || _(D));
        const { inProgress: ge, ...ce } = se, fe = {
          ...ce,
          toPosition: se.toHandle ? se.toPosition : null
        };
        S == null || S(pe, fe), a && (N == null || N(pe, fe));
      }
      x(), cancelAnimationFrame(K), F = !1, T = !1, D = null, O = null, B.removeEventListener("mousemove", re), B.removeEventListener("mouseup", ae), B.removeEventListener("touchmove", re), B.removeEventListener("touchend", ae);
    }
  }
  B.addEventListener("mousemove", re), B.addEventListener("mouseup", ae), B.addEventListener("touchmove", re), B.addEventListener("touchend", ae);
}
function $b(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: c, lib: u, flowId: f, isValidConnection: p = Lb, nodeLookup: m }) {
  const h = a === "target", g = t ? c.querySelector(`.${u}-flow__handle[data-id="${f}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x, y: b } = Hn(e), _ = c.elementFromPoint(x, b), S = _ != null && _.classList.contains(`${u}-flow__handle`) ? _ : g, C = {
    handleDomNode: S,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (S) {
    const N = Ob(void 0, S), E = S.getAttribute("data-nodeid"), M = S.getAttribute("data-handleid"), A = S.classList.contains("connectable"), R = S.classList.contains("connectableend");
    if (!E || !N)
      return C;
    const z = {
      source: h ? E : i,
      sourceHandle: h ? M : s,
      target: h ? i : E,
      targetHandle: h ? s : M
    };
    C.connection = z;
    const B = A && R && (r === fs.Strict ? h && N === "source" || !h && N === "target" : E !== i || M !== s);
    C.isValid = B && p(z), C.toHandle = zb(E, N, M, m, r, !0);
  }
  return C;
}
const Qp = {
  onPointerDown: u5,
  isValid: $b
};
function d5({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = un(e);
  function a({ translateExtent: u, width: f, height: p, zoomStep: m = 1, pannable: h = !0, zoomable: g = !0, inversePan: x = !1 }) {
    const b = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const M = r(), A = E.sourceEvent.ctrlKey && Pa() ? 10 : 1, R = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * m, z = M[2] * Math.pow(2, R * A);
      t.scaleTo(z);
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
      ], R = [A[0] - _[0], A[1] - _[1]];
      _ = A;
      const z = i() * Math.max(M[2], Math.log(M[2])) * (x ? -1 : 1), L = {
        x: M[0] - R[0] * z,
        y: M[1] - R[1] * z
      }, B = [
        [0, 0],
        [f, p]
      ];
      t.setViewportConstrained({
        x: L.x,
        y: L.y,
        zoom: M[2]
      }, B, u);
    }, N = pb().on("start", S).on("zoom", h ? C : null).on("zoom.wheel", g ? b : null);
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
}), ap = ({ x: e, y: t, zoom: r }) => ku.translate(e, t).scale(r), so = (e, t) => e.target.closest(`.${t}`), Fb = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), f5 = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, lp = (e, t = 0, r = f5, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, Hb = (e) => {
  const t = e.ctrlKey && Pa() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function p5({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: c, onPanZoomStart: u, onPanZoom: f, onPanZoomEnd: p }) {
  return (m) => {
    if (so(m, t))
      return m.ctrlKey && m.preventDefault(), !1;
    m.preventDefault(), m.stopImmediatePropagation();
    const h = r.property("__zoom").k || 1;
    if (m.ctrlKey && c) {
      const S = Ln(m), C = Hb(m), N = h * Math.pow(2, C);
      i.scaleTo(r, N, S, m);
      return;
    }
    const g = m.deltaMode === 1 ? 20 : 1;
    let x = s === Ko.Vertical ? 0 : m.deltaX * g, b = s === Ko.Horizontal ? 0 : m.deltaY * g;
    !Pa() && m.shiftKey && s !== Ko.Vertical && (x = m.deltaY * g, b = 0), i.translateBy(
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
function h5({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", c = !t && a && !i.ctrlKey, u = so(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), c || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function m5({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, c, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = Cu(i.transform);
    e.mouseButton = ((c = i.sourceEvent) == null ? void 0 : c.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function g5({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var c, u;
    e.usedRightMouseButton = !!(r && Fb(t, e.mouseButton ?? 0)), (c = a.sourceEvent) != null && c.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, Cu(a.transform)));
  };
}
function y5({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (c) => {
    var u;
    if (!((u = c.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && Fb(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && c.sourceEvent && a(c.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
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
function v5({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: c, userSelectionActive: u, noWheelClassName: f, noPanClassName: p, lib: m, connectionInProgress: h }) {
  return (g) => {
    var C;
    const x = t || r, b = i && g.ctrlKey, _ = g.type === "wheel";
    if (g.button === 1 && g.type === "mousedown" && (so(g, `${m}-flow__node`) || so(g, `${m}-flow__edge`) || so(g, `${m}-flow__selection`) || so(g, `${m}-flow__nodesselection`)))
      return !0;
    if (!s && !x && !a && !c && !i || u || h && !_ || so(g, f) && _ || so(g, p) && (!_ || a && _ && !t) || !i && g.ctrlKey && _)
      return !1;
    if (!i && g.type === "touchstart" && ((C = g.touches) == null ? void 0 : C.length) > 1)
      return g.preventDefault(), !1;
    if (!x && !a && !b && _ || !s && (g.type === "mousedown" || g.type === "touchstart") || Array.isArray(s) && !s.includes(g.button) && g.type === "mousedown")
      return !1;
    const S = Array.isArray(s) && s.includes(g.button) || !g.button || g.button <= 1;
    return (!g.ctrlKey || _ || e) && S;
  };
}
function x5({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: c, onPanZoomEnd: u, onDraggingChange: f }) {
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
  const g = typeof ResizeObserver < "u" ? new ResizeObserver((X) => {
    const P = X[0];
    P != null && P.contentRect && (h = [
      [0, 0],
      [P.contentRect.width, P.contentRect.height]
    ]);
  }) : null;
  g == null || g.observe(e);
  const x = pb().extent(() => h).scaleExtent([t, r]).translateExtent(i), b = un(e).call(x);
  M({
    x: s.x,
    y: s.y,
    zoom: ps(s.zoom, t, r)
  }, [
    [0, 0],
    [m.width, m.height]
  ], i);
  const _ = b.on("wheel.zoom"), S = b.on("dblclick.zoom");
  x.wheelDelta(Hb);
  async function C(X, P) {
    return b ? new Promise((V) => {
      x == null || x.interpolate((P == null ? void 0 : P.interpolate) === "linear" ? xa : Lc).transform(lp(b, P == null ? void 0 : P.duration, P == null ? void 0 : P.ease, () => V(!0)), X);
    }) : !1;
  }
  function N({ noWheelClassName: X, noPanClassName: P, onPaneContextMenu: V, userSelectionActive: $, panOnScroll: H, panOnDrag: I, panOnScrollMode: F, panOnScrollSpeed: D, preventScrolling: T, zoomOnPinch: O, zoomOnScroll: J, zoomOnDoubleClick: oe, panActivationKeyPressed: ee = !1, zoomActivationKeyPressed: Z, lib: se, onTransformChange: Q, connectionInProgress: re, paneClickDistance: ae, selectionOnDrag: pe }) {
    $ && !p.isZoomingOrPanning && x.on("zoom", null);
    const ge = H && !Z && !$;
    x.clickDistance(pe ? 1 / 0 : !Fn(ae) || ae < 0 ? 0 : ae);
    const ce = ge ? p5({
      zoomPanValues: p,
      noWheelClassName: X,
      d3Selection: b,
      d3Zoom: x,
      panOnScrollMode: F,
      panOnScrollSpeed: D,
      zoomOnPinch: O,
      onPanZoomStart: c,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : h5({
      noWheelClassName: X,
      preventScrolling: T,
      d3ZoomHandler: _
    });
    b.on("wheel.zoom", ce, { passive: !1 });
    const fe = m5({
      zoomPanValues: p,
      onDraggingChange: f,
      onPanZoomStart: c
    });
    x.on("start", fe);
    const xe = g5({
      zoomPanValues: p,
      panOnDrag: I,
      onPaneContextMenu: !!V,
      onPanZoom: a,
      onTransformChange: Q
    });
    x.on("zoom", xe);
    const Re = y5({
      zoomPanValues: p,
      panOnDrag: I,
      panOnScroll: H,
      onPaneContextMenu: V,
      onPanZoomEnd: u,
      onDraggingChange: f
    });
    x.on("end", Re);
    const je = v5({
      panActivationKeyPressed: ee,
      zoomActivationKeyPressed: Z,
      panOnDrag: I,
      zoomOnScroll: J,
      panOnScroll: H,
      zoomOnDoubleClick: oe,
      zoomOnPinch: O,
      userSelectionActive: $,
      noPanClassName: P,
      noWheelClassName: X,
      lib: se,
      connectionInProgress: re
    });
    x.filter(je), oe ? b.on("dblclick.zoom", S) : b.on("dblclick.zoom", null);
  }
  function E() {
    x.on("zoom", null), g == null || g.disconnect();
  }
  async function M(X, P, V) {
    const $ = ap(X), H = x == null ? void 0 : x.constrain()($, P, V);
    return H && await C(H), H;
  }
  async function A(X, P) {
    const V = ap(X);
    return await C(V, P), V;
  }
  function R(X) {
    if (b) {
      const P = ap(X), V = b.property("__zoom");
      (V.k !== X.zoom || V.x !== X.x || V.y !== X.y) && (x == null || x.transform(b, P, null, { sync: !0 }));
    }
  }
  function z() {
    const X = b ? fb(b.node()) : { x: 0, y: 0, k: 1 };
    return { x: X.x, y: X.y, zoom: X.k };
  }
  async function L(X, P) {
    return b ? new Promise((V) => {
      x == null || x.interpolate((P == null ? void 0 : P.interpolate) === "linear" ? xa : Lc).scaleTo(lp(b, P == null ? void 0 : P.duration, P == null ? void 0 : P.ease, () => V(!0)), X);
    }) : !1;
  }
  async function B(X, P) {
    return b ? new Promise((V) => {
      x == null || x.interpolate((P == null ? void 0 : P.interpolate) === "linear" ? xa : Lc).scaleBy(lp(b, P == null ? void 0 : P.duration, P == null ? void 0 : P.ease, () => V(!0)), X);
    }) : !1;
  }
  function K(X) {
    x == null || x.scaleExtent(X);
  }
  function U(X) {
    x == null || x.translateExtent(X);
  }
  function G(X) {
    const P = !Fn(X) || X < 0 ? 0 : X;
    x == null || x.clickDistance(P);
  }
  return {
    update: N,
    destroy: E,
    setViewport: A,
    setViewportConstrained: M,
    getViewport: z,
    scaleTo: L,
    scaleBy: B,
    setScaleExtent: K,
    setTranslateExtent: U,
    syncViewport: R,
    setClickDistance: G
  };
}
var ms;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(ms || (ms = {}));
function w5({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const c = e - t, u = r - i, f = [c > 0 ? 1 : c < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return c && s && (f[0] = f[0] * -1), u && a && (f[1] = f[1] * -1), f;
}
function iv(e) {
  const t = e.includes("right") || e.includes("left"), r = e.includes("bottom") || e.includes("top"), i = e.includes("left"), s = e.includes("top");
  return {
    isHorizontal: t,
    isVertical: r,
    affectsX: i,
    affectsY: s
  };
}
function ro(e, t) {
  return Math.max(0, t - e);
}
function oo(e, t) {
  return Math.max(0, e - t);
}
function wc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function sv(e, t) {
  return e ? !t : t;
}
function b5(e, t, r, i, s, a, c, u) {
  let { affectsX: f, affectsY: p } = t;
  const { isHorizontal: m, isVertical: h } = t, g = m && h, { xSnapped: x, ySnapped: b } = r, { minWidth: _, maxWidth: S, minHeight: C, maxHeight: N } = i, { x: E, y: M, width: A, height: R, aspectRatio: z } = e;
  let L = Math.floor(m ? x - e.pointerX : 0), B = Math.floor(h ? b - e.pointerY : 0);
  const K = A + (f ? -L : L), U = R + (p ? -B : B), G = -a[0] * A, X = -a[1] * R;
  let P = wc(K, _, S), V = wc(U, C, N);
  if (c) {
    let I = 0, F = 0;
    f && L < 0 ? I = ro(E + L + G, c[0][0]) : !f && L > 0 && (I = oo(E + K + G, c[1][0])), p && B < 0 ? F = ro(M + B + X, c[0][1]) : !p && B > 0 && (F = oo(M + U + X, c[1][1])), P = Math.max(P, I), V = Math.max(V, F);
  }
  if (u) {
    let I = 0, F = 0;
    f && L > 0 ? I = oo(E + L, u[0][0]) : !f && L < 0 && (I = ro(E + K, u[1][0])), p && B > 0 ? F = oo(M + B, u[0][1]) : !p && B < 0 && (F = ro(M + U, u[1][1])), P = Math.max(P, I), V = Math.max(V, F);
  }
  if (s) {
    if (m) {
      const I = wc(K / z, C, N) * z;
      if (P = Math.max(P, I), c) {
        let F = 0;
        !f && !p || f && !p && g ? F = oo(M + X + K / z, c[1][1]) * z : F = ro(M + X + (f ? L : -L) / z, c[0][1]) * z, P = Math.max(P, F);
      }
      if (u) {
        let F = 0;
        !f && !p || f && !p && g ? F = ro(M + K / z, u[1][1]) * z : F = oo(M + (f ? L : -L) / z, u[0][1]) * z, P = Math.max(P, F);
      }
    }
    if (h) {
      const I = wc(U * z, _, S) / z;
      if (V = Math.max(V, I), c) {
        let F = 0;
        !f && !p || p && !f && g ? F = oo(E + U * z + G, c[1][0]) / z : F = ro(E + (p ? B : -B) * z + G, c[0][0]) / z, V = Math.max(V, F);
      }
      if (u) {
        let F = 0;
        !f && !p || p && !f && g ? F = ro(E + U * z, u[1][0]) / z : F = oo(E + (p ? B : -B) * z, u[0][0]) / z, V = Math.max(V, F);
      }
    }
  }
  B = B + (B < 0 ? V : -V), L = L + (L < 0 ? P : -P), s && (g ? K > U * z ? B = (sv(f, p) ? -L : L) / z : L = (sv(f, p) ? -B : B) * z : m ? (B = L / z, p = f) : (L = B * z, f = p));
  const $ = f ? E + L : E, H = p ? M + B : M;
  return {
    width: A + (f ? -L : L),
    height: R + (p ? -B : B),
    x: a[0] * L * (f ? -1 : 1) + $,
    y: a[1] * B * (p ? -1 : 1) + H
  };
}
const Vb = { width: 0, height: 0, x: 0, y: 0 }, k5 = {
  ...Vb,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function _5(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, c = e.measured.height ?? 0, u = r[0] * a, f = r[1] * c;
  return [
    [i - u, s - f],
    [i + a - u, s + c - f]
  ];
}
function S5({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = un(e);
  let c = {
    controlDirection: iv("bottom-right"),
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
    let C = { ...Vb }, N = { ...k5 };
    c = {
      boundaries: m,
      resizeDirection: g,
      keepAspectRatio: h,
      controlDirection: iv(p)
    };
    let E, M = null, A = [], R, z, L;
    const B = V1().on("start", (K) => {
      const { nodeLookup: U, transform: G, snapGrid: X, snapToGrid: P, nodeOrigin: V, paneDomNode: $ } = r();
      if (E = U.get(t), !E)
        return;
      M = ($ == null ? void 0 : $.getBoundingClientRect()) ?? null;
      const { xSnapped: H, ySnapped: I } = wa(K.sourceEvent, {
        transform: G,
        snapGrid: X,
        snapToGrid: P,
        containerBounds: M
      });
      C = {
        width: E.measured.width ?? 0,
        height: E.measured.height ?? 0,
        x: E.position.x ?? 0,
        y: E.position.y ?? 0
      }, N = {
        ...C,
        pointerX: H,
        pointerY: I,
        aspectRatio: C.width / C.height
      }, R = void 0, z = ei(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (R = U.get(E.parentId)), R && E.extent === "parent" && (z = [
        [0, 0],
        [R.measured.width, R.measured.height]
      ]), A = [], L = void 0;
      for (const [F, D] of U)
        if (D.parentId === t && (A.push({
          id: F,
          position: { ...D.position },
          extent: D.extent
        }), D.extent === "parent" || D.expandParent)) {
          const T = _5(D, E, D.origin ?? V);
          L ? L = [
            [Math.min(T[0][0], L[0][0]), Math.min(T[0][1], L[0][1])],
            [Math.max(T[1][0], L[1][0]), Math.max(T[1][1], L[1][1])]
          ] : L = T;
        }
      x == null || x(K, { ...C });
    }).on("drag", (K) => {
      const { transform: U, snapGrid: G, snapToGrid: X, nodeOrigin: P } = r(), V = wa(K.sourceEvent, {
        transform: U,
        snapGrid: G,
        snapToGrid: X,
        containerBounds: M
      }), $ = [];
      if (!E)
        return;
      const { x: H, y: I, width: F, height: D } = C, T = {}, O = E.origin ?? P, { width: J, height: oe, x: ee, y: Z } = b5(N, c.controlDirection, V, c.boundaries, c.keepAspectRatio, O, z, L), se = J !== F, Q = oe !== D, re = ee !== H && se, ae = Z !== I && Q;
      if (!re && !ae && !se && !Q)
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
      if ((re || ae || O[0] === 1 || O[1] === 1) && (T.x = re ? ee : C.x, T.y = ae ? Z : C.y, C.x = T.x, C.y = T.y, A.length > 0)) {
        const xe = ee - H, Re = Z - I;
        for (const je of A)
          je.position = {
            x: je.position.x - xe + O[0] * (J - F),
            y: je.position.y - Re + O[1] * (oe - D)
          }, $.push(je);
      }
      if ((se || Q) && (T.width = se && (!c.resizeDirection || c.resizeDirection === "horizontal") ? J : C.width, T.height = Q && (!c.resizeDirection || c.resizeDirection === "vertical") ? oe : C.height, C.width = T.width, C.height = T.height), R && E.expandParent) {
        const xe = O[0] * (T.width ?? 0);
        T.x && T.x < xe && (C.x = xe, N.x = N.x - (T.x - xe));
        const Re = O[1] * (T.height ?? 0);
        T.y && T.y < Re && (C.y = Re, N.y = N.y - (T.y - Re));
      }
      const ge = w5({
        width: C.width,
        prevWidth: F,
        height: C.height,
        prevHeight: D,
        affectsX: c.controlDirection.affectsX,
        affectsY: c.controlDirection.affectsY
      }), ce = { ...C, direction: ge };
      if ((S == null ? void 0 : S(K, ce)) === !1) {
        C = pe.prevValues, N.x = pe.startX, N.y = pe.startY, A.forEach((xe, Re) => {
          xe.position = pe.childNodes[Re].position;
        });
        return;
      }
      b == null || b(K, ce), i(T, $);
    }).on("end", (K) => {
      _ == null || _(K, { ...C }), s == null || s({ ...C });
    });
    a.call(B);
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
var av;
function C5() {
  if (av) return fp;
  av = 1;
  var e = Oa();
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
var lv;
function E5() {
  return lv || (lv = 1, dp.exports = C5()), dp.exports;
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
var cv;
function M5() {
  if (cv) return up;
  cv = 1;
  var e = Oa(), t = E5();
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
        function C(R) {
          if (!N) {
            if (N = !0, E = R, R = g(R), x !== void 0 && _.hasValue) {
              var z = _.value;
              if (x(z, R))
                return M = z;
            }
            return M = R;
          }
          if (z = M, i(E, R)) return z;
          var L = g(R);
          return x !== void 0 && x(z, L) ? (E = R, z) : (E = R, M = L);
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
var uv;
function N5() {
  return uv || (uv = 1, cp.exports = M5()), cp.exports;
}
var P5 = N5();
const R5 = /* @__PURE__ */ Nx(P5), j5 = {}, dv = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (m, h) => {
    const g = typeof m == "function" ? m(t) : m;
    if (!Object.is(g, t)) {
      const x = t;
      t = h ?? (typeof g != "object" || g === null) ? g : Object.assign({}, t, g), r.forEach((b) => b(t, x));
    }
  }, s = () => t, f = { setState: i, getState: s, getInitialState: () => p, subscribe: (m) => (r.add(m), () => r.delete(m)), destroy: () => {
    (j5 ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, p = t = e(i, s, f);
  return f;
}, I5 = (e) => e ? dv(e) : dv, { useDebugValue: T5 } = Rx, { useSyncExternalStoreWithSelector: D5 } = R5, A5 = (e) => e;
function Bb(e, t = A5, r) {
  const i = D5(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return T5(i), i;
}
const fv = (e, t) => {
  const r = I5(e), i = (s, a = t) => Bb(r, s, a);
  return Object.assign(i, r), i;
}, z5 = (e, t) => e ? fv(e, t) : fv;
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
var xs = Px();
const Eu = w.createContext(null), O5 = Eu.Provider, Wb = Vn.error001("react");
function $e(e, t) {
  const r = w.useContext(Eu);
  if (r === null)
    throw new Error(Wb);
  return Bb(r, e, t);
}
function qe() {
  const e = w.useContext(Eu);
  if (e === null)
    throw new Error(Wb);
  return w.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const pv = { display: "none" }, L5 = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, Ub = "react-flow__node-desc", Yb = "react-flow__edge-desc", $5 = "react-flow__aria-live", F5 = (e) => e.ariaLiveMessage, H5 = (e) => e.ariaLabelConfig;
function V5({ rfId: e }) {
  const t = $e(F5);
  return v.jsx("div", { id: `${$5}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: L5, children: t });
}
function B5({ rfId: e, disableKeyboardA11y: t }) {
  const r = $e(H5);
  return v.jsxs(v.Fragment, { children: [v.jsx("div", { id: `${Ub}-${e}`, style: pv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), v.jsx("div", { id: `${Yb}-${e}`, style: pv, children: r["edge.a11yDescription.default"] }), !t && v.jsx(V5, { rfId: e })] });
}
const Mu = w.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const c = `${e}`.split("-");
  return v.jsx("div", { className: ht(["react-flow__panel", r, ...c]), style: i, ref: a, ...s, children: t });
});
Mu.displayName = "Panel";
const hv = "https://reactflow.dev?utm_source=attribution";
function W5({ proOptions: e, position: t = "bottom-right" }) {
  return w.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : v.jsx(Mu, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${hv}`, children: v.jsx("a", { href: hv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const U5 = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, bc = (e) => e.id;
function Y5(e, t) {
  return it(e.selectedNodes.map(bc), t.selectedNodes.map(bc)) && it(e.selectedEdges.map(bc), t.selectedEdges.map(bc));
}
function G5({ onSelectionChange: e }) {
  const t = qe(), { selectedNodes: r, selectedEdges: i } = $e(U5, Y5);
  return w.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const X5 = (e) => !!e.onSelectionChangeHandlers;
function K5({ onSelectionChange: e }) {
  const t = $e(X5);
  return e || t ? v.jsx(G5, { onSelectionChange: e }) : null;
}
const Gb = [0, 0], q5 = { x: 0, y: 0, zoom: 1 }, Q5 = [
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
], mv = [...Q5, "rfId"], Z5 = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), gv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: Ea,
  nodeOrigin: Gb,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function J5(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: c, reset: u, setDefaultNodesAndEdges: f } = $e(Z5, it), p = qe();
  w.useEffect(() => (f(e.defaultNodes, e.defaultEdges), () => {
    m.current = gv, u();
  }), []);
  const m = w.useRef(gv);
  return w.useEffect(
    () => {
      for (const h of mv) {
        const g = e[h], x = m.current[h];
        g !== x && (typeof e[h] > "u" || (h === "nodes" ? t(g) : h === "edges" ? r(g) : h === "minZoom" ? i(g) : h === "maxZoom" ? s(g) : h === "translateExtent" ? a(g) : h === "nodeExtent" ? c(g) : h === "ariaLabelConfig" ? p.setState({ ariaLabelConfig: zR(g) }) : h === "fitView" ? p.setState({ fitViewQueued: g }) : h === "fitViewOptions" ? p.setState({ fitViewOptions: g }) : p.setState({ [h]: g })));
      }
      m.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    mv.map((h) => e[h])
  ), null;
}
function yv() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function ej(e) {
  var i;
  const [t, r] = w.useState(e === "system" ? null : e);
  return w.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = yv(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = yv()) != null && i.matches ? "dark" : "light";
}
const vv = typeof document < "u" ? document : null;
function Ra(e = null, t = { target: vv, actInsideInputWithModifier: !0 }) {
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
    const f = (t == null ? void 0 : t.target) ?? vv, p = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const m = (x) => {
        var S, C;
        if (s.current = x.ctrlKey || x.metaKey || x.shiftKey || x.altKey, (!s.current || s.current && !p) && Mb(x))
          return !1;
        const _ = wv(x.code, u);
        if (a.current.add(x[_]), xv(c, a.current, !1)) {
          const N = ((C = (S = x.composedPath) == null ? void 0 : S.call(x)) == null ? void 0 : C[0]) || x.target, E = (N == null ? void 0 : N.nodeName) === "BUTTON" || (N == null ? void 0 : N.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && x.preventDefault(), i(!0);
        }
      }, h = (x) => {
        const b = wv(x.code, u);
        xv(c, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(x[b]), x.key === "Meta" && a.current.clear(), s.current = !1;
      }, g = () => {
        a.current.clear(), i(!1);
      };
      return f == null || f.addEventListener("keydown", m), f == null || f.addEventListener("keyup", h), window.addEventListener("blur", g), window.addEventListener("contextmenu", g), () => {
        f == null || f.removeEventListener("keydown", m), f == null || f.removeEventListener("keyup", h), window.removeEventListener("blur", g), window.removeEventListener("contextmenu", g);
      };
    }
  }, [e, i]), r;
}
function xv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function wv(e, t) {
  return t.includes(e) ? "code" : "key";
}
const tj = () => {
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
      const { width: i, height: s, minZoom: a, maxZoom: c, panZoom: u } = e.getState(), f = Wh(t, i, s, a, c, (r == null ? void 0 : r.padding) ?? 0.1);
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
      return Ba(p, i, h, m);
    },
    flowToScreenPosition: (t) => {
      const { transform: r, domNode: i } = e.getState();
      if (!i)
        return t;
      const { x: s, y: a } = i.getBoundingClientRect(), c = hs(t, r);
      return {
        x: c.x + s,
        y: c.y + a
      };
    }
  }), []);
};
function Xb(e, t) {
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
      nj(f, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function nj(e, t) {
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
function Kb(e, t) {
  return Xb(e, t);
}
function qb(e, t) {
  return Xb(e, t);
}
function Bo(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function Ji(e, t = /* @__PURE__ */ new Set()) {
  const r = [];
  for (const [i, s] of e) {
    const a = t.has(i);
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(Bo(s.id, a));
  }
  return r;
}
function bv({ items: e = [], lookup: t }) {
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
function kv(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const rj = kb();
function Qb(e, t, r = {}) {
  return VR(e, t, {
    ...r,
    onError: r.onError ?? rj
  });
}
const _v = (e) => MR(e), oj = (e) => yb(e);
function Zb(e) {
  return w.forwardRef(e);
}
const Jb = typeof window < "u" ? w.useLayoutEffect : w.useEffect;
function Sv(e) {
  const [t, r] = w.useState(BigInt(0)), [i] = w.useState(() => ij(() => r((s) => s + BigInt(1))));
  return Jb(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function ij(e) {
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
const ek = w.createContext(null);
function sj({ children: e }) {
  const t = qe(), r = w.useCallback((u) => {
    const { nodes: f = [], setNodes: p, hasDefaultNodes: m, onNodesChange: h, nodeLookup: g, fitViewQueued: x, onNodesChangeMiddlewareMap: b } = t.getState();
    let _ = f;
    for (const C of u)
      _ = typeof C == "function" ? C(_) : C;
    let S = bv({
      items: _,
      lookup: g
    });
    for (const C of b.values())
      S = C(S);
    m && p(_), S.length > 0 ? h == null || h(S) : x && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: N, setNodes: E } = t.getState();
      C && E(N);
    });
  }, []), i = Sv(r), s = w.useCallback((u) => {
    const { edges: f = [], setEdges: p, hasDefaultEdges: m, onEdgesChange: h, edgeLookup: g } = t.getState();
    let x = f;
    for (const b of u)
      x = typeof b == "function" ? b(x) : b;
    m ? p(x) : h && h(bv({
      items: x,
      lookup: g
    }));
  }, []), a = Sv(s), c = w.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return v.jsx(ek.Provider, { value: c, children: e });
}
function aj() {
  const e = w.useContext(ek);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const lj = (e) => !!e.panZoom;
function ui() {
  const e = tj(), t = qe(), r = aj(), i = $e(lj), s = w.useMemo(() => {
    const a = (h) => t.getState().nodeLookup.get(h), c = (h) => {
      r.nodeQueue.push(h);
    }, u = (h) => {
      r.edgeQueue.push(h);
    }, f = (h) => {
      var C, N;
      const { nodeLookup: g, nodeOrigin: x } = t.getState(), b = _v(h) ? h : g.get(h.id), _ = b.parentId ? Sb(b.position, b.measured, b.parentId, g, x) : b.position, S = {
        ...b,
        position: _,
        width: ((C = b.measured) == null ? void 0 : C.width) ?? b.width,
        height: ((N = b.measured) == null ? void 0 : N.height) ?? b.height
      };
      return Na(S, b.parentId ? void 0 : x);
    }, p = (h, g, x = { replace: !1 }) => {
      c((b) => b.map((_) => {
        if (_.id === h) {
          const S = typeof g == "function" ? g(_) : g;
          return x.replace && _v(S) ? S : { ..._, ...S };
        }
        return _;
      }));
    }, m = (h, g, x = { replace: !1 }) => {
      u((b) => b.map((_) => {
        if (_.id === h) {
          const S = typeof g == "function" ? g(_) : g;
          return x.replace && oj(S) ? S : { ..._, ...S };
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
        const { nodes: x, edges: b, onNodesDelete: _, onEdgesDelete: S, triggerNodeChanges: C, triggerEdgeChanges: N, onDelete: E, onBeforeDelete: M } = t.getState(), { nodes: A, edges: R } = await IR({
          nodesToRemove: h,
          edgesToRemove: g,
          nodes: x,
          edges: b,
          onBeforeDelete: M
        }), z = R.length > 0, L = A.length > 0;
        if (z) {
          const B = R.map(kv);
          S == null || S(R), N(B);
        }
        if (L) {
          const B = A.map(kv);
          _ == null || _(A), C(B);
        }
        return (L || z) && (E == null || E({ nodes: A, edges: R })), { deletedNodes: A, deletedEdges: R };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (h, g = !0, x) => {
        const b = Xy(h), _ = b ? h : f(h), S = x !== void 0;
        if (!_)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (x || t.getState().nodes).filter((N) => {
          const E = t.getState().nodeLookup.get(N.id);
          if (E && !b && (N.id === h.id || !E.internals.positionAbsolute))
            return !1;
          const M = Na(S ? N : E, C), A = iu(M, _);
          return g && A > 0 || A >= M.width * M.height || A >= _.width * _.height;
        });
      },
      isNodeIntersecting: (h, g, x = !0) => {
        const _ = Xy(h) ? h : f(h);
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
        return NR(h, { nodeLookup: g, nodeOrigin: x });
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
        const g = t.getState().fitViewResolver ?? AR();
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
const Cv = (e) => e.selected, cj = typeof window < "u" ? window : void 0;
function uj({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = qe(), { deleteElements: i } = ui(), s = Ra(e, { actInsideInputWithModifier: !1 }), a = Ra(t, { target: cj });
  w.useEffect(() => {
    if (s) {
      const { edges: c, nodes: u } = r.getState();
      i({ nodes: u.filter(Cv), edges: c.filter(Cv) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), w.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function dj(e) {
  const t = qe();
  w.useEffect(() => {
    const r = () => {
      var s, a, c, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = Uh(e.current);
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
}, fj = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function pj({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: c = Ko.Free, zoomOnDoubleClick: u = !0, panOnDrag: f = !0, defaultViewport: p, translateExtent: m, minZoom: h, maxZoom: g, zoomActivationKeyCode: x, preventScrolling: b = !0, children: _, noWheelClassName: S, noPanClassName: C, onViewportChange: N, isControlledViewport: E, paneClickDistance: M, selectionOnDrag: A }) {
  const R = qe(), z = w.useRef(null), { userSelectionActive: L, lib: B, connectionInProgress: K } = $e(fj, it), U = Ra(x), G = w.useRef();
  dj(z);
  const X = w.useCallback((P) => {
    N == null || N({ x: P[0], y: P[1], zoom: P[2] }), E || R.setState({ transform: P });
  }, [N, E]);
  return w.useEffect(() => {
    if (z.current) {
      G.current = x5({
        domNode: z.current,
        minZoom: h,
        maxZoom: g,
        translateExtent: m,
        viewport: p,
        onDraggingChange: (H) => R.setState((I) => I.paneDragging === H ? I : { paneDragging: H }),
        onPanZoomStart: (H, I) => {
          const { onViewportChangeStart: F, onMoveStart: D } = R.getState();
          D == null || D(H, I), F == null || F(I);
        },
        onPanZoom: (H, I) => {
          const { onViewportChange: F, onMove: D } = R.getState();
          D == null || D(H, I), F == null || F(I);
        },
        onPanZoomEnd: (H, I) => {
          const { onViewportChangeEnd: F, onMoveEnd: D } = R.getState();
          D == null || D(H, I), F == null || F(I);
        }
      });
      const { x: P, y: V, zoom: $ } = G.current.getViewport();
      return R.setState({
        panZoom: G.current,
        transform: [P, V, $],
        domNode: z.current.closest(".react-flow")
      }), () => {
        var H;
        (H = G.current) == null || H.destroy();
      };
    }
  }, []), w.useEffect(() => {
    var P;
    (P = G.current) == null || P.update({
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
      lib: B,
      onTransformChange: X,
      connectionInProgress: K,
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
    B,
    X,
    K,
    A,
    M
  ]), v.jsx("div", { className: "react-flow__renderer", ref: z, style: Nu, children: _ });
}
const hj = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function mj() {
  const { userSelectionActive: e, userSelectionRect: t } = $e(hj, it);
  return e && t ? v.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const pp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, gj = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function yj({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = Ma.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: c, onSelectionStart: u, onSelectionEnd: f, onPaneClick: p, onPaneContextMenu: m, onPaneScroll: h, onPaneMouseEnter: g, onPaneMouseMove: x, onPaneMouseLeave: b, children: _ }) {
  const S = w.useRef(0), C = qe(), { userSelectionActive: N, elementsSelectable: E, dragging: M, panBy: A, autoPanSpeed: R } = $e(gj, it), z = E && (e || N), L = w.useRef(null), B = w.useRef(), K = w.useRef(/* @__PURE__ */ new Set()), U = w.useRef(/* @__PURE__ */ new Set()), G = w.useRef(!1), X = w.useRef(!1), P = w.useRef({ x: 0, y: 0 }), V = w.useRef(!1), $ = (Q) => {
    if (X.current || G.current || C.getState().connection.inProgress) {
      X.current = !1, G.current = !1;
      return;
    }
    const { connectionClickStartHandle: re, connection: ae, onClickConnectEnd: pe, resetSelectedElements: ge } = C.getState();
    if (re) {
      const ce = structuredClone(ae);
      delete ce.inProgress, ce.toPosition = ce.toHandle ? ce.toHandle.position : null, pe == null || pe(Q.nativeEvent, ce), C.setState({ connectionClickStartHandle: null });
    }
    p == null || p(Q), ge(), C.setState({ nodesSelectionActive: !1 });
  }, H = (Q) => {
    if (Array.isArray(i) && (i != null && i.includes(2))) {
      Q.preventDefault();
      return;
    }
    m == null || m(Q);
  }, I = h ? (Q) => h(Q) : void 0, F = (Q) => {
    X.current && (Q.stopPropagation(), X.current = !1);
  }, D = (Q) => {
    var je, et;
    if (Q.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: re, transform: ae } = C.getState();
    if (B.current = re == null ? void 0 : re.getBoundingClientRect(), !B.current)
      return;
    const pe = Q.target === L.current;
    if (!pe && !!Q.target.closest(".nokey") || !e || !(c && pe || t) || Q.button !== 0 || !Q.isPrimary)
      return;
    (et = (je = Q.target) == null ? void 0 : je.setPointerCapture) == null || et.call(je, Q.pointerId), X.current = !1;
    const { x: fe, y: xe } = Hn(Q.nativeEvent, B.current), Re = Ba({ x: fe, y: xe }, ae);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Re.x,
        startY: Re.y,
        x: fe,
        y: xe
      }
    }), pe || (Q.stopPropagation(), Q.preventDefault());
  };
  function T(Q, re) {
    const { userSelectionRect: ae } = C.getState();
    if (!ae)
      return;
    const { transform: pe, nodeLookup: ge, edgeLookup: ce, connectionLookup: fe, triggerNodeChanges: xe, triggerEdgeChanges: Re, defaultEdgeOptions: je } = C.getState(), et = { x: ae.startX, y: ae.startY }, { x: kt, y: at } = hs(et, pe), lt = {
      startX: et.x,
      startY: et.y,
      x: Q < kt ? Q : kt,
      y: re < at ? re : at,
      width: Math.abs(Q - kt),
      height: Math.abs(re - at)
    }, Tt = K.current, hn = U.current;
    K.current = new Set(Vh(ge, lt, pe, r === Ma.Partial, !0).map((_t) => _t.id)), U.current = /* @__PURE__ */ new Set();
    const mn = (je == null ? void 0 : je.selectable) ?? !0;
    for (const _t of K.current) {
      const Gt = fe.get(_t);
      if (Gt)
        for (const { edgeId: Dt } of Gt.values()) {
          const St = ce.get(Dt);
          St && (St.selectable ?? mn) && U.current.add(Dt);
        }
    }
    if (!Ky(Tt, K.current)) {
      const _t = Ji(ge, K.current);
      xe(_t);
    }
    if (!Ky(hn, U.current)) {
      const _t = Ji(ce, U.current);
      Re(_t);
    }
    C.setState({
      userSelectionRect: lt,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function O() {
    if (!s || !B.current)
      return;
    const [Q, re] = Bh(P.current, B.current, R);
    A({ x: Q, y: re }).then((ae) => {
      if (!X.current || !ae) {
        S.current = requestAnimationFrame(O);
        return;
      }
      const { x: pe, y: ge } = P.current;
      T(pe, ge), S.current = requestAnimationFrame(O);
    });
  }
  const J = () => {
    cancelAnimationFrame(S.current), S.current = 0, V.current = !1;
  };
  w.useEffect(() => () => J(), []);
  const oe = (Q) => {
    const { userSelectionRect: re, transform: ae, resetSelectedElements: pe } = C.getState();
    if (!B.current || !re)
      return;
    const { x: ge, y: ce } = Hn(Q.nativeEvent, B.current);
    P.current = { x: ge, y: ce };
    const fe = hs({ x: re.startX, y: re.startY }, ae);
    if (!X.current) {
      const xe = t ? 0 : a;
      if (Math.hypot(ge - fe.x, ce - fe.y) <= xe)
        return;
      pe(), u == null || u(Q);
    }
    X.current = !0, V.current || (O(), V.current = !0), T(ge, ce);
  }, ee = (Q) => {
    var re, ae;
    if (!z) {
      Q.target === L.current && C.getState().connection.inProgress && (G.current = !0);
      return;
    }
    Q.button === 0 && ((ae = (re = Q.target) == null ? void 0 : re.releasePointerCapture) == null || ae.call(re, Q.pointerId), !N && Q.target === L.current && C.getState().userSelectionRect && ($ == null || $(Q)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), X.current && (f == null || f(Q), C.setState({
      nodesSelectionActive: K.current.size > 0
    })), J());
  }, Z = (Q) => {
    var re, ae;
    (ae = (re = Q.target) == null ? void 0 : re.releasePointerCapture) == null || ae.call(re, Q.pointerId), J();
  }, se = i === !0 || Array.isArray(i) && i.includes(0);
  return v.jsxs("div", { className: ht(["react-flow__pane", { draggable: se, dragging: M, selection: e }]), onClick: z ? void 0 : pp($, L), onContextMenu: pp(H, L), onWheel: pp(I, L), onPointerEnter: z ? void 0 : g, onPointerMove: z ? oe : x, onPointerUp: ee, onPointerCancel: z ? Z : void 0, onPointerDownCapture: z ? D : void 0, onClickCapture: z ? F : void 0, onPointerLeave: b, ref: L, style: Nu, children: [_, v.jsx(mj, {})] });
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
function tk({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: c }) {
  const u = qe(), [f, p] = w.useState(!1), m = w.useRef();
  return w.useEffect(() => {
    if (!t)
      return m.current = i5({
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
const vj = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function nk() {
  const e = qe();
  return w.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: c, onError: u, updateNodePositions: f, nodeLookup: p, nodeOrigin: m } = e.getState(), h = /* @__PURE__ */ new Map(), g = vj(c), x = s ? a[0] : 5, b = s ? a[1] : 5, _ = r.direction.x * x * r.factor, S = r.direction.y * b * r.factor;
    for (const [, C] of p) {
      if (!g(C))
        continue;
      let N = {
        x: C.internals.positionAbsolute.x + _,
        y: C.internals.positionAbsolute.y + S
      };
      s && (N = Va(N, a));
      const { position: E, positionAbsolute: M } = vb({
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
const Zh = w.createContext(null), xj = Zh.Provider;
Zh.Consumer;
const rk = () => w.useContext(Zh), wj = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), ok = w.createContext(null);
function bj({ children: e }) {
  const t = $e(wj, it);
  return v.jsx(ok.Provider, { value: t, children: e });
}
function kj() {
  const e = w.useContext(ok);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const _j = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, Sj = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: c } = i, { fromHandle: u, toHandle: f, isValid: p } = c;
  if (!u && !s)
    return _j;
  const m = (f == null ? void 0 : f.nodeId) === e && (f == null ? void 0 : f.id) === t && (f == null ? void 0 : f.type) === r;
  return {
    connectingFrom: (u == null ? void 0 : u.nodeId) === e && (u == null ? void 0 : u.id) === t && (u == null ? void 0 : u.type) === r,
    connectingTo: m,
    clickConnecting: (s == null ? void 0 : s.nodeId) === e && (s == null ? void 0 : s.id) === t && (s == null ? void 0 : s.type) === r,
    isPossibleEndHandle: a === fs.Strict ? (u == null ? void 0 : u.type) !== r : e !== (u == null ? void 0 : u.nodeId) || t !== (u == null ? void 0 : u.id),
    connectionInProcess: !!u,
    clickConnectionInProcess: !!s,
    valid: m && p
  };
};
function Cj({ type: e = "source", position: t = Pe.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: c, onConnect: u, children: f, className: p, onMouseDown: m, onTouchStart: h, ...g }, x) {
  var V, $;
  const b = c || null, _ = e === "target", S = qe(), C = rk(), { connectOnClick: N, noPanClassName: E, rfId: M } = kj(), { connectingFrom: A, connectingTo: R, clickConnecting: z, isPossibleEndHandle: L, connectionInProcess: B, clickConnectionInProcess: K, valid: U } = $e(Sj(C, b, e), it);
  C || ($ = (V = S.getState()).onError) == null || $.call(V, "010", Vn.error010());
  const G = (H) => {
    const { defaultEdgeOptions: I, onConnect: F, hasDefaultEdges: D } = S.getState(), T = {
      ...I,
      ...H
    };
    if (D) {
      const { edges: O, setEdges: J, onError: oe } = S.getState();
      J(Qb(T, O, { onError: oe }));
    }
    F == null || F(T), u == null || u(T);
  }, X = (H) => {
    if (!C)
      return;
    const I = Nb(H.nativeEvent);
    if (s && (I && H.button === 0 || !I)) {
      const F = S.getState();
      Qp.onPointerDown(H.nativeEvent, {
        handleDomNode: H.currentTarget,
        autoPanOnConnect: F.autoPanOnConnect,
        connectionMode: F.connectionMode,
        connectionRadius: F.connectionRadius,
        domNode: F.domNode,
        nodeLookup: F.nodeLookup,
        lib: F.lib,
        isTarget: _,
        handleId: b,
        nodeId: C,
        flowId: F.rfId,
        panBy: F.panBy,
        cancelConnection: F.cancelConnection,
        onConnectStart: F.onConnectStart,
        onConnectEnd: (...D) => {
          var T, O;
          return (O = (T = S.getState()).onConnectEnd) == null ? void 0 : O.call(T, ...D);
        },
        updateConnection: F.updateConnection,
        onConnect: G,
        isValidConnection: r || ((...D) => {
          var T, O;
          return ((O = (T = S.getState()).isValidConnection) == null ? void 0 : O.call(T, ...D)) ?? !0;
        }),
        getTransform: () => S.getState().transform,
        getFromHandle: () => S.getState().connection.fromHandle,
        autoPanSpeed: F.autoPanSpeed,
        dragThreshold: F.connectionDragThreshold
      });
    }
    I ? m == null || m(H) : h == null || h(H);
  }, P = (H) => {
    const { onClickConnectStart: I, onClickConnectEnd: F, connectionClickStartHandle: D, connectionMode: T, isValidConnection: O, lib: J, rfId: oe, nodeLookup: ee, connection: Z } = S.getState();
    if (!C || !D && !s)
      return;
    if (!D) {
      I == null || I(H.nativeEvent, { nodeId: C, handleId: b, handleType: e }), S.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: b } });
      return;
    }
    const se = Eb(H.target), Q = r || O, { connection: re, isValid: ae } = Qp.isValid(H.nativeEvent, {
      handle: {
        nodeId: C,
        id: b,
        type: e
      },
      connectionMode: T,
      fromNodeId: D.nodeId,
      fromHandleId: D.id || null,
      fromType: D.type,
      isValidConnection: Q,
      flowId: oe,
      doc: se,
      lib: J,
      nodeLookup: ee
    });
    ae && re && G(re);
    const pe = structuredClone(Z);
    delete pe.inProgress, pe.toPosition = pe.toHandle ? pe.toHandle.position : null, F == null || F(H, pe), S.setState({ connectionClickStartHandle: null });
  };
  return v.jsx("div", { "data-handleid": b, "data-nodeid": C, "data-handlepos": t, "data-id": `${M}-${C}-${b}-${e}`, className: ht([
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
      clickconnecting: z,
      connectingfrom: A,
      connectingto: R,
      valid: U,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!B || L) && (B || K ? a : s)
    }
  ]), onMouseDown: X, onTouchStart: X, onClick: N ? P : void 0, ref: x, ...g, children: f });
}
const ja = w.memo(Zb(Cj));
function Ej({ data: e, isConnectable: t, sourcePosition: r = Pe.Bottom }) {
  return v.jsxs(v.Fragment, { children: [e == null ? void 0 : e.label, v.jsx(ja, { type: "source", position: r, isConnectable: t })] });
}
function Mj({ data: e, isConnectable: t, targetPosition: r = Pe.Top, sourcePosition: i = Pe.Bottom }) {
  return v.jsxs(v.Fragment, { children: [v.jsx(ja, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, v.jsx(ja, { type: "source", position: i, isConnectable: t })] });
}
function Nj() {
  return null;
}
function Pj({ data: e, isConnectable: t, targetPosition: r = Pe.Top }) {
  return v.jsxs(v.Fragment, { children: [v.jsx(ja, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const su = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, Ev = {
  input: Ej,
  default: Mj,
  output: Pj,
  group: Nj
};
function Rj(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const jj = (e) => {
  const { width: t, height: r, x: i, y: s } = Ha(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: Fn(t) ? t : null,
    height: Fn(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function Ij({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = qe(), { width: s, height: a, transformString: c, userSelectionActive: u } = $e(jj, it), f = nk(), p = w.useRef(null);
  w.useEffect(() => {
    var x;
    r || (x = p.current) == null || x.focus({
      preventScroll: !0
    });
  }, [r]);
  const m = !u && s !== null && a !== null;
  if (tk({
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
  return v.jsx("div", { className: ht(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: c
  }, children: v.jsx("div", { ref: p, className: "react-flow__nodesselection-rect", onContextMenu: h, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : g, style: {
    width: s,
    height: a
  } }) });
}
const Mv = typeof window < "u" ? window : void 0, Tj = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function ik({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, paneClickDistance: u, deleteKeyCode: f, selectionKeyCode: p, selectionOnDrag: m, selectionMode: h, onSelectionStart: g, onSelectionEnd: x, multiSelectionKeyCode: b, panActivationKeyCode: _, zoomActivationKeyCode: S, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: M, panOnScrollSpeed: A, panOnScrollMode: R, zoomOnDoubleClick: z, panOnDrag: L, autoPanOnSelection: B, defaultViewport: K, translateExtent: U, minZoom: G, maxZoom: X, preventScrolling: P, onSelectionContextMenu: V, noWheelClassName: $, noPanClassName: H, disableKeyboardA11y: I, onViewportChange: F, isControlledViewport: D }) {
  const { nodesSelectionActive: T, userSelectionActive: O } = $e(Tj, it), J = Ra(p, { target: Mv }), oe = Ra(_, { target: Mv }), ee = oe || L, Z = oe || M, se = m && ee !== !0, Q = J || O || se;
  return uj({ deleteKeyCode: f, multiSelectionKeyCode: b }), v.jsx(pj, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: Z, panActivationKeyPressed: oe, panOnScrollSpeed: A, panOnScrollMode: R, zoomOnDoubleClick: z, panOnDrag: !J && ee, defaultViewport: K, translateExtent: U, minZoom: G, maxZoom: X, zoomActivationKeyCode: S, preventScrolling: P, noWheelClassName: $, noPanClassName: H, onViewportChange: F, isControlledViewport: D, paneClickDistance: u, selectionOnDrag: se, children: v.jsxs(yj, { onSelectionStart: g, onSelectionEnd: x, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, panOnDrag: ee, autoPanOnSelection: B, isSelecting: !!Q, selectionMode: h, selectionKeyPressed: J, paneClickDistance: u, selectionOnDrag: se, children: [e, T && v.jsx(Ij, { onSelectionContextMenu: V, noPanClassName: H, disableKeyboardA11y: I })] }) });
}
ik.displayName = "FlowRenderer";
const Dj = w.memo(ik), Aj = (e) => (t) => e ? Vh(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function zj(e) {
  return $e(w.useCallback(Aj(e), [e]), it);
}
const Oj = (e) => e.updateNodeInternals;
function Lj() {
  const e = $e(Oj), [t] = w.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
function $j({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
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
function Fj({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: c, nodesDraggable: u, elementsSelectable: f, nodesConnectable: p, nodesFocusable: m, resizeObserver: h, noDragClassName: g, noPanClassName: x, disableKeyboardA11y: b, rfId: _, nodeTypes: S, nodeClickDistance: C, onError: N }) {
  const { node: E, internals: M, isParent: A } = $e((Q) => {
    const re = Q.nodeLookup.get(e), ae = Q.parentLookup.has(e);
    return {
      node: re,
      internals: re.internals,
      isParent: ae
    };
  }, it);
  let R = E.type || "default", z = (S == null ? void 0 : S[R]) || Ev[R];
  z === void 0 && (N == null || N("003", Vn.error003(R)), R = "default", z = (S == null ? void 0 : S.default) || Ev.default);
  const L = !!(E.draggable || u && typeof E.draggable > "u"), B = !!(E.selectable || f && typeof E.selectable > "u"), K = !!(E.connectable || p && typeof E.connectable > "u"), U = !!(E.focusable || m && typeof E.focusable > "u"), G = qe(), X = _b(E), P = $j({ node: E, nodeType: R, hasDimensions: X, resizeObserver: h }), V = tk({
    nodeRef: P,
    disabled: E.hidden || !L,
    noDragClassName: g,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: B,
    nodeClickDistance: C
  }), $ = nk();
  if (E.hidden)
    return null;
  const H = Un(E), I = Rj(E), F = B || L || t || r || i || s, D = r ? (Q) => r(Q, { ...M.userNode }) : void 0, T = i ? (Q) => i(Q, { ...M.userNode }) : void 0, O = s ? (Q) => s(Q, { ...M.userNode }) : void 0, J = a ? (Q) => a(Q, { ...M.userNode }) : void 0, oe = c ? (Q) => c(Q, { ...M.userNode }) : void 0, ee = (Q) => {
    const { selectNodesOnDrag: re, nodeDragThreshold: ae } = G.getState();
    B && (!re || !L || ae > 0) && Zp({
      id: e,
      store: G,
      nodeRef: P
    }), t && t(Q, { ...M.userNode });
  }, Z = (Q) => {
    if (!(Mb(Q.nativeEvent) || b)) {
      if (hb.includes(Q.key) && B) {
        const re = Q.key === "Escape";
        Zp({
          id: e,
          store: G,
          unselect: re,
          nodeRef: P
        });
      } else if (L && E.selected && Object.prototype.hasOwnProperty.call(su, Q.key)) {
        Q.preventDefault();
        const { ariaLabelConfig: re } = G.getState();
        G.setState({
          ariaLiveMessage: re["node.a11yDescription.ariaLiveMessage"]({
            direction: Q.key.replace("Arrow", "").toLowerCase(),
            x: ~~M.positionAbsolute.x,
            y: ~~M.positionAbsolute.y
          })
        }), $({
          direction: su[Q.key],
          factor: Q.shiftKey ? 4 : 1
        });
      }
    }
  }, se = () => {
    var fe;
    if (b || !((fe = P.current) != null && fe.matches(":focus-visible")))
      return;
    const { transform: Q, width: re, height: ae, autoPanOnNodeFocus: pe, setCenter: ge } = G.getState();
    if (!pe)
      return;
    Vh(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: re, height: ae }, Q, !0).length > 0 || ge(E.position.x + H.width / 2, E.position.y + H.height / 2, {
      zoom: Q[2]
    });
  };
  return v.jsx("div", { className: ht([
    "react-flow__node",
    `react-flow__node-${R}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [x]: L
    },
    E.className,
    {
      selected: E.selected,
      selectable: B,
      parent: A,
      draggable: L,
      dragging: V
    }
  ]), ref: P, style: {
    zIndex: M.z,
    transform: `translate(${M.positionAbsolute.x}px,${M.positionAbsolute.y}px)`,
    pointerEvents: F ? "all" : "none",
    visibility: X ? "visible" : "hidden",
    ...E.style,
    ...I
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: D, onMouseMove: T, onMouseLeave: O, onContextMenu: J, onClick: ee, onDoubleClick: oe, onKeyDown: U ? Z : void 0, tabIndex: U ? 0 : void 0, onFocus: U ? se : void 0, role: E.ariaRole ?? (U ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": b ? void 0 : `${Ub}-${_}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: v.jsx(xj, { value: e, children: v.jsx(z, { id: e, data: E.data, type: R, positionAbsoluteX: M.positionAbsolute.x, positionAbsoluteY: M.positionAbsolute.y, selected: E.selected ?? !1, selectable: B, draggable: L, deletable: E.deletable ?? !0, isConnectable: K, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: V, dragHandle: E.dragHandle, zIndex: M.z, parentId: E.parentId, ...H }) }) });
}
var Hj = w.memo(Fj);
const Vj = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function sk(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = $e(Vj, it), a = zj(e.onlyRenderVisibleElements), c = Lj();
  return v.jsx("div", { className: "react-flow__nodes", style: Nu, children: a.map((u) => (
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
    v.jsx(Hj, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: c, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
sk.displayName = "NodeRenderer";
const Bj = w.memo(sk);
function Wj(e) {
  return $e(w.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), c = r.nodeLookup.get(s.target);
        a && c && $R({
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
const Uj = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return v.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, Yj = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return v.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, Nv = {
  [ru.Arrow]: Uj,
  [ru.ArrowClosed]: Yj
};
function Gj(e) {
  const t = qe();
  return w.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(Nv, e) ? Nv[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", Vn.error009(e)), null);
  }, [e]);
}
const Xj = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: c, orient: u = "auto-start-reverse" }) => {
  const f = Gj(t);
  return f ? v.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: v.jsx(f, { color: r, strokeWidth: c }) }) : null;
}, ak = ({ defaultColor: e, rfId: t }) => {
  const r = $e((a) => a.edges), i = $e((a) => a.defaultEdgeOptions), s = w.useMemo(() => XR(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? v.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: v.jsx("defs", { children: s.map((a) => v.jsx(Xj, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
ak.displayName = "MarkerDefinitions";
var Kj = w.memo(ak);
function lk({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: c = [2, 4], labelBgBorderRadius: u = 2, children: f, className: p, ...m }) {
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
  }, [r]), r ? v.jsxs("g", { transform: `translate(${e - h.width / 2} ${t - h.height / 2})`, className: x, visibility: h.width ? "visible" : "hidden", ...m, children: [s && v.jsx("rect", { width: h.width + 2 * c[0], x: -c[0], y: -c[1], height: h.height + 2 * c[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), v.jsx("text", { className: "react-flow__edge-text", y: h.height / 2, dy: "0.3em", ref: b, style: i, children: r }), f] }) : null;
}
lk.displayName = "EdgeText";
const qj = w.memo(lk);
function Wa({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: f, interactionWidth: p = 20, ...m }) {
  return v.jsxs(v.Fragment, { children: [v.jsx("path", { ...m, d: e, fill: "none", className: ht(["react-flow__edge-path", m.className]) }), p ? v.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: p, className: "react-flow__edge-interaction" }) : null, i && Fn(t) && Fn(r) ? v.jsx(qj, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: f }) : null] });
}
function Pv({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === Pe.Left || e === Pe.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function ck({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top }) {
  const [c, u] = Pv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [f, p] = Pv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [m, h, g, x] = Pb({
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
function uk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c, targetPosition: u, label: f, labelStyle: p, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: x, style: b, markerEnd: _, markerStart: S, interactionWidth: C }) => {
    const [N, E, M] = ck({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), A = e.isInternal ? void 0 : t;
    return v.jsx(Wa, { id: A, path: N, labelX: E, labelY: M, label: f, labelStyle: p, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: x, style: b, markerEnd: _, markerStart: S, interactionWidth: C });
  });
}
const Qj = uk({ isInternal: !1 }), dk = uk({ isInternal: !0 });
Qj.displayName = "SimpleBezierEdge";
dk.displayName = "SimpleBezierEdgeInternal";
function fk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: f, labelBgStyle: p, labelBgPadding: m, labelBgBorderRadius: h, style: g, sourcePosition: x = Pe.Bottom, targetPosition: b = Pe.Top, markerEnd: _, markerStart: S, pathOptions: C, interactionWidth: N }) => {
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
    }), R = e.isInternal ? void 0 : t;
    return v.jsx(Wa, { id: R, path: E, labelX: M, labelY: A, label: c, labelStyle: u, labelShowBg: f, labelBgStyle: p, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: _, markerStart: S, interactionWidth: N });
  });
}
const pk = fk({ isInternal: !1 }), hk = fk({ isInternal: !0 });
pk.displayName = "SmoothStepEdge";
hk.displayName = "SmoothStepEdgeInternal";
function mk(e) {
  return w.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return v.jsx(pk, { ...r, id: i, pathOptions: w.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const Zj = mk({ isInternal: !1 }), gk = mk({ isInternal: !0 });
Zj.displayName = "StepEdge";
gk.displayName = "StepEdgeInternal";
function yk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: f, labelBgStyle: p, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: x, markerStart: b, interactionWidth: _ }) => {
    const [S, C, N] = jb({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return v.jsx(Wa, { id: E, path: S, labelX: C, labelY: N, label: c, labelStyle: u, labelShowBg: f, labelBgStyle: p, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: x, markerStart: b, interactionWidth: _ });
  });
}
const Jj = yk({ isInternal: !1 }), vk = yk({ isInternal: !0 });
Jj.displayName = "StraightEdge";
vk.displayName = "StraightEdgeInternal";
function xk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c = Pe.Bottom, targetPosition: u = Pe.Top, label: f, labelStyle: p, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: x, style: b, markerEnd: _, markerStart: S, pathOptions: C, interactionWidth: N }) => {
    const [E, M, A] = Yh({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), R = e.isInternal ? void 0 : t;
    return v.jsx(Wa, { id: R, path: E, labelX: M, labelY: A, label: f, labelStyle: p, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: x, style: b, markerEnd: _, markerStart: S, interactionWidth: N });
  });
}
const eI = xk({ isInternal: !1 }), wk = xk({ isInternal: !0 });
eI.displayName = "BezierEdge";
wk.displayName = "BezierEdgeInternal";
const Rv = {
  default: wk,
  straight: vk,
  step: gk,
  smoothstep: hk,
  simplebezier: dk
}, jv = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, tI = (e, t, r) => r === Pe.Left ? e - t : r === Pe.Right ? e + t : e, nI = (e, t, r) => r === Pe.Top ? e - t : r === Pe.Bottom ? e + t : e, Iv = "react-flow__edgeupdater";
function Tv({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: c, type: u }) {
  return v.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: c, className: ht([Iv, `${Iv}-${u}`]), cx: tI(t, i, e), cy: nI(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function rI({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: c, sourcePosition: u, targetPosition: f, onReconnect: p, onReconnectStart: m, onReconnectEnd: h, setReconnecting: g, setUpdateHover: x }) {
  const b = qe(), _ = (M, A) => {
    if (M.button !== 0)
      return;
    const { autoPanOnConnect: R, domNode: z, connectionMode: L, connectionRadius: B, lib: K, onConnectStart: U, cancelConnection: G, nodeLookup: X, rfId: P, panBy: V, updateConnection: $ } = b.getState(), H = A.type === "target", I = (T, O) => {
      g(!1), h == null || h(T, r, A.type, O);
    }, F = (T) => p == null ? void 0 : p(r, T), D = (T, O) => {
      g(!0), m == null || m(M, r, A.type), U == null || U(T, O);
    };
    Qp.onPointerDown(M.nativeEvent, {
      autoPanOnConnect: R,
      connectionMode: L,
      connectionRadius: B,
      domNode: z,
      handleId: A.id,
      nodeId: A.nodeId,
      nodeLookup: X,
      isTarget: H,
      edgeUpdaterType: A.type,
      lib: K,
      flowId: P,
      cancelConnection: G,
      panBy: V,
      isValidConnection: (...T) => {
        var O, J;
        return ((J = (O = b.getState()).isValidConnection) == null ? void 0 : J.call(O, ...T)) ?? !0;
      },
      onConnect: F,
      onConnectStart: D,
      onConnectEnd: (...T) => {
        var O, J;
        return (J = (O = b.getState()).onConnectEnd) == null ? void 0 : J.call(O, ...T);
      },
      onReconnectEnd: I,
      updateConnection: $,
      getTransform: () => b.getState().transform,
      getFromHandle: () => b.getState().connection.fromHandle,
      dragThreshold: b.getState().connectionDragThreshold,
      handleDomNode: M.currentTarget
    });
  }, S = (M) => _(M, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (M) => _(M, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), N = () => x(!0), E = () => x(!1);
  return v.jsxs(v.Fragment, { children: [(e === !0 || e === "source") && v.jsx(Tv, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: S, onMouseEnter: N, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && v.jsx(Tv, { position: f, centerX: a, centerY: c, radius: t, onMouseDown: C, onMouseEnter: N, onMouseOut: E, type: "target" })] });
}
function oI({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: c, onMouseEnter: u, onMouseMove: f, onMouseLeave: p, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: x, rfId: b, edgeTypes: _, noPanClassName: S, onError: C, disableKeyboardA11y: N }) {
  let E = $e((ge) => ge.edgeLookup.get(e));
  const M = $e((ge) => ge.defaultEdgeOptions);
  E = M ? { ...M, ...E } : E;
  let A = E.type || "default", R = (_ == null ? void 0 : _[A]) || Rv[A];
  R === void 0 && (C == null || C("011", Vn.error011(A)), A = "default", R = (_ == null ? void 0 : _.default) || Rv.default);
  const z = !!(E.focusable || t && typeof E.focusable > "u"), L = typeof h < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), B = !!(E.selectable || i && typeof E.selectable > "u"), K = w.useRef(null), [U, G] = w.useState(!1), [X, P] = w.useState(!1), V = qe(), { zIndex: $ = E.zIndex, sourceX: H, sourceY: I, targetX: F, targetY: D, sourcePosition: T, targetPosition: O } = $e(w.useCallback((ge) => {
    const ce = ge.nodeLookup.get(E.source), fe = ge.nodeLookup.get(E.target);
    if (!ce || !fe)
      return jv;
    const xe = GR({
      id: e,
      sourceNode: ce,
      targetNode: fe,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: ge.connectionMode,
      onError: C
    }), Re = LR({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: ce,
      targetNode: fe,
      elevateOnSelect: ge.elevateEdgesOnSelect,
      zIndexMode: ge.zIndexMode
    });
    return {
      ...xe || jv,
      zIndex: Re
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), it), J = w.useMemo(() => E.markerStart ? `url('#${Kp(E.markerStart, b)}')` : void 0, [E.markerStart, b]), oe = w.useMemo(() => E.markerEnd ? `url('#${Kp(E.markerEnd, b)}')` : void 0, [E.markerEnd, b]);
  if (E.hidden || H === null || I === null || F === null || D === null)
    return null;
  const ee = (ge) => {
    var Re;
    const { addSelectedEdges: ce, unselectNodesAndEdges: fe, multiSelectionActive: xe } = V.getState();
    B && (V.setState({ nodesSelectionActive: !1 }), E.selected && xe ? (fe({ nodes: [], edges: [E] }), (Re = K.current) == null || Re.blur()) : ce([e])), s && s(ge, E);
  }, Z = a ? (ge) => {
    a(ge, { ...E });
  } : void 0, se = c ? (ge) => {
    c(ge, { ...E });
  } : void 0, Q = u ? (ge) => {
    u(ge, { ...E });
  } : void 0, re = f ? (ge) => {
    f(ge, { ...E });
  } : void 0, ae = p ? (ge) => {
    p(ge, { ...E });
  } : void 0, pe = (ge) => {
    var ce;
    if (!N && hb.includes(ge.key) && B) {
      const { unselectNodesAndEdges: fe, addSelectedEdges: xe } = V.getState();
      ge.key === "Escape" ? ((ce = K.current) == null || ce.blur(), fe({ edges: [E] })) : xe([e]);
    }
  };
  return v.jsx("svg", { style: { zIndex: $ }, children: v.jsxs("g", { className: ht([
    "react-flow__edge",
    `react-flow__edge-${A}`,
    E.className,
    S,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !B && !s,
      updating: U,
      selectable: B
    }
  ]), onClick: ee, onDoubleClick: Z, onContextMenu: se, onMouseEnter: Q, onMouseMove: re, onMouseLeave: ae, onKeyDown: z ? pe : void 0, tabIndex: z ? 0 : void 0, role: E.ariaRole ?? (z ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": z ? `${Yb}-${b}` : void 0, ref: K, ...E.domAttributes, children: [!X && v.jsx(R, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: B, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: H, sourceY: I, targetX: F, targetY: D, sourcePosition: T, targetPosition: O, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: J, markerEnd: oe, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), L && v.jsx(rI, { edge: E, isReconnectable: L, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: x, sourceX: H, sourceY: I, targetX: F, targetY: D, sourcePosition: T, targetPosition: O, setUpdateHover: G, setReconnecting: P })] }) });
}
var iI = w.memo(oI);
const sI = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function bk({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: c, onEdgeMouseEnter: u, onEdgeMouseMove: f, onEdgeMouseLeave: p, onEdgeClick: m, reconnectRadius: h, onEdgeDoubleClick: g, onReconnectStart: x, onReconnectEnd: b, disableKeyboardA11y: _ }) {
  const { edgesFocusable: S, edgesReconnectable: C, elementsSelectable: N, onError: E } = $e(sI, it), M = Wj(t);
  return v.jsxs("div", { className: "react-flow__edges", children: [v.jsx(Kj, { defaultColor: e, rfId: r }), M.map((A) => v.jsx(iI, { id: A, edgesFocusable: S, edgesReconnectable: C, elementsSelectable: N, noPanClassName: s, onReconnect: a, onContextMenu: c, onMouseEnter: u, onMouseMove: f, onMouseLeave: p, onClick: m, reconnectRadius: h, onDoubleClick: g, onReconnectStart: x, onReconnectEnd: b, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: _ }, A))] });
}
bk.displayName = "EdgeRenderer";
const aI = w.memo(bk), Dv = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function lI({ children: e }) {
  const t = qe(), r = w.useRef(null), [i] = w.useState(() => t.getState().transform);
  return Jb(() => {
    let s = null;
    const a = () => {
      const c = t.getState().transform;
      s && c[0] === s[0] && c[1] === s[1] && c[2] === s[2] || (s = c, r.current && (r.current.style.transform = Dv(c)));
    };
    return a(), t.subscribe(a);
  }, [t]), v.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: Dv(i) }, children: e });
}
function cI(e) {
  const t = ui(), r = w.useRef(!1);
  w.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const uI = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function dI(e) {
  const t = $e(uI), r = qe();
  return w.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function fI(e) {
  return e.connection.inProgress ? { ...e.connection, to: Ba(e.connection.to, e.transform) } : { ...e.connection };
}
function pI(e) {
  return fI;
}
function hI(e) {
  const t = pI();
  return $e(t, it);
}
const mI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function gI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: c, isValid: u, inProgress: f } = $e(mI, it);
  return !(a && s && f) ? null : v.jsx("svg", { style: e, width: a, height: c, className: "react-flow__connectionline react-flow__container", children: v.jsx("g", { className: ht(["react-flow__connection", Cb(u)]), children: v.jsx(kk, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const kk = ({ style: e, type: t = ao.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: c, fromHandle: u, fromPosition: f, to: p, toNode: m, toHandle: h, toPosition: g, pointer: x } = hI();
  if (!s)
    return;
  if (r)
    return v.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: c, fromHandle: u, fromX: a.x, fromY: a.y, toX: p.x, toY: p.y, fromPosition: f, toPosition: g, connectionStatus: Cb(i), toNode: m, toHandle: h, pointer: x });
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
    case ao.Bezier:
      [b] = Yh(_);
      break;
    case ao.SimpleBezier:
      [b] = ck(_);
      break;
    case ao.Step:
      [b] = Xp({
        ..._,
        borderRadius: 0
      });
      break;
    case ao.SmoothStep:
      [b] = Xp(_);
      break;
    default:
      [b] = jb(_);
  }
  return v.jsx("path", { d: b, fill: "none", className: "react-flow__connection-path", style: e });
};
kk.displayName = "ConnectionLine";
const yI = {};
function Av(e = yI) {
  w.useRef(e), qe(), w.useEffect(() => {
  }, [e]);
}
function vI() {
  qe(), w.useRef(!1), w.useEffect(() => {
  }, []);
}
function _k({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: c, onNodeMouseEnter: u, onNodeMouseMove: f, onNodeMouseLeave: p, onNodeContextMenu: m, onSelectionContextMenu: h, onSelectionStart: g, onSelectionEnd: x, connectionLineType: b, connectionLineStyle: _, connectionLineComponent: S, connectionLineContainerStyle: C, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, multiSelectionKeyCode: A, panActivationKeyCode: R, zoomActivationKeyCode: z, deleteKeyCode: L, onlyRenderVisibleElements: B, elementsSelectable: K, defaultViewport: U, translateExtent: G, minZoom: X, maxZoom: P, preventScrolling: V, defaultMarkerColor: $, zoomOnScroll: H, zoomOnPinch: I, panOnScroll: F, panOnScrollSpeed: D, panOnScrollMode: T, zoomOnDoubleClick: O, panOnDrag: J, autoPanOnSelection: oe, onPaneClick: ee, onPaneMouseEnter: Z, onPaneMouseMove: se, onPaneMouseLeave: Q, onPaneScroll: re, onPaneContextMenu: ae, paneClickDistance: pe, nodeClickDistance: ge, onEdgeContextMenu: ce, onEdgeMouseEnter: fe, onEdgeMouseMove: xe, onEdgeMouseLeave: Re, reconnectRadius: je, onReconnect: et, onReconnectStart: kt, onReconnectEnd: at, noDragClassName: lt, noWheelClassName: Tt, noPanClassName: hn, disableKeyboardA11y: mn, nodeExtent: _t, rfId: Gt, viewport: Dt, onViewportChange: St, nodesDraggable: gn }) {
  return Av(e), Av(t), vI(), cI(r), dI(Dt), v.jsx(Dj, { onPaneClick: ee, onPaneMouseEnter: Z, onPaneMouseMove: se, onPaneMouseLeave: Q, onPaneContextMenu: ae, onPaneScroll: re, paneClickDistance: pe, deleteKeyCode: L, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, onSelectionStart: g, onSelectionEnd: x, multiSelectionKeyCode: A, panActivationKeyCode: R, zoomActivationKeyCode: z, elementsSelectable: K, zoomOnScroll: H, zoomOnPinch: I, zoomOnDoubleClick: O, panOnScroll: F, panOnScrollSpeed: D, panOnScrollMode: T, panOnDrag: J, autoPanOnSelection: oe, defaultViewport: U, translateExtent: G, minZoom: X, maxZoom: P, onSelectionContextMenu: h, preventScrolling: V, noDragClassName: lt, noWheelClassName: Tt, noPanClassName: hn, disableKeyboardA11y: mn, onViewportChange: St, isControlledViewport: !!Dt, children: v.jsxs(lI, { children: [v.jsx(aI, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: c, onReconnect: et, onReconnectStart: kt, onReconnectEnd: at, onlyRenderVisibleElements: B, onEdgeContextMenu: ce, onEdgeMouseEnter: fe, onEdgeMouseMove: xe, onEdgeMouseLeave: Re, reconnectRadius: je, defaultMarkerColor: $, noPanClassName: hn, disableKeyboardA11y: mn, rfId: Gt }), v.jsx(gI, { style: _, type: b, component: S, containerStyle: C }), v.jsx("div", { className: "react-flow__edgelabel-renderer" }), v.jsx(Bj, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: f, onNodeMouseLeave: p, onNodeContextMenu: m, nodeClickDistance: ge, onlyRenderVisibleElements: B, noPanClassName: hn, noDragClassName: lt, disableKeyboardA11y: mn, nodeExtent: _t, rfId: Gt, nodesDraggable: gn }), v.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
_k.displayName = "GraphView";
const xI = w.memo(_k), wI = kb(), zv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: f = 0.5, maxZoom: p = 2, nodeOrigin: m, nodeExtent: h, zIndexMode: g = "basic" } = {}) => {
  const x = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = i ?? t ?? [], N = r ?? e ?? [], E = m ?? [0, 0], M = h ?? Ea;
  Db(_, S, C);
  const { nodesInitialized: A } = qp(N, x, b, {
    nodeOrigin: E,
    nodeExtent: M,
    zIndexMode: g
  });
  let R = [0, 0, 1];
  if (c && s && a) {
    const z = Ha(x, {
      filter: (U) => !!((U.width || U.initialWidth) && (U.height || U.initialHeight))
    }), { x: L, y: B, zoom: K } = Wh(z, s, a, f, p, (u == null ? void 0 : u.padding) ?? 0.1);
    R = [L, B, K];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: R,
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
    translateExtent: Ea,
    nodeExtent: M,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: fs.Strict,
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
    connection: { ...gb },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: wI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: mb,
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
}, bI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: f, maxZoom: p, nodeOrigin: m, nodeExtent: h, zIndexMode: g }) => z5((x, b) => {
  async function _() {
    const { nodeLookup: S, panZoom: C, fitViewOptions: N, fitViewResolver: E, width: M, height: A, minZoom: R, maxZoom: z } = b();
    C && (await jR({
      nodes: S,
      width: M,
      height: A,
      panZoom: C,
      minZoom: R,
      maxZoom: z
    }, N), E == null || E.resolve(!0), x({ fitViewResolver: null }));
  }
  return {
    ...zv({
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
      const { nodeLookup: C, parentLookup: N, nodeOrigin: E, nodeExtent: M, elevateNodesOnSelect: A, fitViewQueued: R, zIndexMode: z, nodesSelectionActive: L } = b(), { nodesInitialized: B, hasSelectedNodes: K } = qp(S, C, N, {
        nodeOrigin: E,
        nodeExtent: M,
        elevateNodesOnSelect: A,
        checkEquality: !0,
        zIndexMode: z
      }), U = L && K;
      R && B ? (_(), x({
        nodes: S,
        nodesInitialized: B,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: U
      })) : x({ nodes: S, nodesInitialized: B, nodesSelectionActive: U });
    },
    setEdges: (S) => {
      const { connectionLookup: C, edgeLookup: N } = b();
      Db(C, N, S), x({ edges: S });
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
      const { triggerNodeChanges: C, nodeLookup: N, parentLookup: E, domNode: M, nodeOrigin: A, nodeExtent: R, debug: z, fitViewQueued: L, zIndexMode: B } = b(), { changes: K, updatedInternals: U } = t5(S, N, E, M, A, R, B);
      U && (QR(N, E, { nodeOrigin: A, nodeExtent: R, zIndexMode: B }), L ? (_(), x({ fitViewQueued: !1, fitViewOptions: void 0 })) : x({}), (K == null ? void 0 : K.length) > 0 && (z && console.log("React Flow: trigger node changes", K), C == null || C(K)));
    },
    updateNodePositions: (S, C = !1) => {
      const N = [];
      let E = [];
      const { nodeLookup: M, triggerNodeChanges: A, connection: R, updateConnection: z, onNodesChangeMiddlewareMap: L } = b();
      for (const [B, K] of S) {
        const U = M.get(B), G = !!(U != null && U.expandParent && (U != null && U.parentId) && (K != null && K.position)), X = {
          id: B,
          type: "position",
          position: G ? {
            x: Math.max(0, K.position.x),
            y: Math.max(0, K.position.y)
          } : K.position,
          dragging: C
        };
        if (U && R.inProgress && R.fromNode.id === U.id) {
          const P = ti(U, R.fromHandle, Pe.Left, !0);
          z({ ...R, from: P });
        }
        G && U.parentId && N.push({
          id: B,
          parentId: U.parentId,
          rect: {
            ...K.internals.positionAbsolute,
            width: K.measured.width ?? 0,
            height: K.measured.height ?? 0
          }
        }), E.push(X);
      }
      if (N.length > 0) {
        const { parentLookup: B, nodeOrigin: K } = b(), U = Qh(N, M, B, K);
        E.push(...U);
      }
      for (const B of L.values())
        E = B(E);
      A(E);
    },
    triggerNodeChanges: (S) => {
      const { onNodesChange: C, setNodes: N, nodes: E, hasDefaultNodes: M, debug: A } = b();
      if (S != null && S.length) {
        if (M) {
          const R = Kb(S, E);
          N(R);
        }
        A && console.log("React Flow: trigger node changes", S), C == null || C(S);
      }
    },
    triggerEdgeChanges: (S) => {
      const { onEdgesChange: C, setEdges: N, edges: E, hasDefaultEdges: M, debug: A } = b();
      if (S != null && S.length) {
        if (M) {
          const R = qb(S, E);
          N(R);
        }
        A && console.log("React Flow: trigger edge changes", S), C == null || C(S);
      }
    },
    addSelectedNodes: (S) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: A } = b();
      if (C) {
        const R = S.map((z) => Bo(z, !0));
        M(R);
        return;
      }
      M(Ji(E, /* @__PURE__ */ new Set([...S]))), A(Ji(N));
    },
    addSelectedEdges: (S) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: A } = b();
      if (C) {
        const R = S.map((z) => Bo(z, !0));
        A(R);
        return;
      }
      A(Ji(N, /* @__PURE__ */ new Set([...S]))), M(Ji(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: S, edges: C } = {}) => {
      const { edges: N, nodes: E, nodeLookup: M, triggerNodeChanges: A, triggerEdgeChanges: R } = b(), z = S || E, L = C || N, B = [];
      for (const U of z)
        U.selected && B.push(Bo(U.id, !1));
      const K = [];
      for (const U of L)
        U.selected && K.push(Bo(U.id, !1));
      A(B), R(K);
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
      const A = C.reduce((z, L) => L.selected ? [...z, Bo(L.id, !1)] : z, []), R = S.reduce((z, L) => L.selected ? [...z, Bo(L.id, !1)] : z, []);
      N(A), E(R);
    },
    setNodeExtent: (S) => {
      const { nodes: C, nodeLookup: N, parentLookup: E, nodeOrigin: M, elevateNodesOnSelect: A, nodeExtent: R, zIndexMode: z } = b();
      S[0][0] === R[0][0] && S[0][1] === R[0][1] && S[1][0] === R[1][0] && S[1][1] === R[1][1] || (qp(C, N, E, {
        nodeOrigin: M,
        nodeExtent: S,
        elevateNodesOnSelect: A,
        checkEquality: !1,
        zIndexMode: z
      }), x({ nodeExtent: S }));
    },
    panBy: (S) => {
      const { transform: C, width: N, height: E, panZoom: M, translateExtent: A } = b();
      return n5({ delta: S, panZoom: M, transform: C, translateExtent: A, width: N, height: E });
    },
    setCenter: async (S, C, N) => {
      const { width: E, height: M, maxZoom: A, panZoom: R } = b();
      if (!R)
        return !1;
      const z = typeof (N == null ? void 0 : N.zoom) < "u" ? N.zoom : A;
      return await R.setViewport({
        x: E / 2 - S * z,
        y: M / 2 - C * z,
        zoom: z
      }, { duration: N == null ? void 0 : N.duration, ease: N == null ? void 0 : N.ease, interpolate: N == null ? void 0 : N.interpolate }), !0;
    },
    cancelConnection: () => {
      x({
        connection: { ...gb }
      });
    },
    updateConnection: (S) => {
      x({ connection: S });
    },
    reset: () => x({ ...zv() })
  };
}, Object.is);
function Sk({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: c, initialMaxZoom: u, initialFitViewOptions: f, fitView: p, nodeOrigin: m, nodeExtent: h, zIndexMode: g, children: x }) {
  const [b] = w.useState(() => bI({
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
  return v.jsx(O5, { value: b, children: v.jsx(sj, { children: v.jsx(bj, { children: x }) }) });
}
function kI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: c, fitView: u, fitViewOptions: f, minZoom: p, maxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: x }) {
  return w.useContext(Eu) ? v.jsx(v.Fragment, { children: e }) : v.jsx(Sk, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: c, fitView: u, initialFitViewOptions: f, initialMinZoom: p, initialMaxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: x, children: e });
}
const _I = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function SI({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: c, onNodeClick: u, onEdgeClick: f, onInit: p, onMove: m, onMoveStart: h, onMoveEnd: g, onConnect: x, onConnectStart: b, onConnectEnd: _, onClickConnectStart: S, onClickConnectEnd: C, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: A, onNodeDoubleClick: R, onNodeDragStart: z, onNodeDrag: L, onNodeDragStop: B, onNodesDelete: K, onEdgesDelete: U, onDelete: G, onSelectionChange: X, onSelectionDragStart: P, onSelectionDrag: V, onSelectionDragStop: $, onSelectionContextMenu: H, onSelectionStart: I, onSelectionEnd: F, onBeforeDelete: D, connectionMode: T, connectionLineType: O = ao.Bezier, connectionLineStyle: J, connectionLineComponent: oe, connectionLineContainerStyle: ee, deleteKeyCode: Z = "Backspace", selectionKeyCode: se = "Shift", selectionOnDrag: Q = !1, selectionMode: re = Ma.Full, panActivationKeyCode: ae = "Space", multiSelectionKeyCode: pe = Pa() ? "Meta" : "Control", zoomActivationKeyCode: ge = Pa() ? "Meta" : "Control", snapToGrid: ce, snapGrid: fe, onlyRenderVisibleElements: xe = !1, selectNodesOnDrag: Re, nodesDraggable: je, autoPanOnNodeFocus: et, nodesConnectable: kt, nodesFocusable: at, nodeOrigin: lt = Gb, edgesFocusable: Tt, edgesReconnectable: hn, elementsSelectable: mn = !0, defaultViewport: _t = q5, minZoom: Gt = 0.5, maxZoom: Dt = 2, translateExtent: St = Ea, preventScrolling: gn = !0, nodeExtent: yn, defaultMarkerColor: Yn = "#b1b1b7", zoomOnScroll: hi = !0, zoomOnPinch: le = !0, panOnScroll: ve = !1, panOnScrollSpeed: Me = 0.5, panOnScrollMode: Ae = Ko.Free, zoomOnDoubleClick: Le = !0, panOnDrag: Ye = !0, onPaneClick: Pn, onPaneMouseEnter: tn, onPaneMouseMove: At, onPaneMouseLeave: Bt, onPaneScroll: Gn, onPaneContextMenu: zt, paneClickDistance: Rn = 1, nodeClickDistance: bo = 0, children: Ot, onReconnect: ko, onReconnectStart: nl, onReconnectEnd: _o, onEdgeContextMenu: Es, onEdgeDoubleClick: So, onEdgeMouseEnter: ed, onEdgeMouseMove: Co, onEdgeMouseLeave: mi, reconnectRadius: gi = 10, onNodesChange: Ms, onEdgesChange: td, noDragClassName: nd = "nodrag", noWheelClassName: rd = "nowheel", noPanClassName: Xn = "nopan", fitView: Ns, fitViewOptions: Ps, connectOnClick: od, attributionPosition: rl, proOptions: ol, defaultEdgeOptions: il, elevateNodesOnSelect: sl = !0, elevateEdgesOnSelect: id = !1, disableKeyboardA11y: al = !1, autoPanOnConnect: nt, autoPanOnNodeDrag: sd, autoPanOnSelection: Rs = !0, autoPanSpeed: ll, connectionRadius: yi, isValidConnection: ad, onError: cl, style: vi, id: nn, nodeDragThreshold: ld, connectionDragThreshold: rn, viewport: cd, onViewportChange: ud, width: dd, height: xi, colorMode: wi = "light", debug: Eo, onScroll: dr, ariaLabelConfig: fd, zIndexMode: ul = "basic", ...js }, dl) {
  const Mo = nn || "1", No = ej(wi), pd = w.useCallback((bi) => {
    bi.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), dr == null || dr(bi);
  }, [dr]);
  return v.jsx("div", { "data-testid": "rf__wrapper", ...js, onScroll: pd, style: { ...vi, ..._I }, ref: dl, className: ht(["react-flow", s, No]), id: nn, role: "application", children: v.jsxs(kI, { nodes: e, edges: t, width: dd, height: xi, fitView: Ns, fitViewOptions: Ps, minZoom: Gt, maxZoom: Dt, nodeOrigin: lt, nodeExtent: yn, zIndexMode: ul, children: [v.jsx(J5, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: x, onConnectStart: b, onConnectEnd: _, onClickConnectStart: S, onClickConnectEnd: C, nodesDraggable: je, autoPanOnNodeFocus: et, nodesConnectable: kt, nodesFocusable: at, edgesFocusable: Tt, edgesReconnectable: hn, elementsSelectable: mn, elevateNodesOnSelect: sl, elevateEdgesOnSelect: id, minZoom: Gt, maxZoom: Dt, nodeExtent: yn, onNodesChange: Ms, onEdgesChange: td, snapToGrid: ce, snapGrid: fe, connectionMode: T, translateExtent: St, connectOnClick: od, defaultEdgeOptions: il, fitView: Ns, fitViewOptions: Ps, onNodesDelete: K, onEdgesDelete: U, onDelete: G, onNodeDragStart: z, onNodeDrag: L, onNodeDragStop: B, onSelectionDrag: V, onSelectionDragStart: P, onSelectionDragStop: $, onMove: m, onMoveStart: h, onMoveEnd: g, noPanClassName: Xn, nodeOrigin: lt, rfId: Mo, autoPanOnConnect: nt, autoPanOnNodeDrag: sd, autoPanSpeed: ll, onError: cl, connectionRadius: yi, isValidConnection: ad, selectNodesOnDrag: Re, nodeDragThreshold: ld, connectionDragThreshold: rn, onBeforeDelete: D, debug: Eo, ariaLabelConfig: fd, zIndexMode: ul }), v.jsx(xI, { onInit: p, onNodeClick: u, onEdgeClick: f, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: A, onNodeDoubleClick: R, nodeTypes: a, edgeTypes: c, connectionLineType: O, connectionLineStyle: J, connectionLineComponent: oe, connectionLineContainerStyle: ee, selectionKeyCode: se, selectionOnDrag: Q, selectionMode: re, deleteKeyCode: Z, multiSelectionKeyCode: pe, panActivationKeyCode: ae, zoomActivationKeyCode: ge, onlyRenderVisibleElements: xe, defaultViewport: _t, translateExtent: St, minZoom: Gt, maxZoom: Dt, preventScrolling: gn, zoomOnScroll: hi, zoomOnPinch: le, zoomOnDoubleClick: Le, panOnScroll: ve, panOnScrollSpeed: Me, panOnScrollMode: Ae, panOnDrag: Ye, autoPanOnSelection: Rs, onPaneClick: Pn, onPaneMouseEnter: tn, onPaneMouseMove: At, onPaneMouseLeave: Bt, onPaneScroll: Gn, onPaneContextMenu: zt, paneClickDistance: Rn, nodeClickDistance: bo, onSelectionContextMenu: H, onSelectionStart: I, onSelectionEnd: F, onReconnect: ko, onReconnectStart: nl, onReconnectEnd: _o, onEdgeContextMenu: Es, onEdgeDoubleClick: So, onEdgeMouseEnter: ed, onEdgeMouseMove: Co, onEdgeMouseLeave: mi, reconnectRadius: gi, defaultMarkerColor: Yn, noDragClassName: nd, noWheelClassName: rd, noPanClassName: Xn, rfId: Mo, disableKeyboardA11y: al, nodeExtent: yn, viewport: cd, onViewportChange: ud, nodesDraggable: je }), v.jsx(K5, { onSelectionChange: X }), Ot, v.jsx(W5, { proOptions: ol, position: rl }), v.jsx(B5, { rfId: Mo, disableKeyboardA11y: al })] }) });
}
var CI = Zb(SI);
const EI = (e) => {
  var t;
  return (t = e.domNode) == null ? void 0 : t.querySelector(".react-flow__edgelabel-renderer");
};
function MI({ children: e }) {
  const t = $e(EI);
  return t ? xs.createPortal(e, t) : null;
}
function NI() {
  const e = qe();
  return w.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((c) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${c}"]`);
      u && a.set(c, { id: c, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function PI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => Kb(s, a)), []);
  return [t, r, i];
}
function RI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => qb(s, a)), []);
  return [t, r, i];
}
function jI({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return v.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: ht(["react-flow__background-pattern", r, i]) });
}
function II({ radius: e, className: t }) {
  return v.jsx("circle", { cx: e, cy: e, r: e, className: ht(["react-flow__background-pattern", "dots", t]) });
}
var Mr;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(Mr || (Mr = {}));
const TI = {
  [Mr.Dots]: 1,
  [Mr.Lines]: 1,
  [Mr.Cross]: 6
}, DI = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function Ck({
  id: e,
  variant: t = Mr.Dots,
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
  const h = w.useRef(null), { transform: g, patternId: x } = $e(DI, it), b = i || TI[t], _ = t === Mr.Dots, S = t === Mr.Cross, C = Array.isArray(r) ? r : [r, r], N = [C[0] * g[2] || 1, C[1] * g[2] || 1], E = b * g[2], M = Array.isArray(a) ? a : [a, a], A = S ? [E, E] : N, R = [
    M[0] * g[2] + A[0] / 2,
    M[1] * g[2] + A[1] / 2
  ], z = `${x}${e || ""}`;
  return v.jsxs("svg", { className: ht(["react-flow__background", p]), style: {
    ...f,
    ...Nu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": c
  }, ref: h, "data-testid": "rf__background", children: [v.jsx("pattern", { id: z, x: g[0] % N[0], y: g[1] % N[1], width: N[0], height: N[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${R[0]},-${R[1]})`, children: _ ? v.jsx(II, { radius: E / 2, className: m }) : v.jsx(jI, { dimensions: A, lineWidth: s, variant: t, className: m }) }), v.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${z})` })] });
}
Ck.displayName = "Background";
const AI = w.memo(Ck);
function zI() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: v.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function OI() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: v.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function LI() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: v.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function $I() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: v.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function FI() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: v.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function kc({ children: e, className: t, ...r }) {
  return v.jsx("button", { type: "button", className: ht(["react-flow__controls-button", t]), ...r, children: e });
}
const HI = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function Ek({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: c, onFitView: u, onInteractiveChange: f, className: p, children: m, position: h = "bottom-left", orientation: g = "vertical", "aria-label": x }) {
  const b = qe(), { isInteractive: _, minZoomReached: S, maxZoomReached: C, ariaLabelConfig: N } = $e(HI, it), { zoomIn: E, zoomOut: M, fitView: A } = ui(), R = () => {
    E(), a == null || a();
  }, z = () => {
    M(), c == null || c();
  }, L = () => {
    A(s), u == null || u();
  }, B = () => {
    b.setState({
      nodesDraggable: !_,
      nodesConnectable: !_,
      elementsSelectable: !_
    }), f == null || f(!_);
  }, K = g === "horizontal" ? "horizontal" : "vertical";
  return v.jsxs(Mu, { className: ht(["react-flow__controls", K, p]), position: h, style: e, "data-testid": "rf__controls", "aria-label": x ?? N["controls.ariaLabel"], children: [t && v.jsxs(v.Fragment, { children: [v.jsx(kc, { onClick: R, className: "react-flow__controls-zoomin", title: N["controls.zoomIn.ariaLabel"], "aria-label": N["controls.zoomIn.ariaLabel"], disabled: C, children: v.jsx(zI, {}) }), v.jsx(kc, { onClick: z, className: "react-flow__controls-zoomout", title: N["controls.zoomOut.ariaLabel"], "aria-label": N["controls.zoomOut.ariaLabel"], disabled: S, children: v.jsx(OI, {}) })] }), r && v.jsx(kc, { className: "react-flow__controls-fitview", onClick: L, title: N["controls.fitView.ariaLabel"], "aria-label": N["controls.fitView.ariaLabel"], children: v.jsx(LI, {}) }), i && v.jsx(kc, { className: "react-flow__controls-interactive", onClick: B, title: N["controls.interactive.ariaLabel"], "aria-label": N["controls.interactive.ariaLabel"], children: _ ? v.jsx(FI, {}) : v.jsx($I, {}) }), m] });
}
Ek.displayName = "Controls";
const VI = w.memo(Ek);
function BI({ id: e, x: t, y: r, width: i, height: s, style: a, color: c, strokeColor: u, strokeWidth: f, className: p, borderRadius: m, shapeRendering: h, selected: g, onClick: x }) {
  const { background: b, backgroundColor: _ } = a || {}, S = c || b || _;
  return v.jsx("rect", { className: ht(["react-flow__minimap-node", { selected: g }, p]), x: t, y: r, rx: m, ry: m, width: i, height: s, style: {
    fill: S,
    stroke: u,
    strokeWidth: f
  }, shapeRendering: h, onClick: x ? (C) => x(C, e) : void 0 });
}
const WI = w.memo(BI), UI = (e) => e.nodes.map((t) => t.id), hp = (e) => e instanceof Function ? e : () => e;
function YI({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = WI,
  onClick: c
}) {
  const u = $e(UI, it), f = hp(t), p = hp(e), m = hp(r), h = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return v.jsx(v.Fragment, { children: u.map((g) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    v.jsx(XI, { id: g, nodeColorFunc: f, nodeStrokeColorFunc: p, nodeClassNameFunc: m, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: c, shapeRendering: h }, g)
  )) });
}
function GI({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: c, NodeComponent: u, onClick: f }) {
  const { node: p, x: m, y: h, width: g, height: x } = $e((b) => {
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
  return !p || p.hidden || !_b(p) ? null : v.jsx(u, { x: m, y: h, width: g, height: x, style: p.style, selected: !!p.selected, className: i(p), color: t(p), borderRadius: s, strokeColor: r(p), strokeWidth: a, shapeRendering: c, onClick: f, id: p.id });
}
const XI = w.memo(GI);
var KI = w.memo(YI);
const qI = 200, QI = 150, ZI = (e) => !e.hidden, JI = (e) => {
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
    boundingRect: r ? wb(Ha(e.nodeLookup, { filter: ZI }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, Ov = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, e3 = (e, t) => Ov(e.viewBB, t.viewBB) && Ov(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, t3 = "react-flow__minimap-desc";
function Mk({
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
  const A = qe(), R = w.useRef(null), { boundingRect: z, panZoom: L, viewBB: B, rfId: K, translateExtent: U, flowWidth: G, flowHeight: X, ariaLabelConfig: P } = $e(JI, e3), V = (e == null ? void 0 : e.width) ?? qI, $ = (e == null ? void 0 : e.height) ?? QI, H = z.width / V, I = z.height / $, F = Math.max(H, I), D = F * V, T = F * $, O = M * F, J = z.x - (D - z.width) / 2 - O, oe = z.y - (T - z.height) / 2 - O, ee = D + O * 2, Z = T + O * 2, se = `${t3}-${K}`, Q = w.useRef(0), re = w.useRef();
  Q.current = F, w.useEffect(() => {
    const fe = A.getState().panZoom;
    if (R.current && fe)
      return re.current = d5({
        domNode: R.current,
        panZoom: fe,
        getTransform: () => A.getState().transform,
        getViewScale: () => Q.current
      }), () => {
        var xe;
        (xe = re.current) == null || xe.destroy();
      };
  }, [L]), w.useEffect(() => {
    var fe;
    (fe = re.current) == null || fe.update({
      translateExtent: U,
      width: G,
      height: X,
      inversePan: N,
      pannable: _,
      zoomStep: E,
      zoomable: S
    });
  }, [_, S, N, E, U, G, X]);
  const ae = x ? (fe) => {
    var je;
    const [xe, Re] = ((je = re.current) == null ? void 0 : je.pointer(fe)) || [0, 0];
    x(fe, { x: xe, y: Re });
  } : void 0, pe = w.useCallback((fe, xe) => {
    const Re = A.getState().nodeLookup.get(xe).internals.userNode;
    b == null || b(fe, Re);
  }, [b]), ge = b ? pe : void 0, ce = C ?? P["minimap.ariaLabel"];
  return v.jsx(Mu, { position: g, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof m == "string" ? m : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof h == "number" ? h * F : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
  }, className: ht(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: v.jsxs("svg", { width: V, height: $, viewBox: `${J} ${oe} ${ee} ${Z}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": se, ref: R, onClick: ae, children: [ce && v.jsx("title", { id: se, children: ce }), v.jsx(KI, { onClick: ge, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: c, nodeComponent: u }), v.jsx("path", { className: "react-flow__minimap-mask", d: `M${J - O},${oe - O}h${ee + O * 2}v${Z + O * 2}h${-ee - O * 2}z
        M${B.x},${B.y}h${B.width}v${B.height}h${-B.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
Mk.displayName = "MiniMap";
const n3 = w.memo(Mk), r3 = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, o3 = {
  [ms.Line]: "right",
  [ms.Handle]: "bottom-right"
};
function i3({ nodeId: e, position: t, variant: r = ms.Handle, className: i, style: s = void 0, children: a, color: c, minWidth: u = 10, minHeight: f = 10, maxWidth: p = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: h = !1, resizeDirection: g, autoScale: x = !0, shouldResize: b, onResizeStart: _, onResize: S, onResizeEnd: C }) {
  const N = rk(), E = typeof e == "string" ? e : N, M = qe(), A = w.useRef(null), R = r === ms.Handle, z = $e(w.useCallback(r3(R && x), [R, x]), it), L = w.useRef(null), B = t ?? o3[r];
  w.useEffect(() => {
    if (!(!A.current || !E))
      return L.current || (L.current = S5({
        domNode: A.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: U, transform: G, snapGrid: X, snapToGrid: P, nodeOrigin: V, domNode: $ } = M.getState();
          return {
            nodeLookup: U,
            transform: G,
            snapGrid: X,
            snapToGrid: P,
            nodeOrigin: V,
            paneDomNode: $
          };
        },
        onChange: (U, G) => {
          const { triggerNodeChanges: X, nodeLookup: P, parentLookup: V, nodeOrigin: $ } = M.getState(), H = [], I = { x: U.x, y: U.y }, F = P.get(E);
          if (F && F.expandParent && F.parentId) {
            const D = F.origin ?? $, T = U.width ?? F.measured.width ?? 0, O = U.height ?? F.measured.height ?? 0, J = {
              id: F.id,
              parentId: F.parentId,
              rect: {
                width: T,
                height: O,
                ...Sb({
                  x: U.x ?? F.position.x,
                  y: U.y ?? F.position.y
                }, { width: T, height: O }, F.parentId, P, D)
              }
            }, oe = Qh([J], P, V, $);
            H.push(...oe), I.x = U.x ? Math.max(D[0] * T, U.x) : void 0, I.y = U.y ? Math.max(D[1] * O, U.y) : void 0;
          }
          if (I.x !== void 0 && I.y !== void 0) {
            const D = {
              id: E,
              type: "position",
              position: { ...I }
            };
            H.push(D);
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
            H.push(T);
          }
          for (const D of G) {
            const T = {
              ...D,
              type: "position"
            };
            H.push(T);
          }
          X(H);
        },
        onEnd: ({ width: U, height: G }) => {
          const X = {
            id: E,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: U,
              height: G
            }
          };
          M.getState().triggerNodeChanges([X]);
        }
      })), L.current.update({
        controlPosition: B,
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
    B,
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
  const K = B.split("-");
  return v.jsx("div", { className: ht(["react-flow__resize-control", "nodrag", ...K, r, i]), ref: A, style: {
    ...s,
    scale: z,
    ...c && { [R ? "backgroundColor" : "borderColor"]: c }
  }, children: a });
}
w.memo(i3);
function Nk(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Nk(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function Pk() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Nk(e)) && (i && (i += " "), i += t);
  return i;
}
const s3 = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, a3 = (e, t) => ({
  classGroupId: e,
  validator: t
}), Rk = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), au = "-", Lv = [], l3 = "arbitrary..", c3 = (e) => {
  const t = d3(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return u3(c);
      const u = c.split(au), f = u[0] === "" && u.length > 1 ? 1 : 0;
      return jk(u, f, t);
    },
    getConflictingClassGroupIds: (c, u) => {
      if (u) {
        const f = i[c], p = r[c];
        return f ? p ? s3(p, f) : f : p || Lv;
      }
      return r[c] || Lv;
    }
  };
}, jk = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const p = jk(e, t + 1, a);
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
}, u3 = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? l3 + i : void 0;
})(), d3 = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return f3(r, t);
}, f3 = (e, t) => {
  const r = Rk();
  for (const i in e) {
    const s = e[i];
    Jh(s, r, i, t);
  }
  return r;
}, Jh = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const c = e[a];
    p3(c, t, r, i);
  }
}, p3 = (e, t, r, i) => {
  if (typeof e == "string") {
    h3(e, t, r);
    return;
  }
  if (typeof e == "function") {
    m3(e, t, r, i);
    return;
  }
  g3(e, t, r, i);
}, h3 = (e, t, r) => {
  const i = e === "" ? t : Ik(t, e);
  i.classGroupId = r;
}, m3 = (e, t, r, i) => {
  if (y3(e)) {
    Jh(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(a3(r, e));
}, g3 = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let c = 0; c < a; c++) {
    const [u, f] = s[c];
    Jh(f, Ik(t, u), r, i);
  }
}, Ik = (e, t) => {
  let r = e;
  const i = t.split(au), s = i.length;
  for (let a = 0; a < s; a++) {
    const c = i[a];
    let u = r.nextPart.get(c);
    u || (u = Rk(), r.nextPart.set(c, u)), r = u;
  }
  return r;
}, y3 = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, v3 = (e) => {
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
}, va = "!", $v = ":", x3 = [], Fv = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), w3 = (e) => {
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
        if (C === $v) {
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
    h.endsWith(va) ? (g = h.slice(0, -1), x = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      h.startsWith(va) && (g = h.slice(1), x = !0)
    );
    const b = x && h.startsWith(va) ? va.length : 0, _ = p && p > f ? p - f - b : void 0;
    return Fv(a, x, g, _);
  };
  if (t) {
    const s = t + $v, a = i;
    i = (c) => c.startsWith(s) ? a(c.slice(s.length)) : Fv(x3, !1, c, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, b3 = (e) => {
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
}, k3 = (e) => ({
  cache: v3(e.cacheSize),
  parseClassName: w3(e),
  sortModifiers: b3(e),
  postfixLookupClassGroupIds: _3(e),
  ...c3(e)
}), _3 = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, S3 = /\s+/, C3 = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: c
  } = t, u = [], f = e.trim().split(S3);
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
      const z = _.substring(0, S);
      N = i(z);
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
    const E = x.length === 0 ? "" : x.length === 1 ? x[0] : a(x).join(":"), M = b ? E + va : E, A = M + N;
    if (u.indexOf(A) > -1)
      continue;
    u.push(A);
    const R = s(N, C);
    for (let z = 0; z < R.length; ++z) {
      const L = R[z];
      u.push(M + L);
    }
    p = h + (p.length > 0 ? " " + p : p);
  }
  return p;
}, E3 = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = Tk(r)) && (s && (s += " "), s += i);
  return s;
}, Tk = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = Tk(e[i])) && (r && (r += " "), r += t);
  return r;
}, M3 = (e, ...t) => {
  let r, i, s, a;
  const c = (f) => {
    const p = t.reduce((m, h) => h(m), e());
    return r = k3(p), i = r.cache.get, s = r.cache.set, a = u, u(f);
  }, u = (f) => {
    const p = i(f);
    if (p)
      return p;
    const m = C3(f, r);
    return s(f, m), m;
  };
  return a = c, (...f) => a(E3(...f));
}, N3 = [], yt = (e) => {
  const t = (r) => r[e] || N3;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, Dk = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Ak = /^\((?:(\w[\w-]*):)?(.+)\)$/i, P3 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, R3 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, j3 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, zk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, I3 = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, T3 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, D3 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, io = (e) => P3.test(e), ze = (e) => !!e && !Number.isNaN(Number(e)), Jn = (e) => !!e && Number.isInteger(Number(e)), mp = (e) => e.endsWith("%") && ze(e.slice(0, -1)), br = (e) => R3.test(e), Ok = () => !0, A3 = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  j3.test(e) && !zk.test(e)
), z3 = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  I3.test(e) && !zk.test(e)
), em = () => !1, O3 = (e) => T3.test(e), L3 = (e) => D3.test(e), $3 = (e) => !be(e) && !_e(e), F3 = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), H3 = (e) => Ar(e, Fk, em), be = (e) => Dk.test(e), Ho = (e) => Ar(e, Hk, A3), V3 = (e) => Ar(e, Vk, z3), B3 = (e) => Ar(e, J3, ze), W3 = (e) => Ar(e, Wk, Ok), U3 = (e) => Ar(e, Bk, em), Y3 = (e) => Ar(e, Lk, em), G3 = (e) => Ar(e, $k, L3), _c = (e) => Ar(e, Uk, O3), _e = (e) => Ak.test(e), Yi = (e) => yo(e, Hk), X3 = (e) => yo(e, Vk, !0), K3 = (e) => yo(e, Bk), Hv = (e) => yo(e, Lk), q3 = (e) => yo(e, Fk), Q3 = (e) => yo(e, $k), Sc = (e) => yo(e, Uk, !0), Z3 = (e) => yo(e, Wk, !0), Ar = (e, t, r) => {
  const i = Dk.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, yo = (e, t, r = !1) => {
  const i = Ak.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, Lk = (e) => e === "position" || e === "percentage", $k = (e) => e === "image" || e === "url", Fk = (e) => e === "length" || e === "size" || e === "bg-size", Hk = (e) => e === "length", Vk = (e) => e !== "color", J3 = (e) => e === "number", Bk = (e) => e === "family-name", Wk = (e) => e === "number" || e === "weight", Uk = (e) => e === "shadow", eT = () => {
  const e = yt("color"), t = yt("font"), r = yt("text"), i = yt("font-weight"), s = yt("tracking"), a = yt("leading"), c = yt("breakpoint"), u = yt("container"), f = yt("spacing"), p = yt("radius"), m = yt("shadow"), h = yt("inset-shadow"), g = yt("text-shadow"), x = yt("drop-shadow"), b = yt("blur"), _ = yt("perspective"), S = yt("aspect"), C = yt("ease"), N = yt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], M = () => [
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
  ], A = () => [...M(), _e, be], R = () => ["auto", "hidden", "clip", "visible", "scroll"], z = () => ["auto", "contain", "none"], L = () => [_e, be, f], B = () => [io, "full", "auto", ...L()], K = () => [Jn, "none", "subgrid", _e, be], U = () => ["auto", {
    span: ["full", Jn, _e, be]
  }, Jn, _e, be], G = () => [Jn, "auto", _e, be], X = () => ["auto", "min", "max", "fr", _e, be], P = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], V = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], $ = () => ["auto", ...L()], H = () => [io, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...L()], I = () => [u, io, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...L()], F = () => [io, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...L()], D = () => [e, _e, be], T = () => [...M(), Hv, Y3, {
    position: [_e, be]
  }], O = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], J = () => ["auto", "cover", "contain", q3, H3, {
    size: [_e, be]
  }], oe = () => [mp, Yi, Ho], ee = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    p,
    _e,
    be
  ], Z = () => ["", ze, Yi, Ho], se = () => ["solid", "dashed", "dotted", "double"], Q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], re = () => [ze, mp, X3, V3], ae = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    b,
    _e,
    be
  ], pe = () => ["none", ze, _e, be], ge = () => ["none", ze, _e, be], ce = () => [ze, _e, be], fe = () => [io, "full", ...L()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [br],
      breakpoint: [br],
      color: [Ok],
      container: [br],
      "drop-shadow": [br],
      ease: ["in", "out", "in-out"],
      font: [$3],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [br],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [br],
      shadow: [br],
      spacing: ["px", ze],
      text: [br],
      "text-shadow": [br],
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
        aspect: ["auto", "square", io, be, _e, S]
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
        "@container": ["", "normal", "size", _e, be]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [F3],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [ze, "auto", be, _e, u]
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
        inset: B()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": B()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": B()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": B(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: B()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": B(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: B()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": B()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": B()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: B()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: B()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: B()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: B()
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
        z: [Jn, "auto", _e, be]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [io, "full", "auto", u, ...L()]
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
        flex: [ze, io, "auto", "initial", "none", _e, be]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", ze, _e, be]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", ze, _e, be]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Jn, "first", "last", "none", _e, be]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": K()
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
        "col-start": G()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": G()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": K()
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
        "row-start": G()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": G()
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
        "auto-cols": X()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": X()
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
        justify: [...P(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...V(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...V()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...P()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...V(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...V(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": P()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...V(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...V()]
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
        m: $()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: $()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: $()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: $()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: $()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: $()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: $()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: $()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: $()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: $()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: $()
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
        size: H()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...I()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...I()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...I()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...F()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...F()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...F()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [u, "screen", ...H()]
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
          ...H()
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
          ...H()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...H()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...H()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...H()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", r, Yi, Ho]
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
        font: [i, Z3, W3]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", mp, be]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [K3, U3, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [be]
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
        tracking: [s, _e, be]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [ze, "none", _e, be]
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
        "list-image": ["none", _e, be]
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
        list: ["disc", "decimal", "none", _e, be]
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
        placeholder: D()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: D()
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
        decoration: [...se(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [ze, "from-font", "auto", Yi, Hv, Ho]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: D()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [ze, "auto", _e, be]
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
        tab: [Jn, _e, be]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", _e, be]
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
        content: ["none", _e, be]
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
        bg: O()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: J()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, Jn, _e, be],
          radial: ["", _e, be],
          conic: ["", Jn, _e, be]
        }, Q3, G3]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: D()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: oe()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: oe()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: oe()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: D()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: D()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: D()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: ee()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": ee()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": ee()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": ee()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": ee()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": ee()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": ee()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": ee()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": ee()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": ee()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": ee()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": ee()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": ee()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": ee()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": ee()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: Z()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": Z()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": Z()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": Z()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": Z()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": Z()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": Z()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": Z()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": Z()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": Z()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": Z()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": Z()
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
        "divide-y": Z()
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
        border: [...se(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...se(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: D()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": D()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": D()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": D()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": D()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": D()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": D()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": D()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": D()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": D()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": D()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: D()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...se(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [ze, _e, be]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", ze, Yi, Ho]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: D()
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
        shadow: D()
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
        "inset-shadow": D()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: Z()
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
        ring: D()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [ze, Ho]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": D()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": Z()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": D()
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
        "text-shadow": D()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [ze, _e, be]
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
        "mask-linear": [ze]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": re()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": re()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": D()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": D()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": re()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": re()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": D()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": D()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": re()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": re()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": D()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": D()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": re()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": re()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": D()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": D()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": re()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": re()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": D()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": D()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": re()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": re()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": D()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": D()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": re()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": re()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": D()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": D()
      }],
      "mask-image-radial": [{
        "mask-radial": [_e, be]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": re()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": re()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": D()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": D()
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
        "mask-conic": [ze]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": re()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": re()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": D()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": D()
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
        mask: O()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: J()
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
        mask: ["none", _e, be]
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
          _e,
          be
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
        brightness: [ze, _e, be]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [ze, _e, be]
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
        "drop-shadow": D()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", ze, _e, be]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [ze, _e, be]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", ze, _e, be]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [ze, _e, be]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", ze, _e, be]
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
          _e,
          be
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
        "backdrop-brightness": [ze, _e, be]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [ze, _e, be]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", ze, _e, be]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [ze, _e, be]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", ze, _e, be]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [ze, _e, be]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [ze, _e, be]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", ze, _e, be]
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", _e, be]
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
        duration: [ze, "initial", _e, be]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", C, _e, be]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [ze, _e, be]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", N, _e, be]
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
        perspective: [_, _e, be]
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
        transform: [_e, be, "", "none", "gpu", "cpu"]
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
        translate: fe()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": fe()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": fe()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": fe()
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
        zoom: [Jn, _e, be]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: D()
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
        caret: D()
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", _e, be]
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
        "scrollbar-thumb": D()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": D()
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
        "will-change": ["auto", "scroll", "contents", "transform", _e, be]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...D()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [ze, Yi, Ho, B3]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...D()]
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
}, tT = /* @__PURE__ */ M3(eT), Be = (...e) => tT(Pk(e)), Er = () => Math.random().toString(36).slice(2, 10);
let tm = null;
const Jp = /* @__PURE__ */ new Set();
function nT(e) {
  tm = e, Jp.forEach((t) => t());
}
const rT = (e) => (Jp.add(e), () => void Jp.delete(e));
function En(e) {
  return w.useSyncExternalStore(rT, () => e(tm));
}
const Wo = (e) => tm.callWS(e), Uo = (e) => (e == null ? void 0 : e.message) ?? String(e), ni = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: mu },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: Mh },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: Gc },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: Xc },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: Dw },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: zp },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: ba }
}, Yk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, nm = {
  input: "#0ea5e9",
  math: "#3b82f6",
  stats: "#8b5cf6",
  time: "#d946ef",
  logic: "#10b981",
  text: "#f59e0b",
  event: "#f43f5e",
  action: "#f97316",
  output: "#64748b"
};
function Cn(e) {
  return e == null ? "indisponible" : typeof e == "boolean" ? e ? "vrai" : "faux" : typeof e == "number" ? String(Math.round(e * 1e4) / 1e4) : Array.isArray(e) ? `[${e.map(Cn).join(", ")}]` : String(e);
}
const Gk = { µs: 1e-6, ms: 1e-3, s: 1, min: 60, h: 3600, d: 86400, j: 86400, w: 604800 }, rm = (e) => !!e && Object.prototype.hasOwnProperty.call(Gk, e);
function Xk(e, t) {
  const r = Math.abs(e) * Gk[t], i = e < 0 && r > 0 ? "−" : "", s = (p) => String(Math.round(p * 10) / 10).replace(".", ",");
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
function Kk(e, t) {
  const r = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : NaN;
  if (!Number.isFinite(r)) return Cn(e);
  if (rm(t)) return Xk(r, t);
  const i = Cn(r);
  return t ? `${i} ${t}` : i;
}
function Ua(e, t) {
  const r = Number(e);
  return !e.trim() || !Number.isFinite(r) ? e : Kk(Math.round(r * 100) / 100, t);
}
function oT(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
var iT = Object.defineProperty, ws = (e, t) => iT(e, "name", { value: t, configurable: !0 }), qk = !!(typeof window < "u" && window.document && window.document.createElement);
function Ne(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ ws(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
ws(Ne, "composeEventHandlers");
function sT(e) {
  var t;
  if (!qk)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
ws(sT, "getOwnerWindow");
function eh(e) {
  if (!qk)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
ws(eh, "getOwnerDocument");
function Qk(e, t = !1) {
  const { activeElement: r } = eh(e);
  if (!(r != null && r.nodeName))
    return null;
  if (Zk(r) && r.contentDocument)
    return Qk(r.contentDocument.body, t);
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
ws(Qk, "getActiveElement");
function Zk(e) {
  return e.tagName === "IFRAME";
}
ws(Zk, "isFrame");
var aT = Object.defineProperty, om = (e, t) => aT(e, "name", { value: t, configurable: !0 });
function th(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
om(th, "setRef");
function ri(...e) {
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
om(ri, "composeRefs");
function Fe(...e) {
  return w.useCallback(ri(...e), e);
}
om(Fe, "useComposedRefs");
var lT = Object.defineProperty, Sn = (e, t) => lT(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function cT(e, t) {
  const r = w.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ Sn((a) => {
    const { children: c, ...u } = a, f = w.useMemo(() => u, Object.values(u));
    return /* @__PURE__ */ v.jsx(r.Provider, { value: f, children: c });
  }, "Provider");
  i.displayName = e + "Provider";
  function s(a, c = {}) {
    const { optional: u = !1 } = c, f = w.useContext(r);
    if (f) return f;
    if (t !== void 0) return t;
    if (!u)
      throw new Error(`\`${a}\` must be used within \`${e}\``);
  }
  return Sn(s, "useContext"), [i, s];
}
Sn(cT, "createContext");
// @__NO_SIDE_EFFECTS__
function Nn(e, t = []) {
  let r = [];
  function i(a, c) {
    const u = w.createContext(c);
    u.displayName = a + "Context";
    const f = r.length;
    r = [...r, c];
    const p = /* @__PURE__ */ Sn((h) => {
      var C;
      const { scope: g, children: x, ...b } = h, _ = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[f]) || u, S = w.useMemo(() => b, Object.values(b));
      return /* @__PURE__ */ v.jsx(_.Provider, { value: S, children: x });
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
    return Sn(m, "useContext"), [p, m];
  }
  Sn(i, "createContext");
  const s = /* @__PURE__ */ Sn(() => {
    const a = r.map((c) => w.createContext(c));
    return /* @__PURE__ */ Sn(function(u) {
      const f = (u == null ? void 0 : u[e]) || a;
      return w.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: f } }),
        [u, f]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = e, [i, Jk(s, ...t)];
}
Sn(Nn, "createContextScope");
function Jk(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = /* @__PURE__ */ Sn(() => {
    const i = e.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Sn(function(a) {
      const c = i.reduce((u, { useScope: f, scopeName: p }) => {
        const h = f(a)[`__scope${p}`];
        return { ...u, ...h };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: c }), [c]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = t.scopeName, r;
}
Sn(Jk, "composeContextScopes");
var dt = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {
}, uT = Object.defineProperty, dT = (e, t) => uT(e, "name", { value: t, configurable: !0 }), fT = li[" useId ".trim().toString()] || (() => {
}), pT = 0;
function bt(e) {
  const [t, r] = w.useState(fT());
  return dt(() => {
    e || r((i) => i ?? String(pT++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
dT(bt, "useId");
var hT = Object.defineProperty, mT = (e, t) => hT(e, "name", { value: t, configurable: !0 }), Vv = li[" useEffectEvent ".trim().toString()], Bv = li[" useInsertionEffect ".trim().toString()];
function e2(e) {
  if (typeof Vv == "function")
    return Vv(e);
  const t = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Bv == "function" ? Bv(() => {
    t.current = e;
  }) : dt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
mT(e2, "useEffectEvent");
var gT = Object.defineProperty, Ya = (e, t) => gT(e, "name", { value: t, configurable: !0 }), yT = li[" useInsertionEffect ".trim().toString()] || dt;
function jr({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ Ya(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, c] = t2({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, f = u ? e : s, p = w.useCallback(
    (m) => {
      var h;
      if (u) {
        const g = n2(m) ? m(e) : m;
        g !== e && ((h = c.current) == null || h.call(c, g));
      } else
        a(m);
    },
    [u, e, a, c]
  );
  return [f, p];
}
Ya(jr, "useControllableState");
function t2({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = w.useState(e), s = w.useRef(r), a = w.useRef(t);
  return yT(() => {
    a.current = t;
  }, [t]), w.useEffect(() => {
    var c;
    s.current !== r && ((c = a.current) == null || c.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
Ya(t2, "useUncontrolledState");
function n2(e) {
  return typeof e == "function";
}
Ya(n2, "isFunction");
var Wv = Symbol("RADIX:SYNC_STATE");
function vT(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: c, caller: u } = t, f = s !== void 0, p = e2(c), m = [{ ...r, state: a }];
  i && m.push(i);
  const [h, g] = w.useReducer(
    (S, C) => {
      if (C.type === Wv)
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
    f && !Object.is(s, h.state) && g({ type: Wv, state: s });
  }, [s, h.state, f]), [_, g];
}
Ya(vT, "useControllableStateReducer");
var xT = Object.defineProperty, fn = (e, t) => xT(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Bn(e) {
  const t = w.forwardRef((r, i) => {
    let { children: s, ...a } = r, c = null, u = !1;
    const f = [];
    s = c2(s), w.Children.forEach(s, (g) => {
      var x;
      if (a2(g)) {
        u = !0;
        const b = g;
        let _ = "child" in b.props ? b.props.child : b.props.children;
        for (; im(_) && typeof lu == "function"; )
          _ = lu(_._payload);
        c = bT(b, _), f.push((x = c == null ? void 0 : c.props) == null ? void 0 : x.children);
      } else
        f.push(g);
    }), c ? c = w.cloneElement(c, void 0, f) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && w.Children.count(s) === 1 && w.isValidElement(s) && (c = s)
    );
    const p = c ? s2(c) : void 0, m = Fe(i, p);
    if (!c) {
      if (s || s === 0)
        throw new Error(
          u ? ST(e) : _T(e)
        );
      return s;
    }
    const h = i2(a, c.props ?? {});
    return c.type !== w.Fragment && (h.ref = i ? m : p), w.cloneElement(c, h);
  });
  return t.displayName = `${e}.Slot`, t;
}
fn(Bn, "createSlot");
var wT = /* @__PURE__ */ Bn("Slot"), r2 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function o2(e) {
  const t = /* @__PURE__ */ fn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = r2, t;
}
fn(o2, "createSlottable");
var bT = /* @__PURE__ */ fn((e, t) => "child" in e.props ? w.isValidElement(t) ? w.cloneElement(t, void 0, e.props.children(t.props.children)) : null : w.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function i2(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const f = a(...u);
      return s(...u), f;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = u2(a, s));
  }
  return { ...e, ...r };
}
fn(i2, "mergeProps");
function s2(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
fn(s2, "getElementRef");
function a2(e) {
  return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === r2;
}
fn(a2, "isSlottable");
var kT = Symbol.for("react.lazy");
function im(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === kT && "_payload" in e && l2(e._payload);
}
fn(im, "isLazyComponent");
function l2(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
fn(l2, "isPromiseLike");
function c2(e) {
  let t = e;
  for (; im(t) && typeof lu == "function"; )
    t = lu(t._payload);
  return t;
}
fn(c2, "useUnwrappedLazy");
function u2(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
fn(u2, "concatAriaDescribedby");
var _T = /* @__PURE__ */ fn((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), ST = /* @__PURE__ */ fn((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), lu = li[" use ".trim().toString()], CT = Object.defineProperty, ET = (e, t) => CT(e, "name", { value: t, configurable: !0 }), MT = [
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
], He = MT.reduce((e, t) => {
  const r = /* @__PURE__ */ Bn(`Primitive.${t}`), i = w.forwardRef((s, a) => {
    const { asChild: c, ...u } = s, f = c ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(f, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function sm(e, t) {
  e && xs.flushSync(() => e.dispatchEvent(t));
}
ET(sm, "dispatchDiscreteCustomEvent");
var NT = Object.defineProperty, PT = (e, t) => NT(e, "name", { value: t, configurable: !0 }), Uv = li[" useInsertionEffect ".trim().toString()];
function Mn(e) {
  const t = w.useRef(e);
  return typeof Uv == "function" ? Uv(() => {
    t.current = e;
  }) : dt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
PT(Mn, "useCallbackRef");
var RT = Object.defineProperty, Nt = (e, t) => RT(e, "name", { value: t, configurable: !0 }), nh = "dismissableLayer.update", jT = "dismissableLayer.pointerDownOutside", IT = "dismissableLayer.focusOutside", Yv, d2 = w.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Ga = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Nt(function(t, r) {
    const {
      disableOutsidePointerEvents: i = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: c,
      onFocusOutside: u,
      onInteractOutside: f,
      onDismiss: p,
      ...m
    } = t, h = w.useContext(d2), [g, x] = w.useState(null), b = (g == null ? void 0 : g.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = w.useState({}), S = Fe(r, x), C = Array.from(h.layers), [N] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = N ? C.indexOf(N) : -1, M = g ? C.indexOf(g) : -1, A = h.layersWithOutsidePointerEventsDisabled.size > 0, R = M >= E, z = w.useRef(!1), L = p2(
      (G) => {
        c == null || c(G), f == null || f(G), G.defaultPrevented || p == null || p();
      },
      {
        ownerDocument: b,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: z,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: w.useCallback(
          (G) => {
            if (!(G instanceof Node))
              return !1;
            const X = [...h.branches].some(
              (P) => P.contains(G)
            );
            return R && !X;
          },
          [h.branches, R]
        )
      }
    ), B = h2((G) => {
      if (s && z.current)
        return;
      const X = G.target;
      [...h.branches].some((V) => V.contains(X)) || (u == null || u(G), f == null || f(G), G.defaultPrevented || p == null || p());
    }, b), K = g ? M === C.length - 1 : !1, U = Mn((G) => {
      G.key === "Escape" && (a == null || a(G), !G.defaultPrevented && p && (G.preventDefault(), p()));
    });
    return w.useEffect(() => {
      if (K)
        return b.addEventListener("keydown", U, { capture: !0 }), () => b.removeEventListener("keydown", U, { capture: !0 });
    }, [b, K, U]), w.useEffect(() => {
      if (g)
        return i && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (Yv = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(g)), h.layers.add(g), rh(), () => {
          i && (h.layersWithOutsidePointerEventsDisabled.delete(g), h.layersWithOutsidePointerEventsDisabled.size === 0 && (b.body.style.pointerEvents = Yv));
        };
    }, [g, b, i, h]), w.useEffect(() => () => {
      g && (h.layers.delete(g), h.layersWithOutsidePointerEventsDisabled.delete(g), rh());
    }, [g, h]), w.useEffect(() => {
      const G = /* @__PURE__ */ Nt(() => _({}), "handleUpdate");
      return document.addEventListener(nh, G), () => document.removeEventListener(nh, G);
    }, []), /* @__PURE__ */ v.jsx(
      He.div,
      {
        ...m,
        ref: S,
        style: {
          pointerEvents: A ? R ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: Ne(t.onFocusCapture, B.onFocusCapture),
        onBlurCapture: Ne(t.onBlurCapture, B.onBlurCapture),
        onPointerDownCapture: Ne(
          t.onPointerDownCapture,
          L.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function f2() {
  const e = w.useContext(d2), [t, r] = w.useState(null);
  return w.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Nt(f2, "useDismissableLayerSurface");
var TT = /* @__PURE__ */ Nt(() => !0, "IS_TRUE");
function p2(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: c = TT
  } = t, u = Mn(e), f = w.useRef(!1), p = w.useRef(!1), m = w.useRef(/* @__PURE__ */ new Map()), h = w.useRef(() => {
  });
  return w.useEffect(() => {
    function g() {
      p.current = !1, s.current = !1, m.current.clear();
    }
    Nt(g, "resetOutsideInteraction");
    function x() {
      return Array.from(m.current.values()).some(Boolean);
    }
    Nt(x, "isOutsideInteractionIntercepted");
    function b(E) {
      if (!p.current)
        return;
      const M = E.target;
      M instanceof Node && [...a].some((R) => R.contains(M)) || m.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        p.current && h.current();
      }, 0);
    }
    Nt(b, "handleInteractionCapture");
    function _(E) {
      p.current && m.current.set(E.type, !1);
    }
    Nt(_, "handleInteractionBubble");
    const S = /* @__PURE__ */ Nt((E) => {
      if (E.target && !f.current) {
        let M = function() {
          r.removeEventListener("click", h.current);
          const R = x();
          g(), R || am(
            jT,
            u,
            A,
            { discrete: !0 }
          );
        };
        if (Nt(M, "handleAndDispatchPointerDownOutsideEvent"), !c(E.target)) {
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
    onPointerDownCapture: /* @__PURE__ */ Nt(() => f.current = !0, "onPointerDownCapture")
  };
}
Nt(p2, "usePointerDownOutside");
function h2(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Mn(e), i = w.useRef(!1);
  return w.useEffect(() => {
    const s = /* @__PURE__ */ Nt((a) => {
      a.target && !i.current && am(IT, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Nt(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Nt(() => i.current = !1, "onBlurCapture")
  };
}
Nt(h2, "useFocusOutside");
function rh() {
  const e = new CustomEvent(nh);
  document.dispatchEvent(e);
}
Nt(rh, "dispatchUpdate");
function am(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? sm(s, a) : s.dispatchEvent(a);
}
Nt(am, "handleAndDispatchCustomEvent");
var DT = Object.defineProperty, pt = (e, t) => DT(e, "name", { value: t, configurable: !0 }), gp = "focusScope.autoFocusOnMount", yp = "focusScope.autoFocusOnUnmount", Gv = { bubbles: !1, cancelable: !0 }, Pu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ pt(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: c,
      onUnmountAutoFocus: u,
      ...f
    } = t, [p, m] = w.useState(null), h = Mn(c), g = Mn(u), x = w.useRef(null), b = Fe(r, m), _ = w.useRef(a);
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
        let E = function(z) {
          if (C.paused || !p) return;
          const L = z.target;
          S(L) ? x.current = L : kr(x.current, { select: !0 });
        }, M = function(z) {
          if (C.paused || !p) return;
          const L = z.relatedTarget;
          L !== null && (S(L) || kr(x.current, { select: !0 }));
        }, A = function(z) {
          if (document.activeElement === document.body)
            for (const B of z)
              B.removedNodes.length > 0 && kr(p);
        };
        pt(E, "handleFocusIn"), pt(M, "handleFocusOut"), pt(A, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", M);
        const R = new MutationObserver(A);
        return p && R.observe(p, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", M), R.disconnect();
        };
      }
    }, [s, p, C.paused, S]), w.useEffect(() => {
      if (p) {
        Xv.add(C);
        const E = document.activeElement;
        if (!p.contains(E)) {
          const A = new CustomEvent(gp, Gv);
          p.addEventListener(gp, h), p.dispatchEvent(A), A.defaultPrevented || (g2(b2(lm(p)), { select: !0 }), document.activeElement === E && kr(p));
        }
        return () => {
          p.removeEventListener(gp, h);
          const A = p.ownerDocument, R = CustomEvent;
          setTimeout(() => {
            const z = new R(yp, Gv);
            p.addEventListener(yp, g), p.dispatchEvent(z), z.defaultPrevented || kr(E ?? A.body, { select: !0 }), p.removeEventListener(yp, g), Xv.remove(C);
          }, 0);
        };
      }
    }, [p, h, g, C]);
    const N = w.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const M = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, A = document.activeElement;
        if (M && A) {
          const R = E.currentTarget, [z, L] = y2(R);
          z && L ? !E.shiftKey && A === L ? (E.preventDefault(), i && kr(z, { select: !0 })) : E.shiftKey && A === z && (E.preventDefault(), i && kr(L, { select: !0 })) : A === R && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ v.jsx(He.div, { tabIndex: -1, ...f, ref: b, onKeyDown: N });
  }, "FocusScope")
), m2 = w.createContext(null);
function Ru({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ v.jsx(m2.Provider, { value: e, children: t }) : t;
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
  const t = w.useContext(m2);
  w.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
pt(Iu, "useFocusScopeBranch");
function g2(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if (kr(i, { select: t }), document.activeElement !== r) return;
}
pt(g2, "focusFirst");
function y2(e) {
  const t = lm(e), r = oh(t, e), i = oh(t.reverse(), e);
  return [r, i];
}
pt(y2, "getTabbableEdges");
function lm(e) {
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
pt(lm, "getTabbableCandidates");
function oh(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : v2(i, { upTo: t })))
      return i;
}
pt(oh, "findVisible");
function v2(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
pt(v2, "isHidden");
function x2(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
pt(x2, "isSelectableInput");
function kr(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && x2(e) && t && e.select();
  }
}
pt(kr, "focus");
var Xv = w2();
function w2() {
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
pt(w2, "createFocusScopesStack");
function ih(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
pt(ih, "arrayRemove");
function b2(e) {
  return e.filter((t) => t.tagName !== "A");
}
pt(b2, "removeLinks");
var AT = Object.defineProperty, zT = (e, t) => AT(e, "name", { value: t, configurable: !0 }), Xa = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ zT(function(t, r) {
    var f;
    const { container: i, ...s } = t, [a, c] = w.useState(!1);
    dt(() => c(!0), []);
    const u = i || a && ((f = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : f.body);
    return u ? xs.createPortal(/* @__PURE__ */ v.jsx(He.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), OT = Object.defineProperty, Ir = (e, t) => OT(e, "name", { value: t, configurable: !0 });
function k2(e, t) {
  return w.useReducer((r, i) => t[r][i] ?? r, e);
}
Ir(k2, "useStateMachine");
var cr = /* @__PURE__ */ Ir((e) => {
  const { present: t, children: r } = e, i = _2(t), s = typeof r == "function" ? r({ present: i.isPresent }) : w.Children.only(r), a = S2(i.ref, C2(s));
  return typeof r == "function" || i.isPresent ? w.cloneElement(s, { ref: a }) : null;
}, "Presence");
function _2(e) {
  const [t, r] = w.useState(), i = w.useRef(null), s = w.useRef(e), a = w.useRef("none"), c = w.useRef(void 0), u = e ? "mounted" : "unmounted", [f, p] = k2(u, {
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
    f === "mounted" ? (a.current = c.current ?? qi(i.current), c.current = void 0) : a.current = "none";
  }, [f]), dt(() => {
    const m = i.current, h = s.current;
    if (h !== e) {
      const x = a.current, b = qi(m);
      e ? (c.current = b, p("MOUNT")) : b === "none" || (m == null ? void 0 : m.display) === "none" ? p("UNMOUNT") : p(h && x !== b ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, p]), dt(() => {
    if (t) {
      let m;
      const h = t.ownerDocument.defaultView ?? window, g = /* @__PURE__ */ Ir((b) => {
        const S = qi(i.current).includes(CSS.escape(b.animationName));
        if (b.target === t && S && (p("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", m = h.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), x = /* @__PURE__ */ Ir((b) => {
        b.target === t && (a.current = qi(i.current));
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
        i.current = h, c.current = qi(h);
      } else
        i.current = null;
      r(m);
    }, [])
  };
}
Ir(_2, "usePresence");
function sh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Ir(sh, "setRef");
function S2(...e) {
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
Ir(S2, "useStableComposedRefs");
function qi(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
Ir(qi, "getAnimationName");
function C2(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Ir(C2, "getElementRef");
var LT = Object.defineProperty, cm = (e, t) => LT(e, "name", { value: t, configurable: !0 }), Cc = 0, er = null;
function $T(e) {
  return bs(), e.children;
}
cm($T, "FocusGuards");
function bs() {
  w.useEffect(() => {
    er || (er = { start: ah(), end: ah() });
    const { start: e, end: t } = er;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), Cc++, () => {
      Cc === 1 && (er == null || er.start.remove(), er == null || er.end.remove(), er = null), Cc = Math.max(0, Cc - 1);
    };
  }, []);
}
cm(bs, "useFocusGuards");
function ah() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
cm(ah, "createFocusGuard");
var nr = function() {
  return nr = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, nr.apply(this, arguments);
};
function E2(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function FT(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var Vc = "right-scroll-bar-position", Bc = "width-before-scroll-bar", HT = "with-scroll-bars-hidden", VT = "--removed-body-scroll-bar-size";
function vp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function BT(e, t) {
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
var WT = typeof window < "u" ? w.useLayoutEffect : w.useEffect, Kv = /* @__PURE__ */ new WeakMap();
function UT(e, t) {
  var r = BT(null, function(i) {
    return e.forEach(function(s) {
      return vp(s, i);
    });
  });
  return WT(function() {
    var i = Kv.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), c = r.current;
      s.forEach(function(u) {
        a.has(u) || vp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || vp(u, c);
      });
    }
    Kv.set(r, e);
  }, [e]), r;
}
function YT(e) {
  return e;
}
function GT(e, t) {
  t === void 0 && (t = YT);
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
function XT(e) {
  e === void 0 && (e = {});
  var t = GT(null);
  return t.options = nr({ async: !0, ssr: !1 }, e), t;
}
var M2 = function(e) {
  var t = e.sideCar, r = E2(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return w.createElement(i, nr({}, r));
};
M2.isSideCarExport = !0;
function KT(e, t) {
  return e.useMedium(t), M2;
}
var N2 = XT(), xp = function() {
}, Tu = w.forwardRef(function(e, t) {
  var r = w.useRef(null), i = w.useState({
    onScrollCapture: xp,
    onWheelCapture: xp,
    onTouchMoveCapture: xp
  }), s = i[0], a = i[1], c = e.forwardProps, u = e.children, f = e.className, p = e.removeScrollBar, m = e.enabled, h = e.shards, g = e.sideCar, x = e.noRelative, b = e.noIsolation, _ = e.inert, S = e.allowPinchZoom, C = e.as, N = C === void 0 ? "div" : C, E = e.gapMode, M = E2(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), A = g, R = UT([r, t]), z = nr(nr({}, M), s);
  return w.createElement(
    w.Fragment,
    null,
    m && w.createElement(A, { sideCar: N2, removeScrollBar: p, shards: h, noRelative: x, noIsolation: b, inert: _, setCallbacks: a, allowPinchZoom: !!S, lockRef: r, gapMode: E }),
    c ? w.cloneElement(w.Children.only(u), nr(nr({}, z), { ref: R })) : w.createElement(N, nr({}, z, { className: f, ref: R }), u)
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
var qT = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function QT() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = qT();
  return t && e.setAttribute("nonce", t), e;
}
function ZT(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function JT(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var eD = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = QT()) && (ZT(t, r), JT(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, tD = function() {
  var e = eD();
  return function(t, r) {
    w.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, P2 = function() {
  var e = tD(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, nD = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, wp = function(e) {
  return parseInt(e || "", 10) || 0;
}, rD = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [wp(r), wp(i), wp(s)];
}, oD = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return nD;
  var t = rD(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, iD = P2(), is = "data-scroll-locked", sD = function(e, t, r, i) {
  var s = e.left, a = e.top, c = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(HT, ` {
   overflow: hidden `).concat(i, `;
   padding-right: `).concat(u, "px ").concat(i, `;
  }
  body[`).concat(is, `] {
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
  
  body[`).concat(is, `] {
    `).concat(VT, ": ").concat(u, `px;
  }
`);
}, qv = function() {
  var e = parseInt(document.body.getAttribute(is) || "0", 10);
  return isFinite(e) ? e : 0;
}, aD = function() {
  w.useEffect(function() {
    return document.body.setAttribute(is, (qv() + 1).toString()), function() {
      var e = qv() - 1;
      e <= 0 ? document.body.removeAttribute(is) : document.body.setAttribute(is, e.toString());
    };
  }, []);
}, lD = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  aD();
  var a = w.useMemo(function() {
    return oD(s);
  }, [s]);
  return w.createElement(iD, { styles: sD(a, !t, s, r ? "" : "!important") });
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
var Gi = lh ? { passive: !1 } : !1, cD = function(e) {
  return e.tagName === "TEXTAREA";
}, R2 = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !cD(e) && r[t] === "visible")
  );
}, uD = function(e) {
  return R2(e, "overflowY");
}, dD = function(e) {
  return R2(e, "overflowX");
}, Qv = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = j2(e, i);
    if (s) {
      var a = I2(e, i), c = a[1], u = a[2];
      if (c > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, fD = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, pD = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, j2 = function(e, t) {
  return e === "v" ? uD(t) : dD(t);
}, I2 = function(e, t) {
  return e === "v" ? fD(t) : pD(t);
}, hD = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, mD = function(e, t, r, i, s) {
  var a = hD(e, window.getComputedStyle(t).direction), c = a * i, u = r.target, f = t.contains(u), p = !1, m = c > 0, h = 0, g = 0;
  do {
    if (!u)
      break;
    var x = I2(e, u), b = x[0], _ = x[1], S = x[2], C = _ - S - a * b;
    (b || C) && j2(e, u) && (h += C, g += b);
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
}, Zv = function(e) {
  return [e.deltaX, e.deltaY];
}, Jv = function(e) {
  return e && "current" in e ? e.current : e;
}, gD = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, yD = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, vD = 0, Xi = [];
function xD(e) {
  var t = w.useRef([]), r = w.useRef([0, 0]), i = w.useRef(), s = w.useState(vD++)[0], a = w.useState(P2)[0], c = w.useRef(e);
  w.useEffect(function() {
    c.current = e;
  }, [e]), w.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var _ = FT([e.lockRef.current], (e.shards || []).map(Jv), !0).filter(Boolean);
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
    var C = Mc(_), N = r.current, E = "deltaX" in _ ? _.deltaX : N[0] - C[0], M = "deltaY" in _ ? _.deltaY : N[1] - C[1], A, R = _.target, z = Math.abs(E) > Math.abs(M) ? "h" : "v";
    if ("touches" in _ && z === "h" && R.type === "range")
      return !1;
    var L = window.getSelection(), B = L && L.anchorNode, K = B ? B === R || B.contains(R) : !1;
    if (K)
      return !1;
    var U = Qv(z, R);
    if (!U)
      return !0;
    if (U ? A = z : (A = z === "v" ? "h" : "v", U = Qv(z, R)), !U)
      return !1;
    if (!i.current && "changedTouches" in _ && (E || M) && (i.current = A), !A)
      return !0;
    var G = i.current || A;
    return mD(G, S, _, G === "h" ? E : M);
  }, []), f = w.useCallback(function(_) {
    var S = _;
    if (!(!Xi.length || Xi[Xi.length - 1] !== a)) {
      var C = "deltaY" in S ? Zv(S) : Mc(S), N = t.current.filter(function(A) {
        return A.name === S.type && (A.target === S.target || S.target === A.shadowParent) && gD(A.delta, C);
      })[0];
      if (N && N.should) {
        S.cancelable && S.preventDefault();
        return;
      }
      if (!N) {
        var E = (c.current.shards || []).map(Jv).filter(Boolean).filter(function(A) {
          return A.contains(S.target);
        }), M = E.length > 0 ? u(S, E[0]) : !c.current.noIsolation;
        M && S.cancelable && S.preventDefault();
      }
    }
  }, []), p = w.useCallback(function(_, S, C, N) {
    var E = { name: _, delta: S, target: C, should: N, shadowParent: wD(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(M) {
        return M !== E;
      });
    }, 1);
  }, []), m = w.useCallback(function(_) {
    r.current = Mc(_), i.current = void 0;
  }, []), h = w.useCallback(function(_) {
    p(_.type, Zv(_), _.target, u(_, e.lockRef.current));
  }, []), g = w.useCallback(function(_) {
    p(_.type, Mc(_), _.target, u(_, e.lockRef.current));
  }, []);
  w.useEffect(function() {
    return Xi.push(a), e.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: g
    }), document.addEventListener("wheel", f, Gi), document.addEventListener("touchmove", f, Gi), document.addEventListener("touchstart", m, Gi), function() {
      Xi = Xi.filter(function(_) {
        return _ !== a;
      }), document.removeEventListener("wheel", f, Gi), document.removeEventListener("touchmove", f, Gi), document.removeEventListener("touchstart", m, Gi);
    };
  }, []);
  var x = e.removeScrollBar, b = e.inert;
  return w.createElement(
    w.Fragment,
    null,
    b ? w.createElement(a, { styles: yD(s) }) : null,
    x ? w.createElement(lD, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function wD(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const bD = KT(N2, xD);
var Ka = w.forwardRef(function(e, t) {
  return w.createElement(Tu, nr({}, e, { ref: t, sideCar: bD }));
});
Ka.classNames = Tu.classNames;
var kD = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Ki = /* @__PURE__ */ new WeakMap(), Nc = /* @__PURE__ */ new WeakMap(), Pc = {}, bp = 0, T2 = function(e) {
  return e && (e.host || T2(e.parentNode));
}, _D = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = T2(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, SD = function(e, t, r, i) {
  var s = _D(t, Array.isArray(e) ? e : [e]);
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
          var x = g.getAttribute(i), b = x !== null && x !== "false", _ = (Ki.get(g) || 0) + 1, S = (a.get(g) || 0) + 1;
          Ki.set(g, _), a.set(g, S), c.push(g), _ === 1 && b && Nc.set(g, !0), S === 1 && g.setAttribute(r, "true"), b || g.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", g, C);
        }
    });
  };
  return m(t), u.clear(), bp++, function() {
    c.forEach(function(h) {
      var g = Ki.get(h) - 1, x = a.get(h) - 1;
      Ki.set(h, g), a.set(h, x), g || (Nc.has(h) || h.removeAttribute(i), Nc.delete(h)), x || h.removeAttribute(r);
    }), bp--, bp || (Ki = /* @__PURE__ */ new WeakMap(), Ki = /* @__PURE__ */ new WeakMap(), Nc = /* @__PURE__ */ new WeakMap(), Pc = {});
  };
}, Du = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = kD(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), SD(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, CD = Object.defineProperty, pn = (e, t) => CD(e, "name", { value: t, configurable: !0 }), um = "Dialog", [D2, U8] = /* @__PURE__ */ Nn(um), [ED, ur] = D2(um), A2 = /* @__PURE__ */ pn((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !0
  } = e, u = w.useRef(null), f = w.useRef(null), { nodes: p, registry: m } = ju(), [h, g] = jr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: um
  }), [x, b] = w.useState(0), [_, S] = w.useState(0);
  return /* @__PURE__ */ v.jsx(
    ED,
    {
      scope: t,
      triggerRef: u,
      contentRef: f,
      contentId: bt(),
      titleId: bt(),
      descriptionId: bt(),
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
}, "Dialog"), z2 = "DialogPortal", [MD, O2] = D2(z2, {
  forceMount: void 0
}), L2 = /* @__PURE__ */ pn((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = ur(z2, t);
  return /* @__PURE__ */ v.jsx(MD, { scope: t, forceMount: r, children: w.Children.map(i, (c) => /* @__PURE__ */ v.jsx(cr, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Xa, { asChild: !0, container: s, children: c }) })) });
}, "DialogPortal"), ch = "DialogOverlay", $2 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ pn(function(t, r) {
    const i = O2(ch, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = ur(ch, t.__scopeDialog);
    return c.modal ? /* @__PURE__ */ v.jsx(cr, { present: s || c.open, children: /* @__PURE__ */ v.jsx(PD, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), ND = /* @__PURE__ */ Bn("DialogOverlay.RemoveScroll"), PD = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ur(ch, i), c = f2(), u = Fe(r, c);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ v.jsx(
        Ka,
        {
          as: ND,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((f) => ({ current: f }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ v.jsx(
            He.div,
            {
              "data-state": dm(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Ia = "DialogContent", F2 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ pn(function(t, r) {
    const i = O2(Ia, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = ur(Ia, t.__scopeDialog);
    return /* @__PURE__ */ v.jsx(cr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ v.jsx(RD, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(jD, { ...a, ref: r }) });
  }, "DialogContent")
), RD = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pn(function(t, r) {
    const i = ur(Ia, t.__scopeDialog), s = w.useRef(null), a = Fe(r, i.contentRef, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return Du(c);
    }, []), /* @__PURE__ */ v.jsx(
      H2,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        onCloseAutoFocus: Ne(t.onCloseAutoFocus, (c) => {
          var u;
          c.preventDefault(), (u = i.triggerRef.current) == null || u.focus();
        }),
        onPointerDownOutside: Ne(t.onPointerDownOutside, (c) => {
          const u = c.detail.originalEvent, f = u.button === 0 && u.ctrlKey === !0;
          (u.button === 2 || f) && c.preventDefault();
        }),
        onFocusOutside: Ne(
          t.onFocusOutside,
          (c) => c.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), jD = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pn(function(t, r) {
    const i = ur(Ia, t.__scopeDialog), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      H2,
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
), H2 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pn(function(t, r) {
    const {
      __scopeDialog: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      "aria-describedby": u,
      children: f,
      ...p
    } = t, m = ur(Ia, i);
    return bs(), /* @__PURE__ */ v.jsx(Ru, { registry: m.branchRegistry, children: /* @__PURE__ */ v.jsx(
      Pu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: m.branchNodes,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ v.jsx(
          Ga,
          {
            role: "dialog",
            id: m.contentId,
            "aria-labelledby": m.titlePresent ? m.titleId : void 0,
            "aria-describedby": m.descriptionPresent ? V2(u, m.descriptionId) : u,
            "data-state": dm(m.open),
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
), ID = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ pn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ur("DialogTitle", i), { setTitleCount: c } = a;
    return dt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ v.jsx(He.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), TD = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ur("DialogDescription", i), { setDescriptionCount: c } = a;
    return dt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ v.jsx(He.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), DD = "DialogClose", AD = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ pn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = ur(DD, i);
    return /* @__PURE__ */ v.jsx(
      He.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: Ne(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function V2(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
pn(V2, "concatAriaDescribedby");
function dm(e) {
  return e ? "open" : "closed";
}
pn(dm, "getState");
var zD = Object.defineProperty, xt = (e, t) => zD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Au(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Nn(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), c = /* @__PURE__ */ xt((_) => {
    const { scope: S, children: C } = _, N = w.useRef(null), E = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ v.jsx(s, { scope: S, itemMap: E, collectionRef: N, children: C });
  }, "CollectionProvider");
  c.displayName = t;
  const u = e + "CollectionSlot", f = /* @__PURE__ */ Bn(u), p = w.forwardRef(
    (_, S) => {
      const { scope: C, children: N } = _, E = a(u, C), M = Fe(S, E.collectionRef);
      return /* @__PURE__ */ v.jsx(f, { ref: M, children: N });
    }
  );
  p.displayName = u;
  const m = e + "CollectionItemSlot", h = "data-radix-collection-item", g = /* @__PURE__ */ Bn(m), x = w.forwardRef(
    (_, S) => {
      const { scope: C, children: N, ...E } = _, M = w.useRef(null), A = Fe(S, M), R = a(m, C);
      return w.useEffect(() => (R.itemMap.set(M, { ref: M, ...E }), () => void R.itemMap.delete(M))), /* @__PURE__ */ v.jsx(g, { [h]: "", ref: A, children: N });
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
        (R, z) => E.indexOf(R.ref.current) - E.indexOf(z.ref.current)
      );
    }, [S.collectionRef, S.itemMap]);
  }
  return xt(b, "useCollection"), [
    { Provider: c, Slot: p, ItemSlot: x },
    b,
    i
  ];
}
xt(Au, "createCollection");
var ex = /* @__PURE__ */ new WeakMap(), ut, cn, Rc = (cn = class extends Map {
  constructor(r) {
    super(r);
    hy(this, ut);
    Uf(this, ut, [...super.keys()]), ex.set(this, !0);
  }
  set(r, i) {
    return ex.get(this) && !this.has(r) && It(this, ut).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), c = a ? this.size : this.size + 1, u = fm(r), f = u >= 0 ? Math.min(u, c - 1) : Math.max(c + u, 0);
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
    const a = new cn(this);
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
    return new cn(s);
  }
  map(r, i) {
    const s = [];
    let a = 0;
    for (const c of this)
      s.push([c[0], Reflect.apply(r, i, [c, a, this])]), a++;
    return new cn(s);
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
    return new cn(i);
  }
  toReversed() {
    const r = new cn();
    for (let i = this.size - 1; i >= 0; i--) {
      const s = this.keyAt(i), a = this.get(s);
      r.set(s, a);
    }
    return r;
  }
  toSpliced(...r) {
    const i = [...this.entries()];
    return i.splice(...r), new cn(i);
  }
  slice(r, i) {
    const s = new cn();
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
}, ut = new WeakMap(), xt(cn, "OrderedDict"), cn);
function Wc(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = B2(e, t);
  return r === -1 ? void 0 : e[r];
}
xt(Wc, "at");
function B2(e, t) {
  const r = e.length, i = fm(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
xt(B2, "toSafeIndex");
function fm(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
xt(fm, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function OD(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Nn(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [c, u] = r(t);
  c.displayName = e + "CollectionStatefulContextProvider";
  const f = /* @__PURE__ */ xt(({ state: R, ...z }) => R ? /* @__PURE__ */ v.jsx(m, { ...z, state: R }) : /* @__PURE__ */ v.jsx(p, { ...z }), "CollectionProvider");
  f.displayName = t;
  const p = /* @__PURE__ */ xt((R) => {
    const z = N();
    return /* @__PURE__ */ v.jsx(m, { ...R, state: z });
  }, "CollectionInit");
  p.displayName = e + "CollectionInit";
  const m = /* @__PURE__ */ xt((R) => {
    const { scope: z, children: L, state: B } = R, K = w.useRef(null), [U, G] = w.useState(
      null
    ), X = Fe(K, G), [P, V] = B, $ = w.useRef(
      new Rc()
    ), H = w.useCallback(() => {
      const I = $.current;
      return Y2(I) || I.sort(Uc), I;
    }, []);
    return w.useEffect(() => {
      if (!U)
        return;
      const I = G2(() => {
        V((F) => {
          const D = F.toSorted(Uc);
          return D.some(([O], J) => F.keyAt(J) !== O) ? D : F;
        });
      });
      return I.observe(U, {
        childList: !0,
        subtree: !0
      }), () => {
        I.disconnect();
      };
    }, [U, V]), /* @__PURE__ */ v.jsx(
      s,
      {
        scope: z,
        collectionElementRef: X,
        collectionElementRefObject: K,
        getCollection: H,
        setCollection: V,
        registryRef: $,
        children: /* @__PURE__ */ v.jsx(
          c,
          {
            scope: z,
            collectionElement: U,
            collection: P,
            children: L
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  m.displayName = e + "CollectionProviderImpl";
  const h = e + "CollectionSlot", g = /* @__PURE__ */ Bn(h), x = w.forwardRef(
    (R, z) => {
      const { scope: L, children: B } = R, K = a(h, L), U = Fe(z, K.collectionElementRef);
      return /* @__PURE__ */ v.jsx(g, { ref: U, children: B });
    }
  );
  x.displayName = h;
  const b = e + "CollectionItemSlot", _ = "data-radix-collection-item", S = /* @__PURE__ */ Bn(b), C = w.forwardRef(
    (R, z) => {
      const { scope: L, children: B, ...K } = R, U = w.useRef(null), G = a(b, L), { setCollection: X, registryRef: P } = G, V = w.useRef(K);
      W2(V.current, K) || (V.current = K);
      const $ = V.current, H = w.useCallback(
        (D) => {
          const T = P.current;
          D ? T.set(D, {
            ...V.current,
            element: D
          }) : U.current && T.delete(U.current);
        },
        [P]
      ), I = Fe(z, H, U);
      dt(() => {
        const D = U.current, T = P.current;
        D && T.has(D) && T.set(D, { ...$, element: D });
      }, [$, P]);
      const F = w.useRef(null);
      return w.useEffect(() => {
        const D = U.current, T = F.current;
        ((T == null ? void 0 : T.element) ?? null) === D && (!D || (T == null ? void 0 : T.itemData) === $) || (F.current = D ? { element: D, itemData: $ } : null, X((O) => {
          const J = new Rc(O);
          return T && T.element !== D && J.delete(T.element), D && J.set(D, { ...$, element: D }), J.sort(Uc);
        }));
      }), w.useEffect(() => () => {
        const D = F.current;
        F.current = null, D && X((T) => {
          if (!T.has(D.element))
            return T;
          const O = new Rc(T);
          return O.delete(D.element), O;
        });
      }, [X]), /* @__PURE__ */ v.jsx(S, { [_]: "", ref: I, children: B });
    }
  );
  C.displayName = b;
  function N() {
    return w.useState(new Rc());
  }
  xt(N, "useInitCollection");
  function E(R) {
    const { collection: z } = u(e + "CollectionConsumer", R);
    return z;
  }
  xt(E, "useCollection");
  function M(R) {
    const { getCollection: z } = a(e + "CollectionConsumer", R);
    return z;
  }
  return xt(M, "useGetCollection"), [
    { Provider: f, Slot: x, ItemSlot: C },
    {
      createCollectionScope: i,
      useCollection: E,
      useGetCollection: M,
      useInitCollection: N
    }
  ];
}
xt(OD, "createCollection");
function W2(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
xt(W2, "shallowEqual");
function U2(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
xt(U2, "isElementPreceding");
function Y2(e) {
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
xt(Y2, "isInDocumentOrder");
function Uc(e, t) {
  return !e[1].element || !t[1].element ? 0 : U2(e[1].element, t[1].element) ? -1 : 1;
}
xt(Uc, "sortByDocumentPosition");
function G2(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
xt(G2, "getChildListObserver");
var LD = Object.defineProperty, $D = (e, t) => LD(e, "name", { value: t, configurable: !0 }), FD = {
  LTR: "ltr"
}, HD = w.createContext(void 0);
function zu(e) {
  const t = w.useContext(HD);
  return e || t || FD.LTR;
}
$D(zu, "useDirection");
const VD = ["top", "right", "bottom", "left"], uo = Math.min, Nr = Math.max, cu = Math.round, jc = Math.floor, Pr = (e) => ({
  x: e,
  y: e
}), BD = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function X2(e, t, r) {
  return Nr(e, uo(t, r));
}
function Tr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function fo(e) {
  return e.split("-")[0];
}
function ks(e) {
  return e.split("-")[1];
}
function pm(e) {
  return e === "x" ? "y" : "x";
}
function hm(e) {
  return e === "y" ? "height" : "width";
}
function rr(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function mm(e) {
  return pm(rr(e));
}
function WD(e, t, r) {
  r === void 0 && (r = !1);
  const i = ks(e), s = mm(e), a = hm(s);
  let c = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (c = uu(c)), [c, uu(c)];
}
function UD(e) {
  const t = uu(e);
  return [uh(e), t, uh(t)];
}
function uh(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const tx = ["left", "right"], nx = ["right", "left"], YD = ["top", "bottom"], GD = ["bottom", "top"];
function XD(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? nx : tx : t ? tx : nx;
    case "left":
    case "right":
      return t ? YD : GD;
    default:
      return [];
  }
}
function KD(e, t, r, i) {
  const s = ks(e);
  let a = XD(fo(e), r === "start", i);
  return s && (a = a.map((c) => c + "-" + s), t && (a = a.concat(a.map(uh)))), a;
}
function uu(e) {
  const t = fo(e);
  return BD[t] + e.slice(t.length);
}
function qD(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function K2(e) {
  return typeof e != "number" ? qD(e) : {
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
function rx(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = rr(t), c = mm(t), u = hm(c), f = fo(t), p = a === "y", m = i.x + i.width / 2 - s.width / 2, h = i.y + i.height / 2 - s.height / 2, g = i[u] / 2 - s[u] / 2;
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
  const b = ks(t);
  return b && (x[c] += g * (b === "end" ? 1 : -1) * (r && p ? -1 : 1)), x;
}
async function QD(e, t) {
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
  } = Tr(t, e), b = K2(x), S = u[g ? h === "floating" ? "reference" : "floating" : h], C = du(await a.getClippingRect({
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
const ZD = 50, JD = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: c
  } = r, u = c.detectOverflow ? c : {
    ...c,
    detectOverflow: QD
  }, f = await (c.isRTL == null ? void 0 : c.isRTL(t));
  let p = await c.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: m,
    y: h
  } = rx(p, i, f), g = i, x = 0;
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
      reset: R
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
    }, R && x < ZD && (x++, typeof R == "object" && (R.placement && (g = R.placement), R.rects && (p = R.rects === !0 ? await c.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : R.rects), {
      x: m,
      y: h
    } = rx(p, g, f)), _ = -1);
  }
  return {
    x: m,
    y: h,
    placement: g,
    strategy: s,
    middlewareData: b
  };
}, eA = (e) => ({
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
    } = Tr(e, t) || {};
    if (p == null)
      return {};
    const h = K2(m), g = {
      x: r,
      y: i
    }, x = mm(s), b = hm(x), _ = await c.getDimensions(p), S = x === "y", C = S ? "top" : "left", N = S ? "bottom" : "right", E = S ? "clientHeight" : "clientWidth", M = a.reference[b] + a.reference[x] - g[x] - a.floating[b], A = g[x] - a.reference[x], R = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(p));
    let z = R ? R[E] : 0;
    (!z || !await (c.isElement == null ? void 0 : c.isElement(R))) && (z = u.floating[E] || a.floating[b]);
    const L = M / 2 - A / 2, B = z / 2 - _[b] / 2 - 1, K = uo(h[C], B), U = uo(h[N], B), G = z - _[b] - U, X = z / 2 - _[b] / 2 + L, P = X2(K, X, G), V = !f.arrow && ks(s) != null && X !== P && a.reference[b] / 2 - (X < K ? K : U) - _[b] / 2 < 0, $ = V ? X < K ? X - K : X - G : 0;
    return {
      [x]: g[x] + $,
      data: {
        [x]: P,
        centerOffset: X - P - $,
        ...V && {
          alignmentOffset: $
        }
      },
      reset: V
    };
  }
}), tA = function(e) {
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
      } = Tr(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = fo(s), N = rr(u), E = fo(u) === u, M = await (f.isRTL == null ? void 0 : f.isRTL(p.floating)), A = g || (E || !_ ? [uu(u)] : UD(u)), R = b !== "none";
      !g && R && A.push(...KD(u, _, b, M));
      const z = [u, ...A], L = await f.detectOverflow(t, S), B = [];
      let K = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (m && B.push(L[C]), h) {
        const P = WD(s, c, M);
        B.push(L[P[0]], L[P[1]]);
      }
      if (K = [...K, {
        placement: s,
        overflows: B
      }], !B.every((P) => P <= 0)) {
        var U, G;
        const P = (((U = a.flip) == null ? void 0 : U.index) || 0) + 1, V = z[P];
        if (V && (!(h === "alignment" ? N !== rr(V) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        K.every((I) => rr(I.placement) === N ? I.overflows[0] > 0 : !0)))
          return {
            data: {
              index: P,
              overflows: K
            },
            reset: {
              placement: V
            }
          };
        let $ = (G = K.filter((H) => H.overflows[0] <= 0).sort((H, I) => H.overflows[1] - I.overflows[1])[0]) == null ? void 0 : G.placement;
        if (!$)
          switch (x) {
            case "bestFit": {
              var X;
              const H = (X = K.filter((I) => {
                if (R) {
                  const F = rr(I.placement);
                  return F === N || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  F === "y";
                }
                return !0;
              }).map((I) => [I.placement, I.overflows.filter((F) => F > 0).reduce((F, D) => F + D, 0)]).sort((I, F) => I[1] - F[1])[0]) == null ? void 0 : X[0];
              H && ($ = H);
              break;
            }
            case "initialPlacement":
              $ = u;
              break;
          }
        if (s !== $)
          return {
            reset: {
              placement: $
            }
          };
      }
      return {};
    }
  };
};
function ox(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function ix(e) {
  return VD.some((t) => e[t] >= 0);
}
const nA = function(e) {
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
      } = Tr(e, t);
      switch (s) {
        case "referenceHidden": {
          const c = await i.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), u = ox(c, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: ix(u)
            }
          };
        }
        case "escaped": {
          const c = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = ox(c, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: ix(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, q2 = /* @__PURE__ */ new Set(["left", "top"]);
async function rA(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), c = fo(r), u = ks(r), f = rr(r) === "y", p = q2.has(c) ? -1 : 1, m = a && f ? -1 : 1, h = Tr(t, e);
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
const oA = function(e) {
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
      } = t, f = await rA(t, e);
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
}, iA = function(e) {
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
      } = Tr(e, t), m = {
        x: r,
        y: i
      }, h = await a.detectOverflow(t, p), g = rr(s), x = pm(g);
      let b = m[x], _ = m[g];
      const S = (N, E) => X2(E + h[N === "y" ? "top" : "left"], E, E - h[N === "y" ? "bottom" : "right"]);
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
}, sA = function(e) {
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
      } = Tr(e, t), g = {
        x: s,
        y: a
      }, x = rr(c), b = pm(x);
      let _ = g[b], S = g[x];
      const C = Tr(p, t), N = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (m) {
        const A = b === "y" ? "height" : "width", R = u.reference[b] - u.floating[A] + N.mainAxis, z = u.reference[b] + u.reference[A] - N.mainAxis;
        _ < R ? _ = R : _ > z && (_ = z);
      }
      if (h) {
        var E, M;
        const A = b === "y" ? "width" : "height", R = q2.has(fo(c)), z = u.reference[x] - u.floating[A] + (R && ((E = f.offset) == null ? void 0 : E[x]) || 0) + (R ? 0 : N.crossAxis), L = u.reference[x] + u.reference[A] + (R ? 0 : ((M = f.offset) == null ? void 0 : M[x]) || 0) - (R ? N.crossAxis : 0);
        S < z ? S = z : S > L && (S = L);
      }
      return {
        [b]: _,
        [x]: S
      };
    }
  };
}, aA = function(e) {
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
      } = Tr(e, t), f = await s.detectOverflow(t, u), p = fo(r), m = ks(r), h = rr(r) === "y", {
        width: g,
        height: x
      } = i.floating;
      let b, _;
      p === "top" || p === "bottom" ? (b = p, _ = m === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (_ = p, b = m === "end" ? "top" : "bottom");
      const S = x - f.top - f.bottom, C = g - f.left - f.right, N = uo(x - f[b], S), E = uo(g - f[_], C), M = t.middlewareData.shift, A = !M;
      let R = N, z = E;
      M != null && M.enabled.x && (z = C), M != null && M.enabled.y && (R = S), A && !m && (h ? z = g - 2 * Nr(f.left, f.right) : R = x - 2 * Nr(f.top, f.bottom)), await c({
        ...t,
        availableWidth: z,
        availableHeight: R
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
function _s(e) {
  return Q2(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function en(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function zr(e) {
  var t;
  return (t = (Q2(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Q2(e) {
  return Ou() ? e instanceof Node || e instanceof en(e).Node : !1;
}
function sr(e) {
  return Ou() ? e instanceof Element || e instanceof en(e).Element : !1;
}
function vo(e) {
  return Ou() ? e instanceof HTMLElement || e instanceof en(e).HTMLElement : !1;
}
function sx(e) {
  return !Ou() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof en(e).ShadowRoot;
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
function lA(e) {
  return /^(table|td|th)$/.test(_s(e));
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
const cA = /transform|translate|scale|rotate|perspective|filter/, uA = /paint|layout|strict|content/, Vo = (e) => !!e && e !== "none";
let kp;
function gm(e) {
  const t = sr(e) ? ar(e) : e;
  return Vo(t.transform) || Vo(t.translate) || Vo(t.scale) || Vo(t.rotate) || Vo(t.perspective) || !ym() && (Vo(t.backdropFilter) || Vo(t.filter)) || cA.test(t.willChange || "") || uA.test(t.contain || "");
}
function dA(e) {
  let t = oi(e);
  for (; vo(t) && !Ta(t); ) {
    if (gm(t))
      return t;
    if ($u(t))
      return null;
    t = oi(t);
  }
  return null;
}
function ym() {
  return kp == null && (kp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), kp;
}
function Ta(e) {
  return /^(html|body|#document)$/.test(_s(e));
}
function ar(e) {
  return en(e).getComputedStyle(e);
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
function oi(e) {
  if (_s(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    sx(e) && e.host || // Fallback.
    zr(e)
  );
  return sx(t) ? t.host : t;
}
function Z2(e) {
  const t = oi(e);
  return Ta(t) ? (e.ownerDocument || e).body : vo(t) && Lu(t) ? t : Z2(t);
}
function Da(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = Z2(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), c = en(s);
  if (a) {
    const u = dh(c);
    return t.concat(c, c.visualViewport || [], Lu(s) ? s : [], u && r ? Da(u) : []);
  } else
    return t.concat(s, Da(s, [], r));
}
function dh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function J2(e) {
  const t = ar(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = vo(e), a = s ? e.offsetWidth : r, c = s ? e.offsetHeight : i, u = cu(r) !== a || cu(i) !== c;
  return u && (r = a, i = c), {
    width: r,
    height: i,
    $: u
  };
}
function vm(e) {
  return sr(e) ? e : e.contextElement;
}
function ss(e) {
  const t = vm(e);
  if (!vo(t))
    return Pr(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = J2(t);
  let c = (a ? cu(r.width) : r.width) / i, u = (a ? cu(r.height) : r.height) / s;
  return (!c || !Number.isFinite(c)) && (c = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: c,
    y: u
  };
}
const fA = /* @__PURE__ */ Pr(0);
function e_(e) {
  const t = en(e);
  return !ym() || !t.visualViewport ? fA : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function pA(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === en(e);
}
function ii(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = vm(e);
  let c = Pr(1);
  t && (i ? sr(i) && (c = ss(i)) : c = ss(e));
  const u = pA(a, r, i) ? e_(a) : Pr(0);
  let f = (s.left + u.x) / c.x, p = (s.top + u.y) / c.y, m = s.width / c.x, h = s.height / c.y;
  if (a && i) {
    const g = en(a), x = sr(i) ? en(i) : i;
    let b = g, _ = dh(b);
    for (; _ && x !== b; ) {
      const S = ss(_), C = _.getBoundingClientRect(), N = ar(_), E = C.left + (_.clientLeft + parseFloat(N.paddingLeft)) * S.x, M = C.top + (_.clientTop + parseFloat(N.paddingTop)) * S.y;
      f *= S.x, p *= S.y, m *= S.x, h *= S.y, f += E, p += M, b = en(_), _ = dh(b);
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
  return t ? t.left + r : ii(zr(e)).left + r;
}
function t_(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - Hu(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function hA(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", c = zr(i), u = t ? $u(t.floating) : !1;
  if (i === c || u && a)
    return r;
  let f = {
    scrollLeft: 0,
    scrollTop: 0
  }, p = Pr(1);
  const m = Pr(0), h = vo(i);
  if ((h || !a) && ((_s(i) !== "body" || Lu(c)) && (f = Fu(i)), h)) {
    const x = ii(i);
    p = ss(i), m.x = x.x + i.clientLeft, m.y = x.y + i.clientTop;
  }
  const g = c && !h && !a ? t_(c, f) : Pr(0);
  return {
    width: r.width * p.x,
    height: r.height * p.y,
    x: r.x * p.x - f.scrollLeft * p.x + m.x + g.x,
    y: r.y * p.y - f.scrollTop * p.y + m.y + g.y
  };
}
function mA(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function gA(e) {
  const t = Fu(e), r = e.ownerDocument.body, i = Nr(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = Nr(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + Hu(e);
  const c = -t.scrollTop;
  return ar(r).direction === "rtl" && (a += Nr(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: c
  };
}
const yA = 25;
function vA(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = en(e), a = zr(e), c = s.visualViewport;
  let u = a.clientWidth, f = a.clientHeight, p = 0, m = 0;
  if (c) {
    const g = !ym() || t === "fixed";
    i ? g || (p = -c.offsetLeft, m = -c.offsetTop) : (u = c.width, f = c.height, g && (p = c.offsetLeft, m = c.offsetTop));
  }
  if (Hu(a) <= 0) {
    const g = a.ownerDocument, x = g.body, b = getComputedStyle(x), _ = g.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, S = Math.abs(a.clientWidth - x.clientWidth - _), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? S / 2 : S;
    C <= yA && (u -= C);
  }
  return {
    width: u,
    height: f,
    x: p,
    y: m
  };
}
function xA(e, t) {
  const r = ii(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = ss(e), c = e.clientWidth * a.x, u = e.clientHeight * a.y, f = s * a.x, p = i * a.y;
  return {
    width: c,
    height: u,
    x: f,
    y: p
  };
}
function ax(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = vA(e, r, t);
  else if (t === "document")
    i = gA(zr(e));
  else if (sr(t))
    i = xA(t, r);
  else {
    const s = e_(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return du(i);
}
function wA(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = Da(e, [], !1).filter((u) => sr(u) && _s(u) !== "body"), s = null;
  const a = ar(e).position === "fixed";
  let c = a ? oi(e) : e;
  for (; sr(c) && !Ta(c); ) {
    const u = ar(c), f = gm(c), p = s ? s.position : a ? "fixed" : "";
    !f && (p === "fixed" || p === "absolute" && u.position === "static") ? i = i.filter((h) => h !== c) : s = u, c = oi(c);
  }
  return t.set(e, i), i;
}
function bA(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const c = [...r === "clippingAncestors" ? $u(t) ? [] : wA(t, this._c) : [].concat(r), i], u = ax(t, c[0], s);
  let f = u.top, p = u.right, m = u.bottom, h = u.left;
  for (let g = 1; g < c.length; g++) {
    const x = ax(t, c[g], s);
    f = Nr(x.top, f), p = uo(x.right, p), m = uo(x.bottom, m), h = Nr(x.left, h);
  }
  return {
    width: p - h,
    height: m - f,
    x: h,
    y: f
  };
}
function kA(e) {
  const {
    width: t,
    height: r
  } = J2(e);
  return {
    width: t,
    height: r
  };
}
function _A(e, t, r) {
  const i = vo(t), s = zr(t), a = r === "fixed", c = ii(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const f = Pr(0);
  if ((i || !a) && ((_s(t) !== "body" || Lu(s)) && (u = Fu(t)), i)) {
    const g = ii(t, !0, a, t);
    f.x = g.x + t.clientLeft, f.y = g.y + t.clientTop;
  }
  !i && s && (f.x = Hu(s));
  const p = s && !i && !a ? t_(s, u) : Pr(0), m = c.left + u.scrollLeft - f.x - p.x, h = c.top + u.scrollTop - f.y - p.y;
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
function lx(e, t) {
  if (!vo(e) || ar(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return zr(e) === r && (r = r.ownerDocument.body), r;
}
function n_(e, t) {
  const r = en(e);
  if ($u(e))
    return r;
  if (!vo(e)) {
    let s = oi(e);
    for (; s && !Ta(s); ) {
      if (sr(s) && !_p(s))
        return s;
      s = oi(s);
    }
    return r;
  }
  let i = lx(e, t);
  for (; i && lA(i) && _p(i); )
    i = lx(i, t);
  return i && Ta(i) && _p(i) && !gm(i) ? r : i || dA(e) || r;
}
const SA = async function(e) {
  const t = this.getOffsetParent || n_, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: _A(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function CA(e) {
  return ar(e).direction === "rtl";
}
const EA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: hA,
  getDocumentElement: zr,
  getClippingRect: bA,
  getOffsetParent: n_,
  getElementRects: SA,
  getClientRects: mA,
  getDimensions: kA,
  getScale: ss,
  isElement: sr,
  isRTL: CA
};
function r_(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function MA(e, t, r) {
  let i = null, s;
  const a = zr(e);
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
    const C = jc(b), N = jc(a.clientWidth - (x + _)), E = jc(a.clientHeight - (b + S)), M = jc(x), R = {
      rootMargin: -C + "px " + -N + "px " + -E + "px " + -M + "px",
      threshold: Nr(0, uo(1, h)) || 1
    };
    let z = !0;
    function L(B) {
      const K = B[0].intersectionRatio;
      if (!r_(g, e.getBoundingClientRect()))
        return u();
      if (K !== h) {
        if (!z)
          return u();
        K ? u(!1, K) : s = setTimeout(() => {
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
  const f = en(e), p = () => u(r);
  return f.addEventListener("resize", p), u(!0), () => {
    f.removeEventListener("resize", p), c();
  };
}
function NA(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: c = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: f = !1
  } = i, p = vm(e), m = s || a ? [...p ? Da(p) : [], ...t ? Da(t) : []] : [];
  m.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const h = p && u ? MA(p, r, a) : null;
  let g = -1, x = null;
  c && (x = new ResizeObserver((C) => {
    let [N] = C;
    N && N.target === p && x && t && (x.unobserve(t), cancelAnimationFrame(g), g = requestAnimationFrame(() => {
      var E;
      (E = x) == null || E.observe(t);
    })), r();
  }), p && !f && x.observe(p), t && x.observe(t));
  let b, _ = f ? ii(e) : null;
  f && S();
  function S() {
    const C = ii(e);
    _ && !r_(_, C) && r(), _ = C, b = requestAnimationFrame(S);
  }
  return r(), () => {
    var C;
    m.forEach((N) => {
      s && N.removeEventListener("scroll", r), a && N.removeEventListener("resize", r);
    }), h == null || h(), (C = x) == null || C.disconnect(), x = null, f && cancelAnimationFrame(b);
  };
}
const PA = oA, RA = iA, jA = tA, IA = aA, TA = nA, cx = eA, DA = sA, AA = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...EA,
    ...s.platform,
    _c: i
  };
  return JD(e, t, {
    ...s,
    platform: a
  });
};
var zA = typeof document < "u", OA = function() {
}, Yc = zA ? w.useLayoutEffect : OA;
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
function o_(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ux(e, t) {
  const r = o_(e);
  return Math.round(t * r) / r;
}
function Sp(e) {
  const t = w.useRef(e);
  return Yc(() => {
    t.current = e;
  }), t;
}
function LA(e) {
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
  const [b, _] = w.useState(null), [S, C] = w.useState(null), N = w.useCallback((I) => {
    I !== R.current && (R.current = I, _(I));
  }, []), E = w.useCallback((I) => {
    I !== z.current && (z.current = I, C(I));
  }, []), M = a || b, A = c || S, R = w.useRef(null), z = w.useRef(null), L = w.useRef(m), B = f != null, K = Sp(f), U = Sp(s), G = Sp(p), X = w.useCallback(() => {
    if (!R.current || !z.current)
      return;
    const I = {
      placement: t,
      strategy: r,
      middleware: g
    };
    U.current && (I.platform = U.current), AA(R.current, z.current, I).then((F) => {
      const D = {
        ...F,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: G.current !== !1
      };
      P.current && !fu(L.current, D) && (L.current = D, xs.flushSync(() => {
        h(D);
      }));
    });
  }, [g, t, r, U, G]);
  Yc(() => {
    p === !1 && L.current.isPositioned && (L.current.isPositioned = !1, h((I) => ({
      ...I,
      isPositioned: !1
    })));
  }, [p]);
  const P = w.useRef(!1);
  Yc(() => (P.current = !0, () => {
    P.current = !1;
  }), []), Yc(() => {
    if (M && (R.current = M), A && (z.current = A), M && A) {
      if (K.current)
        return K.current(M, A, X);
      X();
    }
  }, [M, A, X, K, B]);
  const V = w.useMemo(() => ({
    reference: R,
    floating: z,
    setReference: N,
    setFloating: E
  }), [N, E]), $ = w.useMemo(() => ({
    reference: M,
    floating: A
  }), [M, A]), H = w.useMemo(() => {
    const I = {
      position: r,
      left: 0,
      top: 0
    };
    if (!$.floating)
      return I;
    const F = ux($.floating, m.x), D = ux($.floating, m.y);
    return u ? {
      ...I,
      transform: "translate(" + F + "px, " + D + "px)",
      ...o_($.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: F,
      top: D
    };
  }, [r, u, $.floating, m.x, m.y]);
  return w.useMemo(() => ({
    ...m,
    update: X,
    refs: V,
    elements: $,
    floatingStyles: H
  }), [m, X, V, $, H]);
}
const $A = (e) => {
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
      return i && t(i) ? i.current != null ? cx({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? cx({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, FA = (e, t) => {
  const r = PA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, HA = (e, t) => {
  const r = RA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, VA = (e, t) => ({
  fn: DA(e).fn,
  options: [e, t]
}), BA = (e, t) => {
  const r = jA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, WA = (e, t) => {
  const r = IA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, UA = (e, t) => {
  const r = TA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, YA = (e, t) => {
  const r = $A(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var GA = Object.defineProperty, XA = (e, t) => GA(e, "name", { value: t, configurable: !0 });
function xm(e) {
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
XA(xm, "useSize");
var KA = Object.defineProperty, lo = (e, t) => KA(e, "name", { value: t, configurable: !0 }), dx = {
  Partial: "partial"
}, fx = {
  Optimized: "optimized",
  Always: "always"
}, i_ = "Popper", [s_, xo] = /* @__PURE__ */ Nn(i_), [qA, a_] = s_(i_), Vu = /* @__PURE__ */ lo((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = w.useState(null), [a, c] = w.useState(void 0);
  return /* @__PURE__ */ v.jsx(
    qA,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: c,
      children: r
    }
  );
}, "Popper"), QA = "PopperAnchor", Bu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ lo(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, c = a_(QA, i), u = w.useRef(null), f = c.onAnchorChange, p = w.useCallback(
      (_) => {
        u.current = _, _ && f(_);
      },
      [f]
    ), m = Fe(r, p), h = w.useRef(null);
    w.useEffect(() => {
      if (!s)
        return;
      const _ = h.current;
      h.current = s.current, _ !== h.current && f(h.current);
    });
    const g = c.placementState && Uu(c.placementState), x = g == null ? void 0 : g[0], b = g == null ? void 0 : g[1];
    return s ? null : /* @__PURE__ */ v.jsx(
      He.div,
      {
        "data-radix-popper-side": x,
        "data-radix-popper-align": b,
        ...a,
        ref: m
      }
    );
  }, "PopperAnchor")
), l_ = "PopperContent", [ZA, Y8] = s_(l_), Wu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ lo(function(t, r) {
    var re, ae, pe, ge, ce, fe, xe;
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
      sticky: g = dx.Partial,
      hideWhenDetached: x = !1,
      updatePositionStrategy: b = fx.Optimized,
      onPlaced: _,
      ...S
    } = t, C = a_(l_, i), [N, E] = w.useState(null), M = Fe(r, E), [A, R] = w.useState(null), z = xm(A), L = (z == null ? void 0 : z.width) ?? 0, B = (z == null ? void 0 : z.height) ?? 0, K = s + (c !== "center" ? "-" + c : ""), U = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, G = Array.isArray(m) ? m : [m], X = G.length > 0, P = {
      padding: U,
      boundary: G.filter(c_),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: X
    }, { refs: V, floatingStyles: $, placement: H, isPositioned: I, middlewareData: F } = LA({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: K,
      whileElementsMounted: /* @__PURE__ */ lo((...Re) => NA(...Re, {
        animationFrame: b === fx.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        FA({ mainAxis: a + B, alignmentAxis: u }),
        p && HA({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...g === dx.Partial ? { limiter: VA() } : {},
          ...P
        }),
        p && BA({ ...P }),
        WA({
          ...P,
          apply: /* @__PURE__ */ lo(({ elements: Re, rects: je, availableWidth: et, availableHeight: kt }) => {
            const { width: at, height: lt } = je.reference, Tt = Re.floating.style;
            Tt.setProperty("--radix-popper-available-width", `${et}px`), Tt.setProperty("--radix-popper-available-height", `${kt}px`), Tt.setProperty("--radix-popper-anchor-width", `${at}px`), Tt.setProperty("--radix-popper-anchor-height", `${lt}px`);
          }, "apply")
        }),
        A && YA({ element: A, padding: f }),
        JA({ arrowWidth: L, arrowHeight: B }),
        x && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        UA(
          X ? { strategy: "referenceHidden", ...P } : {
            strategy: "referenceHidden",
            padding: P.padding,
            altBoundary: P.altBoundary
          }
        )
      ]
    }), D = C.setPlacementState;
    dt(() => (D(H), () => {
      D(void 0);
    }), [H, D]);
    const [T, O] = Uu(H), J = Mn(_);
    dt(() => {
      I && (J == null || J());
    }, [I, J]);
    const oe = (re = F.arrow) == null ? void 0 : re.x, ee = (ae = F.arrow) == null ? void 0 : ae.y, Z = ((pe = F.arrow) == null ? void 0 : pe.centerOffset) !== 0, [se, Q] = w.useState();
    return dt(() => {
      N && Q(window.getComputedStyle(N).zIndex);
    }, [N]), /* @__PURE__ */ v.jsx(
      "div",
      {
        ref: V.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...$,
          transform: I ? $.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: se,
          "--radix-popper-transform-origin": [
            (ge = F.transformOrigin) == null ? void 0 : ge.x,
            (ce = F.transformOrigin) == null ? void 0 : ce.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((fe = F.hide) == null ? void 0 : fe.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: t.dir,
        children: /* @__PURE__ */ v.jsx(
          ZA,
          {
            scope: i,
            placedSide: T,
            placedAlign: O,
            onArrowChange: R,
            arrowX: oe,
            arrowY: ee,
            shouldHideArrow: Z,
            children: /* @__PURE__ */ v.jsx(
              He.div,
              {
                "data-side": T,
                "data-align": O,
                ...S,
                ref: M,
                style: {
                  ...S.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: I ? (xe = S.style) == null ? void 0 : xe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function c_(e) {
  return e !== null;
}
lo(c_, "isNotNull");
var JA = /* @__PURE__ */ lo((e) => ({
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
lo(Uu, "getSideAndAlignFromPlacement");
var ez = Object.defineProperty, wm = (e, t) => ez(e, "name", { value: t, configurable: !0 }), Cp = !1;
function u_() {
  const [e, t] = w.useState(Cp);
  return w.useEffect(() => {
    Cp || (Cp = !0, t(!0));
  }, []), e;
}
wm(u_, "useIsHydrated");
var d_ = li[" useSyncExternalStore ".trim().toString()];
function f_() {
  return () => {
  };
}
wm(f_, "subscribe");
function p_() {
  return d_(
    f_,
    () => !0,
    () => !1
  );
}
wm(p_, "useIsHydratedModern");
var tz = typeof d_ == "function" ? p_ : u_, nz = Object.defineProperty, di = (e, t) => nz(e, "name", { value: t, configurable: !0 }), Ep = "rovingFocusGroup.onEntryFocus", rz = { bubbles: !1, cancelable: !0 }, Yu = "RovingFocusGroup", [fh, h_, oz] = /* @__PURE__ */ Au(Yu), [iz, m_] = /* @__PURE__ */ Nn(
  Yu,
  [oz]
), px = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, sz = {
  RTL: "rtl"
}, [az, lz] = iz(Yu), cz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ di(function(t, r) {
    return /* @__PURE__ */ v.jsx(fh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ v.jsx(fh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ v.jsx(uz, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), uz = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ di(function(t, r) {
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
  } = t, x = w.useRef(null), b = Fe(r, x), _ = zu(c), [S, C] = jr({
    prop: u,
    defaultProp: f ?? null,
    onChange: p,
    caller: Yu
  }), [N, E] = w.useState(!1), M = Mn(m), A = h_(i), R = w.useRef(!1), [z, L] = w.useState(0);
  return w.useEffect(() => {
    const B = x.current;
    if (B)
      return B.addEventListener(Ep, M), () => B.removeEventListener(Ep, M);
  }, [M]), /* @__PURE__ */ v.jsx(
    az,
    {
      scope: i,
      orientation: s,
      dir: _,
      loop: a,
      currentTabStopId: S,
      onItemFocus: w.useCallback(
        (B) => C(B),
        [C]
      ),
      onItemShiftTab: w.useCallback(() => E(!0), []),
      onFocusableItemAdd: w.useCallback(
        () => L((B) => B + 1),
        []
      ),
      onFocusableItemRemove: w.useCallback(
        () => L((B) => B - 1),
        []
      ),
      children: /* @__PURE__ */ v.jsx(
        He.div,
        {
          tabIndex: N || z === 0 ? -1 : 0,
          "data-orientation": s,
          ...g,
          ref: b,
          style: { outline: "none", ...t.style },
          onMouseDown: Ne(t.onMouseDown, () => {
            R.current = !0;
          }),
          onFocus: Ne(t.onFocus, (B) => {
            const K = !R.current;
            if (B.target === B.currentTarget && K && !N) {
              const U = new CustomEvent(Ep, rz);
              if (B.currentTarget.dispatchEvent(U), !U.defaultPrevented) {
                const G = A().filter((H) => H.focusable), X = G.find((H) => H.active), P = G.find((H) => H.id === S), $ = [X, P, ...G].filter(
                  Boolean
                ).map((H) => H.ref.current);
                bm($, h);
              }
            }
            R.current = !1;
          }),
          onBlur: Ne(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), dz = "RovingFocusGroupItem", fz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ di(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: c,
      children: u,
      ...f
    } = t, p = bt(), m = c || p, h = lz(dz, i), g = h.currentTabStopId === m, x = h_(i), { onFocusableItemAdd: b, onFocusableItemRemove: _, currentTabStopId: S } = h, C = tz();
    return dt(() => {
      if (!(!C || !s))
        return b(), () => _();
    }, [C, s, b, _]), w.useEffect(() => {
      if (!(C || !s))
        return b(), () => _();
    }, [C, s, b, _]), /* @__PURE__ */ v.jsx(
      fh.ItemSlot,
      {
        scope: i,
        id: m,
        focusable: s,
        active: a,
        children: /* @__PURE__ */ v.jsx(
          He.span,
          {
            tabIndex: g ? 0 : -1,
            "data-orientation": h.orientation,
            ...f,
            ref: r,
            onMouseDown: Ne(t.onMouseDown, (N) => {
              s ? h.onItemFocus(m) : N.preventDefault();
            }),
            onFocus: Ne(t.onFocus, () => h.onItemFocus(m)),
            onKeyDown: Ne(t.onKeyDown, (N) => {
              if (N.key === "Tab" && N.shiftKey) {
                h.onItemShiftTab();
                return;
              }
              if (N.target !== N.currentTarget) return;
              const E = y_(N, h.orientation, h.dir);
              if (E !== void 0) {
                if (N.metaKey || N.ctrlKey || N.altKey || N.shiftKey) return;
                N.preventDefault();
                let A = x().filter((R) => R.focusable).map((R) => R.ref.current);
                if (E === "last") A.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && A.reverse();
                  const R = A.indexOf(N.currentTarget);
                  A = h.loop ? v_(A, R + 1) : A.slice(R + 1);
                }
                setTimeout(() => bm(A));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: g, hasTabStop: S != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), pz = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function g_(e, t) {
  return t !== sz.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
di(g_, "getDirectionAwareKey");
function y_(e, t, r) {
  const i = g_(e.key, r);
  if (!(t === px.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === px.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return pz[i];
}
di(y_, "getFocusIntent");
function bm(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
di(bm, "focusFirst");
function v_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
di(v_, "wrapArray");
var hz = Object.defineProperty, Je = (e, t) => hz(e, "name", { value: t, configurable: !0 }), mz = ["Enter", " "], gz = ["ArrowDown", "PageUp", "Home"], x_ = ["ArrowUp", "PageDown", "End"], yz = [...gz, ...x_], Gu = "Menu", [ph, vz, xz] = /* @__PURE__ */ Au(Gu), [fi, w_] = /* @__PURE__ */ Nn(Gu, [
  xz,
  xo,
  m_
]), km = xo(), b_ = m_(), [wz, qa] = fi(Gu), [bz, _m] = fi(Gu), kz = /* @__PURE__ */ Je((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: c = !0 } = e, u = km(t), [f, p] = w.useState(null), m = w.useRef(!1), h = Mn(a), g = zu(s);
  return w.useEffect(() => {
    const x = /* @__PURE__ */ Je(() => {
      m.current = !0, document.addEventListener("pointerdown", b, { capture: !0, once: !0 }), document.addEventListener("pointermove", b, { capture: !0, once: !0 });
    }, "handleKeyDown"), b = /* @__PURE__ */ Je(() => m.current = !1, "handlePointer");
    return document.addEventListener("keydown", x, { capture: !0 }), () => {
      document.removeEventListener("keydown", x, { capture: !0 }), document.removeEventListener("pointerdown", b, { capture: !0 }), document.removeEventListener("pointermove", b, { capture: !0 });
    };
  }, []), w.useEffect(() => {
    if (!r)
      return;
    const x = /* @__PURE__ */ Je(() => h(!1), "handleBlur");
    return window.addEventListener("blur", x), () => window.removeEventListener("blur", x);
  }, [r, h]), /* @__PURE__ */ v.jsx(Vu, { ...u, children: /* @__PURE__ */ v.jsx(
    wz,
    {
      scope: t,
      open: r,
      onOpenChange: h,
      content: f,
      onContentChange: p,
      children: /* @__PURE__ */ v.jsx(
        bz,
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
}, "Menu"), _z = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = km(i);
    return /* @__PURE__ */ v.jsx(Bu, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), k_ = "MenuPortal", [Sz, Cz] = fi(k_, {
  forceMount: void 0
}), Ez = /* @__PURE__ */ Je((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = qa(k_, t);
  return /* @__PURE__ */ v.jsx(Sz, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(cr, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Xa, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), co = "MenuContent", [Mz, __] = fi(co), Nz = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const i = Cz(co, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, c = qa(co, t.__scopeMenu), u = _m(co, t.__scopeMenu);
    return /* @__PURE__ */ v.jsx(ph.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ v.jsx(cr, { present: s || c.open, children: /* @__PURE__ */ v.jsx(ph.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ v.jsx(Pz, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(Rz, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), Pz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(t, r) {
    const i = qa(co, t.__scopeMenu), s = w.useRef(null), a = Fe(r, s);
    return w.useEffect(() => {
      const c = s.current;
      if (c) return Du(c);
    }, []), /* @__PURE__ */ v.jsx(
      S_,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        disableOutsideScroll: !0,
        onFocusOutside: Ne(
          t.onFocusOutside,
          (c) => c.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => i.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), Rz = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Je(function(t, r) {
  const i = qa(co, t.__scopeMenu);
  return /* @__PURE__ */ v.jsx(
    S_,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), jz = /* @__PURE__ */ Bn("MenuContent.ScrollLock"), S_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(t, r) {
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
    } = t, C = qa(co, i), N = _m(co, i), E = km(i), M = b_(i), A = vz(i), [R, z] = w.useState(null), L = w.useRef(null), [B, K] = w.useState(null);
    Iu(B);
    const { nodes: U, registry: G } = ju(), X = !!(a || _), P = Fe(
      r,
      L,
      C.onContentChange,
      K
    ), V = w.useRef(0), $ = w.useRef(""), H = w.useRef(0), I = w.useRef(null), F = w.useRef("right"), D = w.useRef(0), T = w.useMemo(
      () => _ ? [L, ...U.map((Z) => ({ current: Z }))] : [],
      [L, U, _]
    ), O = _ ? Ka : w.Fragment, J = _ ? {
      as: jz,
      allowPinchZoom: !0,
      shards: T
    } : void 0, oe = /* @__PURE__ */ Je((Z) => {
      var xe, Re;
      const se = $.current + Z, Q = A().filter((je) => !je.disabled), re = document.activeElement, ae = (xe = Q.find((je) => je.ref.current === re)) == null ? void 0 : xe.textValue, pe = Q.map((je) => je.textValue), ge = P_(pe, se, ae), ce = (Re = Q.find((je) => je.textValue === ge)) == null ? void 0 : Re.ref.current;
      function fe(je) {
        $.current = je, window.clearTimeout(V.current), je !== "" && (V.current = window.setTimeout(() => fe(""), 1e3));
      }
      Je(fe, "updateSearch"), fe(se), ce && setTimeout(() => ce.focus());
    }, "handleTypeaheadSearch");
    w.useEffect(() => () => window.clearTimeout(V.current), []), bs();
    const ee = w.useCallback((Z) => {
      var Q, re;
      return F.current === ((Q = I.current) == null ? void 0 : Q.side) && j_(Z, (re = I.current) == null ? void 0 : re.area);
    }, []);
    return /* @__PURE__ */ v.jsx(
      Mz,
      {
        scope: i,
        searchRef: $,
        onItemEnter: w.useCallback(
          (Z) => {
            ee(Z) && Z.preventDefault();
          },
          [ee]
        ),
        onItemLeave: w.useCallback(
          (Z) => {
            var se;
            ee(Z) || ((se = L.current) == null || se.focus(), z(null));
          },
          [ee]
        ),
        onTriggerLeave: w.useCallback(
          (Z) => {
            ee(Z) && Z.preventDefault();
          },
          [ee]
        ),
        pointerGraceTimerRef: H,
        onPointerGraceIntentChange: w.useCallback((Z) => {
          I.current = Z;
        }, []),
        children: /* @__PURE__ */ v.jsx(Ru, { registry: X ? G : null, children: /* @__PURE__ */ v.jsx(O, { ...J, children: /* @__PURE__ */ v.jsx(
          Pu,
          {
            asChild: !0,
            trapped: a,
            branches: U,
            onMountAutoFocus: Ne(c, (Z) => {
              var se;
              Z.preventDefault(), (se = L.current) == null || se.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: u,
            children: /* @__PURE__ */ v.jsx(
              Ga,
              {
                asChild: !0,
                disableOutsidePointerEvents: f,
                onEscapeKeyDown: m,
                onPointerDownOutside: h,
                onFocusOutside: g,
                onInteractOutside: x,
                onDismiss: b,
                children: /* @__PURE__ */ v.jsx(
                  cz,
                  {
                    asChild: !0,
                    ...M,
                    dir: N.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: R,
                    onCurrentTabStopIdChange: z,
                    onEntryFocus: Ne(p, (Z) => {
                      N.isUsingKeyboardRef.current || Z.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ v.jsx(
                      Wu,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": C_(C.open),
                        "data-radix-menu-content": "",
                        dir: N.dir,
                        ...E,
                        ...S,
                        ref: P,
                        style: { outline: "none", ...S.style },
                        onKeyDown: Ne(S.onKeyDown, (Z) => {
                          const Q = Z.target.closest("[data-radix-menu-content]") === Z.currentTarget, re = Z.ctrlKey || Z.altKey || Z.metaKey, ae = Z.key.length === 1;
                          Q && (Z.key === "Tab" && Z.preventDefault(), !re && ae && oe(Z.key));
                          const pe = L.current;
                          if (Z.target !== pe || !yz.includes(Z.key)) return;
                          Z.preventDefault();
                          const ce = A().filter((fe) => !fe.disabled).map((fe) => fe.ref.current);
                          x_.includes(Z.key) && ce.reverse(), M_(ce);
                        }),
                        onBlur: Ne(t.onBlur, (Z) => {
                          Z.currentTarget.contains(Z.target) || (window.clearTimeout(V.current), $.current = "");
                        }),
                        onPointerMove: Ne(
                          t.onPointerMove,
                          pu((Z) => {
                            const se = Z.target, Q = D.current !== Z.clientX;
                            if (Z.currentTarget.contains(se) && Q) {
                              const re = Z.clientX > D.current ? "right" : "left";
                              F.current = re, D.current = Z.clientX;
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
), hh = "MenuItem", hx = "menu.itemSelect", Iz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, c = w.useRef(null), u = _m(hh, t.__scopeMenu), f = __(hh, t.__scopeMenu), p = Fe(r, c), m = w.useRef(!1), h = /* @__PURE__ */ Je(() => {
      const g = c.current;
      if (!i && g) {
        const x = new CustomEvent(hx, { bubbles: !0, cancelable: !0 });
        g.addEventListener(hx, (b) => s == null ? void 0 : s(b), { once: !0 }), sm(g, x), x.defaultPrevented ? m.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ v.jsx(
      Tz,
      {
        ...a,
        ref: p,
        disabled: i,
        onClick: Ne(t.onClick, h),
        onPointerDown: (g) => {
          var x;
          (x = t.onPointerDown) == null || x.call(t, g), m.current = !0;
        },
        onPointerUp: Ne(t.onPointerUp, (g) => {
          var x;
          m.current || (x = g.currentTarget) == null || x.click();
        }),
        onKeyDown: Ne(t.onKeyDown, (g) => {
          i || g.target !== g.currentTarget || f.searchRef.current !== "" && g.key === " " || mz.includes(g.key) && (g.currentTarget.click(), g.preventDefault());
        })
      }
    );
  }, "MenuItem")
), Tz = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Je(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...c } = t, u = __(hh, i), f = b_(i), p = w.useRef(null), m = Fe(r, p), [h, g] = w.useState(!1), [x, b] = w.useState("");
    return w.useEffect(() => {
      const _ = p.current;
      _ && b((_.textContent ?? "").trim());
    }, [c.children]), /* @__PURE__ */ v.jsx(
      ph.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? x,
        children: /* @__PURE__ */ v.jsx(fz, { asChild: !0, ...f, focusable: !s, children: /* @__PURE__ */ v.jsx(
          He.div,
          {
            role: "menuitem",
            "data-highlighted": h ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...c,
            ref: m,
            onPointerMove: Ne(
              t.onPointerMove,
              pu((_) => {
                s ? u.onItemLeave(_) : (u.onItemEnter(_), _.defaultPrevented || _.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: Ne(
              t.onPointerLeave,
              pu((_) => u.onItemLeave(_))
            ),
            onFocus: Ne(t.onFocus, () => g(!0)),
            onBlur: Ne(t.onBlur, () => g(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), Dz = "MenuRadioGroup", [G8, X8] = fi(
  Dz,
  { value: void 0, onValueChange: /* @__PURE__ */ Je(() => {
  }, "onValueChange") }
), Az = "MenuItemIndicator", [K8, q8] = fi(
  Az,
  { checked: !1 }
), zz = "MenuSub", [Q8, Z8] = fi(zz);
function C_(e) {
  return e ? "open" : "closed";
}
Je(C_, "getOpenState");
function E_(e) {
  return e === "indeterminate";
}
Je(E_, "isIndeterminate");
function Oz(e) {
  return E_(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
Je(Oz, "getCheckedState");
function M_(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
Je(M_, "focusFirst");
function N_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Je(N_, "wrapArray");
function P_(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((p) => p === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = N_(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((p) => p !== r));
  const f = c.find(
    (p) => p.toLowerCase().startsWith(s.toLowerCase())
  );
  return f !== r ? f : void 0;
}
Je(P_, "getNextMatch");
function R_(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], f = t[c], p = u.x, m = u.y, h = f.x, g = f.y;
    m > i != g > i && r < (h - p) * (i - m) / (g - m) + p && (s = !s);
  }
  return s;
}
Je(R_, "isPointInPolygon");
function j_(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return R_(r, t);
}
Je(j_, "isPointerInGraceArea");
function pu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
Je(pu, "whenMouse");
var Lz = Object.defineProperty, Qa = (e, t) => Lz(e, "name", { value: t, configurable: !0 }), Sm = "DropdownMenu", [$z, J8] = /* @__PURE__ */ Nn(
  Sm,
  [w_]
), Za = w_(), [Fz, I_] = $z(Sm), Hz = /* @__PURE__ */ Qa((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: c,
    modal: u = !0
  } = e, f = Za(t), p = w.useRef(null), [m, h] = jr({
    prop: s,
    defaultProp: a ?? !1,
    onChange: c,
    caller: Sm
  });
  return /* @__PURE__ */ v.jsx(
    Fz,
    {
      scope: t,
      triggerId: bt(),
      triggerRef: p,
      contentId: bt(),
      open: m,
      onOpenChange: h,
      onOpenToggle: w.useCallback(() => h((g) => !g), [h]),
      modal: u,
      children: /* @__PURE__ */ v.jsx(kz, { ...f, open: m, onOpenChange: h, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), Vz = "DropdownMenuTrigger", Bz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qa(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, c = I_(Vz, i), u = Za(i), f = Fe(r, c.triggerRef);
    return /* @__PURE__ */ v.jsx(_z, { asChild: !0, ...u, children: /* @__PURE__ */ v.jsx(
      He.button,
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
        onPointerDown: Ne(t.onPointerDown, (p) => {
          !s && p.button === 0 && p.ctrlKey === !1 && (c.onOpenToggle(), c.open || p.preventDefault());
        }),
        onKeyDown: Ne(t.onKeyDown, (p) => {
          s || (["Enter", " "].includes(p.key) && c.onOpenToggle(), p.key === "ArrowDown" && c.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(p.key) && p.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), Wz = /* @__PURE__ */ Qa((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = Za(t);
  return /* @__PURE__ */ v.jsx(Ez, { ...i, ...r });
}, "DropdownMenuPortal"), Uz = "DropdownMenuContent", Yz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qa(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = I_(Uz, i), c = Za(i), u = w.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      Nz,
      {
        id: a.contentId,
        "aria-labelledby": a.triggerId,
        ...c,
        ...s,
        ref: r,
        onCloseAutoFocus: Ne(t.onCloseAutoFocus, (f) => {
          var p;
          u.current || (p = a.triggerRef.current) == null || p.focus(), u.current = !1, f.preventDefault();
        }),
        onInteractOutside: Ne(t.onInteractOutside, (f) => {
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
), Gz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qa(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = Za(i);
    return /* @__PURE__ */ v.jsx(Iz, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), Xz = Object.defineProperty, Or = (e, t) => Xz(e, "name", { value: t, configurable: !0 }), Cm = "Popover", [T_, e6] = /* @__PURE__ */ Nn(Cm, [
  xo
]), Em = xo(), [Kz, Ss] = T_(Cm), qz = /* @__PURE__ */ Or((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !1
  } = e, u = Em(t), f = w.useRef(null), [p, m] = w.useState(!1), [h, g] = w.useState(0), [x, b] = w.useState(0), [_, S] = jr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Cm
  });
  return /* @__PURE__ */ v.jsx(Vu, { ...u, children: /* @__PURE__ */ v.jsx(
    Kz,
    {
      scope: t,
      contentId: bt(),
      titleId: bt(),
      descriptionId: bt(),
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
}, "Popover"), Qz = "PopoverTrigger", Zz = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Or(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = Ss(Qz, i), c = Em(i), u = Fe(r, a.triggerRef), f = /* @__PURE__ */ v.jsx(
      He.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": Mm(a.open),
        ...s,
        ref: u,
        onClick: Ne(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? f : /* @__PURE__ */ v.jsx(Bu, { asChild: !0, ...c, children: f });
  }, "PopoverTrigger")
), D_ = "PopoverPortal", [Jz, eO] = T_(D_, {
  forceMount: void 0
}), tO = /* @__PURE__ */ Or((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = Ss(D_, t);
  return /* @__PURE__ */ v.jsx(Jz, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(cr, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Xa, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), Aa = "PopoverContent", nO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Or(function(t, r) {
    const i = eO(Aa, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, c = Ss(Aa, t.__scopePopover);
    return /* @__PURE__ */ v.jsx(cr, { present: s || c.open, children: c.modal ? /* @__PURE__ */ v.jsx(oO, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(iO, { ...a, ref: r }) });
  }, "PopoverContent")
), rO = /* @__PURE__ */ Bn("PopoverContent.RemoveScroll"), oO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Or(function(t, r) {
    const i = Ss(Aa, t.__scopePopover), s = w.useRef(null), a = Fe(r, s), c = w.useRef(!1), { nodes: u, registry: f } = ju();
    return w.useEffect(() => {
      const p = s.current;
      if (p) return Du(p);
    }, []), /* @__PURE__ */ v.jsx(
      Ka,
      {
        as: rO,
        allowPinchZoom: !0,
        shards: w.useMemo(
          () => [s, ...u.map((p) => ({ current: p }))],
          [s, u]
        ),
        children: /* @__PURE__ */ v.jsx(
          A_,
          {
            ...t,
            ref: a,
            branchNodes: u,
            branchRegistry: f,
            trapFocus: i.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Ne(t.onCloseAutoFocus, (p) => {
              var m;
              p.preventDefault(), c.current || (m = i.triggerRef.current) == null || m.focus();
            }),
            onPointerDownOutside: Ne(
              t.onPointerDownOutside,
              (p) => {
                const m = p.detail.originalEvent, h = m.button === 0 && m.ctrlKey === !0, g = m.button === 2 || h;
                c.current = g;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: Ne(
              t.onFocusOutside,
              (p) => p.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), iO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Or(function(t, r) {
    const i = Ss(Aa, t.__scopePopover), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      A_,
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
), A_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Or(function(t, r) {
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
    } = t, S = Ss(Aa, i), C = Em(i), [N, E] = w.useState(null), M = Fe(r, E);
    return Iu(N), bs(), /* @__PURE__ */ v.jsx(Ru, { registry: b, children: /* @__PURE__ */ v.jsx(
      Pu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: x,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ v.jsx(
          Ga,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: h,
            onEscapeKeyDown: f,
            onPointerDownOutside: p,
            onFocusOutside: m,
            onDismiss: () => S.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ v.jsx(
              Wu,
              {
                "data-state": Mm(S.open),
                role: "dialog",
                id: S.contentId,
                "aria-labelledby": S.titlePresent ? S.titleId : void 0,
                "aria-describedby": S.descriptionPresent ? z_(g, S.descriptionId) : g,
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
function Mm(e) {
  return e ? "open" : "closed";
}
Or(Mm, "getState");
function z_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Or(z_, "concatAriaDescribedby");
var sO = Object.defineProperty, aO = (e, t) => sO(e, "name", { value: t, configurable: !0 });
function mh(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
aO(mh, "clamp");
var lO = Object.defineProperty, cO = (e, t) => lO(e, "name", { value: t, configurable: !0 }), O_ = Object.freeze({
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
}), uO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ cO(function(t, r) {
    return /* @__PURE__ */ v.jsx(
      He.span,
      {
        ...t,
        ref: r,
        style: { ...O_, ...t.style }
      }
    );
  }, "VisuallyHidden")
), dO = Object.defineProperty, Xe = (e, t) => dO(e, "name", { value: t, configurable: !0 }), mx = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, fO = {
  RTL: "rtl"
}, pO = [" ", "Enter", "ArrowUp", "ArrowDown"], hO = [" ", "Enter"], gs = "Select", [Xu, Nm, mO] = /* @__PURE__ */ Au(gs), [pi, t6] = /* @__PURE__ */ Nn(gs, [
  mO,
  xo
]), Pm = xo(), [gO, wo] = pi(gs), [yO, vO] = pi(gs);
function L_(e) {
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
  } = e, S = Pm(t), [C, N] = w.useState(null), [E, M] = w.useState(null), [A, R] = w.useState(!1), z = zu(p), [L, B] = jr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: gs
  }), [K, U] = jr({
    prop: c,
    defaultProp: u,
    onChange: f,
    caller: gs
  }), G = w.useRef(null), X = w.useRef(!1), [P, V] = w.useState(null), $ = /* @__PURE__ */ Xe((Z) => {
    V({
      value: Z,
      hasConsumerStoppedPropagation: X.current
    }), U(Z);
  }, "handleUserSelect"), H = w.useRef(K);
  w.useEffect(() => {
    const Z = b ? C == null ? void 0 : C.ownerDocument.getElementById(b) : C == null ? void 0 : C.form;
    if (Z instanceof HTMLFormElement) {
      const se = /* @__PURE__ */ Xe(() => U(H.current), "reset");
      return Z.addEventListener("reset", se), () => Z.removeEventListener("reset", se);
    }
  }, [b, C, U]);
  const I = C ? !!b || !!C.closest("form") : !0, [F, D] = w.useState(/* @__PURE__ */ new Set()), T = bt(), O = Array.from(F).map((Z) => Z.props.value).join(";"), J = w.useCallback((Z) => {
    D((se) => new Set(se).add(Z));
  }, []), oe = w.useCallback((Z) => {
    D((se) => {
      const Q = new Set(se);
      return Q.delete(Z), Q;
    });
  }, []), ee = {
    required: x,
    trigger: C,
    onTriggerChange: N,
    valueNode: E,
    onValueNodeChange: M,
    valueNodeHasChildren: A,
    onValueNodeHasChildrenChange: R,
    contentId: T,
    value: K,
    onValueChange: U,
    hasConsumerStoppedPropagationRef: X,
    userSelection: P,
    onUserSelect: $,
    open: L,
    onOpenChange: B,
    dir: z,
    triggerPointerDownPosRef: G,
    disabled: g,
    name: m,
    autoComplete: h,
    form: b,
    nativeOptions: F,
    nativeSelectKey: O,
    isFormControl: I
  };
  return /* @__PURE__ */ v.jsx(Vu, { ...S, children: /* @__PURE__ */ v.jsx(gO, { scope: t, ...ee, children: /* @__PURE__ */ v.jsx(Xu.Provider, { scope: t, children: /* @__PURE__ */ v.jsx(
    yO,
    {
      scope: t,
      onNativeOptionAdd: J,
      onNativeOptionRemove: oe,
      children: H_(_) ? _(ee) : r
    }
  ) }) }) });
}
Xe(L_, "SelectProvider");
var xO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ v.jsx(
    L_,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ v.jsx(
          BO,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), wO = "SelectTrigger", bO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, c = Pm(i), u = wo(wO, i), f = u.disabled || s, p = Fe(r, u.onTriggerChange), m = Nm(i), h = w.useRef("touch"), [g, x, b] = Rm((S) => {
      const C = m().filter((M) => !M.disabled), N = C.find((M) => M.value === u.value), E = jm(C, S, N);
      E !== void 0 && u.onUserSelect(E.value);
    }), _ = /* @__PURE__ */ Xe((S) => {
      f || (u.onOpenChange(!0), b()), S && (u.triggerPointerDownPosRef.current = {
        x: Math.round(S.pageX),
        y: Math.round(S.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ v.jsx(Bu, { asChild: !0, ...c, children: /* @__PURE__ */ v.jsx(
      He.button,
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
        "data-placeholder": Ja(u.value) ? "" : void 0,
        ...a,
        ref: p,
        onClick: Ne(a.onClick, (S) => {
          S.currentTarget.focus(), h.current !== "mouse" && _(S);
        }),
        onPointerDown: Ne(a.onPointerDown, (S) => {
          h.current = S.pointerType;
          const C = S.target;
          C.hasPointerCapture(S.pointerId) && C.releasePointerCapture(S.pointerId), S.button === 0 && S.ctrlKey === !1 && S.pointerType === "mouse" && (_(S), S.preventDefault());
        }),
        onKeyDown: Ne(a.onKeyDown, (S) => {
          const C = g.current !== "";
          !(S.ctrlKey || S.altKey || S.metaKey) && S.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = S.isPropagationStopped(), x(S.key)), !(C && S.key === " ") && pO.includes(S.key) && (_(), S.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), kO = "SelectValue", _O = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: c, placeholder: u = "", ...f } = t, p = wo(kO, i), { onValueNodeHasChildrenChange: m } = p, h = c !== void 0, g = Fe(r, p.onValueNodeChange);
    dt(() => {
      m(h);
    }, [m, h]);
    const x = Ja(p.value);
    return /* @__PURE__ */ v.jsx(
      He.span,
      {
        ...f,
        asChild: x ? !1 : f.asChild,
        ref: g,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ v.jsx(w.Fragment, { children: x ? u : c }, x ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), SO = "SelectPortal", [CO, EO] = pi(SO, {
  forceMount: void 0
}), MO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ v.jsx(CO, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ v.jsx(Xa, { asChild: !0, ...i }) });
}, "SelectPortal"), si = "SelectContent", NO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const i = EO(si, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, c = wo(si, t.__scopeSelect), [u, f] = w.useState();
    return dt(() => {
      f(new DocumentFragment());
    }, []), /* @__PURE__ */ v.jsx(cr, { present: s || c.open, children: ({ present: p }) => p ? /* @__PURE__ */ v.jsx(jO, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(PO, { ...a, fragment: u }) });
  }, "SelectContent")
), PO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? xs.createPortal(
    /* @__PURE__ */ v.jsx($_, { scope: i, children: /* @__PURE__ */ v.jsx(Xu.Slot, { scope: i, children: /* @__PURE__ */ v.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), On = 10, [$_, Ku] = pi(si), RO = /* @__PURE__ */ Bn("SelectContent.RemoveScroll"), jO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = mx.ItemAligned,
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
    } = t, E = wo(si, i), [M, A] = w.useState(null), [R, z] = w.useState(null), L = Fe(r, A), [B, K] = w.useState(null), [U, G] = w.useState(
      null
    ), X = Nm(i), [P, V] = w.useState(!1), $ = w.useRef(!1), H = w.useRef(!1), I = w.useRef(!1);
    w.useEffect(() => {
      if (M) return Du(M);
    }, [M]), bs();
    const F = w.useCallback(
      (ae) => {
        const [pe, ...ge] = X().map((xe) => xe.ref.current), [ce] = ge.slice(-1), fe = document.activeElement;
        for (const xe of ae)
          if (xe === fe || (xe == null || xe.scrollIntoView({ block: "nearest" }), xe === pe && R && (R.scrollTop = 0), xe === ce && R && (R.scrollTop = R.scrollHeight), xe == null || xe.focus(), document.activeElement !== fe)) return;
      },
      [X, R]
    ), D = w.useCallback(
      () => F([B, M]),
      [F, B, M]
    );
    w.useEffect(() => {
      P && D();
    }, [P, D]);
    const { onOpenChange: T, triggerPointerDownPosRef: O } = E;
    w.useEffect(() => {
      if (M) {
        let ae = { x: 0, y: 0 };
        const pe = /* @__PURE__ */ Xe((ce) => {
          var fe, xe;
          ae = {
            x: Math.abs(Math.round(ce.pageX) - (((fe = O.current) == null ? void 0 : fe.x) ?? 0)),
            y: Math.abs(Math.round(ce.pageY) - (((xe = O.current) == null ? void 0 : xe.y) ?? 0))
          };
        }, "handlePointerMove"), ge = /* @__PURE__ */ Xe((ce) => {
          ae.x <= 10 && ae.y <= 10 ? ce.preventDefault() : ce.composedPath().includes(M) || T(!1), document.removeEventListener("pointermove", pe), O.current = null;
        }, "handlePointerUp");
        return O.current !== null && (document.addEventListener("pointermove", pe), document.addEventListener("pointerup", ge, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", pe), document.removeEventListener("pointerup", ge, { capture: !0 });
        };
      }
    }, [M, T, O]), w.useEffect(() => {
      const ae = /* @__PURE__ */ Xe(() => T(!1), "close");
      return window.addEventListener("blur", ae), window.addEventListener("resize", ae), () => {
        window.removeEventListener("blur", ae), window.removeEventListener("resize", ae);
      };
    }, [T]);
    const [J, oe] = Rm((ae) => {
      const pe = X().filter((fe) => !fe.disabled), ge = pe.find((fe) => fe.ref.current === document.activeElement), ce = jm(pe, ae, ge);
      ce && setTimeout(() => {
        var fe;
        return (fe = ce.ref.current) == null ? void 0 : fe.focus();
      });
    }), ee = w.useCallback(
      (ae, pe, ge) => {
        const ce = !H.current;
        ce && (H.current = !0);
        const fe = !$.current && !ge;
        E.value !== void 0 && E.value === pe || fe ? (K(ae), fe && ($.current = !0)) : ce && K(ae);
      },
      [E.value]
    ), Z = w.useCallback(() => M == null ? void 0 : M.focus(), [M]), se = w.useCallback(
      (ae, pe, ge) => {
        if (!ae) return;
        const ce = !I.current;
        ce && (I.current = !0);
        const fe = !$.current && !ge;
        (E.value !== void 0 && E.value === pe || fe || ce) && G(ae);
      },
      [E.value]
    ), Q = s === mx.Popper ? gx : IO, re = Q === gx ? {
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
    return /* @__PURE__ */ v.jsx(
      $_,
      {
        scope: i,
        content: M,
        viewport: R,
        onViewportChange: z,
        itemRefCallback: ee,
        selectedItem: B,
        onItemLeave: Z,
        itemTextRefCallback: se,
        focusSelectedItem: D,
        selectedItemText: U,
        position: s,
        isPositioned: P,
        searchRef: J,
        children: /* @__PURE__ */ v.jsx(Ka, { as: RO, allowPinchZoom: !0, children: /* @__PURE__ */ v.jsx(
          Pu,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (ae) => {
              ae.preventDefault();
            },
            onUnmountAutoFocus: Ne(a, (ae) => {
              var pe;
              (pe = E.trigger) == null || pe.focus({ preventScroll: !0 }), ae.preventDefault();
            }),
            children: /* @__PURE__ */ v.jsx(
              Ga,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: c,
                onPointerDownOutside: u,
                onFocusOutside: (ae) => ae.preventDefault(),
                onDismiss: () => E.onOpenChange(!1),
                children: /* @__PURE__ */ v.jsx(
                  Q,
                  {
                    role: "listbox",
                    id: E.contentId,
                    "data-state": E.open ? "open" : "closed",
                    dir: E.dir,
                    onContextMenu: (ae) => ae.preventDefault(),
                    ...N,
                    ...re,
                    onPlaced: () => V(!0),
                    ref: L,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...N.style
                    },
                    onKeyDown: Ne(N.onKeyDown, (ae) => {
                      const pe = ae.ctrlKey || ae.altKey || ae.metaKey;
                      if (ae.key === "Tab" && ae.preventDefault(), !pe && ae.key.length === 1 && oe(ae.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ae.key)) {
                        let ce = X().filter((fe) => !fe.disabled).map((fe) => fe.ref.current);
                        if (["ArrowUp", "End"].includes(ae.key) && (ce = ce.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ae.key)) {
                          const fe = ae.target, xe = ce.indexOf(fe);
                          ce = ce.slice(xe + 1);
                        }
                        setTimeout(() => F(ce)), ae.preventDefault();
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
), IO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, c = wo(si, i), u = Ku(si, i), [f, p] = w.useState(null), [m, h] = w.useState(null), g = Fe(r, h), x = Nm(i), b = w.useRef(!1), _ = w.useRef(!0), { viewport: S, selectedItem: C, selectedItemText: N, focusSelectedItem: E } = u, M = w.useCallback(() => {
    if (c.trigger && c.valueNode && f && m && S && C && N) {
      const L = c.trigger.getBoundingClientRect(), B = m.getBoundingClientRect(), K = c.valueNode.getBoundingClientRect(), U = N.getBoundingClientRect();
      if (c.dir !== fO.RTL) {
        const ge = U.left - B.left, ce = K.left - ge, fe = L.left - ce, xe = L.width + fe, Re = Math.max(xe, B.width), je = window.innerWidth - On, et = mh(ce, [
          On,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(On, je - Re)
        ]);
        f.style.minWidth = xe + "px", f.style.left = et + "px";
      } else {
        const ge = B.right - U.right, ce = window.innerWidth - K.right - ge, fe = window.innerWidth - L.right - ce, xe = L.width + fe, Re = Math.max(xe, B.width), je = window.innerWidth - On, et = mh(ce, [
          On,
          Math.max(On, je - Re)
        ]);
        f.style.minWidth = xe + "px", f.style.right = et + "px";
      }
      const G = x(), X = window.innerHeight - On * 2, P = S.scrollHeight, V = window.getComputedStyle(m), $ = parseInt(V.borderTopWidth, 10), H = parseInt(V.paddingTop, 10), I = parseInt(V.borderBottomWidth, 10), F = parseInt(V.paddingBottom, 10), D = $ + H + P + F + I, T = Math.min(C.offsetHeight * 5, D), O = window.getComputedStyle(S), J = parseInt(O.paddingTop, 10), oe = parseInt(O.paddingBottom, 10), ee = L.top + L.height / 2 - On, Z = X - ee, se = C.offsetHeight / 2, Q = C.offsetTop + se, re = $ + H + Q, ae = D - re;
      if (re <= ee) {
        const ge = G.length > 0 && C === G[G.length - 1].ref.current;
        f.style.bottom = "0px";
        const ce = m.clientHeight - S.offsetTop - S.offsetHeight, fe = Math.max(
          Z,
          se + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ge ? oe : 0) + ce + I
        ), xe = re + fe;
        f.style.height = xe + "px";
      } else {
        const ge = G.length > 0 && C === G[0].ref.current;
        f.style.top = "0px";
        const fe = Math.max(
          ee,
          $ + S.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ge ? J : 0) + se
        ) + ae;
        f.style.height = fe + "px", S.scrollTop = re - ee + S.offsetTop;
      }
      f.style.margin = `${On}px 0`, f.style.minHeight = T + "px", f.style.maxHeight = X + "px", s == null || s(), requestAnimationFrame(() => b.current = !0);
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
  const [A, R] = w.useState();
  dt(() => {
    m && R(window.getComputedStyle(m).zIndex);
  }, [m]);
  const z = w.useCallback(
    (L) => {
      L && _.current === !0 && (M(), E == null || E(), _.current = !1);
    },
    [M, E]
  );
  return /* @__PURE__ */ v.jsx(
    TO,
    {
      scope: i,
      contentWrapper: f,
      shouldExpandOnScrollRef: b,
      onScrollButtonChange: z,
      children: /* @__PURE__ */ v.jsx(
        "div",
        {
          ref: p,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: A
          },
          children: /* @__PURE__ */ v.jsx(
            He.div,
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
}, "SelectItemAlignedPosition")), gx = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = On,
    ...c
  } = t, u = Pm(i);
  return /* @__PURE__ */ v.jsx(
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
}, "SelectPopperPosition")), [TO, DO] = pi(si, {}), yx = "SelectViewport", AO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, c = Ku(yx, i), u = DO(yx, i), f = Fe(r, c.onViewportChange), p = w.useRef(0);
    return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ v.jsx(Xu.Slot, { scope: i, children: /* @__PURE__ */ v.jsx(
        He.div,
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
          onScroll: Ne(a.onScroll, (m) => {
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
), zO = "SelectGroup", [n6, r6] = pi(zO), gh = "SelectItem", [OO, F_] = pi(gh), LO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: c,
      ...u
    } = t, f = wo(gh, i), p = Ku(gh, i), m = f.value === s, [h, g] = w.useState(c ?? ""), [x, b] = w.useState(!1), _ = Mn(
      (M) => {
        var A;
        return (A = p.itemRefCallback) == null ? void 0 : A.call(p, M, s, a);
      }
    ), S = Fe(r, _), C = bt(), N = w.useRef("touch");
    function E(M) {
      f.hasConsumerStoppedPropagationRef.current = M.isPropagationStopped(), f.onUserSelect(s), f.onOpenChange(!1);
    }
    return Xe(E, "handleSelect"), /* @__PURE__ */ v.jsx(
      OO,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: m,
        onItemTextChange: w.useCallback((M) => {
          g((A) => A || ((M == null ? void 0 : M.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ v.jsx(
          Xu.ItemSlot,
          {
            scope: i,
            value: s,
            disabled: a,
            textValue: h,
            children: /* @__PURE__ */ v.jsx(
              He.div,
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
                onFocus: Ne(u.onFocus, () => b(!0)),
                onBlur: Ne(u.onBlur, () => b(!1)),
                onClick: Ne(u.onClick, (M) => {
                  a || N.current !== "mouse" && E(M);
                }),
                onPointerUp: Ne(u.onPointerUp, (M) => {
                  a || N.current === "mouse" && E(M);
                }),
                onPointerDown: Ne(u.onPointerDown, (M) => {
                  N.current = M.pointerType;
                }),
                onPointerMove: Ne(u.onPointerMove, (M) => {
                  var A;
                  N.current = M.pointerType, a ? (A = p.onItemLeave) == null || A.call(p) : N.current === "mouse" && M.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Ne(u.onPointerLeave, (M) => {
                  var A;
                  M.currentTarget === document.activeElement && ((A = p.onItemLeave) == null || A.call(p));
                }),
                onKeyDown: Ne(u.onKeyDown, (M) => {
                  var R;
                  a || M.target !== M.currentTarget || ((R = p.searchRef) == null ? void 0 : R.current) !== "" && M.key === " " || (hO.includes(M.key) && E(M), M.key === " " && M.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Ic = "SelectItemText", $O = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...c } = t, u = wo(Ic, i), f = Ku(Ic, i), p = F_(Ic, i), m = vO(Ic, i), [h, g] = w.useState(null), x = Mn(
      (E) => {
        var M;
        return (M = f.itemTextRefCallback) == null ? void 0 : M.call(f, E, p.value, p.disabled);
      }
    ), b = Fe(
      r,
      g,
      p.onItemTextChange,
      x
    ), _ = h == null ? void 0 : h.textContent, S = w.useMemo(
      () => /* @__PURE__ */ v.jsx("option", { value: p.value, disabled: p.disabled, children: _ }, p.value),
      [p.disabled, p.value, _]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: N } = m;
    return dt(() => (C(S), () => N(S)), [C, N, S]), /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx(He.span, { id: p.textId, ...c, ref: b }),
      p.isSelected && u.valueNode && !u.valueNodeHasChildren && !Ja(u.value) ? xs.createPortal(c.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), FO = "SelectItemIndicator", HO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return F_(FO, i).isSelected ? /* @__PURE__ */ v.jsx(He.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), VO = "SelectBubbleInput", BO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function({ __scopeSelect: t, ...r }, i) {
    const s = wo(VO, t), { value: a, onValueChange: c, required: u, disabled: f, name: p, autoComplete: m, form: h, userSelection: g } = s, { nativeOptions: x, nativeSelectKey: b } = s, _ = w.useRef(null), S = Fe(i, _), C = a ?? "", N = w.useRef(C), E = w.useRef(g), M = w.useRef(!1), A = Array.from(x).some(
      (R) => (R.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const R = _.current;
      if (!R) return;
      const z = window.HTMLSelectElement.prototype, B = Object.getOwnPropertyDescriptor(
        z,
        "value"
      ).set, K = g !== null && g !== E.current;
      E.current = g;
      const U = N.current !== C;
      N.current = C;
      const G = K && U;
      if (K && !U && g.value !== C && !g.hasConsumerStoppedPropagation && B) {
        M.current = !0;
        try {
          B.call(R, g.value), R.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          M.current = !1, B.call(R, C);
        }
        return;
      }
      const X = G && !g.hasConsumerStoppedPropagation;
      if (U && B) {
        const P = new Event("change", { bubbles: X });
        B.call(R, C), R.dispatchEvent(P);
      }
    }, [C, g]), /* @__PURE__ */ v.jsxs(
      He.select,
      {
        "aria-hidden": !0,
        required: u,
        tabIndex: -1,
        name: p,
        autoComplete: m,
        disabled: f,
        form: h,
        onChange: (R) => {
          M.current || c(R.target.value);
        },
        ...r,
        style: { ...O_, ...r.style },
        ref: S,
        defaultValue: C,
        children: [
          Ja(a) && !A ? /* @__PURE__ */ v.jsx("option", { value: "" }) : null,
          Array.from(x)
        ]
      },
      b
    );
  }, "SelectBubbleInput")
);
function H_(e) {
  return typeof e == "function";
}
Xe(H_, "isFunction");
function Ja(e) {
  return e === "" || e === void 0;
}
Xe(Ja, "shouldShowPlaceholder");
function Rm(e) {
  const t = Mn(e), r = w.useRef(""), i = w.useRef(0), s = w.useCallback(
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
Xe(Rm, "useTypeaheadSearch");
function jm(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((p) => p === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = V_(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((p) => p !== r));
  const f = c.find(
    (p) => p.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return f !== r ? f : void 0;
}
Xe(jm, "findNextItem");
function V_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Xe(V_, "wrapArray");
var WO = Object.defineProperty, po = (e, t) => WO(e, "name", { value: t, configurable: !0 }), Im = "Switch", [UO, o6] = /* @__PURE__ */ Nn(Im), [YO, Tm] = UO(Im);
function B_(e) {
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
  } = e, [g, x] = jr({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: Im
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
  return /* @__PURE__ */ v.jsx(YO, { scope: t, ...A, children: W_(h) ? h(A) : i });
}
po(B_, "SwitchProvider");
var GO = "SwitchTrigger", XO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ po(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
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
    } = Tm(GO, t), S = Fe(s, h), C = w.useRef(p);
    return w.useEffect(() => {
      const N = c ? a == null ? void 0 : a.ownerDocument.getElementById(c) : a == null ? void 0 : a.form;
      if (N instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ po(() => g(C.current), "reset");
        return N.addEventListener("reset", E), () => N.removeEventListener("reset", E);
      }
    }, [a, c, g]), /* @__PURE__ */ v.jsx(
      He.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": p,
        "aria-required": m,
        "data-state": Dm(p),
        "data-disabled": f ? "" : void 0,
        disabled: f,
        value: u,
        ...i,
        ref: S,
        onClick: Ne(r, (N) => {
          const E = N.isPropagationStopped();
          x({ requestedChecked: !p, hasConsumerStoppedPropagation: E }), g((M) => !M), _ && b && (E || N.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), KO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ po(function(t, r) {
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
    return /* @__PURE__ */ v.jsx(
      B_,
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
        internal_do_not_use_render: ({ isFormControl: x }) => /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx(
            XO,
            {
              ...g,
              ref: r,
              __scopeSwitch: i
            }
          ),
          x && /* @__PURE__ */ v.jsx(
            JO,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), qO = "SwitchThumb", QO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ po(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = Tm(qO, i);
    return /* @__PURE__ */ v.jsx(
      He.span,
      {
        "data-state": Dm(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), ZO = "SwitchBubbleInput", JO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ po(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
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
    } = Tm(ZO, t), S = Fe(s, _), C = xm(a), N = w.useRef(!1), E = w.useRef(u), M = w.useRef(c), A = w.useRef(null);
    w.useEffect(() => {
      const z = b;
      if (!z) return;
      const L = window.HTMLInputElement.prototype, K = Object.getOwnPropertyDescriptor(
        L,
        "checked"
      ).set;
      if (!K)
        return;
      const U = E.current !== u;
      E.current = u;
      const G = c !== null && c !== M.current;
      if (M.current = c, G)
        A.current = U ? null : c, U && K.call(z, u), z.dispatchEvent(
          new Event("click", { bubbles: !c.hasConsumerStoppedPropagation })
        );
      else if (U) {
        const X = A.current;
        A.current = null;
        const P = (X == null ? void 0 : X.requestedChecked) === u;
        N.current = !0, K.call(z, u), z.dispatchEvent(
          new Event("click", {
            bubbles: !(P && X.hasConsumerStoppedPropagation)
          })
        ), N.current = !1;
      }
    }, [b, u, c]);
    const R = w.useRef(u);
    return /* @__PURE__ */ v.jsx(
      He.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: f ?? R.current,
        required: p,
        disabled: m,
        name: h,
        value: g,
        form: x,
        ...i,
        tabIndex: -1,
        ref: S,
        onClick: Ne(r, (z) => {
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
function W_(e) {
  return typeof e == "function";
}
po(W_, "isFunction");
function Dm(e) {
  return e ? "checked" : "unchecked";
}
po(Dm, "getState");
var eL = Object.defineProperty, wt = (e, t) => eL(e, "name", { value: t, configurable: !0 }), [Am, i6] = /* @__PURE__ */ Nn("Tooltip", [
  xo
]), zm = xo(), tL = "TooltipProvider", nL = 700, yh = "tooltip.open", [rL, Om] = Am(tL), oL = /* @__PURE__ */ wt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = nL,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, c = w.useRef(!0), u = w.useRef(!1), f = w.useRef(0);
  return w.useEffect(() => {
    const p = f.current;
    return () => window.clearTimeout(p);
  }, []), /* @__PURE__ */ v.jsx(
    rL,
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
}, "TooltipProvider"), vh = "Tooltip", [iL, el] = Am(vh), sL = /* @__PURE__ */ wt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: c,
    delayDuration: u
  } = e, f = Om(vh, e.__scopeTooltip), p = zm(t), [m, h] = w.useState(null), [g, x] = w.useState(void 0), b = bt(), _ = w.useRef(0), S = c ?? f.disableHoverableContent, C = u ?? f.delayDuration, N = w.useRef(!1), [E, M] = jr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ wt((K) => {
      K ? (f.onOpen(), document.dispatchEvent(new CustomEvent(yh))) : f.onClose(), a == null || a(K);
    }, "onChange"),
    caller: vh
  }), A = w.useMemo(() => E ? N.current ? "delayed-open" : "instant-open" : "closed", [E]), R = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, N.current = !1, M(!0);
  }, [M]), z = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, M(!1);
  }, [M]), L = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      N.current = !0, M(!0), _.current = 0;
    }, C);
  }, [C, M]);
  w.useEffect(() => () => {
    _.current && (window.clearTimeout(_.current), _.current = 0);
  }, []);
  const B = g ?? b;
  return /* @__PURE__ */ v.jsx(Vu, { ...p, children: /* @__PURE__ */ v.jsx(
    iL,
    {
      scope: t,
      contentId: B,
      setContentId: x,
      open: E,
      stateAttribute: A,
      trigger: m,
      onTriggerChange: h,
      onTriggerEnter: w.useCallback(() => {
        f.isOpenDelayedRef.current ? L() : R();
      }, [f.isOpenDelayedRef, L, R]),
      onTriggerLeave: w.useCallback(() => {
        S ? z() : (window.clearTimeout(_.current), _.current = 0);
      }, [z, S]),
      onOpen: R,
      onClose: z,
      disableHoverableContent: S,
      children: r
    }
  ) });
}, "Tooltip"), vx = "TooltipTrigger", aL = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ wt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, c = el(vx, i), u = Om(vx, i), f = zm(i), p = w.useRef(null), m = Fe(r, p, c.onTriggerChange), h = w.useRef(!1), g = w.useRef(!1), x = w.useCallback(() => h.current = !1, []);
    return w.useEffect(() => () => document.removeEventListener("pointerup", x), [x]), /* @__PURE__ */ v.jsx(Bu, { asChild: !0, ...f, children: /* @__PURE__ */ v.jsx(
      He.button,
      {
        "aria-describedby": c.open ? J_(s, c.contentId) : s,
        "data-state": c.stateAttribute,
        ...a,
        ref: m,
        onPointerMove: Ne(t.onPointerMove, (b) => {
          b.pointerType !== "touch" && !g.current && !u.isPointerInTransitRef.current && (c.onTriggerEnter(), g.current = !0);
        }),
        onPointerLeave: Ne(t.onPointerLeave, () => {
          c.onTriggerLeave(), g.current = !1;
        }),
        onPointerDown: Ne(t.onPointerDown, () => {
          c.open && c.onClose(), h.current = !0, document.addEventListener("pointerup", x, { once: !0 });
        }),
        onFocus: Ne(t.onFocus, () => {
          h.current || c.onOpen();
        }),
        onBlur: Ne(t.onBlur, c.onClose),
        onClick: Ne(t.onClick, c.onClose)
      }
    ) });
  }, "TooltipTrigger")
), U_ = "TooltipPortal", [lL, cL] = Am(U_, {
  forceMount: void 0
}), uL = /* @__PURE__ */ wt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = el(U_, t);
  return /* @__PURE__ */ v.jsx(lL, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(cr, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Xa, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), za = "TooltipContent", dL = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ wt(function(t, r) {
    const i = cL(za, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...c } = t, u = el(za, t.__scopeTooltip);
    return /* @__PURE__ */ v.jsx(cr, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ v.jsx(Y_, { side: a, ...c, ref: r }) : /* @__PURE__ */ v.jsx(fL, { side: a, ...c, ref: r }) });
  }, "TooltipContent")
), fL = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ wt(function(t, r) {
  const i = el(za, t.__scopeTooltip), s = Om(za, t.__scopeTooltip), a = w.useRef(null), c = Fe(r, a), [u, f] = w.useState(null), { trigger: p, onClose: m } = i, h = a.current, { onPointerInTransitChange: g } = s, x = w.useCallback(() => {
    f(null), g(!1);
  }, [g]), b = w.useCallback(
    (_, S) => {
      const C = _.currentTarget, N = { x: _.clientX, y: _.clientY }, E = G_(N, C.getBoundingClientRect()), M = X_(N, E), A = K_(S.getBoundingClientRect()), R = Q_([...M, ...A]);
      f(R), g(!0);
    },
    [g]
  );
  return w.useEffect(() => () => x(), [x]), w.useEffect(() => {
    if (p && h) {
      const _ = /* @__PURE__ */ wt((C) => b(C, h), "handleTriggerLeave"), S = /* @__PURE__ */ wt((C) => b(C, p), "handleContentLeave");
      return p.addEventListener("pointerleave", _), h.addEventListener("pointerleave", S), () => {
        p.removeEventListener("pointerleave", _), h.removeEventListener("pointerleave", S);
      };
    }
  }, [p, h, b, x]), w.useEffect(() => {
    if (u) {
      const _ = /* @__PURE__ */ wt((S) => {
        const C = S.target, N = { x: S.clientX, y: S.clientY }, E = (p == null ? void 0 : p.contains(C)) || (h == null ? void 0 : h.contains(C)), M = !q_(N, u);
        E ? x() : M && (x(), m());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", _), () => document.removeEventListener("pointermove", _);
    }
  }, [p, h, u, m, x]), /* @__PURE__ */ v.jsx(Y_, { ...t, ref: c });
}, "TooltipContentHoverable")), pL = /* @__PURE__ */ o2("TooltipContent"), Y_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ wt(function(t, r) {
    const {
      __scopeTooltip: i,
      children: s,
      "aria-label": a,
      id: c,
      onEscapeKeyDown: u,
      onPointerDownOutside: f,
      ...p
    } = t, m = el(za, i), h = zm(i), { onClose: g } = m, [x, b] = w.useState(null), _ = Fe(r, b);
    Iu(x), w.useEffect(() => (document.addEventListener(yh, g), () => document.removeEventListener(yh, g)), [g]), w.useEffect(() => {
      if (m.trigger) {
        const C = /* @__PURE__ */ wt((N) => {
          N.target instanceof Node && N.target.contains(m.trigger) && g();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [m.trigger, g]);
    const { setContentId: S } = m;
    return dt(() => (S(c), () => {
      S(void 0);
    }), [c, S]), /* @__PURE__ */ v.jsx(
      Ga,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: f,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: g,
        children: /* @__PURE__ */ v.jsxs(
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
              /* @__PURE__ */ v.jsx(pL, { children: s }),
              a ? /* @__PURE__ */ v.jsx(uO, { id: m.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function G_(e, t) {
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
wt(G_, "getExitSideFromRect");
function X_(e, t, r = 5) {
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
wt(X_, "getPaddedExitPoints");
function K_(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
wt(K_, "getPointsFromRect");
function q_(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], f = t[c], p = u.x, m = u.y, h = f.x, g = f.y;
    m > i != g > i && r < (h - p) * (i - m) / (g - m) + p && (s = !s);
  }
  return s;
}
wt(q_, "isPointInPolygon");
function Q_(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), Z_(t);
}
wt(Q_, "getHull");
function Z_(e) {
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
wt(Z_, "getHullPresorted");
function J_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
wt(J_, "concatAriaDescribedby");
const xx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, wx = Pk, hL = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return wx(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, c = Object.keys(s).map((p) => {
    const m = r == null ? void 0 : r[p], h = a == null ? void 0 : a[p];
    if (m === null) return null;
    const g = xx(m) || xx(h);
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
  return wx(e, c, f, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var bx = 1, mL = 0.9, gL = 0.8, yL = 0.17, Mp = 0.1, Np = 0.999, vL = 0.9999, xL = 0.99, wL = /[\\\/_+.#"@\[\(\{&]/, bL = /[\\\/_+.#"@\[\(\{&]/g, kL = /[\s-]/, eS = /[\s-]/g;
function xh(e, t, r, i, s, a, c) {
  if (a === t.length) return s === e.length ? bx : xL;
  var u = `${s},${a}`;
  if (c[u] !== void 0) return c[u];
  for (var f = i.charAt(a), p = r.indexOf(f, s), m = 0, h, g, x, b; p >= 0; ) h = xh(e, t, r, i, p + 1, a + 1, c), h > m && (p === s ? h *= bx : wL.test(e.charAt(p - 1)) ? (h *= gL, x = e.slice(s, p - 1).match(bL), x && s > 0 && (h *= Math.pow(Np, x.length))) : kL.test(e.charAt(p - 1)) ? (h *= mL, b = e.slice(s, p - 1).match(eS), b && s > 0 && (h *= Math.pow(Np, b.length))) : (h *= yL, s > 0 && (h *= Math.pow(Np, p - s))), e.charAt(p) !== t.charAt(a) && (h *= vL)), (h < Mp && r.charAt(p - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(p - 1) !== i.charAt(a)) && (g = xh(e, t, r, i, p + 1, a + 2, c), g * Mp > h && (h = g * Mp)), h > m && (m = h), p = r.indexOf(f, p + 1);
  return c[u] = m, m;
}
function kx(e) {
  return e.toLowerCase().replace(eS, " ");
}
function _L(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, xh(e, t, kx(e), kx(t), 0, 0, {});
}
var fa = '[cmdk-group=""]', Pp = '[cmdk-group-items=""]', SL = '[cmdk-group-heading=""]', tS = '[cmdk-item=""]', _x = `${tS}:not([aria-disabled="true"])`, wh = "cmdk-item-select", Qi = "data-value", CL = (e, t, r) => _L(e, t, r), nS = w.createContext(void 0), tl = () => w.useContext(nS), rS = w.createContext(void 0), Lm = () => w.useContext(rS), oS = w.createContext(void 0), iS = w.forwardRef((e, t) => {
  let r = Zi(() => {
    var O, J;
    return { search: "", value: (J = (O = e.value) != null ? O : e.defaultValue) != null ? J : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = Zi(() => /* @__PURE__ */ new Set()), s = Zi(() => /* @__PURE__ */ new Map()), a = Zi(() => /* @__PURE__ */ new Map()), c = Zi(() => /* @__PURE__ */ new Set()), u = sS(e), { label: f, children: p, value: m, onValueChange: h, filter: g, shouldFilter: x, loop: b, disablePointerSelection: _ = !1, vimBindings: S = !0, ...C } = e, N = bt(), E = bt(), M = bt(), A = w.useRef(null), R = zL();
  ai(() => {
    if (m !== void 0) {
      let O = m.trim();
      r.current.value = O, z.emit();
    }
  }, [m]), ai(() => {
    R(6, X);
  }, []);
  let z = w.useMemo(() => ({ subscribe: (O) => (c.current.add(O), () => c.current.delete(O)), snapshot: () => r.current, setState: (O, J, oe) => {
    var ee, Z, se, Q;
    if (!Object.is(r.current[O], J)) {
      if (r.current[O] = J, O === "search") G(), K(), R(1, U);
      else if (O === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let re = document.getElementById(M);
          re ? re.focus() : (ee = document.getElementById(N)) == null || ee.focus();
        }
        if (R(7, () => {
          var re;
          r.current.selectedItemId = (re = P()) == null ? void 0 : re.id, z.emit();
        }), oe || R(5, X), ((Z = u.current) == null ? void 0 : Z.value) !== void 0) {
          let re = J ?? "";
          (Q = (se = u.current).onValueChange) == null || Q.call(se, re);
          return;
        }
      }
      z.emit();
    }
  }, emit: () => {
    c.current.forEach((O) => O());
  } }), []), L = w.useMemo(() => ({ value: (O, J, oe) => {
    var ee;
    J !== ((ee = a.current.get(O)) == null ? void 0 : ee.value) && (a.current.set(O, { value: J, keywords: oe }), r.current.filtered.items.set(O, B(J, oe)), R(2, () => {
      K(), z.emit();
    }));
  }, item: (O, J) => (i.current.add(O), J && (s.current.has(J) ? s.current.get(J).add(O) : s.current.set(J, /* @__PURE__ */ new Set([O]))), R(3, () => {
    G(), K(), r.current.value || U(), z.emit();
  }), () => {
    a.current.delete(O), i.current.delete(O), r.current.filtered.items.delete(O);
    let oe = P();
    R(4, () => {
      G(), (oe == null ? void 0 : oe.getAttribute("id")) === O && U(), z.emit();
    });
  }), group: (O) => (s.current.has(O) || s.current.set(O, /* @__PURE__ */ new Set()), () => {
    a.current.delete(O), s.current.delete(O);
  }), filter: () => u.current.shouldFilter, label: f || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: N, inputId: M, labelId: E, listInnerRef: A }), []);
  function B(O, J) {
    var oe, ee;
    let Z = (ee = (oe = u.current) == null ? void 0 : oe.filter) != null ? ee : CL;
    return O ? Z(O, r.current.search, J) : 0;
  }
  function K() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let O = r.current.filtered.items, J = [];
    r.current.filtered.groups.forEach((ee) => {
      let Z = s.current.get(ee), se = 0;
      Z.forEach((Q) => {
        let re = O.get(Q);
        se = Math.max(re, se);
      }), J.push([ee, se]);
    });
    let oe = A.current;
    V().sort((ee, Z) => {
      var se, Q;
      let re = ee.getAttribute("id"), ae = Z.getAttribute("id");
      return ((se = O.get(ae)) != null ? se : 0) - ((Q = O.get(re)) != null ? Q : 0);
    }).forEach((ee) => {
      let Z = ee.closest(Pp);
      Z ? Z.appendChild(ee.parentElement === Z ? ee : ee.closest(`${Pp} > *`)) : oe.appendChild(ee.parentElement === oe ? ee : ee.closest(`${Pp} > *`));
    }), J.sort((ee, Z) => Z[1] - ee[1]).forEach((ee) => {
      var Z;
      let se = (Z = A.current) == null ? void 0 : Z.querySelector(`${fa}[${Qi}="${encodeURIComponent(ee[0])}"]`);
      se == null || se.parentElement.appendChild(se);
    });
  }
  function U() {
    let O = V().find((oe) => oe.getAttribute("aria-disabled") !== "true"), J = O == null ? void 0 : O.getAttribute(Qi);
    z.setState("value", J || void 0);
  }
  function G() {
    var O, J, oe, ee;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let Z = 0;
    for (let se of i.current) {
      let Q = (J = (O = a.current.get(se)) == null ? void 0 : O.value) != null ? J : "", re = (ee = (oe = a.current.get(se)) == null ? void 0 : oe.keywords) != null ? ee : [], ae = B(Q, re);
      r.current.filtered.items.set(se, ae), ae > 0 && Z++;
    }
    for (let [se, Q] of s.current) for (let re of Q) if (r.current.filtered.items.get(re) > 0) {
      r.current.filtered.groups.add(se);
      break;
    }
    r.current.filtered.count = Z;
  }
  function X() {
    var O, J, oe;
    let ee = P();
    ee && (((O = ee.parentElement) == null ? void 0 : O.firstChild) === ee && ((oe = (J = ee.closest(fa)) == null ? void 0 : J.querySelector(SL)) == null || oe.scrollIntoView({ block: "nearest" })), ee.scrollIntoView({ block: "nearest" }));
  }
  function P() {
    var O;
    return (O = A.current) == null ? void 0 : O.querySelector(`${tS}[aria-selected="true"]`);
  }
  function V() {
    var O;
    return Array.from(((O = A.current) == null ? void 0 : O.querySelectorAll(_x)) || []);
  }
  function $(O) {
    let J = V()[O];
    J && z.setState("value", J.getAttribute(Qi));
  }
  function H(O) {
    var J;
    let oe = P(), ee = V(), Z = ee.findIndex((Q) => Q === oe), se = ee[Z + O];
    (J = u.current) != null && J.loop && (se = Z + O < 0 ? ee[ee.length - 1] : Z + O === ee.length ? ee[0] : ee[Z + O]), se && z.setState("value", se.getAttribute(Qi));
  }
  function I(O) {
    let J = P(), oe = J == null ? void 0 : J.closest(fa), ee;
    for (; oe && !ee; ) oe = O > 0 ? DL(oe, fa) : AL(oe, fa), ee = oe == null ? void 0 : oe.querySelector(_x);
    ee ? z.setState("value", ee.getAttribute(Qi)) : H(O);
  }
  let F = () => $(V().length - 1), D = (O) => {
    O.preventDefault(), O.metaKey ? F() : O.altKey ? I(1) : H(1);
  }, T = (O) => {
    O.preventDefault(), O.metaKey ? $(0) : O.altKey ? I(-1) : H(-1);
  };
  return w.createElement(He.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (O) => {
    var J;
    (J = C.onKeyDown) == null || J.call(C, O);
    let oe = O.nativeEvent.isComposing || O.keyCode === 229;
    if (!(O.defaultPrevented || oe)) switch (O.key) {
      case "n":
      case "j": {
        S && O.ctrlKey && D(O);
        break;
      }
      case "ArrowDown": {
        D(O);
        break;
      }
      case "p":
      case "k": {
        S && O.ctrlKey && T(O);
        break;
      }
      case "ArrowUp": {
        T(O);
        break;
      }
      case "Home": {
        O.preventDefault(), $(0);
        break;
      }
      case "End": {
        O.preventDefault(), F();
        break;
      }
      case "Enter": {
        O.preventDefault();
        let ee = P();
        if (ee) {
          let Z = new Event(wh);
          ee.dispatchEvent(Z);
        }
      }
    }
  } }, w.createElement("label", { "cmdk-label": "", htmlFor: L.inputId, id: L.labelId, style: LL }, f), qu(e, (O) => w.createElement(rS.Provider, { value: z }, w.createElement(nS.Provider, { value: L }, O))));
}), EL = w.forwardRef((e, t) => {
  var r, i;
  let s = bt(), a = w.useRef(null), c = w.useContext(oS), u = tl(), f = sS(e), p = (i = (r = f.current) == null ? void 0 : r.forceMount) != null ? i : c == null ? void 0 : c.forceMount;
  ai(() => {
    if (!p) return u.item(s, c == null ? void 0 : c.id);
  }, [p]);
  let m = aS(s, a, [e.value, e.children, a], e.keywords), h = Lm(), g = ho((R) => R.value && R.value === m.current), x = ho((R) => p || u.filter() === !1 ? !0 : R.search ? R.filtered.items.get(s) > 0 : !0);
  w.useEffect(() => {
    let R = a.current;
    if (!(!R || e.disabled)) return R.addEventListener(wh, b), () => R.removeEventListener(wh, b);
  }, [x, e.onSelect, e.disabled]);
  function b() {
    var R, z;
    _(), (z = (R = f.current).onSelect) == null || z.call(R, m.current);
  }
  function _() {
    h.setState("value", m.current, !0);
  }
  if (!x) return null;
  let { disabled: S, value: C, onSelect: N, forceMount: E, keywords: M, ...A } = e;
  return w.createElement(He.div, { ref: ri(a, t), ...A, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!S, "aria-selected": !!g, "data-disabled": !!S, "data-selected": !!g, onPointerMove: S || u.getDisablePointerSelection() ? void 0 : _, onClick: S ? void 0 : b }, e.children);
}), ML = w.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, c = bt(), u = w.useRef(null), f = w.useRef(null), p = bt(), m = tl(), h = ho((x) => s || m.filter() === !1 ? !0 : x.search ? x.filtered.groups.has(c) : !0);
  ai(() => m.group(c), []), aS(c, u, [e.value, e.heading, f]);
  let g = w.useMemo(() => ({ id: c, forceMount: s }), [s]);
  return w.createElement(He.div, { ref: ri(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: h ? void 0 : !0 }, r && w.createElement("div", { ref: f, "cmdk-group-heading": "", "aria-hidden": !0, id: p }, r), qu(e, (x) => w.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? p : void 0 }, w.createElement(oS.Provider, { value: g }, x))));
}), NL = w.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = w.useRef(null), a = ho((c) => !c.search);
  return !r && !a ? null : w.createElement(He.div, { ref: ri(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), PL = w.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = Lm(), c = ho((p) => p.search), u = ho((p) => p.selectedItemId), f = tl();
  return w.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), w.createElement(He.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": f.listId, "aria-labelledby": f.labelId, "aria-activedescendant": u, id: f.inputId, type: "text", value: s ? e.value : c, onChange: (p) => {
    s || a.setState("search", p.target.value), r == null || r(p.target.value);
  } });
}), RL = w.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = w.useRef(null), c = w.useRef(null), u = ho((p) => p.selectedItemId), f = tl();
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
  }, []), w.createElement(He.div, { ref: ri(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: f.listId }, qu(e, (p) => w.createElement("div", { ref: ri(c, f.listInnerRef), "cmdk-list-sizer": "" }, p)));
}), jL = w.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: c, ...u } = e;
  return w.createElement(A2, { open: r, onOpenChange: i }, w.createElement(L2, { container: c }, w.createElement($2, { "cmdk-overlay": "", className: s }), w.createElement(F2, { "aria-label": e.label, "cmdk-dialog": "", className: a }, w.createElement(iS, { ref: t, ...u }))));
}), IL = w.forwardRef((e, t) => ho((r) => r.filtered.count === 0) ? w.createElement(He.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), TL = w.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return w.createElement(He.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, qu(e, (c) => w.createElement("div", { "aria-hidden": !0 }, c)));
}), Cs = Object.assign(iS, { List: RL, Item: EL, Input: PL, Group: ML, Separator: NL, Dialog: jL, Empty: IL, Loading: TL });
function DL(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function AL(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function sS(e) {
  let t = w.useRef(e);
  return ai(() => {
    t.current = e;
  }), t;
}
var ai = typeof window > "u" ? w.useEffect : w.useLayoutEffect;
function Zi(e) {
  let t = w.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function ho(e) {
  let t = Lm(), r = () => e(t.snapshot());
  return w.useSyncExternalStore(t.subscribe, r, r);
}
function aS(e, t, r, i = []) {
  let s = w.useRef(), a = tl();
  return ai(() => {
    var c;
    let u = (() => {
      var p;
      for (let m of r) {
        if (typeof m == "string") return m.trim();
        if (typeof m == "object" && "current" in m) return m.current ? (p = m.current.textContent) == null ? void 0 : p.trim() : s.current;
      }
    })(), f = i.map((p) => p.trim());
    a.value(e, u, f), (c = t.current) == null || c.setAttribute(Qi, u), s.current = u;
  }), s;
}
var zL = () => {
  let [e, t] = w.useState(), r = Zi(() => /* @__PURE__ */ new Map());
  return ai(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function OL(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function qu({ asChild: e, children: t }, r) {
  return e && w.isValidElement(t) ? w.cloneElement(OL(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var LL = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const $L = hL(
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
), Ue = w.forwardRef(({ className: e, variant: t, size: r, asChild: i, ...s }, a) => {
  const c = i ? wT : "button";
  return /* @__PURE__ */ v.jsx(c, { ref: a, type: "button", className: Be($L({ variant: t, size: r }), e), ...s });
}), $m = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", Vt = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ v.jsx("input", { ref: r, className: Be($m, "h-9", e), ...t })
), lS = w.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ v.jsx("textarea", { ref: r, className: Be($m, "min-h-16 py-2", e), ...t })
);
function _r({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = w.useState(null);
  return /* @__PURE__ */ v.jsx(
    Vt,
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
function Yt({ label: e, help: t, children: r }) {
  return /* @__PURE__ */ v.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ v.jsx("span", { className: "text-xs font-medium", children: e }),
    r,
    t && /* @__PURE__ */ v.jsx("span", { className: "text-xs text-muted-foreground", children: t })
  ] });
}
function bh({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(
    "span",
    {
      className: Be(
        "inline-flex items-center gap-1 rounded-sm border bg-secondary px-1.5 py-0.5 text-xs font-medium text-secondary-foreground",
        e
      ),
      ...t
    }
  );
}
function FL(e) {
  return /* @__PURE__ */ v.jsx(
    KO,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ v.jsx(QO, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Fm = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Tc = "__none__";
function as({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ v.jsxs(xO, { value: e || Tc, onValueChange: (a) => t(a === Tc ? "" : a), children: [
    /* @__PURE__ */ v.jsxs(
      bO,
      {
        className: Be($m, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ v.jsx(_O, { placeholder: s }),
          /* @__PURE__ */ v.jsx(BE, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ v.jsx(MO, { children: /* @__PURE__ */ v.jsx(
      NO,
      {
        position: "popper",
        sideOffset: 4,
        className: Be(Fm, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ v.jsx(AO, { className: "p-1", children: r.map((a) => /* @__PURE__ */ v.jsxs(
          LO,
          {
            value: a.value || Tc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ v.jsx($O, { children: a.label }),
              /* @__PURE__ */ v.jsx(HO, { className: "absolute right-2", children: /* @__PURE__ */ v.jsx(ew, { className: "size-4" }) })
            ]
          },
          a.value || Tc
        )) })
      }
    ) })
  ] });
}
const HL = qz, VL = Zz;
function BL({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(tO, { children: /* @__PURE__ */ v.jsx(
    nO,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Be(Fm, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function cS({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(Cs, { className: Be("flex flex-col overflow-hidden", e), ...t });
}
function uS(e) {
  return /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ v.jsx(Nh, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ v.jsx(
      Cs.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function dS({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(Cs.List, { className: Be("max-h-72 overflow-y-auto p-1", e), ...t });
}
function fS(e) {
  return /* @__PURE__ */ v.jsx(Cs.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function WL(e) {
  return /* @__PURE__ */ v.jsx(
    Cs.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function kh({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(
    Cs.Item,
    {
      className: Be(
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
  return /* @__PURE__ */ v.jsx(A2, { open: e, onOpenChange: t, children: /* @__PURE__ */ v.jsxs(L2, { children: [
    /* @__PURE__ */ v.jsx($2, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ v.jsxs(
      F2,
      {
        "aria-describedby": void 0,
        className: Be(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          c
        ),
        children: [
          /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ v.jsx(ID, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ v.jsx(TD, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ v.jsxs(AD, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ v.jsx(mo, { className: "size-4" }),
            /* @__PURE__ */ v.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const UL = Hz, YL = Bz;
function GL(e) {
  return /* @__PURE__ */ v.jsx(Wz, { children: /* @__PURE__ */ v.jsx(Yz, { sideOffset: 4, align: "end", className: Be(Fm, "min-w-48 p-1"), ...e }) });
}
function pa({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(
    Gz,
    {
      className: Be(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const XL = oL;
function ys({ label: e, children: t }) {
  return /* @__PURE__ */ v.jsxs(sL, { children: [
    /* @__PURE__ */ v.jsx(aL, { asChild: !0, children: t }),
    /* @__PURE__ */ v.jsx(uL, { children: /* @__PURE__ */ v.jsx(
      dL,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const KL = {
  entity: Ch,
  entities: DE,
  entity_info: oM,
  number_constant: Gc,
  text_constant: ba,
  bool_constant: zM,
  clock: XE,
  current_value: Yw,
  add: ci,
  multiply: mo,
  subtract: uM,
  divide: QE,
  modulo: xM,
  power: NM,
  percentage: fM,
  function: MM,
  round: jM,
  clamp: PE,
  map_range: kM,
  agg_sum: e1,
  agg_mean: FE,
  agg_median: Mh,
  agg_min: CE,
  agg_max: ME,
  agg_spread: NE,
  agg_stdev: VE,
  count_true: aM,
  count_available: lM,
  integral: $E,
  window: HE,
  derivative: LM,
  low_pass: VM,
  delta: $M,
  counter: RM,
  on_time: AM,
  on_delay: _E,
  off_delay: DM,
  hysteresis: EE,
  latch: pM,
  sample_hold: OE,
  compare: YE,
  between: IE,
  and: SE,
  or: nM,
  xor: qE,
  not: RE,
  if: EM,
  lookup: PM,
  default: iM,
  is_available: GE,
  to_number: TE,
  to_bool: Xc,
  format: AE,
  text_transform: LE,
  text_contains: IM,
  jinja: KE,
  trigger_on: gM,
  trigger_off: mM,
  trigger_press: Dw,
  trigger_set: CM,
  call_service: Op,
  branch: tM,
  wait: rM,
  output: Pw
}, qL = {
  input: Ch,
  math: zE,
  stats: e1,
  time: mu,
  logic: SM,
  text: ba,
  event: Op,
  action: Op,
  output: Pw
};
function hu({ type: e, category: t, className: r }) {
  const i = KL[e] ?? qL[t] ?? Ch, s = nm[t];
  return /* @__PURE__ */ v.jsx(
    "span",
    {
      className: Be("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ v.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const QL = {
  light: sM,
  switch: Xc,
  input_boolean: Xc,
  binary_sensor: Mh,
  sensor: mu,
  number: Gc,
  input_number: Gc,
  climate: TM,
  fan: eM,
  lock: cM,
  person: Sy,
  device_tracker: Sy,
  select: zp,
  input_select: zp,
  text: ba,
  input_text: ba,
  notify: jE
}, Rp = 80, Sx = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function ZL(e, t, r) {
  const i = Sx(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = Sx(r(s));
    return i.every((c) => a.includes(c));
  }) : e;
}
const Zu = (e) => String(e.attributes.friendly_name ?? e.entity_id), pS = (e) => Ua(e.state, e.attributes.unit_of_measurement), hS = w.createContext(null);
function mS() {
  const e = w.useContext(hS);
  return (t, r) => {
    if (!e) return r ? pS(r) : "?";
    const i = e[t];
    return i ? Ua(i.state, i.unit ?? void 0) : "sans historique";
  };
}
function Hm({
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
  const [p, m] = w.useState(!1), [h, g] = w.useState(""), x = w.useMemo(() => p ? r() : [], [p]), b = w.useMemo(() => ZL(x, h, c), [x, h]), _ = f && h.trim() && !x.includes(h.trim()) ? h.trim() : null, S = (C) => {
    i(C), u || m(!1);
  };
  return /* @__PURE__ */ v.jsxs(
    HL,
    {
      open: p,
      onOpenChange: (C) => {
        m(C), g("");
      },
      children: [
        /* @__PURE__ */ v.jsx(VL, { asChild: !0, children: e }),
        /* @__PURE__ */ v.jsx(BL, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ v.jsxs(cS, { shouldFilter: !1, children: [
          /* @__PURE__ */ v.jsx(uS, { value: h, onValueChange: g, placeholder: t }),
          /* @__PURE__ */ v.jsxs(dS, { className: "nowheel", children: [
            /* @__PURE__ */ v.jsx(fS, { children: "Aucun résultat" }),
            _ && /* @__PURE__ */ v.jsxs(kh, { value: `custom:${_}`, onSelect: () => S(_), children: [
              "Utiliser « ",
              _,
              " »"
            ] }),
            b.slice(0, Rp).map((C) => /* @__PURE__ */ v.jsxs(kh, { value: C, onSelect: () => S(C), children: [
              a(C),
              /* @__PURE__ */ v.jsx(ew, { className: Be("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            b.length > Rp && /* @__PURE__ */ v.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              b.length - Rp,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function gS({ entityId: e }) {
  const t = En((i) => i.states[e]), r = QL[e.split(".")[0]] ?? mu;
  return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ v.jsx("span", { className: "truncate", children: t ? Zu(t) : e }),
      /* @__PURE__ */ v.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ v.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: pS(t) })
  ] });
}
function yS() {
  const e = En((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? Zu(e.states[t]) : ""}`
  };
}
const Vm = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function JL({ value: e, onChange: t }) {
  const r = En((a) => a.states[e]), i = yS(), s = mS();
  return /* @__PURE__ */ v.jsx(
    Hm,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (a) => a === e,
      render: (a) => /* @__PURE__ */ v.jsx(gS, { entityId: a }),
      trigger: /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", className: Vm, children: [
        e ? /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ v.jsx("span", { className: "max-w-full truncate", children: r ? Zu(r) : e }),
          /* @__PURE__ */ v.jsx("span", { className: Be("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${s(e, r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ v.jsx(Eh, { className: "opacity-50" })
      ] })
    }
  );
}
function e8({ value: e, onChange: t }) {
  const r = yS(), i = En((c) => c.states), s = mS(), a = (c) => t(e.includes(c) ? e.filter((u) => u !== c) : [...e, c]);
  return /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((c) => /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
      /* @__PURE__ */ v.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: c, children: i[c] ? Zu(i[c]) : c }),
      /* @__PURE__ */ v.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: s(c, i[c]) }),
      /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => a(c), children: /* @__PURE__ */ v.jsx(mo, {}) })
    ] }, c)),
    /* @__PURE__ */ v.jsx(
      Hm,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: a,
        isSelected: (c) => e.includes(c),
        render: (c) => /* @__PURE__ */ v.jsx(gS, { entityId: c }),
        trigger: /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", className: Vm, children: [
          /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ v.jsx(Eh, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function t8({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = En((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ v.jsx(
    as,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function n8({ value: e, onChange: t }) {
  const r = En((s) => s.services), i = (s) => {
    var u, f;
    const [a, c] = s.split(".");
    return ((f = (u = r[a]) == null ? void 0 : u[c]) == null ? void 0 : f.name) ?? "";
  };
  return /* @__PURE__ */ v.jsx(
    Hm,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((c) => `${s}.${c}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ v.jsx(hM, { className: "text-muted-foreground" }),
        /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ v.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ v.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", className: Vm, children: [
        /* @__PURE__ */ v.jsx("span", { className: Be("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ v.jsx(Eh, { className: "opacity-50" })
      ] })
    }
  );
}
const vS = w.createContext({ defs: {}, preview: null, duplicate: () => {
} }), xS = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function Ju({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ v.jsx(
    ja,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? Pe.Left : Pe.Right,
      className: Be(t === "exec" && "exec"),
      style: { background: Yk[t] }
    }
  );
}
const Dr = "nodrag h-7 px-2 text-xs";
function jp({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s,
  literal: a
}) {
  const c = !t && i && (a || e.default !== null && e.default !== void 0);
  return /* @__PURE__ */ v.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ v.jsx(Ju, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ v.jsx("span", { className: Be("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    c && (e.type === "number" ? /* @__PURE__ */ v.jsx(
      _r,
      {
        className: Be(Dr, "ml-auto w-24 text-right"),
        placeholder: a ? "valeur" : void 0,
        value: r,
        onChange: (u) => i(u ?? void 0)
      }
    ) : a && e.type === "bool" ? /* @__PURE__ */ v.jsx(
      as,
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
    ) : /* @__PURE__ */ v.jsx(
      Vt,
      {
        className: Be(Dr, "ml-auto w-28"),
        placeholder: a ? "valeur" : void 0,
        value: r ?? "",
        onChange: (u) => i(a ? u.target.value || void 0 : u.target.value)
      }
    ))
  ] });
}
function r8({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ v.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ v.jsx(
      "span",
      {
        className: Be(
          "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          t == null && "italic text-muted-foreground"
        ),
        title: Cn(t),
        children: Cn(t)
      }
    ),
    /* @__PURE__ */ v.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ v.jsx(Ju, { id: e.id, type: e.type, side: "out" })
  ] });
}
function wS(e) {
  const { setEdges: t } = ui();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function o8({ value: e, onCommit: t }) {
  const [r, i] = w.useState(e);
  return w.useEffect(() => i(e), [e]), /* @__PURE__ */ v.jsx(
    Vt,
    {
      className: Dr,
      value: r,
      onChange: (s) => i(s.target.value),
      onBlur: () => t(r.trim()),
      onKeyDown: (s) => s.key === "Enter" && s.currentTarget.blur()
    }
  );
}
function i8({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = wS(e);
  return /* @__PURE__ */ v.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((c, u) => /* @__PURE__ */ v.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ v.jsx(Ju, { id: `attr:${c}`, type: "any", side: "in" }),
      /* @__PURE__ */ v.jsx(
        o8,
        {
          value: c,
          onCommit: (f) => {
            !f || f === c || s.includes(f) || (a(`attr:${c}`, `attr:${f}`), r("attributes", s.map((p, m) => m === u ? f : p)));
          }
        }
      ),
      i.has(`attr:${c}`) && /* @__PURE__ */ v.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ v.jsx(
        Ue,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            a(`attr:${c}`, null), r("attributes", s.filter((f, p) => p !== u));
          },
          children: /* @__PURE__ */ v.jsx(mo, {})
        }
      )
    ] }, `${u}-${c}`)),
    /* @__PURE__ */ v.jsxs(
      Ue,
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
          /* @__PURE__ */ v.jsx(ci, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function s8({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, c) => t(r.id, i.map((u, f) => f === a ? { ...u, ...c } : u));
  return /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, c) => /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ v.jsx(Vt, { className: Dr, placeholder: "Si égal à", value: a.key, onChange: (u) => s(c, { key: u.target.value }) }),
      /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ v.jsx(Vt, { className: Dr, placeholder: "Alors", value: a.value, onChange: (u) => s(c, { value: u.target.value }) }),
      /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, f) => f !== c)), children: /* @__PURE__ */ v.jsx(mo, {}) })
    ] }, c)),
    /* @__PURE__ */ v.jsxs(Ue, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ v.jsx(ci, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function a8({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", c = En((m) => {
    var x, b;
    const [h, g] = a.split(".");
    return (b = (x = m.services[h]) == null ? void 0 : x[g]) == null ? void 0 : b.fields;
  }), u = wS(e), f = `fields-${e}`, p = (m, h) => r("data", s.map((g, x) => x === m ? { ...g, ...h } : g));
  return /* @__PURE__ */ v.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ v.jsx("datalist", { id: f, children: Object.keys(c ?? {}).map((m) => /* @__PURE__ */ v.jsx("option", { value: m }, m)) }),
    s.map((m, h) => /* @__PURE__ */ v.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      m.key && /* @__PURE__ */ v.jsx(Ju, { id: `data:${m.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ v.jsx(
        Vt,
        {
          className: Dr,
          list: f,
          placeholder: "champ",
          value: m.key,
          onChange: (g) => {
            const x = g.target.value;
            m.key && u(`data:${m.key}`, x ? `data:${x}` : null), p(h, { key: x });
          }
        }
      ),
      i.has(`data:${m.key}`) ? /* @__PURE__ */ v.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ v.jsx(Vt, { className: Dr, placeholder: "valeur", value: m.value, onChange: (g) => p(h, { value: g.target.value }) }),
      /* @__PURE__ */ v.jsx(
        Ue,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${m.key}`, null), r("data", s.filter((g, x) => x !== h));
          },
          children: /* @__PURE__ */ v.jsx(mo, {})
        }
      )
    ] }, h)),
    /* @__PURE__ */ v.jsxs(Ue, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ v.jsx(ci, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function l8(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (c) => i(t.id, c);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ v.jsx(
        JL,
        {
          value: s ?? "",
          onChange: (c) => {
            a(c), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ v.jsx(e8, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ v.jsx(t8, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ v.jsx(n8, { value: s ?? "", onChange: a });
    case "select":
      return /* @__PURE__ */ v.jsx(as, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ v.jsx(_r, { className: Dr, value: s, onChange: a });
    case "boolean":
      return /* @__PURE__ */ v.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ v.jsx(FL, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ v.jsx(
        lS,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (c) => a(c.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ v.jsx(s8, { ...e });
    case "ports":
      return /* @__PURE__ */ v.jsx(i8, { ...e });
    case "service_data":
      return /* @__PURE__ */ v.jsx(a8, { ...e });
    default:
      return /* @__PURE__ */ v.jsx(Vt, { className: Dr, value: s ?? "", onChange: (c) => a(c.target.value) });
  }
}
const c8 = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function u8({ id: e, data: t, selected: r }) {
  var K, U, G, X;
  const { defs: i, preview: s, duplicate: a, unit: c } = w.useContext(vS), { updateNodeData: u, deleteElements: f } = ui(), p = NI(), m = $e(
    (P) => P.edges.filter((V) => V.target === e).map((V) => V.targetHandle).sort().join(`
`)
  ), h = new Set(m ? m.split(`
`) : []), g = i[t.type], x = g ? { ...xS(g), ...t.config } : t.config, b = Object.keys(x).filter((P) => x[P] !== void 0 && x[P] !== ""), _ = [...h, ...b].map((P) => {
    var V;
    return (V = /^in(\d+)$/.exec(P)) == null ? void 0 : V[1];
  }).filter(Boolean).map(Number), S = g != null && g.variadic ? Math.max(2, (_.length ? Math.max(..._) + 1 : 0) + 1) : 0, C = `${S}|${JSON.stringify(x.attributes)}|${JSON.stringify((U = (K = x.data) == null ? void 0 : K.map) == null ? void 0 : U.call(K, (P) => P.key))}`, N = w.useRef(C);
  if (w.useEffect(() => {
    N.current !== C && (N.current = C, p(e));
  }, [C]), !g)
    return /* @__PURE__ */ v.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const E = (P, V) => u(e, ($) => ({ config: { ...$.data.config, [P]: V } })), M = nm[g.category], A = (s == null ? void 0 : s.errors[e]) ?? ((G = s == null ? void 0 : s.runtime_errors) == null ? void 0 : G[e]), R = s == null ? void 0 : s.outputs[e], z = g.inputs.filter((P) => P.kind === "exec"), L = g.inputs.filter((P) => P.kind === "value"), B = t.type === "output" && ((X = s == null ? void 0 : s.result) != null && X.has_value) ? s.result : null;
  return /* @__PURE__ */ v.jsxs(
    "div",
    {
      className: Be(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        A && "border-destructive",
        t.type === "output" && "w-72"
      ),
      children: [
        /* @__PURE__ */ v.jsxs("div", { className: "group flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${M}14` }, children: [
          /* @__PURE__ */ v.jsx(hu, { type: g.type, category: g.category }),
          /* @__PURE__ */ v.jsx(ys, { label: g.description, children: /* @__PURE__ */ v.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: g.label }) }),
          A && /* @__PURE__ */ v.jsx(ys, { label: A, children: /* @__PURE__ */ v.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ v.jsx(y1, { className: "size-4" }) }) }),
          /* @__PURE__ */ v.jsxs("span", { className: Be("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            t.type !== "output" && /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ v.jsx(dw, {}) }),
            /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => f({ nodes: [{ id: e }] }), children: /* @__PURE__ */ v.jsx(mo, {}) })
          ] })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          z.map((P) => /* @__PURE__ */ v.jsx(jp, { port: P, connected: !0, label: P.label || "Exécuter", value: null }, P.id)),
          L.map((P) => /* @__PURE__ */ v.jsx(
            jp,
            {
              port: P,
              connected: h.has(P.id),
              label: P.label,
              value: x[P.id],
              onChange: (V) => E(P.id, V)
            },
            P.id
          )),
          Array.from({ length: S }, (P, V) => /* @__PURE__ */ v.jsx(
            jp,
            {
              port: { id: `in${V}`, type: g.variadic, default: null, optional: !h.has(`in${V}`) },
              connected: h.has(`in${V}`),
              label: c8(V),
              literal: !0,
              value: x[`in${V}`],
              onChange: ($) => E(`in${V}`, $)
            },
            `in${V}`
          )),
          g.params.length > 0 && /* @__PURE__ */ v.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: g.params.map((P) => /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ v.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: P.label }),
            /* @__PURE__ */ v.jsx(l8, { nodeId: e, param: P, config: x, set: E, connected: h }),
            P.help && /* @__PURE__ */ v.jsx("span", { className: "text-[11px] text-muted-foreground", children: P.help })
          ] }, P.id)) }),
          g.outputs.length > 0 && t.type !== "output" && /* @__PURE__ */ v.jsx("div", { className: Be("flex flex-col gap-1", (g.params.length > 0 || L.length > 0 || S > 0) && "mt-1 border-t pt-2"), children: g.outputs.map((P) => /* @__PURE__ */ v.jsx(r8, { port: P, value: R == null ? void 0 : R[P.id], hasPreview: !!R }, P.id)) }),
          B && /* @__PURE__ */ v.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ v.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ v.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: Cn(B.value), children: B.available === !1 ? "indisponible" : Kk(B.value, c) }),
            rm(c) && B.available !== !1 && typeof B.value == "number" && /* @__PURE__ */ v.jsxs("div", { className: "font-mono text-[11px] text-muted-foreground", children: [
              Cn(B.value),
              " ",
              c
            ] })
          ] }),
          A && /* @__PURE__ */ v.jsx("div", { className: "px-3 text-xs text-destructive", children: A })
        ] })
      ]
    }
  );
}
const d8 = w.memo(u8);
function f8(e) {
  return Object.fromEntries(
    e.nodes.map((t) => {
      const r = e.edges.filter((i) => i.target === t.id).map((i) => `${i.targetHandle}<${i.source}.${i.sourceHandle}`).sort();
      return [t.id, JSON.stringify([t.type, t.config, r])];
    })
  );
}
function p8(e, t, r) {
  var a;
  const i = Object.keys(r).filter((c) => r[c] !== t[c]), s = /* @__PURE__ */ new Set();
  for (; i.length; ) {
    const c = i.pop();
    s.has(c) || (s.add(c), e.edges.filter((u) => u.source === c).forEach((u) => i.push(u.target)), ((a = e.nodes.find((u) => u.id === c)) == null ? void 0 : a.type) === "output" && e.nodes.filter((u) => u.type === "current_value").forEach((u) => i.push(u.id)));
  }
  return [...s];
}
const ha = (e, t) => Object.fromEntries(Object.entries(e).filter(([r]) => !t(r)));
function Cx(e, t, r) {
  var g;
  if (t && (t.frames.length !== e.frames.length || t.frames.some((x, b) => Math.abs(x.t - e.frames[b].t) > 0.01)))
    return null;
  const i = new Set(r.nodes.map((x) => x.id)), s = new Set((t == null ? void 0 : t.nodes) ?? []), a = (g = r.nodes.find((x) => x.type === "output")) == null ? void 0 : g.id, c = (x) => !i.has(x) || s.has(x), u = !a || s.has(a), f = new Set(
    r.nodes.flatMap((x) => [x.config.entity_id, ...x.config.entity_ids ?? []]).filter(Boolean)
  ), p = e.frames.map((x, b) => {
    const _ = t == null ? void 0 : t.frames[b], S = ha(x.ranges, (N) => N === "result" ? u : c(N.slice(0, N.lastIndexOf(".")))), C = _ ? ha(_.ranges, (N) => N === "result" && !u) : {};
    return {
      t: x.t,
      outputs: { ...ha(x.outputs, c), ..._ == null ? void 0 : _.outputs },
      errors: { ...ha(x.errors, c), ..._ == null ? void 0 : _.errors },
      result: u ? a ? (_ == null ? void 0 : _.result) ?? null : null : x.result,
      ranges: { ...S, ...C },
      states: ha({ ...x.states, ..._ == null ? void 0 : _.states }, (N) => !f.has(N))
    };
  }), m = r.nodes.some((x) => x.type === "jinja"), h = [...e.warnings, ...(t == null ? void 0 : t.warnings) ?? []].filter(
    (x) => x.startsWith("Les templates") ? m : [...f].some((b) => x.endsWith(` ${b}`))
  );
  return { ...e, frames: p, warnings: [...new Set(h)] };
}
const Dc = "#3b82f6", vt = { left: 52, right: 14, top: 18, bottom: 24 }, Ip = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 43200, 86400, 172800], _h = (e) => e.toLocaleString("fr-FR", { maximumFractionDigits: 2 }), bS = (e, t) => rm(t) ? Xk(e, t) : t ? `${_h(e)} ${t}` : _h(e), ma = (e, t) => typeof e == "number" ? bS(e, t) : Cn(e);
function h8(e, t, r) {
  e === t && (e -= 1, t += 1), e >= 0 && e <= t - e && (e = 0);
  const i = (t - e) / r, s = 10 ** Math.floor(Math.log10(i)), a = s * ([1, 2, 2.5, 5, 10].find((f) => f * s >= i) ?? 10), c = Math.floor(e / a), u = Math.ceil(t / a);
  return Array.from({ length: u - c + 1 }, (f, p) => Number(((c + p) * a).toPrecision(12)));
}
function m8(e, t, r, i = 72) {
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
function g8() {
  const e = w.useRef(null), [t, r] = w.useState(0);
  return w.useLayoutEffect(() => {
    const i = e.current, s = new ResizeObserver(() => r(i.clientWidth));
    return s.observe(i), r(i.clientWidth), () => s.disconnect();
  }, []), [e, t];
}
function y8({
  points: e,
  index: t,
  onSeek: r,
  unit: i,
  label: s,
  formatTime: a
}) {
  var $, H;
  const [c, u] = g8(), [f, p] = w.useState(null), m = u < 500 ? 140 : 190, h = Math.max(1, u - vt.left - vt.right), g = m - vt.top - vt.bottom, x = vt.top + g, b = (($ = e[0]) == null ? void 0 : $.t) ?? 0, _ = ((H = e[e.length - 1]) == null ? void 0 : H.t) ?? 1, S = (I) => vt.left + (I - b) / Math.max(1, _ - b) * h, C = e.filter((I) => I.value !== null && I.value !== void 0), N = e.some((I) => I.range || typeof I.value == "number") && C.every((I) => typeof I.value == "number"), E = e.map(
    (I) => I.range ?? (typeof I.value == "number" ? [I.value, I.value, I.value] : null)
  ), M = E.filter((I) => I !== null), A = N && M.length ? h8(Math.min(...M.map((I) => I[1])), Math.max(...M.map((I) => I[2])), m < 160 ? 3 : 5) : [], R = A[0] ?? 0, z = A[A.length - 1] ?? 1, L = (I) => x - (I - R) / (z - R || 1) * g;
  let B = "", K = "";
  if (N) {
    let I = [];
    const F = () => {
      if (I.length) {
        const D = (T, O) => `${S(e[T].t).toFixed(1)},${L(E[T][O]).toFixed(1)}`;
        B += `M${I.map((T) => D(T, 0)).join("L")}`, K += `M${I.map((T) => D(T, 2)).join("L")}L${[...I].reverse().map((T) => D(T, 1)).join("L")}Z`;
      }
      I = [];
    };
    E.forEach((D, T) => D ? I.push(T) : F()), F();
  }
  const U = [];
  N || e.forEach((I, F) => {
    const D = U[U.length - 1];
    D && Cn(D.value) === Cn(I.value) ? D.to = F : U.push({ from: F, to: F, value: I.value });
  });
  const G = (I) => {
    const F = I.currentTarget.getBoundingClientRect(), D = b + (I.clientX - F.left - vt.left) / h * (_ - b);
    let T = 0;
    return e.forEach((O, J) => {
      Math.abs(O.t - D) < Math.abs(e[T].t - D) && (T = J);
    }), T;
  }, X = (I) => {
    const F = I.shiftKey ? 10 : 1, D = {
      ArrowLeft: t - F,
      ArrowRight: t + F,
      Home: 0,
      End: e.length - 1
    }[I.key];
    D !== void 0 && (I.preventDefault(), r(Math.max(0, Math.min(e.length - 1, D))));
  }, P = e[t], V = f === null ? null : e[f];
  return /* @__PURE__ */ v.jsxs("div", { ref: c, className: "relative w-full select-none", style: { height: m }, children: [
    u > 0 && e.length > 0 && /* @__PURE__ */ v.jsxs(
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
        "aria-valuetext": P && `${a(P.t)} : ${ma(P.value, i)}`,
        className: "cursor-crosshair touch-none rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onKeyDown: X,
        onPointerDown: (I) => {
          I.currentTarget.focus(), I.currentTarget.setPointerCapture(I.pointerId), r(G(I));
        },
        onPointerMove: (I) => {
          const F = G(I);
          p(F), I.buttons === 1 && r(F);
        },
        onPointerLeave: () => p(null),
        children: [
          i && /* @__PURE__ */ v.jsx("text", { x: vt.left - 8, y: 10, textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: i }),
          A.map((I) => /* @__PURE__ */ v.jsxs("g", { children: [
            /* @__PURE__ */ v.jsx("line", { x1: vt.left, x2: u - vt.right, y1: L(I), y2: L(I), stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ v.jsx("text", { x: vt.left - 8, y: L(I), dy: "0.32em", textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: _h(I) })
          ] }, I)),
          m8(b, _, h).map((I) => /* @__PURE__ */ v.jsxs("g", { children: [
            /* @__PURE__ */ v.jsx("line", { x1: S(I.t), x2: S(I.t), y1: vt.top, y2: x, stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ v.jsx(
              "text",
              {
                x: S(I.t),
                y: x + 16,
                textAnchor: "middle",
                className: I.day ? "fill-foreground text-[11px] font-semibold" : "fill-muted-foreground text-[11px]",
                children: I.label
              }
            )
          ] }, I.t)),
          /* @__PURE__ */ v.jsx("line", { x1: vt.left, x2: u - vt.right, y1: x, y2: x, stroke: "hsl(var(--muted-foreground) / 0.5)" }),
          N ? /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
            /* @__PURE__ */ v.jsx("path", { d: K, fill: Dc, opacity: 0.18 }),
            /* @__PURE__ */ v.jsx("path", { d: B, fill: "none", stroke: Dc, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })
          ] }) : U.map((I, F) => {
            if (I.value === null || I.value === void 0) return null;
            const D = S(e[I.from].t), T = S(e[Math.min(I.to + 1, e.length - 1)].t), O = Math.max(1, T - D - 2), J = I.value === !1;
            return /* @__PURE__ */ v.jsxs("g", { children: [
              /* @__PURE__ */ v.jsx(
                "rect",
                {
                  x: D,
                  y: vt.top + g * 0.2,
                  width: O,
                  height: g * 0.6,
                  rx: Math.min(4, O / 2),
                  fill: J ? "hsl(var(--muted-foreground))" : Dc,
                  opacity: J ? 0.25 : I.value === !0 || F % 2 === 0 ? 0.85 : 0.55
                }
              ),
              O > 48 && /* @__PURE__ */ v.jsx("text", { x: D + O / 2, y: vt.top + g / 2, dy: "0.32em", textAnchor: "middle", className: "fill-foreground text-[11px] font-medium", children: Cn(I.value).slice(0, Math.floor(O / 7)) })
            ] }, I.from);
          }),
          V && /* @__PURE__ */ v.jsx("line", { x1: S(V.t), x2: S(V.t), y1: vt.top, y2: x, stroke: "hsl(var(--muted-foreground))", strokeDasharray: "3 3" }),
          P && /* @__PURE__ */ v.jsxs("g", { children: [
            /* @__PURE__ */ v.jsx("line", { x1: S(P.t), x2: S(P.t), y1: vt.top - 4, y2: x, stroke: "hsl(var(--foreground))", strokeWidth: 1.5 }),
            /* @__PURE__ */ v.jsx("path", { d: `M${S(P.t) - 5},${vt.top - 10}h10l-5,7z`, fill: "hsl(var(--foreground))" })
          ] })
        ]
      }
    ),
    V && /* @__PURE__ */ v.jsxs(
      "div",
      {
        className: "pointer-events-none absolute top-1 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-lg",
        style: S(V.t) > u / 2 ? { right: u - S(V.t) + 10 } : { left: S(V.t) + 10 },
        children: [
          /* @__PURE__ */ v.jsx("div", { className: "text-muted-foreground", children: a(V.t) }),
          /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-1.5 font-semibold", children: [
            /* @__PURE__ */ v.jsx("span", { className: "size-2 rounded-full", style: { background: Dc } }),
            ma(V.value, i)
          ] }),
          V.range && V.range[1] !== V.range[2] && /* @__PURE__ */ v.jsxs("div", { className: "text-muted-foreground", children: [
            "min ",
            ma(V.range[1], i),
            " · moy. ",
            ma(V.range[0], i),
            " · max ",
            ma(V.range[2], i)
          ] })
        ]
      }
    )
  ] });
}
const v8 = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" }
], es = () => Date.now() / 1e3;
function x8(e, t) {
  const [r, i] = w.useState(null), [s, a] = w.useState(null), [c, u] = w.useState(0), [f, p] = w.useState(!1), [m, h] = w.useState(null), g = w.useRef(null);
  w.useEffect(() => {
    if (!r) return;
    let b = !1;
    const _ = setTimeout(async () => {
      const { id: S, platform: C, options: N, graph: E } = e(), M = f8(E), A = JSON.stringify(N), R = g.current, z = R && R.query === r && R.options === A ? R : null, L = z ? p8(E, z.nodes, M) : null, B = (G) => {
        g.current = { query: r, options: A, nodes: M, data: G }, a(G), h(null);
      }, K = (G, X) => Wo({
        type: "hanode/history",
        flow: { id: S ?? null, platform: C, options: N, graph: E },
        ...X,
        ...r.at ? { at: r.at } : {},
        ...G ? { only: G } : {}
      }), U = { start: r.end - r.hours * 3600, end: r.end };
      if (z && L && !L.length) {
        B(Cx(z.data, null, E)), p(!1);
        return;
      }
      p(!0);
      try {
        let G = null;
        if (z && L) {
          const X = await K(L, { start: z.data.start, end: z.data.end });
          G = Cx(z.data, X, E);
        }
        if (G ?? (G = await K(null, U)), b) return;
        B(G);
      } catch (G) {
        b || h(Uo(G));
      }
      b || p(!1);
    }, 200);
    return () => {
      b = !0, clearTimeout(_);
    };
  }, [r, t]);
  const x = w.useMemo(() => {
    const b = (s == null ? void 0 : s.frames) ?? [];
    let _ = 0;
    return b.forEach((S, C) => {
      Math.abs(S.t - c) < Math.abs(b[_].t - c) && (_ = C);
    }), _;
  }, [s, c]);
  return {
    active: r !== null,
    hours: (r == null ? void 0 : r.hours) ?? 24,
    data: s,
    index: x,
    frame: r ? (s == null ? void 0 : s.frames[x]) ?? null : null,
    cursor: c,
    loading: f,
    error: m,
    open() {
      const b = es();
      u(b), i({ hours: 24, end: b });
    },
    close() {
      g.current = null, i(null), a(null), h(null);
    },
    setRange(b) {
      const _ = es(), S = Math.max(_ - b * 3600, c);
      u(S), i({ hours: b, end: _, at: S });
    },
    seek(b) {
      const _ = s == null ? void 0 : s.frames[Math.max(0, Math.min(b, s.frames.length - 1))];
      _ && u(_.t);
    },
    goTo(b) {
      if (!r) return;
      const _ = Math.min(b, es()), C = _ >= r.end - r.hours * 3600 && _ <= r.end ? r.end : Math.min(es(), _ + r.hours * 1800);
      u(_), i({ hours: r.hours, end: C, at: _ });
    }
  };
}
const Ac = (e) => String(e).padStart(2, "0"), Ex = (e) => {
  const t = new Date(e * 1e3);
  return `${t.getFullYear()}-${Ac(t.getMonth() + 1)}-${Ac(t.getDate())}T${Ac(t.getHours())}:${Ac(t.getMinutes())}`;
}, kS = (e) => new Date(e * 1e3).toLocaleString("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
});
function w8({
  timeline: e,
  series: t
}) {
  const { data: r, index: i, frame: s, cursor: a, hours: c } = e, u = En((b) => b.states), [f, p] = w.useState(null), m = ((r == null ? void 0 : r.frames) ?? []).map((b) => ({
    t: b.t,
    value: t.pick(b) ?? null,
    range: b.ranges[t.key]
  })), h = (s == null ? void 0 : s.t) ?? a, g = s ? t.pick(s) : void 0, x = t.unit || void 0;
  return /* @__PURE__ */ v.jsxs("section", { className: "flex shrink-0 flex-col gap-2 border-t bg-card px-3 py-2", "aria-label": "Historique", children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ v.jsx("div", { className: "flex rounded-md border p-0.5", role: "group", "aria-label": "Période", children: v8.map((b) => /* @__PURE__ */ v.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": b.hours === c,
          onClick: () => e.setRange(b.hours),
          className: Be("rounded-sm px-2 py-0.5 text-xs", b.hours === c ? "bg-accent font-medium" : "text-muted-foreground"),
          children: b.label
        },
        b.hours
      )) }),
      /* @__PURE__ */ v.jsx(Ue, { variant: "outline", size: "icon-sm", title: "Instant précédent", onClick: () => e.seek(i - 1), children: /* @__PURE__ */ v.jsx(WE, {}) }),
      /* @__PURE__ */ v.jsx(
        Vt,
        {
          type: "datetime-local",
          "aria-label": "Aller à la date et l'heure",
          className: "h-7 w-48 px-2 text-xs",
          value: f ?? Ex(h),
          max: Ex(es()),
          onChange: (b) => {
            p(b.target.value);
            const _ = new Date(b.target.value).getTime() / 1e3;
            _ > es() - 400 * 86400 && e.goTo(_);
          },
          onBlur: () => p(null)
        }
      ),
      /* @__PURE__ */ v.jsx(Ue, { variant: "outline", size: "icon-sm", title: "Instant suivant", onClick: () => e.seek(i + 1), children: /* @__PURE__ */ v.jsx(UE, {}) }),
      /* @__PURE__ */ v.jsxs("span", { className: "min-w-0 truncate text-xs", children: [
        /* @__PURE__ */ v.jsxs("span", { className: "text-muted-foreground", children: [
          t.label,
          " : "
        ] }),
        /* @__PURE__ */ v.jsx("span", { className: "font-mono font-semibold", children: s ? typeof g == "number" ? bS(g, x) : Cn(g) : "…" })
      ] }),
      e.loading && /* @__PURE__ */ v.jsx("span", { className: "text-xs text-muted-foreground", children: "Calcul…" }),
      !!(r != null && r.warnings.length) && /* @__PURE__ */ v.jsx(ys, { label: r.warnings.map((b) => /* @__PURE__ */ v.jsx("div", { children: b }, b)), children: /* @__PURE__ */ v.jsx("span", { className: "text-amber-500", "aria-label": r.warnings.join(". "), children: /* @__PURE__ */ v.jsx(y1, { className: "size-4" }) }) }),
      /* @__PURE__ */ v.jsxs(Ue, { size: "sm", className: "ml-auto h-7", onClick: e.close, children: [
        /* @__PURE__ */ v.jsx(yM, {}),
        " Retour au direct"
      ] })
    ] }),
    e.error ? /* @__PURE__ */ v.jsx("p", { className: "text-xs text-destructive", children: e.error }) : /* @__PURE__ */ v.jsx(y8, { points: m, index: i, onSeek: e.seek, unit: x, label: t.label, formatTime: kS }),
    s && Object.keys(s.states).length > 0 && /* @__PURE__ */ v.jsx("div", { className: "flex max-h-14 flex-wrap gap-1 overflow-y-auto", children: Object.entries(s.states).map(([b, _]) => {
      var S;
      return /* @__PURE__ */ v.jsxs("span", { title: b, className: "rounded-sm border px-1.5 py-0.5 text-xs", children: [
        /* @__PURE__ */ v.jsxs("span", { className: "text-muted-foreground", children: [
          ((S = u[b]) == null ? void 0 : S.attributes.friendly_name) ?? b,
          " "
        ] }),
        /* @__PURE__ */ v.jsx("span", { className: "font-mono font-medium", children: Ua(_.state, _.unit ?? void 0) })
      ] }, b);
    }) })
  ] });
}
const b8 = 5;
function k8(e) {
  const [t, r] = w.useState(null), i = w.useRef(!1), s = w.useRef();
  return w.useEffect(() => () => {
    var u;
    return (u = s.current) == null ? void 0 : u.call(s);
  }, []), { ghost: t, start: (u, f) => {
    var g;
    if (f.button !== 0) return;
    (g = s.current) == null || g.call(s), i.current = !1, f.pointerType === "mouse" && f.preventDefault();
    const p = (x) => {
      !i.current && Math.hypot(x.clientX - f.clientX, x.clientY - f.clientY) < b8 || (i.current = !0, r({ def: u, x: x.clientX, y: x.clientY }));
    }, m = () => {
      window.removeEventListener("pointermove", p), window.removeEventListener("pointerup", h), window.removeEventListener("pointercancel", m), r(null);
    }, h = (x) => {
      m(), i.current && e(u.type, x.clientX, x.clientY);
    };
    window.addEventListener("pointermove", p), window.addEventListener("pointerup", h), window.addEventListener("pointercancel", m), s.current = m;
  }, wasDragged: (u) => u > 0 && i.current };
}
const _8 = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function S8({
  info: e,
  nodes: t,
  onAdd: r,
  onDrop: i,
  className: s
}) {
  const [a, c] = w.useState(""), u = k8(i);
  return /* @__PURE__ */ v.jsxs("aside", { className: Be("flex w-52 shrink-0 flex-col border-r bg-background", s), children: [
    /* @__PURE__ */ v.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ v.jsx(Nh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ v.jsx(Vt, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: a, onChange: (f) => c(f.target.value) })
    ] }),
    /* @__PURE__ */ v.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((f) => {
      const p = t.filter((m) => m.category === f.id && _8(m, a));
      return p.length ? /* @__PURE__ */ v.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ v.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: f.label }),
        p.map((m) => /* @__PURE__ */ v.jsx(ys, { label: m.description, children: /* @__PURE__ */ v.jsxs(
          "button",
          {
            type: "button",
            onPointerDown: (h) => u.start(m, h),
            onClick: (h) => !u.wasDragged(h.detail) && r(m.type),
            className: "flex w-full cursor-grab touch-pan-y select-none items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] hover:bg-accent",
            children: [
              /* @__PURE__ */ v.jsx(hu, { type: m.type, category: m.category }),
              /* @__PURE__ */ v.jsx("span", { className: "truncate", children: m.label })
            ]
          }
        ) }, m.type))
      ] }, f.id) : null;
    }) }),
    u.ghost && /* @__PURE__ */ v.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: u.ghost.x + 8, top: u.ghost.y + 8 },
        children: [
          /* @__PURE__ */ v.jsx(hu, { type: u.ghost.def.type, category: u.ghost.def.category }),
          u.ghost.def.label
        ]
      }
    )
  ] });
}
function C8({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ v.jsx(Qu, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ v.jsxs(
    cS,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, c, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(c.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ v.jsx(uS, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ v.jsxs(dS, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ v.jsx(fS, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const c = i.filter((u) => u.category === a.id);
            return c.length ? /* @__PURE__ */ v.jsx(WL, { heading: a.label, children: c.map((u) => /* @__PURE__ */ v.jsxs(
              kh,
              {
                value: u.type,
                keywords: [u.label, u.description, a.label],
                onSelect: () => s(u.type),
                children: [
                  /* @__PURE__ */ v.jsx(hu, { type: u.type, category: u.category }),
                  /* @__PURE__ */ v.jsx("span", { className: "shrink-0", children: u.label }),
                  /* @__PURE__ */ v.jsx("span", { className: "truncate text-xs text-muted-foreground", children: u.description })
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
function E8(e) {
  const [t, r, i] = Yh(e), { deleteElements: s } = ui(), [a, c] = w.useState(!1), u = w.useRef();
  w.useEffect(() => () => clearTimeout(u.current), []);
  const f = () => {
    clearTimeout(u.current), c(!0);
  }, p = () => {
    u.current = setTimeout(() => c(!1), 400);
  };
  return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx("g", { onMouseEnter: f, onMouseLeave: p, children: /* @__PURE__ */ v.jsx(
      Wa,
      {
        id: e.id,
        path: t,
        interactionWidth: 24,
        style: { ...e.style, ...(a || e.selected) && { strokeWidth: 3.5 } }
      }
    ) }),
    (a || e.selected) && /* @__PURE__ */ v.jsx(MI, { children: /* @__PURE__ */ v.jsx(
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
        children: /* @__PURE__ */ v.jsx(mo, { className: "size-3.5" })
      }
    ) })
  ] });
}
const M8 = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"];
function N8({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: c } = r, u = (h) => s({ options: { ...c, ...h } }), f = i.device_classes[a], p = (h) => [{ value: "", label: "Aucune" }, ...h.map((g) => ({ value: g, label: g }))], m = a === "sensor" || a === "number";
  return /* @__PURE__ */ v.jsxs(
    Qu,
    {
      side: !0,
      open: e,
      onOpenChange: (h) => !h && t(),
      title: "Réglages de l'entité",
      description: `${ni[a].label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ v.jsx(Yt, { label: "Nom", children: /* @__PURE__ */ v.jsx(Vt, { value: r.name, onChange: (h) => s({ name: h.target.value }) }) }),
        /* @__PURE__ */ v.jsx(Yt, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ v.jsx(Vt, { value: c.icon ?? "", placeholder: "mdi:…", onChange: (h) => u({ icon: h.target.value }) }) }),
        f && /* @__PURE__ */ v.jsx(Yt, { label: "Classe d'appareil", children: /* @__PURE__ */ v.jsx(as, { value: c.device_class ?? "", onChange: (h) => u({ device_class: h || null }), options: p(f) }) }),
        m && /* @__PURE__ */ v.jsxs(Yt, { label: "Unité", children: [
          /* @__PURE__ */ v.jsx(Vt, { list: "hanode-units", value: c.unit_of_measurement ?? "", onChange: (h) => u({ unit_of_measurement: h.target.value }) }),
          /* @__PURE__ */ v.jsx("datalist", { id: "hanode-units", children: M8.map((h) => /* @__PURE__ */ v.jsx("option", { value: h }, h)) })
        ] }),
        a === "sensor" && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx(Yt, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ v.jsx(as, { value: c.state_class ?? "", onChange: (h) => u({ state_class: h || null }), options: p(i.state_classes) }) }),
          /* @__PURE__ */ v.jsx(Yt, { label: "Décimales affichées", children: /* @__PURE__ */ v.jsx(_r, { value: c.precision, onChange: (h) => u({ precision: h === null ? null : Math.max(0, Math.min(10, Math.round(h))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ v.jsx(Yt, { label: "Minimum", children: /* @__PURE__ */ v.jsx(_r, { value: c.min, placeholder: "0", onChange: (h) => u({ min: h }) }) }),
            /* @__PURE__ */ v.jsx(Yt, { label: "Maximum", children: /* @__PURE__ */ v.jsx(_r, { value: c.max, placeholder: "100", onChange: (h) => u({ max: h }) }) }),
            /* @__PURE__ */ v.jsx(Yt, { label: "Pas", children: /* @__PURE__ */ v.jsx(_r, { value: c.step, placeholder: "1", onChange: (h) => u({ step: h }) }) })
          ] }),
          /* @__PURE__ */ v.jsx(Yt, { label: "Affichage", children: /* @__PURE__ */ v.jsx(
            as,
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
        a === "select" && /* @__PURE__ */ v.jsx(Yt, { label: "Options", help: "Une option par ligne.", children: /* @__PURE__ */ v.jsx(
          lS,
          {
            className: "min-h-32",
            value: (c.options ?? []).join(`
`),
            onChange: (h) => u({ options: h.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ v.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ v.jsx(Yt, { label: "Longueur min.", children: /* @__PURE__ */ v.jsx(_r, { value: c.min_length, placeholder: "0", onChange: (h) => u({ min_length: h }) }) }),
          /* @__PURE__ */ v.jsx(Yt, { label: "Longueur max.", children: /* @__PURE__ */ v.jsx(_r, { value: c.max_length, placeholder: "255", onChange: (h) => u({ max_length: h }) }) })
        ] }),
        /* @__PURE__ */ v.jsx(Yt, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ v.jsx(_r, { value: c.update_interval, placeholder: "10", onChange: (h) => u({ update_interval: h }) }) }),
        /* @__PURE__ */ v.jsx(Ue, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const P8 = { hanode: d8 }, R8 = { removable: E8 }, Tp = (e) => e.nodes.map((t) => ({
  id: t.id,
  type: "hanode",
  position: t.position,
  data: { type: t.type, config: t.config }
})), j8 = (e, t) => ({
  nodes: e.map((r) => ({
    id: r.id,
    type: r.data.type,
    position: { x: Math.round(r.position.x), y: Math.round(r.position.y) },
    config: r.data.config
  })),
  edges: t.map((r) => ({
    id: r.id,
    source: r.source,
    sourceHandle: r.sourceHandle,
    target: r.target,
    targetHandle: r.targetHandle
  }))
}), Bm = (e) => JSON.stringify([e.name, e.options, e.graph]);
function I8(e) {
  const t = new Set(Object.values(e ?? {}).map((r) => r.unit));
  return t.size === 1 ? [...t][0] ?? void 0 : void 0;
}
let Dp = null;
function T8(e, t, r, i) {
  var a, c;
  const s = t.find((u) => u.id === r);
  return ((c = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : c.type) ?? "any";
}
function D8(e) {
  var Yn, hi;
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: c, narrow: u } = e, f = w.useMemo(() => Object.fromEntries(t.catalog.nodes.map((le) => [le.type, le])), [t]), p = w.useMemo(
    () => t.catalog.nodes.filter((le) => !le.platforms || le.platforms.includes(r.platform)),
    [t, r.platform]
  ), [m, h, g] = PI(Tp(r.graph)), [x, b, _] = RI(r.graph.edges), { screenToFlowPosition: S } = ui(), C = w.useRef(null), [N, E] = w.useState(!1), [M, A] = w.useState(!1), [R, z] = w.useState(null), [L, B] = w.useState(null), [K, U] = w.useState(null), G = w.useMemo(() => j8(m, x), [m, x]), X = JSON.stringify(G);
  w.useEffect(() => {
    X !== JSON.stringify(r.graph) && a({ ...r, graph: G });
  }, [X]);
  const P = w.useRef(r);
  P.current = { ...r, graph: G };
  const V = w.useCallback(async () => {
    const { id: le, platform: ve, options: Me, graph: Ae } = P.current;
    try {
      B(await Wo({ type: "hanode/preview", flow: { id: le ?? null, platform: ve, options: Me, graph: Ae } })), U(null);
    } catch (Le) {
      B(null), U(Uo(Le));
    }
  }, []), $ = JSON.stringify([G.nodes.map((le) => [le.id, le.type, le.config]), G.edges, r.options]);
  w.useEffect(() => {
    const le = setTimeout(V, 200);
    return () => clearTimeout(le);
  }, [$]), w.useEffect(() => {
    const le = setInterval(() => document.visibilityState === "visible" && V(), 2e3);
    return () => clearInterval(le);
  }, []);
  const H = x8(() => P.current, $), I = H.frame, F = w.useMemo(
    () => H.active ? I && { ...I, action_error: null } : L,
    [H.active, I, L]
  ), D = m.find((le) => le.selected && le.data.type !== "output"), T = (Yn = f[(D == null ? void 0 : D.data.type) ?? ""]) == null ? void 0 : Yn.outputs.find((le) => le.kind === "value"), O = D && T ? {
    label: `${f[D.data.type].label} (${T.label.toLowerCase()})`,
    key: `${D.id}.${T.id}`,
    // Seule la lecture d'une entité a une unité connue.
    unit: D.data.type === "entity" ? ((hi = I == null ? void 0 : I.states[D.data.config.entity_id]) == null ? void 0 : hi.unit) ?? void 0 : void 0,
    pick: (le) => {
      var ve;
      return (ve = le.outputs[D.id]) == null ? void 0 : ve[T.id];
    }
  } : {
    label: "Résultat",
    key: "result",
    // À défaut d'unité réglée, celle commune à toutes les entrées.
    unit: r.options.unit_of_measurement || I8(I == null ? void 0 : I.states),
    pick: (le) => {
      var ve;
      return (ve = le.result) == null ? void 0 : ve.value;
    }
  }, J = w.useRef({ past: [], future: [], current: X }), [, oe] = w.useState(0);
  w.useEffect(() => {
    const le = setTimeout(() => {
      const ve = J.current;
      ve.current !== X && (ve.past = [...ve.past.slice(-99), ve.current], ve.future = [], ve.current = X, oe((Me) => Me + 1));
    }, 350);
    return () => clearTimeout(le);
  }, [X]);
  const ee = w.useCallback((le) => {
    const ve = J.current, Ae = (le === "undo" ? ve.past : ve.future).pop();
    if (Ae === void 0) return;
    (le === "undo" ? ve.future : ve.past).push(ve.current), ve.current = Ae;
    const Le = JSON.parse(Ae);
    h(Tp(Le)), b(Le.edges), oe((Ye) => Ye + 1);
  }, []), Z = () => {
    const le = C.current.getBoundingClientRect();
    return S({ x: le.x + le.width / 2, y: le.y + le.height / 2 });
  }, se = (le, ve, Me) => {
    var Gn, zt, Rn, bo;
    const Ae = f[le];
    if (le === "output" && m.some((Ot) => Ot.data.type === "output")) return;
    const Le = ve ?? Z(), Ye = ve ? 0 : m.length % 6 * 24, Pn = {
      id: Er(),
      type: "hanode",
      position: { x: Le.x - (ve ? 0 : 128) + Ye, y: Le.y - (ve ? 20 : 80) + Ye },
      data: { type: le, config: xS(Ae) },
      selected: !0
    };
    if (h((Ot) => [...Ot.map((ko) => ({ ...ko, selected: !1 })), Pn]), !Me) return;
    const tn = m.find((Ot) => Ot.id === Me.node), At = Me.handle === "exec" || ((zt = (Gn = f[(tn == null ? void 0 : tn.data.type) ?? ""]) == null ? void 0 : Gn.outputs.find((Ot) => Ot.id === Me.handle)) == null ? void 0 : zt.kind) === "exec", Bt = Me.side === "source" ? ((Rn = Ae.inputs.find((Ot) => Ot.kind === "exec" === At)) == null ? void 0 : Rn.id) ?? (!At && Ae.variadic ? "in0" : void 0) : (bo = Ae.outputs.find((Ot) => Ot.kind === "exec" === At)) == null ? void 0 : bo.id;
    Bt && re(
      Me.side === "source" ? { source: Me.node, sourceHandle: Me.handle, target: Pn.id, targetHandle: Bt } : { source: Pn.id, sourceHandle: Bt, target: Me.node, targetHandle: Me.handle },
      At
    );
  }, Q = (le, ve) => {
    var Me, Ae, Le;
    return ((Le = (Ae = f[((Me = m.find((Ye) => Ye.id === le)) == null ? void 0 : Me.data.type) ?? ""]) == null ? void 0 : Ae.outputs.find((Ye) => Ye.id === ve)) == null ? void 0 : Le.kind) === "exec";
  }, re = (le, ve = Q(le.source, le.sourceHandle)) => b(
    (Me) => Qb(
      { ...le, id: Er() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      ve ? Me : Me.filter((Ae) => !(Ae.target === le.target && Ae.targetHandle === le.targetHandle))
    )
  ), ae = (le) => {
    var Bt, Gn;
    const { source: ve, target: Me, sourceHandle: Ae, targetHandle: Le } = le;
    if (!ve || !Me || !Ae || !Le || ve === Me) return !1;
    const Ye = f[((Bt = m.find((zt) => zt.id === Me)) == null ? void 0 : Bt.data.type) ?? ""], Pn = ((Gn = Ye == null ? void 0 : Ye.inputs.find((zt) => zt.id === Le)) == null ? void 0 : Gn.kind) === "exec";
    if (!!Q(ve, Ae) !== Pn) return !1;
    const tn = [Me], At = /* @__PURE__ */ new Set();
    for (; tn.length; ) {
      const zt = tn.pop();
      if (zt === ve) return !1;
      At.has(zt) || (At.add(zt), x.filter((Rn) => Rn.source === zt).forEach((Rn) => tn.push(Rn.target)));
    }
    return !0;
  }, pe = w.useRef(null), ge = (le, ve) => {
    pe.current && (pe.current.done = !0), b((Me) => Me.filter((Ae) => Ae.id !== le.id)), re(ve);
  }, ce = (le, ve) => {
    pe.current && !pe.current.done && b((Me) => Me.filter((Ae) => Ae.id !== ve.id)), pe.current = null;
  }, fe = (le, ve) => {
    if (pe.current || ve.isValid || ve.toNode || !ve.fromNode || !ve.fromHandle) return;
    const Me = "changedTouches" in le ? le.changedTouches[0] : le;
    z({
      position: S({ x: Me.clientX, y: Me.clientY }),
      from: { node: ve.fromNode.id, handle: ve.fromHandle.id, side: ve.fromHandle.type }
    });
  }, xe = (le) => {
    const ve = G.nodes.filter((Ae) => le.includes(Ae.id) && Ae.type !== "output"), Me = new Set(ve.map((Ae) => Ae.id));
    return structuredClone({ nodes: ve, edges: G.edges.filter((Ae) => Me.has(Ae.source) && Me.has(Ae.target)) });
  }, Re = (le) => {
    const ve = le.nodes.filter((Le) => p.some((Ye) => Ye.type === Le.type)), Me = new Map(ve.map((Le) => [Le.id, Er()])), Ae = ve.map((Le) => ({
      ...structuredClone(Le),
      id: Me.get(Le.id),
      position: { x: Le.position.x + 32, y: Le.position.y + 32 }
    }));
    h((Le) => [
      ...Le.map((Ye) => ({ ...Ye, selected: !1 })),
      ...Tp({ nodes: Ae }).map((Ye) => ({ ...Ye, selected: !0 }))
    ]), b((Le) => [
      ...Le,
      ...le.edges.filter((Ye) => Me.has(Ye.source) && Me.has(Ye.target)).map((Ye) => ({ ...Ye, id: Er(), source: Me.get(Ye.source), target: Me.get(Ye.target) }))
    ]);
  }, je = () => m.filter((le) => le.selected).map((le) => le.id), et = w.useRef(() => {
  });
  et.current = (le) => {
    const ve = le.ctrlKey || le.metaKey, Me = le.key.toLowerCase();
    if (ve && Me === "s") {
      le.preventDefault(), i && c();
      return;
    }
    const Ae = le.target;
    if (!Ae.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (ve && Me === "z") ee(le.shiftKey ? "redo" : "undo");
      else if (ve && Me === "y") ee("redo");
      else if (ve && Me === "c") Dp = xe(je());
      else if (ve && Me === "v" && Dp) Re(Dp);
      else if (ve && Me === "d") Re(xe(je()));
      else if (le.key === "Tab" && Ae === document.body) z({});
      else return;
      le.preventDefault();
    }
  }, w.useEffect(() => {
    const le = (ve) => et.current(ve);
    return window.addEventListener("keydown", le), () => window.removeEventListener("keydown", le);
  }, []);
  const kt = (le, ve, Me) => {
    var Le;
    if (!((Le = C.current) != null && Le.contains(document.elementFromPoint(ve, Me)))) return;
    const Ae = S({ x: ve, y: Me });
    se(le, { x: Ae.x - 128, y: Ae.y - 20 });
  }, at = w.useCallback((le) => Re(xe([le])), [X]), lt = r.platform === "sensor" || r.platform === "number" ? r.options.unit_of_measurement : null, Tt = w.useMemo(() => ({ defs: f, preview: F, duplicate: at, unit: lt }), [f, F, at, lt]), hn = w.useMemo(
    () => x.map((le) => {
      const ve = T8(f, m, le.source, le.sourceHandle);
      return { ...le, type: "removable", animated: ve === "exec", style: { stroke: Yk[ve] } };
    }),
    [x, f, m.map((le) => le.id).join()]
  ), mn = En((le) => {
    var ve;
    return !!((ve = le.themes) != null && ve.darkMode);
  }), _t = En((le) => r.entity_id ? le.states[r.entity_id] : void 0), Gt = ni[r.platform].icon, Dt = w.useRef(null), [St, gn] = w.useState(null), yn = K ?? (L == null ? void 0 : L.action_error);
  return /* @__PURE__ */ v.jsx(vS.Provider, { value: Tt, children: /* @__PURE__ */ v.jsxs(hS.Provider, { value: H.active ? (I == null ? void 0 : I.states) ?? {} : null, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ v.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ v.jsx(jw, {}) }),
        /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: "Liste des entités", children: /* @__PURE__ */ v.jsx(dM, {}) }),
        /* @__PURE__ */ v.jsx(Gt, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ v.jsx(
          Vt,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (le) => a({ ...r, name: le.target.value })
          }
        ),
        /* @__PURE__ */ v.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: r.entity_id ? /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx(bh, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ v.jsx("span", { className: "truncate text-sm text-muted-foreground", children: _t ? Ua(_t.state, _t.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ v.jsx(bh, { children: "brouillon" }) }),
        /* @__PURE__ */ v.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ v.jsx(ys, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !J.current.past.length, onClick: () => ee("undo"), children: /* @__PURE__ */ v.jsx(FM, {}) }) }),
          /* @__PURE__ */ v.jsx(ys, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !J.current.future.length, onClick: () => ee("redo"), children: /* @__PURE__ */ v.jsx(vM, {}) }) }),
          /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", size: "sm", onClick: () => E(!0), children: [
            /* @__PURE__ */ v.jsx(_M, {}),
            /* @__PURE__ */ v.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ v.jsxs(UL, { children: [
            /* @__PURE__ */ v.jsx(YL, { asChild: !0, children: /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", children: /* @__PURE__ */ v.jsx(JE, {}) }) }),
            /* @__PURE__ */ v.jsxs(GL, { children: [
              /* @__PURE__ */ v.jsxs(pa, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ v.jsx(dw, {}),
                " Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ v.jsxs(pa, { onSelect: () => oT(r.name, { name: r.name, platform: r.platform, options: r.options, graph: G }), children: [
                /* @__PURE__ */ v.jsx(ZE, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ v.jsxs(pa, { onSelect: () => {
                var le;
                return (le = Dt.current) == null ? void 0 : le.click();
              }, children: [
                /* @__PURE__ */ v.jsx(HM, {}),
                " Importer un JSON"
              ] }),
              /* @__PURE__ */ v.jsxs(pa, { disabled: !r.id, onSelect: () => gn("reset"), children: [
                /* @__PURE__ */ v.jsx(wM, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ v.jsxs(pa, { className: "text-destructive", onSelect: () => gn("delete"), children: [
                /* @__PURE__ */ v.jsx(OM, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ v.jsxs(Ue, { size: "sm", disabled: !i || s, onClick: c, title: "Ctrl+S", children: [
            /* @__PURE__ */ v.jsx(bM, {}),
            /* @__PURE__ */ v.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ v.jsx(
          "input",
          {
            ref: Dt,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            onChange: async (le) => {
              var Me;
              const ve = (Me = le.target.files) == null ? void 0 : Me[0];
              le.target.value = "", ve && e.onImport(await ve.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ v.jsx(S8, { info: t, nodes: p, onAdd: (le) => se(le), onDrop: kt, className: Be("hidden md:flex", M && "flex") }),
        /* @__PURE__ */ v.jsxs("div", { ref: C, className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ v.jsxs(
            CI,
            {
              nodes: m,
              edges: hn,
              nodeTypes: P8,
              onNodesChange: g,
              onEdgesChange: _,
              onConnect: (le) => re(le),
              onConnectEnd: fe,
              edgeTypes: R8,
              onReconnect: ge,
              reconnectRadius: 22,
              onReconnectStart: () => pe.current = { done: !1 },
              onReconnectEnd: ce,
              isValidConnection: ae,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: mn ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ v.jsx(AI, { variant: Mr.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ v.jsx(VI, { showInteractive: !1 }),
                !u && !H.active && /* @__PURE__ */ v.jsx(n3, { pannable: !0, zoomable: !0, nodeColor: (le) => {
                  var ve;
                  return nm[(ve = f[le.data.type]) == null ? void 0 : ve.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ v.jsxs("div", { className: "absolute left-3 top-3 flex gap-2", children: [
            /* @__PURE__ */ v.jsxs(Ue, { variant: "outline", size: "sm", onClick: () => z({}), children: [
              /* @__PURE__ */ v.jsx(ci, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ v.jsx(Ue, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => A((le) => !le), children: "Palette" }),
            /* @__PURE__ */ v.jsxs(
              Ue,
              {
                variant: H.active ? "default" : "outline",
                size: "sm",
                "aria-pressed": H.active,
                onClick: H.active ? H.close : H.open,
                children: [
                  /* @__PURE__ */ v.jsx(Yw, {}),
                  " Historique"
                ]
              }
            )
          ] }),
          H.active && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
            /* @__PURE__ */ v.jsx("div", { className: "pointer-events-none absolute inset-0 border-2 border-amber-500" }),
            /* @__PURE__ */ v.jsxs("div", { className: "pointer-events-none absolute right-3 top-14 rounded-md sm:top-3 bg-amber-500 px-2 py-1 text-xs font-medium text-black", children: [
              "Passé · ",
              kS((I == null ? void 0 : I.t) ?? H.cursor)
            ] })
          ] }),
          yn && /* @__PURE__ */ v.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: yn })
        ] })
      ] }),
      H.active && /* @__PURE__ */ v.jsx(w8, { timeline: H, series: O })
    ] }),
    /* @__PURE__ */ v.jsx(
      C8,
      {
        open: R !== null,
        onClose: () => z(null),
        info: t,
        nodes: p,
        onAdd: (le) => {
          se(le, R == null ? void 0 : R.position, R == null ? void 0 : R.from), z(null);
        }
      }
    ),
    /* @__PURE__ */ v.jsx(N8, { open: N, onClose: () => E(!1), flow: r, info: t, onChange: (le) => a({ ...r, graph: G, ...le }) }),
    /* @__PURE__ */ v.jsx(
      Qu,
      {
        open: St !== null,
        onOpenChange: (le) => !le && gn(null),
        title: St === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: St === "delete" ? "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ v.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ v.jsx(Ue, { variant: "outline", onClick: () => gn(null), children: "Annuler" }),
          /* @__PURE__ */ v.jsx(
            Ue,
            {
              variant: "destructive",
              onClick: () => {
                (St === "delete" ? e.onDelete : e.onReset)(), gn(null);
              },
              children: St === "delete" ? "Supprimer" : "Vider"
            }
          )
        ] })
      }
    )
  ] }) });
}
function A8(e) {
  return /* @__PURE__ */ v.jsx(Sk, { children: /* @__PURE__ */ v.jsx(D8, { ...e }) });
}
const zc = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), Mx = (e, t, r, i) => ({
  id: Er(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function z8(e) {
  const t = zc("output", "output", 420, 80), r = (a, c) => {
    const u = zc(Er(), a, 40, c), f = zc(Er(), "call_service", 420, c);
    return { nodes: [u, f], edges: [Mx(u.id, "exec", f.id, "exec")] };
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
      const a = zc(Er(), "entity", 40, 80);
      return { nodes: [a, t], edges: [Mx(a.id, "value", "output", "value")] };
    }
  }
}
const O8 = (e) => ({ key: e.id, flow: e, saved: Bm(e) }), Sh = (e) => e.saved !== Bm(e.flow);
function L8({
  open: e,
  onClose: t,
  onCreate: r
}) {
  return /* @__PURE__ */ v.jsx(Qu, { open: e, onOpenChange: (i) => !i && t(), title: "Nouvelle entité", description: "Chaque entité possède son propre graphe.", children: /* @__PURE__ */ v.jsx($8, { onCreate: r }) });
}
function $8({ onCreate: e }) {
  const [t, r] = w.useState(""), [i, s] = w.useState("sensor");
  return /* @__PURE__ */ v.jsxs(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (a) => {
        a.preventDefault(), t.trim() && e(t.trim(), i);
      },
      children: [
        /* @__PURE__ */ v.jsx(Yt, { label: "Nom", children: /* @__PURE__ */ v.jsx(Vt, { autoFocus: !0, value: t, onChange: (a) => r(a.target.value), placeholder: "Puissance totale" }) }),
        /* @__PURE__ */ v.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(ni).map((a) => {
          const { label: c, description: u, icon: f } = ni[a];
          return /* @__PURE__ */ v.jsxs(
            "button",
            {
              type: "button",
              onClick: () => s(a),
              className: Be(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent",
                i === a && "border-primary ring-1 ring-primary"
              ),
              children: [
                /* @__PURE__ */ v.jsx(f, { className: "mt-0.5 size-4 shrink-0" }),
                /* @__PURE__ */ v.jsxs("span", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ v.jsx("span", { className: "text-sm font-medium", children: c }),
                  /* @__PURE__ */ v.jsx("span", { className: "text-xs text-muted-foreground", children: u })
                ] })
              ]
            },
            a
          );
        }) }),
        /* @__PURE__ */ v.jsx(Ue, { type: "submit", disabled: !t.trim(), children: "Continuer" })
      ]
    }
  );
}
function F8({
  drafts: e,
  selected: t,
  onSelect: r,
  onCreate: i,
  className: s,
  narrow: a,
  onMenu: c
}) {
  const [u, f] = w.useState(""), p = En((h) => h.states), m = e.filter((h) => `${h.flow.name} ${h.flow.entity_id ?? ""}`.toLowerCase().includes(u.toLowerCase())).sort((h, g) => h.flow.name.localeCompare(g.flow.name));
  return /* @__PURE__ */ v.jsxs("nav", { className: Be("flex w-64 shrink-0 flex-col border-r bg-card", s), children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      a && /* @__PURE__ */ v.jsx(Ue, { variant: "ghost", size: "icon", onClick: c, title: "Menu Home Assistant", children: /* @__PURE__ */ v.jsx(jw, {}) }),
      /* @__PURE__ */ v.jsx(C1, { className: "size-5" }),
      /* @__PURE__ */ v.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ v.jsxs(Ue, { size: "sm", className: "ml-auto", onClick: i, children: [
        /* @__PURE__ */ v.jsx(ci, {}),
        " Entité"
      ] })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ v.jsx(Nh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ v.jsx(Vt, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: u, onChange: (h) => f(h.target.value) })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      Object.keys(ni).map((h) => {
        const g = m.filter((_) => _.flow.platform === h);
        if (!g.length) return null;
        const { label: x, icon: b } = ni[h];
        return /* @__PURE__ */ v.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ v.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: x }),
          g.map((_) => {
            const S = _.flow.entity_id ? p[_.flow.entity_id] : void 0;
            return /* @__PURE__ */ v.jsxs(
              "button",
              {
                type: "button",
                onClick: () => r(_.key),
                className: Be(
                  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
                  _.key === t && "bg-accent font-medium"
                ),
                children: [
                  /* @__PURE__ */ v.jsx(b, { className: "size-4 shrink-0 text-muted-foreground" }),
                  /* @__PURE__ */ v.jsx("span", { className: "min-w-0 flex-1 truncate", children: _.flow.name }),
                  _.flow.id ? Sh(_) ? /* @__PURE__ */ v.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : h !== "button" && /* @__PURE__ */ v.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: S ? Ua(S.state, S.attributes.unit_of_measurement) : "" }) : /* @__PURE__ */ v.jsx(bh, { children: "brouillon" })
                ]
              },
              _.key
            );
          })
        ] }, h);
      }),
      !e.length && /* @__PURE__ */ v.jsx("p", { className: "px-2 py-4 text-center text-xs text-muted-foreground", children: "Aucune entité pour l'instant." })
    ] })
  ] });
}
function H8({ narrow: e, onMenu: t }) {
  const [r, i] = w.useState(null), [s, a] = w.useState([]), [c, u] = w.useState(null), [f, p] = w.useState(!1), [m, h] = w.useState(!1), [g, x] = w.useState(!0), [b, _] = w.useState(null), [S, C] = w.useState(null), [N, E] = w.useState(0), M = w.useRef(), A = En(($) => {
    var H;
    return !!((H = $.themes) != null && H.darkMode);
  }), R = ($, H = !1) => {
    C({ text: $, error: H }), clearTimeout(M.current), M.current = setTimeout(() => C(null), H ? 7e3 : 3e3);
  };
  w.useEffect(() => {
    document.documentElement.classList.toggle("dark", A);
  }, [A]), w.useEffect(() => {
    (async () => {
      var $;
      try {
        const [H, I] = await Promise.all([
          Wo({ type: "hanode/info" }),
          Wo({ type: "hanode/flows/list" })
        ]);
        i(H), a(I.map(O8)), u((($ = I[0]) == null ? void 0 : $.id) ?? null);
      } catch (H) {
        _(Uo(H));
      }
    })();
  }, []);
  const z = s.some(Sh);
  w.useEffect(() => {
    if (!z) return;
    const $ = (H) => H.preventDefault();
    return window.addEventListener("beforeunload", $), () => window.removeEventListener("beforeunload", $);
  }, [z]);
  const L = s.find(($) => $.key === c) ?? null, B = ($) => {
    const H = `draft-${Er()}`;
    a((I) => [...I, { key: H, flow: $, saved: null }]), u(H), e && x(!1);
  }, K = ($, H) => {
    B({ name: $, platform: H, options: H === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: z8(H) }), p(!1);
  }, U = ($, H) => a((I) => I.map((F) => F.key === $ ? { ...F, flow: H } : F)), G = async ($) => {
    h(!0);
    const { id: H, name: I, platform: F, options: D, graph: T } = $.flow, O = D.options ? { ...D, options: D.options.map((J) => J.trim()).filter(Boolean) } : D;
    try {
      const J = await Wo({
        type: "hanode/flows/save",
        flow: { id: H ?? null, name: I, platform: F, options: O, graph: T }
      });
      a(
        (oe) => oe.map((ee) => {
          if (ee.key !== $.key) return ee;
          const Z = { ...ee.flow, id: J.id, entity_id: J.entity_id, name: ee.flow.name.trim() };
          return { key: ee.key, flow: Z, saved: Bm({ ...$.flow, name: $.flow.name.trim() }) };
        })
      ), R(H ? "Entité mise à jour" : `Entité créée : ${J.entity_id ?? J.name}`);
    } catch (J) {
      R(Uo(J), !0);
    } finally {
      h(!1);
    }
  }, X = async ($) => {
    var H;
    try {
      $.flow.id && await Wo({ type: "hanode/flows/delete", flow_id: $.flow.id });
      const I = s.filter((F) => F.key !== $.key);
      a(I), u(((H = I[0]) == null ? void 0 : H.key) ?? null), R("Entité supprimée");
    } catch (I) {
      R(Uo(I), !0);
    }
  }, P = ($, H) => {
    var I, F;
    try {
      const D = JSON.parse(String(H));
      if (!Array.isArray((I = D == null ? void 0 : D.graph) == null ? void 0 : I.nodes) || !Array.isArray((F = D == null ? void 0 : D.graph) == null ? void 0 : F.edges)) throw new Error("graphe manquant");
      D.platform !== $.flow.platform ? B({
        name: D.name ?? "Import",
        platform: D.platform in ni ? D.platform : "sensor",
        options: D.options ?? {},
        graph: D.graph
      }) : (U($.key, { ...$.flow, options: D.options ?? {}, graph: D.graph }), E((T) => T + 1)), R("Graphe importé : vérifiez puis enregistrez");
    } catch (D) {
      R(`Fichier invalide : ${Uo(D)}`, !0);
    }
  };
  if (b) return /* @__PURE__ */ v.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    b
  ] });
  if (!r) return /* @__PURE__ */ v.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const V = g || !L;
  return /* @__PURE__ */ v.jsxs(XL, { delayDuration: 400, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-full", children: [
      V && /* @__PURE__ */ v.jsx(
        F8,
        {
          className: Be(e && "w-full"),
          drafts: s,
          selected: c,
          narrow: e,
          onMenu: t,
          onSelect: ($) => {
            u($), e && x(!1);
          },
          onCreate: () => p(!0)
        }
      ),
      e && V ? null : L ? /* @__PURE__ */ v.jsx(
        A8,
        {
          info: r,
          flow: L.flow,
          dirty: Sh(L),
          saving: m,
          narrow: e,
          onMenu: t,
          onToggleList: () => x(($) => !$),
          onChange: ($) => U(L.key, $),
          onSave: () => G(L),
          onDelete: () => X(L),
          onDuplicate: () => {
            const { name: $, platform: H, options: I, graph: F } = L.flow;
            B(structuredClone({ name: `${$} (copie)`, platform: H, options: I, graph: F }));
          },
          onImport: ($) => P(L, $),
          onReset: async () => {
            try {
              await Wo({ type: "hanode/flows/reset", flow_id: L.flow.id }), R("Mémoire vidée");
            } catch ($) {
              R(Uo($), !0);
            }
          }
        },
        `${L.key}-${N}`
      ) : /* @__PURE__ */ v.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ v.jsx(C1, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ v.jsx("h1", { className: "text-lg font-semibold", children: "Créez votre première entité" }),
          /* @__PURE__ */ v.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ v.jsxs(Ue, { onClick: () => p(!0), children: [
          /* @__PURE__ */ v.jsx(ci, {}),
          " Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ v.jsx(L8, { open: f, onClose: () => p(!1), onCreate: K }),
    S && /* @__PURE__ */ v.jsx(
      "div",
      {
        role: "status",
        className: Be(
          "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border bg-popover px-4 py-3 text-sm shadow-lg",
          S.error && "border-destructive text-destructive"
        ),
        children: S.text
      }
    )
  ] });
}
const V8 = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-3{right:12px}.right-4{right:16px}.top-1{top:4px}.top-1\\/2{top:50%}.top-14{top:56px}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-auto{margin-left:auto}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-3\\.5{width:14px;height:14px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-14{max-height:56px}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-48{width:192px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-28{max-width:112px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.touch-pan-y{--tw-pan-y: pan-y;touch-action:var(--tw-pan-x) var(--tw-pan-y) var(--tw-pinch-zoom)}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize{resize:both}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.fill-foreground{fill:hsl(var(--foreground) / 1)}.fill-muted-foreground{fill:hsl(var(--muted-foreground) / 1)}.p-0\\.5{padding:2px}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-6{padding:24px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-foreground{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-destructive:hover{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive:hover{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-destructive-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:top-3{top:12px}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class B8 extends HTMLElement {
  constructor() {
    super(...arguments);
    fc(this, "root", null);
    fc(this, "ready", !1);
    fc(this, "isNarrow", !1);
  }
  set hass(r) {
    nT(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = aE + V8, document.head.appendChild(r);
    }
    this.root ?? (this.root = fE.createRoot(this)), this.render();
  }
  disconnectedCallback() {
    setTimeout(() => {
      var r;
      this.isConnected || ((r = this.root) == null || r.unmount(), this.root = null);
    });
  }
  render() {
    !this.ready || !this.root || this.root.render(
      /* @__PURE__ */ v.jsx(
        H8,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", B8);
