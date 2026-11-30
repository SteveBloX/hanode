var jC = Object.defineProperty;
var ty = (e) => {
  throw TypeError(e);
};
var AC = (e, t, r) => t in e ? jC(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var sc = (e, t, r) => AC(e, typeof t != "symbol" ? t + "" : t, r), ny = (e, t, r) => t.has(e) || ty("Cannot " + r);
var Rt = (e, t, r) => (ny(e, t, "read from private field"), r ? r.call(e) : t.get(e)), ry = (e, t, r) => t.has(e) ? ty("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), Of = (e, t, r, i) => (ny(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function DC(e, t) {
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
function mx(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Lf = { exports: {} }, Zs = {}, $f = { exports: {} }, $e = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var oy;
function zC() {
  if (oy) return $e;
  oy = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), c = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), f = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), h = Symbol.iterator;
  function g(T) {
    return T === null || typeof T != "object" ? null : (T = h && T[h] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var w = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, k = Object.assign, S = {};
  function _(T, z, ee) {
    this.props = T, this.context = z, this.refs = S, this.updater = ee || w;
  }
  _.prototype.isReactComponent = {}, _.prototype.setState = function(T, z) {
    if (typeof T != "object" && typeof T != "function" && T != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, T, z, "setState");
  }, _.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function C() {
  }
  C.prototype = _.prototype;
  function M(T, z, ee) {
    this.props = T, this.context = z, this.refs = S, this.updater = ee || w;
  }
  var E = M.prototype = new C();
  E.constructor = M, k(E, _.prototype), E.isPureReactComponent = !0;
  var N = Array.isArray, D = Object.prototype.hasOwnProperty, R = { current: null }, j = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(T, z, ee) {
    var oe, J = {}, Q = null, se = null;
    if (z != null) for (oe in z.ref !== void 0 && (se = z.ref), z.key !== void 0 && (Q = "" + z.key), z) D.call(z, oe) && !j.hasOwnProperty(oe) && (J[oe] = z[oe]);
    var q = arguments.length - 2;
    if (q === 1) J.children = ee;
    else if (1 < q) {
      for (var re = Array(q), ae = 0; ae < q; ae++) re[ae] = arguments[ae + 2];
      J.children = re;
    }
    if (T && T.defaultProps) for (oe in q = T.defaultProps, q) J[oe] === void 0 && (J[oe] = q[oe]);
    return { $$typeof: e, type: T, key: Q, ref: se, props: J, _owner: R.current };
  }
  function B(T, z) {
    return { $$typeof: e, type: T.type, key: z, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function Z(T) {
    return typeof T == "object" && T !== null && T.$$typeof === e;
  }
  function X(T) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ee) {
      return z[ee];
    });
  }
  var U = /\/+/g;
  function Y(T, z) {
    return typeof T == "object" && T !== null && T.key != null ? X("" + T.key) : z.toString(36);
  }
  function I(T, z, ee, oe, J) {
    var Q = typeof T;
    (Q === "undefined" || Q === "boolean") && (T = null);
    var se = !1;
    if (T === null) se = !0;
    else switch (Q) {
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
    if (se) return se = T, J = J(se), T = oe === "" ? "." + Y(se, 0) : oe, N(J) ? (ee = "", T != null && (ee = T.replace(U, "$&/") + "/"), I(J, z, ee, "", function(ae) {
      return ae;
    })) : J != null && (Z(J) && (J = B(J, ee + (!J.key || se && se.key === J.key ? "" : ("" + J.key).replace(U, "$&/") + "/") + T)), z.push(J)), 1;
    if (se = 0, oe = oe === "" ? "." : oe + ":", N(T)) for (var q = 0; q < T.length; q++) {
      Q = T[q];
      var re = oe + Y(Q, q);
      se += I(Q, z, ee, re, J);
    }
    else if (re = g(T), typeof re == "function") for (T = re.call(T), q = 0; !(Q = T.next()).done; ) Q = Q.value, re = oe + Y(Q, q++), se += I(Q, z, ee, re, J);
    else if (Q === "object") throw z = String(T), Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
    return se;
  }
  function W(T, z, ee) {
    if (T == null) return T;
    var oe = [], J = 0;
    return I(T, oe, "", "", function(Q) {
      return z.call(ee, Q, J++);
    }), oe;
  }
  function L(T) {
    if (T._status === -1) {
      var z = T._result;
      z = z(), z.then(function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ee);
      }, function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ee);
      }), T._status === -1 && (T._status = 0, T._result = z);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var H = { current: null }, $ = { transition: null }, F = { ReactCurrentDispatcher: H, ReactCurrentBatchConfig: $, ReactCurrentOwner: R };
  function A() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return $e.Children = { map: W, forEach: function(T, z, ee) {
    W(T, function() {
      z.apply(this, arguments);
    }, ee);
  }, count: function(T) {
    var z = 0;
    return W(T, function() {
      z++;
    }), z;
  }, toArray: function(T) {
    return W(T, function(z) {
      return z;
    }) || [];
  }, only: function(T) {
    if (!Z(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, $e.Component = _, $e.Fragment = r, $e.Profiler = s, $e.PureComponent = M, $e.StrictMode = i, $e.Suspense = p, $e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = F, $e.act = A, $e.cloneElement = function(T, z, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var oe = k({}, T.props), J = T.key, Q = T.ref, se = T._owner;
    if (z != null) {
      if (z.ref !== void 0 && (Q = z.ref, se = R.current), z.key !== void 0 && (J = "" + z.key), T.type && T.type.defaultProps) var q = T.type.defaultProps;
      for (re in z) D.call(z, re) && !j.hasOwnProperty(re) && (oe[re] = z[re] === void 0 && q !== void 0 ? q[re] : z[re]);
    }
    var re = arguments.length - 2;
    if (re === 1) oe.children = ee;
    else if (1 < re) {
      q = Array(re);
      for (var ae = 0; ae < re; ae++) q[ae] = arguments[ae + 2];
      oe.children = q;
    }
    return { $$typeof: e, type: T.type, key: J, ref: Q, props: oe, _owner: se };
  }, $e.createContext = function(T) {
    return T = { $$typeof: c, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: a, _context: T }, T.Consumer = T;
  }, $e.createElement = O, $e.createFactory = function(T) {
    var z = O.bind(null, T);
    return z.type = T, z;
  }, $e.createRef = function() {
    return { current: null };
  }, $e.forwardRef = function(T) {
    return { $$typeof: u, render: T };
  }, $e.isValidElement = Z, $e.lazy = function(T) {
    return { $$typeof: m, _payload: { _status: -1, _result: T }, _init: L };
  }, $e.memo = function(T, z) {
    return { $$typeof: f, type: T, compare: z === void 0 ? null : z };
  }, $e.startTransition = function(T) {
    var z = $.transition;
    $.transition = {};
    try {
      T();
    } finally {
      $.transition = z;
    }
  }, $e.unstable_act = A, $e.useCallback = function(T, z) {
    return H.current.useCallback(T, z);
  }, $e.useContext = function(T) {
    return H.current.useContext(T);
  }, $e.useDebugValue = function() {
  }, $e.useDeferredValue = function(T) {
    return H.current.useDeferredValue(T);
  }, $e.useEffect = function(T, z) {
    return H.current.useEffect(T, z);
  }, $e.useId = function() {
    return H.current.useId();
  }, $e.useImperativeHandle = function(T, z, ee) {
    return H.current.useImperativeHandle(T, z, ee);
  }, $e.useInsertionEffect = function(T, z) {
    return H.current.useInsertionEffect(T, z);
  }, $e.useLayoutEffect = function(T, z) {
    return H.current.useLayoutEffect(T, z);
  }, $e.useMemo = function(T, z) {
    return H.current.useMemo(T, z);
  }, $e.useReducer = function(T, z, ee) {
    return H.current.useReducer(T, z, ee);
  }, $e.useRef = function(T) {
    return H.current.useRef(T);
  }, $e.useState = function(T) {
    return H.current.useState(T);
  }, $e.useSyncExternalStore = function(T, z, ee) {
    return H.current.useSyncExternalStore(T, z, ee);
  }, $e.useTransition = function() {
    return H.current.useTransition();
  }, $e.version = "18.3.1", $e;
}
var iy;
function Na() {
  return iy || (iy = 1, $f.exports = zC()), $f.exports;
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
var sy;
function OC() {
  if (sy) return Zs;
  sy = 1;
  var e = Na(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(u, p, f) {
    var m, h = {}, g = null, w = null;
    f !== void 0 && (g = "" + f), p.key !== void 0 && (g = "" + p.key), p.ref !== void 0 && (w = p.ref);
    for (m in p) i.call(p, m) && !a.hasOwnProperty(m) && (h[m] = p[m]);
    if (u && u.defaultProps) for (m in p = u.defaultProps, p) h[m] === void 0 && (h[m] = p[m]);
    return { $$typeof: t, type: u, key: g, ref: w, props: h, _owner: s.current };
  }
  return Zs.Fragment = r, Zs.jsx = c, Zs.jsxs = c, Zs;
}
var ay;
function LC() {
  return ay || (ay = 1, Lf.exports = OC()), Lf.exports;
}
var v = LC();
const $C = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var ac = {}, Ff = { exports: {} }, Xt = {}, Hf = { exports: {} }, Vf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ly;
function FC() {
  return ly || (ly = 1, (function(e) {
    function t($, F) {
      var A = $.length;
      $.push(F);
      e: for (; 0 < A; ) {
        var T = A - 1 >>> 1, z = $[T];
        if (0 < s(z, F)) $[T] = F, $[A] = z, A = T;
        else break e;
      }
    }
    function r($) {
      return $.length === 0 ? null : $[0];
    }
    function i($) {
      if ($.length === 0) return null;
      var F = $[0], A = $.pop();
      if (A !== F) {
        $[0] = A;
        e: for (var T = 0, z = $.length, ee = z >>> 1; T < ee; ) {
          var oe = 2 * (T + 1) - 1, J = $[oe], Q = oe + 1, se = $[Q];
          if (0 > s(J, A)) Q < z && 0 > s(se, J) ? ($[T] = se, $[Q] = A, T = Q) : ($[T] = J, $[oe] = A, T = oe);
          else if (Q < z && 0 > s(se, A)) $[T] = se, $[Q] = A, T = Q;
          else break e;
        }
      }
      return F;
    }
    function s($, F) {
      var A = $.sortIndex - F.sortIndex;
      return A !== 0 ? A : $.id - F.id;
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
    var p = [], f = [], m = 1, h = null, g = 3, w = !1, k = !1, S = !1, _ = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, M = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E($) {
      for (var F = r(f); F !== null; ) {
        if (F.callback === null) i(f);
        else if (F.startTime <= $) i(f), F.sortIndex = F.expirationTime, t(p, F);
        else break;
        F = r(f);
      }
    }
    function N($) {
      if (S = !1, E($), !k) if (r(p) !== null) k = !0, L(D);
      else {
        var F = r(f);
        F !== null && H(N, F.startTime - $);
      }
    }
    function D($, F) {
      k = !1, S && (S = !1, C(O), O = -1), w = !0;
      var A = g;
      try {
        for (E(F), h = r(p); h !== null && (!(h.expirationTime > F) || $ && !X()); ) {
          var T = h.callback;
          if (typeof T == "function") {
            h.callback = null, g = h.priorityLevel;
            var z = T(h.expirationTime <= F);
            F = e.unstable_now(), typeof z == "function" ? h.callback = z : h === r(p) && i(p), E(F);
          } else i(p);
          h = r(p);
        }
        if (h !== null) var ee = !0;
        else {
          var oe = r(f);
          oe !== null && H(N, oe.startTime - F), ee = !1;
        }
        return ee;
      } finally {
        h = null, g = A, w = !1;
      }
    }
    var R = !1, j = null, O = -1, B = 5, Z = -1;
    function X() {
      return !(e.unstable_now() - Z < B);
    }
    function U() {
      if (j !== null) {
        var $ = e.unstable_now();
        Z = $;
        var F = !0;
        try {
          F = j(!0, $);
        } finally {
          F ? Y() : (R = !1, j = null);
        }
      } else R = !1;
    }
    var Y;
    if (typeof M == "function") Y = function() {
      M(U);
    };
    else if (typeof MessageChannel < "u") {
      var I = new MessageChannel(), W = I.port2;
      I.port1.onmessage = U, Y = function() {
        W.postMessage(null);
      };
    } else Y = function() {
      _(U, 0);
    };
    function L($) {
      j = $, R || (R = !0, Y());
    }
    function H($, F) {
      O = _(function() {
        $(e.unstable_now());
      }, F);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function($) {
      $.callback = null;
    }, e.unstable_continueExecution = function() {
      k || w || (k = !0, L(D));
    }, e.unstable_forceFrameRate = function($) {
      0 > $ || 125 < $ ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < $ ? Math.floor(1e3 / $) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return g;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(p);
    }, e.unstable_next = function($) {
      switch (g) {
        case 1:
        case 2:
        case 3:
          var F = 3;
          break;
        default:
          F = g;
      }
      var A = g;
      g = F;
      try {
        return $();
      } finally {
        g = A;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function($, F) {
      switch ($) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          $ = 3;
      }
      var A = g;
      g = $;
      try {
        return F();
      } finally {
        g = A;
      }
    }, e.unstable_scheduleCallback = function($, F, A) {
      var T = e.unstable_now();
      switch (typeof A == "object" && A !== null ? (A = A.delay, A = typeof A == "number" && 0 < A ? T + A : T) : A = T, $) {
        case 1:
          var z = -1;
          break;
        case 2:
          z = 250;
          break;
        case 5:
          z = 1073741823;
          break;
        case 4:
          z = 1e4;
          break;
        default:
          z = 5e3;
      }
      return z = A + z, $ = { id: m++, callback: F, priorityLevel: $, startTime: A, expirationTime: z, sortIndex: -1 }, A > T ? ($.sortIndex = A, t(f, $), r(p) === null && $ === r(f) && (S ? (C(O), O = -1) : S = !0, H(N, A - T))) : ($.sortIndex = z, t(p, $), k || w || (k = !0, L(D))), $;
    }, e.unstable_shouldYield = X, e.unstable_wrapCallback = function($) {
      var F = g;
      return function() {
        var A = g;
        g = F;
        try {
          return $.apply(this, arguments);
        } finally {
          g = A;
        }
      };
    };
  })(Vf)), Vf;
}
var cy;
function HC() {
  return cy || (cy = 1, Hf.exports = FC()), Hf.exports;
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
var uy;
function VC() {
  if (uy) return Xt;
  uy = 1;
  var e = Na(), t = HC();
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
  var u = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), p = Object.prototype.hasOwnProperty, f = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, m = {}, h = {};
  function g(n) {
    return p.call(h, n) ? !0 : p.call(m, n) ? !1 : f.test(n) ? h[n] = !0 : (m[n] = !0, !1);
  }
  function w(n, o, l, d) {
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
  function k(n, o, l, d) {
    if (o === null || typeof o > "u" || w(n, o, l, d)) return !0;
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
  function S(n, o, l, d, y, b, P) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = y, this.mustUseProperty = l, this.propertyName = n, this.type = o, this.sanitizeURL = b, this.removeEmptyString = P;
  }
  var _ = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    _[n] = new S(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var o = n[0];
    _[o] = new S(o, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    _[n] = new S(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    _[n] = new S(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    _[n] = new S(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    _[n] = new S(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    _[n] = new S(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    _[n] = new S(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    _[n] = new S(n, 5, !1, n.toLowerCase(), null, !1, !1);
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
    _[o] = new S(o, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var o = n.replace(C, M);
    _[o] = new S(o, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var o = n.replace(C, M);
    _[o] = new S(o, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    _[n] = new S(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), _.xlinkHref = new S("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    _[n] = new S(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function E(n, o, l, d) {
    var y = _.hasOwnProperty(o) ? _[o] : null;
    (y !== null ? y.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (k(o, l, y, d) && (l = null), d || y === null ? g(o) && (l === null ? n.removeAttribute(o) : n.setAttribute(o, "" + l)) : y.mustUseProperty ? n[y.propertyName] = l === null ? y.type === 3 ? !1 : "" : l : (o = y.attributeName, d = y.attributeNamespace, l === null ? n.removeAttribute(o) : (y = y.type, l = y === 3 || y === 4 && l === !0 ? "" : "" + l, d ? n.setAttributeNS(d, o, l) : n.setAttribute(o, l))));
  }
  var N = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, D = Symbol.for("react.element"), R = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), Z = Symbol.for("react.provider"), X = Symbol.for("react.context"), U = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), W = Symbol.for("react.memo"), L = Symbol.for("react.lazy"), H = Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function F(n) {
    return n === null || typeof n != "object" ? null : (n = $ && n[$] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var A = Object.assign, T;
  function z(n) {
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
  function oe(n, o) {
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
`), b = d.stack.split(`
`), P = y.length - 1, V = b.length - 1; 1 <= P && 0 <= V && y[P] !== b[V]; ) V--;
        for (; 1 <= P && 0 <= V; P--, V--) if (y[P] !== b[V]) {
          if (P !== 1 || V !== 1)
            do
              if (P--, V--, 0 > V || y[P] !== b[V]) {
                var G = `
` + y[P].replace(" at new ", " at ");
                return n.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", n.displayName)), G;
              }
            while (1 <= P && 0 <= V);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? z(n) : "";
  }
  function J(n) {
    switch (n.tag) {
      case 5:
        return z(n.type);
      case 16:
        return z("Lazy");
      case 13:
        return z("Suspense");
      case 19:
        return z("SuspenseList");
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
  function Q(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case j:
        return "Fragment";
      case R:
        return "Portal";
      case B:
        return "Profiler";
      case O:
        return "StrictMode";
      case Y:
        return "Suspense";
      case I:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case X:
        return (n.displayName || "Context") + ".Consumer";
      case Z:
        return (n._context.displayName || "Context") + ".Provider";
      case U:
        var o = n.render;
        return n = n.displayName, n || (n = o.displayName || o.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case W:
        return o = n.displayName || null, o !== null ? o : Q(n.type) || "Memo";
      case L:
        o = n._payload, n = n._init;
        try {
          return Q(n(o));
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
        return Q(o);
      case 8:
        return o === O ? "StrictMode" : "Mode";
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
  function re(n) {
    var o = n.type;
    return (n = n.nodeName) && n.toLowerCase() === "input" && (o === "checkbox" || o === "radio");
  }
  function ae(n) {
    var o = re(n) ? "checked" : "value", l = Object.getOwnPropertyDescriptor(n.constructor.prototype, o), d = "" + n[o];
    if (!n.hasOwnProperty(o) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
      var y = l.get, b = l.set;
      return Object.defineProperty(n, o, { configurable: !0, get: function() {
        return y.call(this);
      }, set: function(P) {
        d = "" + P, b.call(this, P);
      } }), Object.defineProperty(n, o, { enumerable: l.enumerable }), { getValue: function() {
        return d;
      }, setValue: function(P) {
        d = "" + P;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[o];
      } };
    }
  }
  function me(n) {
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
    return A({}, o, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: l ?? n._wrapperState.initialChecked });
  }
  function xe(n, o) {
    var l = o.defaultValue == null ? "" : o.defaultValue, d = o.checked != null ? o.checked : o.defaultChecked;
    l = q(o.value != null ? o.value : l), n._wrapperState = { initialChecked: d, initialValue: l, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function je(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function Re(n, o) {
    je(n, o);
    var l = q(o.value), d = o.type;
    if (l != null) d === "number" ? (l === 0 && n.value === "" || n.value != l) && (n.value = "" + l) : n.value !== "" + l && (n.value = "" + l);
    else if (d === "submit" || d === "reset") {
      n.removeAttribute("value");
      return;
    }
    o.hasOwnProperty("value") ? st(n, o.type, l) : o.hasOwnProperty("defaultValue") && st(n, o.type, q(o.defaultValue)), o.checked == null && o.defaultChecked != null && (n.defaultChecked = !!o.defaultChecked);
  }
  function Ke(n, o, l) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var d = o.type;
      if (!(d !== "submit" && d !== "reset" || o.value !== void 0 && o.value !== null)) return;
      o = "" + n._wrapperState.initialValue, l || o === n.value || (n.value = o), n.defaultValue = o;
    }
    l = n.name, l !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, l !== "" && (n.name = l);
  }
  function st(n, o, l) {
    (o !== "number" || ce(n.ownerDocument) !== n) && (l == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + l && (n.defaultValue = "" + l));
  }
  var lt = Array.isArray;
  function le(n, o, l, d) {
    if (n = n.options, o) {
      o = {};
      for (var y = 0; y < l.length; y++) o["$" + l[y]] = !0;
      for (l = 0; l < n.length; l++) y = o.hasOwnProperty("$" + n[l].value), n[l].selected !== y && (n[l].selected = y), y && d && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + q(l), o = null, y = 0; y < n.length; y++) {
        if (n[y].value === l) {
          n[y].selected = !0, d && (n[y].defaultSelected = !0);
          return;
        }
        o !== null || n[y].disabled || (o = n[y]);
      }
      o !== null && (o.selected = !0);
    }
  }
  function ve(n, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return A({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function Ne(n, o) {
    var l = o.value;
    if (l == null) {
      if (l = o.children, o = o.defaultValue, l != null) {
        if (o != null) throw Error(r(92));
        if (lt(l)) {
          if (1 < l.length) throw Error(r(93));
          l = l[0];
        }
        o = l;
      }
      o == null && (o = ""), l = o;
    }
    n._wrapperState = { initialValue: q(l) };
  }
  function De(n, o) {
    var l = q(o.value), d = q(o.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), o.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), d != null && (n.defaultValue = "" + d);
  }
  function ze(n) {
    var o = n.textContent;
    o === n._wrapperState.initialValue && o !== "" && o !== null && (n.value = o);
  }
  function Le(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function gt(n, o) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? Le(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var ft, Vt = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, l, d, y) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(o, l, d, y);
      });
    } : n;
  })(function(n, o) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = o;
    else {
      for (ft = ft || document.createElement("div"), ft.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = ft.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; o.firstChild; ) n.appendChild(o.firstChild);
    }
  });
  function It(n, o) {
    if (o) {
      var l = n.firstChild;
      if (l && l === n.lastChild && l.nodeType === 3) {
        l.nodeValue = o;
        return;
      }
    }
    n.textContent = o;
  }
  var qt = {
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
  }, zt = ["Webkit", "ms", "Moz", "O"];
  Object.keys(qt).forEach(function(n) {
    zt.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), qt[o] = qt[n];
    });
  });
  function vn(n, o, l) {
    return o == null || typeof o == "boolean" || o === "" ? "" : l || typeof o != "number" || o === 0 || qt.hasOwnProperty(n) && qt[n] ? ("" + o).trim() : o + "px";
  }
  function lo(n, o) {
    n = n.style;
    for (var l in o) if (o.hasOwnProperty(l)) {
      var d = l.indexOf("--") === 0, y = vn(l, o[l], d);
      l === "float" && (l = "cssFloat"), d ? n.setProperty(l, y) : n[l] = y;
    }
  }
  var Ot = A({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function co(n, o) {
    if (o) {
      if (Ot[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (typeof o.dangerouslySetInnerHTML != "object" || !("__html" in o.dangerouslySetInnerHTML)) throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function us(n, o) {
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
  var ds = null;
  function fs(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var ps = null, Cr = null, Er = null;
  function Ua(n) {
    if (n = Os(n)) {
      if (typeof ps != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = bl(o), ps(n.stateNode, n.type, o));
    }
  }
  function Ya(n) {
    Cr ? Er ? Er.push(n) : Er = [n] : Cr = n;
  }
  function Ga() {
    if (Cr) {
      var n = Cr, o = Er;
      if (Er = Cr = null, Ua(n), o) for (n = 0; n < o.length; n++) Ua(o[n]);
    }
  }
  function Xa(n, o) {
    return n(o);
  }
  function Ka() {
  }
  var hs = !1;
  function qa(n, o, l) {
    if (hs) return n(o, l);
    hs = !0;
    try {
      return Xa(n, o, l);
    } finally {
      hs = !1, (Cr !== null || Er !== null) && (Ka(), Ga());
    }
  }
  function uo(n, o) {
    var l = n.stateNode;
    if (l === null) return null;
    var d = bl(l);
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
  var ms = !1;
  if (u) try {
    var fo = {};
    Object.defineProperty(fo, "passive", { get: function() {
      ms = !0;
    } }), window.addEventListener("test", fo, fo), window.removeEventListener("test", fo, fo);
  } catch {
    ms = !1;
  }
  function Yu(n, o, l, d, y, b, P, V, G) {
    var ie = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(l, ie);
    } catch (de) {
      this.onError(de);
    }
  }
  var po = !1, ei = null, ti = !1, gs = null, Gu = { onError: function(n) {
    po = !0, ei = n;
  } };
  function Xu(n, o, l, d, y, b, P, V, G) {
    po = !1, ei = null, Yu.apply(Gu, arguments);
  }
  function Ku(n, o, l, d, y, b, P, V, G) {
    if (Xu.apply(this, arguments), po) {
      if (po) {
        var ie = ei;
        po = !1, ei = null;
      } else throw Error(r(198));
      ti || (ti = !0, gs = ie);
    }
  }
  function Dn(n) {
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
  function ys(n) {
    if (n.tag === 13) {
      var o = n.memoizedState;
      if (o === null && (n = n.alternate, n !== null && (o = n.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function vs(n) {
    if (Dn(n) !== n) throw Error(r(188));
  }
  function qu(n) {
    var o = n.alternate;
    if (!o) {
      if (o = Dn(n), o === null) throw Error(r(188));
      return o !== n ? null : n;
    }
    for (var l = n, d = o; ; ) {
      var y = l.return;
      if (y === null) break;
      var b = y.alternate;
      if (b === null) {
        if (d = y.return, d !== null) {
          l = d;
          continue;
        }
        break;
      }
      if (y.child === b.child) {
        for (b = y.child; b; ) {
          if (b === l) return vs(y), n;
          if (b === d) return vs(y), o;
          b = b.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== d.return) l = y, d = b;
      else {
        for (var P = !1, V = y.child; V; ) {
          if (V === l) {
            P = !0, l = y, d = b;
            break;
          }
          if (V === d) {
            P = !0, d = y, l = b;
            break;
          }
          V = V.sibling;
        }
        if (!P) {
          for (V = b.child; V; ) {
            if (V === l) {
              P = !0, l = b, d = y;
              break;
            }
            if (V === d) {
              P = !0, d = b, l = y;
              break;
            }
            V = V.sibling;
          }
          if (!P) throw Error(r(189));
        }
      }
      if (l.alternate !== d) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? n : o;
  }
  function Qa(n) {
    return n = qu(n), n !== null ? Za(n) : null;
  }
  function Za(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var o = Za(n);
      if (o !== null) return o;
      n = n.sibling;
    }
    return null;
  }
  var Ja = t.unstable_scheduleCallback, el = t.unstable_cancelCallback, Qu = t.unstable_shouldYield, tl = t.unstable_requestPaint, nt = t.unstable_now, Zu = t.unstable_getCurrentPriorityLevel, xs = t.unstable_ImmediatePriority, nl = t.unstable_UserBlockingPriority, ni = t.unstable_NormalPriority, Ju = t.unstable_LowPriority, rl = t.unstable_IdlePriority, ri = null, Qt = null;
  function ed(n) {
    if (Qt && typeof Qt.onCommitFiberRoot == "function") try {
      Qt.onCommitFiberRoot(ri, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var Zt = Math.clz32 ? Math.clz32 : rd, td = Math.log, nd = Math.LN2;
  function rd(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (td(n) / nd | 0) | 0;
  }
  var oi = 64, ii = 4194304;
  function ho(n) {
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
  function Zn(n, o) {
    var l = n.pendingLanes;
    if (l === 0) return 0;
    var d = 0, y = n.suspendedLanes, b = n.pingedLanes, P = l & 268435455;
    if (P !== 0) {
      var V = P & ~y;
      V !== 0 ? d = ho(V) : (b &= P, b !== 0 && (d = ho(b)));
    } else P = l & ~y, P !== 0 ? d = ho(P) : b !== 0 && (d = ho(b));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & y) === 0 && (y = d & -d, b = o & -o, y >= b || y === 16 && (b & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= l & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) l = 31 - Zt(o), y = 1 << l, d |= n[l], o &= ~y;
    return d;
  }
  function od(n, o) {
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
  function ol(n, o) {
    for (var l = n.suspendedLanes, d = n.pingedLanes, y = n.expirationTimes, b = n.pendingLanes; 0 < b; ) {
      var P = 31 - Zt(b), V = 1 << P, G = y[P];
      G === -1 ? ((V & l) === 0 || (V & d) !== 0) && (y[P] = od(V, o)) : G <= o && (n.expiredLanes |= V), b &= ~V;
    }
  }
  function ws(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function il() {
    var n = oi;
    return oi <<= 1, (oi & 4194240) === 0 && (oi = 64), n;
  }
  function mo(n) {
    for (var o = [], l = 0; 31 > l; l++) o.push(n);
    return o;
  }
  function go(n, o, l) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - Zt(o), n[o] = l;
  }
  function id(n, o) {
    var l = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var y = 31 - Zt(l), b = 1 << y;
      o[y] = 0, d[y] = -1, n[y] = -1, l &= ~b;
    }
  }
  function si(n, o) {
    var l = n.entangledLanes |= o;
    for (n = n.entanglements; l; ) {
      var d = 31 - Zt(l), y = 1 << d;
      y & o | n[d] & o && (n[d] |= o), l &= ~y;
    }
  }
  var Ye = 0;
  function jm(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Am, sd, Dm, zm, Om, ad = !1, sl = [], Nr = null, Mr = null, Pr = null, bs = /* @__PURE__ */ new Map(), ks = /* @__PURE__ */ new Map(), Rr = [], tS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Lm(n, o) {
    switch (n) {
      case "focusin":
      case "focusout":
        Nr = null;
        break;
      case "dragenter":
      case "dragleave":
        Mr = null;
        break;
      case "mouseover":
      case "mouseout":
        Pr = null;
        break;
      case "pointerover":
      case "pointerout":
        bs.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ks.delete(o.pointerId);
    }
  }
  function _s(n, o, l, d, y, b) {
    return n === null || n.nativeEvent !== b ? (n = { blockedOn: o, domEventName: l, eventSystemFlags: d, nativeEvent: b, targetContainers: [y] }, o !== null && (o = Os(o), o !== null && sd(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, y !== null && o.indexOf(y) === -1 && o.push(y), n);
  }
  function nS(n, o, l, d, y) {
    switch (o) {
      case "focusin":
        return Nr = _s(Nr, n, o, l, d, y), !0;
      case "dragenter":
        return Mr = _s(Mr, n, o, l, d, y), !0;
      case "mouseover":
        return Pr = _s(Pr, n, o, l, d, y), !0;
      case "pointerover":
        var b = y.pointerId;
        return bs.set(b, _s(bs.get(b) || null, n, o, l, d, y)), !0;
      case "gotpointercapture":
        return b = y.pointerId, ks.set(b, _s(ks.get(b) || null, n, o, l, d, y)), !0;
    }
    return !1;
  }
  function $m(n) {
    var o = yo(n.target);
    if (o !== null) {
      var l = Dn(o);
      if (l !== null) {
        if (o = l.tag, o === 13) {
          if (o = ys(l), o !== null) {
            n.blockedOn = o, Om(n.priority, function() {
              Dm(l);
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
  function al(n) {
    if (n.blockedOn !== null) return !1;
    for (var o = n.targetContainers; 0 < o.length; ) {
      var l = cd(n.domEventName, n.eventSystemFlags, o[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var d = new l.constructor(l.type, l);
        ds = d, l.target.dispatchEvent(d), ds = null;
      } else return o = Os(l), o !== null && sd(o), n.blockedOn = l, !1;
      o.shift();
    }
    return !0;
  }
  function Fm(n, o, l) {
    al(n) && l.delete(o);
  }
  function rS() {
    ad = !1, Nr !== null && al(Nr) && (Nr = null), Mr !== null && al(Mr) && (Mr = null), Pr !== null && al(Pr) && (Pr = null), bs.forEach(Fm), ks.forEach(Fm);
  }
  function Ss(n, o) {
    n.blockedOn === o && (n.blockedOn = null, ad || (ad = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, rS)));
  }
  function Cs(n) {
    function o(y) {
      return Ss(y, n);
    }
    if (0 < sl.length) {
      Ss(sl[0], n);
      for (var l = 1; l < sl.length; l++) {
        var d = sl[l];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (Nr !== null && Ss(Nr, n), Mr !== null && Ss(Mr, n), Pr !== null && Ss(Pr, n), bs.forEach(o), ks.forEach(o), l = 0; l < Rr.length; l++) d = Rr[l], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < Rr.length && (l = Rr[0], l.blockedOn === null); ) $m(l), l.blockedOn === null && Rr.shift();
  }
  var ai = N.ReactCurrentBatchConfig, ll = !0;
  function oS(n, o, l, d) {
    var y = Ye, b = ai.transition;
    ai.transition = null;
    try {
      Ye = 1, ld(n, o, l, d);
    } finally {
      Ye = y, ai.transition = b;
    }
  }
  function iS(n, o, l, d) {
    var y = Ye, b = ai.transition;
    ai.transition = null;
    try {
      Ye = 4, ld(n, o, l, d);
    } finally {
      Ye = y, ai.transition = b;
    }
  }
  function ld(n, o, l, d) {
    if (ll) {
      var y = cd(n, o, l, d);
      if (y === null) Ed(n, o, d, cl, l), Lm(n, d);
      else if (nS(y, n, o, l, d)) d.stopPropagation();
      else if (Lm(n, d), o & 4 && -1 < tS.indexOf(n)) {
        for (; y !== null; ) {
          var b = Os(y);
          if (b !== null && Am(b), b = cd(n, o, l, d), b === null && Ed(n, o, d, cl, l), b === y) break;
          y = b;
        }
        y !== null && d.stopPropagation();
      } else Ed(n, o, d, null, l);
    }
  }
  var cl = null;
  function cd(n, o, l, d) {
    if (cl = null, n = fs(d), n = yo(n), n !== null) if (o = Dn(n), o === null) n = null;
    else if (l = o.tag, l === 13) {
      if (n = ys(o), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return cl = n, null;
  }
  function Hm(n) {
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
        switch (Zu()) {
          case xs:
            return 1;
          case nl:
            return 4;
          case ni:
          case Ju:
            return 16;
          case rl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ir = null, ud = null, ul = null;
  function Vm() {
    if (ul) return ul;
    var n, o = ud, l = o.length, d, y = "value" in Ir ? Ir.value : Ir.textContent, b = y.length;
    for (n = 0; n < l && o[n] === y[n]; n++) ;
    var P = l - n;
    for (d = 1; d <= P && o[l - d] === y[b - d]; d++) ;
    return ul = y.slice(n, 1 < d ? 1 - d : void 0);
  }
  function dl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function fl() {
    return !0;
  }
  function Bm() {
    return !1;
  }
  function Jt(n) {
    function o(l, d, y, b, P) {
      this._reactName = l, this._targetInst = y, this.type = d, this.nativeEvent = b, this.target = P, this.currentTarget = null;
      for (var V in n) n.hasOwnProperty(V) && (l = n[V], this[V] = l ? l(b) : b[V]);
      return this.isDefaultPrevented = (b.defaultPrevented != null ? b.defaultPrevented : b.returnValue === !1) ? fl : Bm, this.isPropagationStopped = Bm, this;
    }
    return A(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = fl);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = fl);
    }, persist: function() {
    }, isPersistent: fl }), o;
  }
  var li = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, dd = Jt(li), Es = A({}, li, { view: 0, detail: 0 }), sS = Jt(Es), fd, pd, Ns, pl = A({}, Es, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: md, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Ns && (Ns && n.type === "mousemove" ? (fd = n.screenX - Ns.screenX, pd = n.screenY - Ns.screenY) : pd = fd = 0, Ns = n), fd);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : pd;
  } }), Wm = Jt(pl), aS = A({}, pl, { dataTransfer: 0 }), lS = Jt(aS), cS = A({}, Es, { relatedTarget: 0 }), hd = Jt(cS), uS = A({}, li, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), dS = Jt(uS), fS = A({}, li, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), pS = Jt(fS), hS = A({}, li, { data: 0 }), Um = Jt(hS), mS = {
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
  }, gS = {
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
  }, yS = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function vS(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = yS[n]) ? !!o[n] : !1;
  }
  function md() {
    return vS;
  }
  var xS = A({}, Es, { key: function(n) {
    if (n.key) {
      var o = mS[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = dl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? gS[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: md, charCode: function(n) {
    return n.type === "keypress" ? dl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? dl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), wS = Jt(xS), bS = A({}, pl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Ym = Jt(bS), kS = A({}, Es, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: md }), _S = Jt(kS), SS = A({}, li, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), CS = Jt(SS), ES = A({}, pl, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), NS = Jt(ES), MS = [9, 13, 27, 32], gd = u && "CompositionEvent" in window, Ms = null;
  u && "documentMode" in document && (Ms = document.documentMode);
  var PS = u && "TextEvent" in window && !Ms, Gm = u && (!gd || Ms && 8 < Ms && 11 >= Ms), Xm = " ", Km = !1;
  function qm(n, o) {
    switch (n) {
      case "keyup":
        return MS.indexOf(o.keyCode) !== -1;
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
  function Qm(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var ci = !1;
  function RS(n, o) {
    switch (n) {
      case "compositionend":
        return Qm(o);
      case "keypress":
        return o.which !== 32 ? null : (Km = !0, Xm);
      case "textInput":
        return n = o.data, n === Xm && Km ? null : n;
      default:
        return null;
    }
  }
  function IS(n, o) {
    if (ci) return n === "compositionend" || !gd && qm(n, o) ? (n = Vm(), ul = ud = Ir = null, ci = !1, n) : null;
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
        return Gm && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var TS = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Zm(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!TS[n.type] : o === "textarea";
  }
  function Jm(n, o, l, d) {
    Ya(d), o = vl(o, "onChange"), 0 < o.length && (l = new dd("onChange", "change", null, l, d), n.push({ event: l, listeners: o }));
  }
  var Ps = null, Rs = null;
  function jS(n) {
    yg(n, 0);
  }
  function hl(n) {
    var o = hi(n);
    if (ge(o)) return n;
  }
  function AS(n, o) {
    if (n === "change") return o;
  }
  var eg = !1;
  if (u) {
    var yd;
    if (u) {
      var vd = "oninput" in document;
      if (!vd) {
        var tg = document.createElement("div");
        tg.setAttribute("oninput", "return;"), vd = typeof tg.oninput == "function";
      }
      yd = vd;
    } else yd = !1;
    eg = yd && (!document.documentMode || 9 < document.documentMode);
  }
  function ng() {
    Ps && (Ps.detachEvent("onpropertychange", rg), Rs = Ps = null);
  }
  function rg(n) {
    if (n.propertyName === "value" && hl(Rs)) {
      var o = [];
      Jm(o, Rs, n, fs(n)), qa(jS, o);
    }
  }
  function DS(n, o, l) {
    n === "focusin" ? (ng(), Ps = o, Rs = l, Ps.attachEvent("onpropertychange", rg)) : n === "focusout" && ng();
  }
  function zS(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return hl(Rs);
  }
  function OS(n, o) {
    if (n === "click") return hl(o);
  }
  function LS(n, o) {
    if (n === "input" || n === "change") return hl(o);
  }
  function $S(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var xn = typeof Object.is == "function" ? Object.is : $S;
  function Is(n, o) {
    if (xn(n, o)) return !0;
    if (typeof n != "object" || n === null || typeof o != "object" || o === null) return !1;
    var l = Object.keys(n), d = Object.keys(o);
    if (l.length !== d.length) return !1;
    for (d = 0; d < l.length; d++) {
      var y = l[d];
      if (!p.call(o, y) || !xn(n[y], o[y])) return !1;
    }
    return !0;
  }
  function og(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function ig(n, o) {
    var l = og(n);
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
      l = og(l);
    }
  }
  function sg(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? sg(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function ag() {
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
  function xd(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o && (o === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || o === "textarea" || n.contentEditable === "true");
  }
  function FS(n) {
    var o = ag(), l = n.focusedElem, d = n.selectionRange;
    if (o !== l && l && l.ownerDocument && sg(l.ownerDocument.documentElement, l)) {
      if (d !== null && xd(l)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in l) l.selectionStart = o, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (o = l.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var y = l.textContent.length, b = Math.min(d.start, y);
          d = d.end === void 0 ? b : Math.min(d.end, y), !n.extend && b > d && (y = d, d = b, b = y), y = ig(l, b);
          var P = ig(
            l,
            d
          );
          y && P && (n.rangeCount !== 1 || n.anchorNode !== y.node || n.anchorOffset !== y.offset || n.focusNode !== P.node || n.focusOffset !== P.offset) && (o = o.createRange(), o.setStart(y.node, y.offset), n.removeAllRanges(), b > d ? (n.addRange(o), n.extend(P.node, P.offset)) : (o.setEnd(P.node, P.offset), n.addRange(o)));
        }
      }
      for (o = [], n = l; n = n.parentNode; ) n.nodeType === 1 && o.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < o.length; l++) n = o[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var HS = u && "documentMode" in document && 11 >= document.documentMode, ui = null, wd = null, Ts = null, bd = !1;
  function lg(n, o, l) {
    var d = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    bd || ui == null || ui !== ce(d) || (d = ui, "selectionStart" in d && xd(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Ts && Is(Ts, d) || (Ts = d, d = vl(wd, "onSelect"), 0 < d.length && (o = new dd("onSelect", "select", null, o, l), n.push({ event: o, listeners: d }), o.target = ui)));
  }
  function ml(n, o) {
    var l = {};
    return l[n.toLowerCase()] = o.toLowerCase(), l["Webkit" + n] = "webkit" + o, l["Moz" + n] = "moz" + o, l;
  }
  var di = { animationend: ml("Animation", "AnimationEnd"), animationiteration: ml("Animation", "AnimationIteration"), animationstart: ml("Animation", "AnimationStart"), transitionend: ml("Transition", "TransitionEnd") }, kd = {}, cg = {};
  u && (cg = document.createElement("div").style, "AnimationEvent" in window || (delete di.animationend.animation, delete di.animationiteration.animation, delete di.animationstart.animation), "TransitionEvent" in window || delete di.transitionend.transition);
  function gl(n) {
    if (kd[n]) return kd[n];
    if (!di[n]) return n;
    var o = di[n], l;
    for (l in o) if (o.hasOwnProperty(l) && l in cg) return kd[n] = o[l];
    return n;
  }
  var ug = gl("animationend"), dg = gl("animationiteration"), fg = gl("animationstart"), pg = gl("transitionend"), hg = /* @__PURE__ */ new Map(), mg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Tr(n, o) {
    hg.set(n, o), a(o, [n]);
  }
  for (var _d = 0; _d < mg.length; _d++) {
    var Sd = mg[_d], VS = Sd.toLowerCase(), BS = Sd[0].toUpperCase() + Sd.slice(1);
    Tr(VS, "on" + BS);
  }
  Tr(ug, "onAnimationEnd"), Tr(dg, "onAnimationIteration"), Tr(fg, "onAnimationStart"), Tr("dblclick", "onDoubleClick"), Tr("focusin", "onFocus"), Tr("focusout", "onBlur"), Tr(pg, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var js = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), WS = new Set("cancel close invalid load scroll toggle".split(" ").concat(js));
  function gg(n, o, l) {
    var d = n.type || "unknown-event";
    n.currentTarget = l, Ku(d, o, void 0, n), n.currentTarget = null;
  }
  function yg(n, o) {
    o = (o & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var d = n[l], y = d.event;
      d = d.listeners;
      e: {
        var b = void 0;
        if (o) for (var P = d.length - 1; 0 <= P; P--) {
          var V = d[P], G = V.instance, ie = V.currentTarget;
          if (V = V.listener, G !== b && y.isPropagationStopped()) break e;
          gg(y, V, ie), b = G;
        }
        else for (P = 0; P < d.length; P++) {
          if (V = d[P], G = V.instance, ie = V.currentTarget, V = V.listener, G !== b && y.isPropagationStopped()) break e;
          gg(y, V, ie), b = G;
        }
      }
    }
    if (ti) throw n = gs, ti = !1, gs = null, n;
  }
  function Ze(n, o) {
    var l = o[Td];
    l === void 0 && (l = o[Td] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    l.has(d) || (vg(o, n, 2, !1), l.add(d));
  }
  function Cd(n, o, l) {
    var d = 0;
    o && (d |= 4), vg(l, n, d, o);
  }
  var yl = "_reactListening" + Math.random().toString(36).slice(2);
  function As(n) {
    if (!n[yl]) {
      n[yl] = !0, i.forEach(function(l) {
        l !== "selectionchange" && (WS.has(l) || Cd(l, !1, n), Cd(l, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[yl] || (o[yl] = !0, Cd("selectionchange", !1, o));
    }
  }
  function vg(n, o, l, d) {
    switch (Hm(o)) {
      case 1:
        var y = oS;
        break;
      case 4:
        y = iS;
        break;
      default:
        y = ld;
    }
    l = y.bind(null, o, l, n), y = void 0, !ms || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (y = !0), d ? y !== void 0 ? n.addEventListener(o, l, { capture: !0, passive: y }) : n.addEventListener(o, l, !0) : y !== void 0 ? n.addEventListener(o, l, { passive: y }) : n.addEventListener(o, l, !1);
  }
  function Ed(n, o, l, d, y) {
    var b = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null) e: for (; ; ) {
      if (d === null) return;
      var P = d.tag;
      if (P === 3 || P === 4) {
        var V = d.stateNode.containerInfo;
        if (V === y || V.nodeType === 8 && V.parentNode === y) break;
        if (P === 4) for (P = d.return; P !== null; ) {
          var G = P.tag;
          if ((G === 3 || G === 4) && (G = P.stateNode.containerInfo, G === y || G.nodeType === 8 && G.parentNode === y)) return;
          P = P.return;
        }
        for (; V !== null; ) {
          if (P = yo(V), P === null) return;
          if (G = P.tag, G === 5 || G === 6) {
            d = b = P;
            continue e;
          }
          V = V.parentNode;
        }
      }
      d = d.return;
    }
    qa(function() {
      var ie = b, de = fs(l), pe = [];
      e: {
        var ue = hg.get(n);
        if (ue !== void 0) {
          var we = dd, Se = n;
          switch (n) {
            case "keypress":
              if (dl(l) === 0) break e;
            case "keydown":
            case "keyup":
              we = wS;
              break;
            case "focusin":
              Se = "focus", we = hd;
              break;
            case "focusout":
              Se = "blur", we = hd;
              break;
            case "beforeblur":
            case "afterblur":
              we = hd;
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
              we = Wm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              we = lS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              we = _S;
              break;
            case ug:
            case dg:
            case fg:
              we = dS;
              break;
            case pg:
              we = CS;
              break;
            case "scroll":
              we = sS;
              break;
            case "wheel":
              we = NS;
              break;
            case "copy":
            case "cut":
            case "paste":
              we = pS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              we = Ym;
          }
          var Ce = (o & 4) !== 0, ct = !Ce && n === "scroll", te = Ce ? ue !== null ? ue + "Capture" : null : ue;
          Ce = [];
          for (var K = ie, ne; K !== null; ) {
            ne = K;
            var ye = ne.stateNode;
            if (ne.tag === 5 && ye !== null && (ne = ye, te !== null && (ye = uo(K, te), ye != null && Ce.push(Ds(K, ye, ne)))), ct) break;
            K = K.return;
          }
          0 < Ce.length && (ue = new we(ue, Se, null, l, de), pe.push({ event: ue, listeners: Ce }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (ue = n === "mouseover" || n === "pointerover", we = n === "mouseout" || n === "pointerout", ue && l !== ds && (Se = l.relatedTarget || l.fromElement) && (yo(Se) || Se[Jn])) break e;
          if ((we || ue) && (ue = de.window === de ? de : (ue = de.ownerDocument) ? ue.defaultView || ue.parentWindow : window, we ? (Se = l.relatedTarget || l.toElement, we = ie, Se = Se ? yo(Se) : null, Se !== null && (ct = Dn(Se), Se !== ct || Se.tag !== 5 && Se.tag !== 6) && (Se = null)) : (we = null, Se = ie), we !== Se)) {
            if (Ce = Wm, ye = "onMouseLeave", te = "onMouseEnter", K = "mouse", (n === "pointerout" || n === "pointerover") && (Ce = Ym, ye = "onPointerLeave", te = "onPointerEnter", K = "pointer"), ct = we == null ? ue : hi(we), ne = Se == null ? ue : hi(Se), ue = new Ce(ye, K + "leave", we, l, de), ue.target = ct, ue.relatedTarget = ne, ye = null, yo(de) === ie && (Ce = new Ce(te, K + "enter", Se, l, de), Ce.target = ne, Ce.relatedTarget = ct, ye = Ce), ct = ye, we && Se) t: {
              for (Ce = we, te = Se, K = 0, ne = Ce; ne; ne = fi(ne)) K++;
              for (ne = 0, ye = te; ye; ye = fi(ye)) ne++;
              for (; 0 < K - ne; ) Ce = fi(Ce), K--;
              for (; 0 < ne - K; ) te = fi(te), ne--;
              for (; K--; ) {
                if (Ce === te || te !== null && Ce === te.alternate) break t;
                Ce = fi(Ce), te = fi(te);
              }
              Ce = null;
            }
            else Ce = null;
            we !== null && xg(pe, ue, we, Ce, !1), Se !== null && ct !== null && xg(pe, ct, Se, Ce, !0);
          }
        }
        e: {
          if (ue = ie ? hi(ie) : window, we = ue.nodeName && ue.nodeName.toLowerCase(), we === "select" || we === "input" && ue.type === "file") var Ee = AS;
          else if (Zm(ue)) if (eg) Ee = LS;
          else {
            Ee = zS;
            var Ie = DS;
          }
          else (we = ue.nodeName) && we.toLowerCase() === "input" && (ue.type === "checkbox" || ue.type === "radio") && (Ee = OS);
          if (Ee && (Ee = Ee(n, ie))) {
            Jm(pe, Ee, l, de);
            break e;
          }
          Ie && Ie(n, ue, ie), n === "focusout" && (Ie = ue._wrapperState) && Ie.controlled && ue.type === "number" && st(ue, "number", ue.value);
        }
        switch (Ie = ie ? hi(ie) : window, n) {
          case "focusin":
            (Zm(Ie) || Ie.contentEditable === "true") && (ui = Ie, wd = ie, Ts = null);
            break;
          case "focusout":
            Ts = wd = ui = null;
            break;
          case "mousedown":
            bd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            bd = !1, lg(pe, l, de);
            break;
          case "selectionchange":
            if (HS) break;
          case "keydown":
          case "keyup":
            lg(pe, l, de);
        }
        var Te;
        if (gd) e: {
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
        else ci ? qm(n, l) && (Ae = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (Ae = "onCompositionStart");
        Ae && (Gm && l.locale !== "ko" && (ci || Ae !== "onCompositionStart" ? Ae === "onCompositionEnd" && ci && (Te = Vm()) : (Ir = de, ud = "value" in Ir ? Ir.value : Ir.textContent, ci = !0)), Ie = vl(ie, Ae), 0 < Ie.length && (Ae = new Um(Ae, n, null, l, de), pe.push({ event: Ae, listeners: Ie }), Te ? Ae.data = Te : (Te = Qm(l), Te !== null && (Ae.data = Te)))), (Te = PS ? RS(n, l) : IS(n, l)) && (ie = vl(ie, "onBeforeInput"), 0 < ie.length && (de = new Um("onBeforeInput", "beforeinput", null, l, de), pe.push({ event: de, listeners: ie }), de.data = Te));
      }
      yg(pe, o);
    });
  }
  function Ds(n, o, l) {
    return { instance: n, listener: o, currentTarget: l };
  }
  function vl(n, o) {
    for (var l = o + "Capture", d = []; n !== null; ) {
      var y = n, b = y.stateNode;
      y.tag === 5 && b !== null && (y = b, b = uo(n, l), b != null && d.unshift(Ds(n, b, y)), b = uo(n, o), b != null && d.push(Ds(n, b, y))), n = n.return;
    }
    return d;
  }
  function fi(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function xg(n, o, l, d, y) {
    for (var b = o._reactName, P = []; l !== null && l !== d; ) {
      var V = l, G = V.alternate, ie = V.stateNode;
      if (G !== null && G === d) break;
      V.tag === 5 && ie !== null && (V = ie, y ? (G = uo(l, b), G != null && P.unshift(Ds(l, G, V))) : y || (G = uo(l, b), G != null && P.push(Ds(l, G, V)))), l = l.return;
    }
    P.length !== 0 && n.push({ event: o, listeners: P });
  }
  var US = /\r\n?/g, YS = /\u0000|\uFFFD/g;
  function wg(n) {
    return (typeof n == "string" ? n : "" + n).replace(US, `
`).replace(YS, "");
  }
  function xl(n, o, l) {
    if (o = wg(o), wg(n) !== o && l) throw Error(r(425));
  }
  function wl() {
  }
  var Nd = null, Md = null;
  function Pd(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Rd = typeof setTimeout == "function" ? setTimeout : void 0, GS = typeof clearTimeout == "function" ? clearTimeout : void 0, bg = typeof Promise == "function" ? Promise : void 0, XS = typeof queueMicrotask == "function" ? queueMicrotask : typeof bg < "u" ? function(n) {
    return bg.resolve(null).then(n).catch(KS);
  } : Rd;
  function KS(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function Id(n, o) {
    var l = o, d = 0;
    do {
      var y = l.nextSibling;
      if (n.removeChild(l), y && y.nodeType === 8) if (l = y.data, l === "/$") {
        if (d === 0) {
          n.removeChild(y), Cs(o);
          return;
        }
        d--;
      } else l !== "$" && l !== "$?" && l !== "$!" || d++;
      l = y;
    } while (l);
    Cs(o);
  }
  function jr(n) {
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
  function kg(n) {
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
  var pi = Math.random().toString(36).slice(2), zn = "__reactFiber$" + pi, zs = "__reactProps$" + pi, Jn = "__reactContainer$" + pi, Td = "__reactEvents$" + pi, qS = "__reactListeners$" + pi, QS = "__reactHandles$" + pi;
  function yo(n) {
    var o = n[zn];
    if (o) return o;
    for (var l = n.parentNode; l; ) {
      if (o = l[Jn] || l[zn]) {
        if (l = o.alternate, o.child !== null || l !== null && l.child !== null) for (n = kg(n); n !== null; ) {
          if (l = n[zn]) return l;
          n = kg(n);
        }
        return o;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function Os(n) {
    return n = n[zn] || n[Jn], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function hi(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function bl(n) {
    return n[zs] || null;
  }
  var jd = [], mi = -1;
  function Ar(n) {
    return { current: n };
  }
  function Je(n) {
    0 > mi || (n.current = jd[mi], jd[mi] = null, mi--);
  }
  function qe(n, o) {
    mi++, jd[mi] = n.current, n.current = o;
  }
  var Dr = {}, Tt = Ar(Dr), Bt = Ar(!1), vo = Dr;
  function gi(n, o) {
    var l = n.type.contextTypes;
    if (!l) return Dr;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var y = {}, b;
    for (b in l) y[b] = o[b];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = y), y;
  }
  function Wt(n) {
    return n = n.childContextTypes, n != null;
  }
  function kl() {
    Je(Bt), Je(Tt);
  }
  function _g(n, o, l) {
    if (Tt.current !== Dr) throw Error(r(168));
    qe(Tt, o), qe(Bt, l);
  }
  function Sg(n, o, l) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return l;
    d = d.getChildContext();
    for (var y in d) if (!(y in o)) throw Error(r(108, se(n) || "Unknown", y));
    return A({}, l, d);
  }
  function _l(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || Dr, vo = Tt.current, qe(Tt, n), qe(Bt, Bt.current), !0;
  }
  function Cg(n, o, l) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    l ? (n = Sg(n, o, vo), d.__reactInternalMemoizedMergedChildContext = n, Je(Bt), Je(Tt), qe(Tt, n)) : Je(Bt), qe(Bt, l);
  }
  var er = null, Sl = !1, Ad = !1;
  function Eg(n) {
    er === null ? er = [n] : er.push(n);
  }
  function ZS(n) {
    Sl = !0, Eg(n);
  }
  function zr() {
    if (!Ad && er !== null) {
      Ad = !0;
      var n = 0, o = Ye;
      try {
        var l = er;
        for (Ye = 1; n < l.length; n++) {
          var d = l[n];
          do
            d = d(!0);
          while (d !== null);
        }
        er = null, Sl = !1;
      } catch (y) {
        throw er !== null && (er = er.slice(n + 1)), Ja(xs, zr), y;
      } finally {
        Ye = o, Ad = !1;
      }
    }
    return null;
  }
  var yi = [], vi = 0, Cl = null, El = 0, cn = [], un = 0, xo = null, tr = 1, nr = "";
  function wo(n, o) {
    yi[vi++] = El, yi[vi++] = Cl, Cl = n, El = o;
  }
  function Ng(n, o, l) {
    cn[un++] = tr, cn[un++] = nr, cn[un++] = xo, xo = n;
    var d = tr;
    n = nr;
    var y = 32 - Zt(d) - 1;
    d &= ~(1 << y), l += 1;
    var b = 32 - Zt(o) + y;
    if (30 < b) {
      var P = y - y % 5;
      b = (d & (1 << P) - 1).toString(32), d >>= P, y -= P, tr = 1 << 32 - Zt(o) + y | l << y | d, nr = b + n;
    } else tr = 1 << b | l << y | d, nr = n;
  }
  function Dd(n) {
    n.return !== null && (wo(n, 1), Ng(n, 1, 0));
  }
  function zd(n) {
    for (; n === Cl; ) Cl = yi[--vi], yi[vi] = null, El = yi[--vi], yi[vi] = null;
    for (; n === xo; ) xo = cn[--un], cn[un] = null, nr = cn[--un], cn[un] = null, tr = cn[--un], cn[un] = null;
  }
  var en = null, tn = null, tt = !1, wn = null;
  function Mg(n, o) {
    var l = hn(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = o, l.return = n, o = n.deletions, o === null ? (n.deletions = [l], n.flags |= 16) : o.push(l);
  }
  function Pg(n, o) {
    switch (n.tag) {
      case 5:
        var l = n.type;
        return o = o.nodeType !== 1 || l.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (n.stateNode = o, en = n, tn = jr(o.firstChild), !0) : !1;
      case 6:
        return o = n.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (n.stateNode = o, en = n, tn = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (l = xo !== null ? { id: tr, overflow: nr } : null, n.memoizedState = { dehydrated: o, treeContext: l, retryLane: 1073741824 }, l = hn(18, null, null, 0), l.stateNode = o, l.return = n, n.child = l, en = n, tn = null, !0) : !1;
      default:
        return !1;
    }
  }
  function Od(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Ld(n) {
    if (tt) {
      var o = tn;
      if (o) {
        var l = o;
        if (!Pg(n, o)) {
          if (Od(n)) throw Error(r(418));
          o = jr(l.nextSibling);
          var d = en;
          o && Pg(n, o) ? Mg(d, l) : (n.flags = n.flags & -4097 | 2, tt = !1, en = n);
        }
      } else {
        if (Od(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, tt = !1, en = n;
      }
    }
  }
  function Rg(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    en = n;
  }
  function Nl(n) {
    if (n !== en) return !1;
    if (!tt) return Rg(n), tt = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !Pd(n.type, n.memoizedProps)), o && (o = tn)) {
      if (Od(n)) throw Ig(), Error(r(418));
      for (; o; ) Mg(n, o), o = jr(o.nextSibling);
    }
    if (Rg(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
      e: {
        for (n = n.nextSibling, o = 0; n; ) {
          if (n.nodeType === 8) {
            var l = n.data;
            if (l === "/$") {
              if (o === 0) {
                tn = jr(n.nextSibling);
                break e;
              }
              o--;
            } else l !== "$" && l !== "$!" && l !== "$?" || o++;
          }
          n = n.nextSibling;
        }
        tn = null;
      }
    } else tn = en ? jr(n.stateNode.nextSibling) : null;
    return !0;
  }
  function Ig() {
    for (var n = tn; n; ) n = jr(n.nextSibling);
  }
  function xi() {
    tn = en = null, tt = !1;
  }
  function $d(n) {
    wn === null ? wn = [n] : wn.push(n);
  }
  var JS = N.ReactCurrentBatchConfig;
  function Ls(n, o, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(r(309));
          var d = l.stateNode;
        }
        if (!d) throw Error(r(147, n));
        var y = d, b = "" + n;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === b ? o.ref : (o = function(P) {
          var V = y.refs;
          P === null ? delete V[b] : V[b] = P;
        }, o._stringRef = b, o);
      }
      if (typeof n != "string") throw Error(r(284));
      if (!l._owner) throw Error(r(290, n));
    }
    return n;
  }
  function Ml(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function Tg(n) {
    var o = n._init;
    return o(n._payload);
  }
  function jg(n) {
    function o(te, K) {
      if (n) {
        var ne = te.deletions;
        ne === null ? (te.deletions = [K], te.flags |= 16) : ne.push(K);
      }
    }
    function l(te, K) {
      if (!n) return null;
      for (; K !== null; ) o(te, K), K = K.sibling;
      return null;
    }
    function d(te, K) {
      for (te = /* @__PURE__ */ new Map(); K !== null; ) K.key !== null ? te.set(K.key, K) : te.set(K.index, K), K = K.sibling;
      return te;
    }
    function y(te, K) {
      return te = Wr(te, K), te.index = 0, te.sibling = null, te;
    }
    function b(te, K, ne) {
      return te.index = ne, n ? (ne = te.alternate, ne !== null ? (ne = ne.index, ne < K ? (te.flags |= 2, K) : ne) : (te.flags |= 2, K)) : (te.flags |= 1048576, K);
    }
    function P(te) {
      return n && te.alternate === null && (te.flags |= 2), te;
    }
    function V(te, K, ne, ye) {
      return K === null || K.tag !== 6 ? (K = If(ne, te.mode, ye), K.return = te, K) : (K = y(K, ne), K.return = te, K);
    }
    function G(te, K, ne, ye) {
      var Ee = ne.type;
      return Ee === j ? de(te, K, ne.props.children, ye, ne.key) : K !== null && (K.elementType === Ee || typeof Ee == "object" && Ee !== null && Ee.$$typeof === L && Tg(Ee) === K.type) ? (ye = y(K, ne.props), ye.ref = Ls(te, K, ne), ye.return = te, ye) : (ye = Zl(ne.type, ne.key, ne.props, null, te.mode, ye), ye.ref = Ls(te, K, ne), ye.return = te, ye);
    }
    function ie(te, K, ne, ye) {
      return K === null || K.tag !== 4 || K.stateNode.containerInfo !== ne.containerInfo || K.stateNode.implementation !== ne.implementation ? (K = Tf(ne, te.mode, ye), K.return = te, K) : (K = y(K, ne.children || []), K.return = te, K);
    }
    function de(te, K, ne, ye, Ee) {
      return K === null || K.tag !== 7 ? (K = Mo(ne, te.mode, ye, Ee), K.return = te, K) : (K = y(K, ne), K.return = te, K);
    }
    function pe(te, K, ne) {
      if (typeof K == "string" && K !== "" || typeof K == "number") return K = If("" + K, te.mode, ne), K.return = te, K;
      if (typeof K == "object" && K !== null) {
        switch (K.$$typeof) {
          case D:
            return ne = Zl(K.type, K.key, K.props, null, te.mode, ne), ne.ref = Ls(te, null, K), ne.return = te, ne;
          case R:
            return K = Tf(K, te.mode, ne), K.return = te, K;
          case L:
            var ye = K._init;
            return pe(te, ye(K._payload), ne);
        }
        if (lt(K) || F(K)) return K = Mo(K, te.mode, ne, null), K.return = te, K;
        Ml(te, K);
      }
      return null;
    }
    function ue(te, K, ne, ye) {
      var Ee = K !== null ? K.key : null;
      if (typeof ne == "string" && ne !== "" || typeof ne == "number") return Ee !== null ? null : V(te, K, "" + ne, ye);
      if (typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case D:
            return ne.key === Ee ? G(te, K, ne, ye) : null;
          case R:
            return ne.key === Ee ? ie(te, K, ne, ye) : null;
          case L:
            return Ee = ne._init, ue(
              te,
              K,
              Ee(ne._payload),
              ye
            );
        }
        if (lt(ne) || F(ne)) return Ee !== null ? null : de(te, K, ne, ye, null);
        Ml(te, ne);
      }
      return null;
    }
    function we(te, K, ne, ye, Ee) {
      if (typeof ye == "string" && ye !== "" || typeof ye == "number") return te = te.get(ne) || null, V(K, te, "" + ye, Ee);
      if (typeof ye == "object" && ye !== null) {
        switch (ye.$$typeof) {
          case D:
            return te = te.get(ye.key === null ? ne : ye.key) || null, G(K, te, ye, Ee);
          case R:
            return te = te.get(ye.key === null ? ne : ye.key) || null, ie(K, te, ye, Ee);
          case L:
            var Ie = ye._init;
            return we(te, K, ne, Ie(ye._payload), Ee);
        }
        if (lt(ye) || F(ye)) return te = te.get(ne) || null, de(K, te, ye, Ee, null);
        Ml(K, ye);
      }
      return null;
    }
    function Se(te, K, ne, ye) {
      for (var Ee = null, Ie = null, Te = K, Ae = K = 0, Ct = null; Te !== null && Ae < ne.length; Ae++) {
        Te.index > Ae ? (Ct = Te, Te = null) : Ct = Te.sibling;
        var We = ue(te, Te, ne[Ae], ye);
        if (We === null) {
          Te === null && (Te = Ct);
          break;
        }
        n && Te && We.alternate === null && o(te, Te), K = b(We, K, Ae), Ie === null ? Ee = We : Ie.sibling = We, Ie = We, Te = Ct;
      }
      if (Ae === ne.length) return l(te, Te), tt && wo(te, Ae), Ee;
      if (Te === null) {
        for (; Ae < ne.length; Ae++) Te = pe(te, ne[Ae], ye), Te !== null && (K = b(Te, K, Ae), Ie === null ? Ee = Te : Ie.sibling = Te, Ie = Te);
        return tt && wo(te, Ae), Ee;
      }
      for (Te = d(te, Te); Ae < ne.length; Ae++) Ct = we(Te, te, Ae, ne[Ae], ye), Ct !== null && (n && Ct.alternate !== null && Te.delete(Ct.key === null ? Ae : Ct.key), K = b(Ct, K, Ae), Ie === null ? Ee = Ct : Ie.sibling = Ct, Ie = Ct);
      return n && Te.forEach(function(Ur) {
        return o(te, Ur);
      }), tt && wo(te, Ae), Ee;
    }
    function Ce(te, K, ne, ye) {
      var Ee = F(ne);
      if (typeof Ee != "function") throw Error(r(150));
      if (ne = Ee.call(ne), ne == null) throw Error(r(151));
      for (var Ie = Ee = null, Te = K, Ae = K = 0, Ct = null, We = ne.next(); Te !== null && !We.done; Ae++, We = ne.next()) {
        Te.index > Ae ? (Ct = Te, Te = null) : Ct = Te.sibling;
        var Ur = ue(te, Te, We.value, ye);
        if (Ur === null) {
          Te === null && (Te = Ct);
          break;
        }
        n && Te && Ur.alternate === null && o(te, Te), K = b(Ur, K, Ae), Ie === null ? Ee = Ur : Ie.sibling = Ur, Ie = Ur, Te = Ct;
      }
      if (We.done) return l(
        te,
        Te
      ), tt && wo(te, Ae), Ee;
      if (Te === null) {
        for (; !We.done; Ae++, We = ne.next()) We = pe(te, We.value, ye), We !== null && (K = b(We, K, Ae), Ie === null ? Ee = We : Ie.sibling = We, Ie = We);
        return tt && wo(te, Ae), Ee;
      }
      for (Te = d(te, Te); !We.done; Ae++, We = ne.next()) We = we(Te, te, Ae, We.value, ye), We !== null && (n && We.alternate !== null && Te.delete(We.key === null ? Ae : We.key), K = b(We, K, Ae), Ie === null ? Ee = We : Ie.sibling = We, Ie = We);
      return n && Te.forEach(function(TC) {
        return o(te, TC);
      }), tt && wo(te, Ae), Ee;
    }
    function ct(te, K, ne, ye) {
      if (typeof ne == "object" && ne !== null && ne.type === j && ne.key === null && (ne = ne.props.children), typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case D:
            e: {
              for (var Ee = ne.key, Ie = K; Ie !== null; ) {
                if (Ie.key === Ee) {
                  if (Ee = ne.type, Ee === j) {
                    if (Ie.tag === 7) {
                      l(te, Ie.sibling), K = y(Ie, ne.props.children), K.return = te, te = K;
                      break e;
                    }
                  } else if (Ie.elementType === Ee || typeof Ee == "object" && Ee !== null && Ee.$$typeof === L && Tg(Ee) === Ie.type) {
                    l(te, Ie.sibling), K = y(Ie, ne.props), K.ref = Ls(te, Ie, ne), K.return = te, te = K;
                    break e;
                  }
                  l(te, Ie);
                  break;
                } else o(te, Ie);
                Ie = Ie.sibling;
              }
              ne.type === j ? (K = Mo(ne.props.children, te.mode, ye, ne.key), K.return = te, te = K) : (ye = Zl(ne.type, ne.key, ne.props, null, te.mode, ye), ye.ref = Ls(te, K, ne), ye.return = te, te = ye);
            }
            return P(te);
          case R:
            e: {
              for (Ie = ne.key; K !== null; ) {
                if (K.key === Ie) if (K.tag === 4 && K.stateNode.containerInfo === ne.containerInfo && K.stateNode.implementation === ne.implementation) {
                  l(te, K.sibling), K = y(K, ne.children || []), K.return = te, te = K;
                  break e;
                } else {
                  l(te, K);
                  break;
                }
                else o(te, K);
                K = K.sibling;
              }
              K = Tf(ne, te.mode, ye), K.return = te, te = K;
            }
            return P(te);
          case L:
            return Ie = ne._init, ct(te, K, Ie(ne._payload), ye);
        }
        if (lt(ne)) return Se(te, K, ne, ye);
        if (F(ne)) return Ce(te, K, ne, ye);
        Ml(te, ne);
      }
      return typeof ne == "string" && ne !== "" || typeof ne == "number" ? (ne = "" + ne, K !== null && K.tag === 6 ? (l(te, K.sibling), K = y(K, ne), K.return = te, te = K) : (l(te, K), K = If(ne, te.mode, ye), K.return = te, te = K), P(te)) : l(te, K);
    }
    return ct;
  }
  var wi = jg(!0), Ag = jg(!1), Pl = Ar(null), Rl = null, bi = null, Fd = null;
  function Hd() {
    Fd = bi = Rl = null;
  }
  function Vd(n) {
    var o = Pl.current;
    Je(Pl), n._currentValue = o;
  }
  function Bd(n, o, l) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === l) break;
      n = n.return;
    }
  }
  function ki(n, o) {
    Rl = n, Fd = bi = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (Ut = !0), n.firstContext = null);
  }
  function dn(n) {
    var o = n._currentValue;
    if (Fd !== n) if (n = { context: n, memoizedValue: o, next: null }, bi === null) {
      if (Rl === null) throw Error(r(308));
      bi = n, Rl.dependencies = { lanes: 0, firstContext: n };
    } else bi = bi.next = n;
    return o;
  }
  var bo = null;
  function Wd(n) {
    bo === null ? bo = [n] : bo.push(n);
  }
  function Dg(n, o, l, d) {
    var y = o.interleaved;
    return y === null ? (l.next = l, Wd(o)) : (l.next = y.next, y.next = l), o.interleaved = l, rr(n, d);
  }
  function rr(n, o) {
    n.lanes |= o;
    var l = n.alternate;
    for (l !== null && (l.lanes |= o), l = n, n = n.return; n !== null; ) n.childLanes |= o, l = n.alternate, l !== null && (l.childLanes |= o), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var Or = !1;
  function Ud(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function zg(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function or(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function Lr(n, o, l) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (Be & 2) !== 0) {
      var y = d.pending;
      return y === null ? o.next = o : (o.next = y.next, y.next = o), d.pending = o, rr(n, l);
    }
    return y = d.interleaved, y === null ? (o.next = o, Wd(d)) : (o.next = y.next, y.next = o), d.interleaved = o, rr(n, l);
  }
  function Il(n, o, l) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (l & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, si(n, l);
    }
  }
  function Og(n, o) {
    var l = n.updateQueue, d = n.alternate;
    if (d !== null && (d = d.updateQueue, l === d)) {
      var y = null, b = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var P = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          b === null ? y = b = P : b = b.next = P, l = l.next;
        } while (l !== null);
        b === null ? y = b = o : b = b.next = o;
      } else y = b = o;
      l = { baseState: d.baseState, firstBaseUpdate: y, lastBaseUpdate: b, shared: d.shared, effects: d.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = o : n.next = o, l.lastBaseUpdate = o;
  }
  function Tl(n, o, l, d) {
    var y = n.updateQueue;
    Or = !1;
    var b = y.firstBaseUpdate, P = y.lastBaseUpdate, V = y.shared.pending;
    if (V !== null) {
      y.shared.pending = null;
      var G = V, ie = G.next;
      G.next = null, P === null ? b = ie : P.next = ie, P = G;
      var de = n.alternate;
      de !== null && (de = de.updateQueue, V = de.lastBaseUpdate, V !== P && (V === null ? de.firstBaseUpdate = ie : V.next = ie, de.lastBaseUpdate = G));
    }
    if (b !== null) {
      var pe = y.baseState;
      P = 0, de = ie = G = null, V = b;
      do {
        var ue = V.lane, we = V.eventTime;
        if ((d & ue) === ue) {
          de !== null && (de = de.next = {
            eventTime: we,
            lane: 0,
            tag: V.tag,
            payload: V.payload,
            callback: V.callback,
            next: null
          });
          e: {
            var Se = n, Ce = V;
            switch (ue = o, we = l, Ce.tag) {
              case 1:
                if (Se = Ce.payload, typeof Se == "function") {
                  pe = Se.call(we, pe, ue);
                  break e;
                }
                pe = Se;
                break e;
              case 3:
                Se.flags = Se.flags & -65537 | 128;
              case 0:
                if (Se = Ce.payload, ue = typeof Se == "function" ? Se.call(we, pe, ue) : Se, ue == null) break e;
                pe = A({}, pe, ue);
                break e;
              case 2:
                Or = !0;
            }
          }
          V.callback !== null && V.lane !== 0 && (n.flags |= 64, ue = y.effects, ue === null ? y.effects = [V] : ue.push(V));
        } else we = { eventTime: we, lane: ue, tag: V.tag, payload: V.payload, callback: V.callback, next: null }, de === null ? (ie = de = we, G = pe) : de = de.next = we, P |= ue;
        if (V = V.next, V === null) {
          if (V = y.shared.pending, V === null) break;
          ue = V, V = ue.next, ue.next = null, y.lastBaseUpdate = ue, y.shared.pending = null;
        }
      } while (!0);
      if (de === null && (G = pe), y.baseState = G, y.firstBaseUpdate = ie, y.lastBaseUpdate = de, o = y.shared.interleaved, o !== null) {
        y = o;
        do
          P |= y.lane, y = y.next;
        while (y !== o);
      } else b === null && (y.shared.lanes = 0);
      So |= P, n.lanes = P, n.memoizedState = pe;
    }
  }
  function Lg(n, o, l) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], y = d.callback;
      if (y !== null) {
        if (d.callback = null, d = l, typeof y != "function") throw Error(r(191, y));
        y.call(d);
      }
    }
  }
  var $s = {}, On = Ar($s), Fs = Ar($s), Hs = Ar($s);
  function ko(n) {
    if (n === $s) throw Error(r(174));
    return n;
  }
  function Yd(n, o) {
    switch (qe(Hs, o), qe(Fs, n), qe(On, $s), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : gt(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = gt(o, n);
    }
    Je(On), qe(On, o);
  }
  function _i() {
    Je(On), Je(Fs), Je(Hs);
  }
  function $g(n) {
    ko(Hs.current);
    var o = ko(On.current), l = gt(o, n.type);
    o !== l && (qe(Fs, n), qe(On, l));
  }
  function Gd(n) {
    Fs.current === n && (Je(On), Je(Fs));
  }
  var rt = Ar(0);
  function jl(n) {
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
  var Xd = [];
  function Kd() {
    for (var n = 0; n < Xd.length; n++) Xd[n]._workInProgressVersionPrimary = null;
    Xd.length = 0;
  }
  var Al = N.ReactCurrentDispatcher, qd = N.ReactCurrentBatchConfig, _o = 0, ot = null, yt = null, _t = null, Dl = !1, Vs = !1, Bs = 0, eC = 0;
  function jt() {
    throw Error(r(321));
  }
  function Qd(n, o) {
    if (o === null) return !1;
    for (var l = 0; l < o.length && l < n.length; l++) if (!xn(n[l], o[l])) return !1;
    return !0;
  }
  function Zd(n, o, l, d, y, b) {
    if (_o = b, ot = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, Al.current = n === null || n.memoizedState === null ? oC : iC, n = l(d, y), Vs) {
      b = 0;
      do {
        if (Vs = !1, Bs = 0, 25 <= b) throw Error(r(301));
        b += 1, _t = yt = null, o.updateQueue = null, Al.current = sC, n = l(d, y);
      } while (Vs);
    }
    if (Al.current = Ll, o = yt !== null && yt.next !== null, _o = 0, _t = yt = ot = null, Dl = !1, o) throw Error(r(300));
    return n;
  }
  function Jd() {
    var n = Bs !== 0;
    return Bs = 0, n;
  }
  function Ln() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return _t === null ? ot.memoizedState = _t = n : _t = _t.next = n, _t;
  }
  function fn() {
    if (yt === null) {
      var n = ot.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = yt.next;
    var o = _t === null ? ot.memoizedState : _t.next;
    if (o !== null) _t = o, yt = n;
    else {
      if (n === null) throw Error(r(310));
      yt = n, n = { memoizedState: yt.memoizedState, baseState: yt.baseState, baseQueue: yt.baseQueue, queue: yt.queue, next: null }, _t === null ? ot.memoizedState = _t = n : _t = _t.next = n;
    }
    return _t;
  }
  function Ws(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function ef(n) {
    var o = fn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = yt, y = d.baseQueue, b = l.pending;
    if (b !== null) {
      if (y !== null) {
        var P = y.next;
        y.next = b.next, b.next = P;
      }
      d.baseQueue = y = b, l.pending = null;
    }
    if (y !== null) {
      b = y.next, d = d.baseState;
      var V = P = null, G = null, ie = b;
      do {
        var de = ie.lane;
        if ((_o & de) === de) G !== null && (G = G.next = { lane: 0, action: ie.action, hasEagerState: ie.hasEagerState, eagerState: ie.eagerState, next: null }), d = ie.hasEagerState ? ie.eagerState : n(d, ie.action);
        else {
          var pe = {
            lane: de,
            action: ie.action,
            hasEagerState: ie.hasEagerState,
            eagerState: ie.eagerState,
            next: null
          };
          G === null ? (V = G = pe, P = d) : G = G.next = pe, ot.lanes |= de, So |= de;
        }
        ie = ie.next;
      } while (ie !== null && ie !== b);
      G === null ? P = d : G.next = V, xn(d, o.memoizedState) || (Ut = !0), o.memoizedState = d, o.baseState = P, o.baseQueue = G, l.lastRenderedState = d;
    }
    if (n = l.interleaved, n !== null) {
      y = n;
      do
        b = y.lane, ot.lanes |= b, So |= b, y = y.next;
      while (y !== n);
    } else y === null && (l.lanes = 0);
    return [o.memoizedState, l.dispatch];
  }
  function tf(n) {
    var o = fn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = l.dispatch, y = l.pending, b = o.memoizedState;
    if (y !== null) {
      l.pending = null;
      var P = y = y.next;
      do
        b = n(b, P.action), P = P.next;
      while (P !== y);
      xn(b, o.memoizedState) || (Ut = !0), o.memoizedState = b, o.baseQueue === null && (o.baseState = b), l.lastRenderedState = b;
    }
    return [b, d];
  }
  function Fg() {
  }
  function Hg(n, o) {
    var l = ot, d = fn(), y = o(), b = !xn(d.memoizedState, y);
    if (b && (d.memoizedState = y, Ut = !0), d = d.queue, nf(Wg.bind(null, l, d, n), [n]), d.getSnapshot !== o || b || _t !== null && _t.memoizedState.tag & 1) {
      if (l.flags |= 2048, Us(9, Bg.bind(null, l, d, y, o), void 0, null), St === null) throw Error(r(349));
      (_o & 30) !== 0 || Vg(l, o, y);
    }
    return y;
  }
  function Vg(n, o, l) {
    n.flags |= 16384, n = { getSnapshot: o, value: l }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.stores = [n]) : (l = o.stores, l === null ? o.stores = [n] : l.push(n));
  }
  function Bg(n, o, l, d) {
    o.value = l, o.getSnapshot = d, Ug(o) && Yg(n);
  }
  function Wg(n, o, l) {
    return l(function() {
      Ug(o) && Yg(n);
    });
  }
  function Ug(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var l = o();
      return !xn(n, l);
    } catch {
      return !0;
    }
  }
  function Yg(n) {
    var o = rr(n, 1);
    o !== null && Sn(o, n, 1, -1);
  }
  function Gg(n) {
    var o = Ln();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ws, lastRenderedState: n }, o.queue = n, n = n.dispatch = rC.bind(null, ot, n), [o.memoizedState, n];
  }
  function Us(n, o, l, d) {
    return n = { tag: n, create: o, destroy: l, deps: d, next: null }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.lastEffect = n.next = n) : (l = o.lastEffect, l === null ? o.lastEffect = n.next = n : (d = l.next, l.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function Xg() {
    return fn().memoizedState;
  }
  function zl(n, o, l, d) {
    var y = Ln();
    ot.flags |= n, y.memoizedState = Us(1 | o, l, void 0, d === void 0 ? null : d);
  }
  function Ol(n, o, l, d) {
    var y = fn();
    d = d === void 0 ? null : d;
    var b = void 0;
    if (yt !== null) {
      var P = yt.memoizedState;
      if (b = P.destroy, d !== null && Qd(d, P.deps)) {
        y.memoizedState = Us(o, l, b, d);
        return;
      }
    }
    ot.flags |= n, y.memoizedState = Us(1 | o, l, b, d);
  }
  function Kg(n, o) {
    return zl(8390656, 8, n, o);
  }
  function nf(n, o) {
    return Ol(2048, 8, n, o);
  }
  function qg(n, o) {
    return Ol(4, 2, n, o);
  }
  function Qg(n, o) {
    return Ol(4, 4, n, o);
  }
  function Zg(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function Jg(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Ol(4, 4, Zg.bind(null, o, n), l);
  }
  function rf() {
  }
  function e0(n, o) {
    var l = fn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && Qd(o, d[1]) ? d[0] : (l.memoizedState = [n, o], n);
  }
  function t0(n, o) {
    var l = fn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && Qd(o, d[1]) ? d[0] : (n = n(), l.memoizedState = [n, o], n);
  }
  function n0(n, o, l) {
    return (_o & 21) === 0 ? (n.baseState && (n.baseState = !1, Ut = !0), n.memoizedState = l) : (xn(l, o) || (l = il(), ot.lanes |= l, So |= l, n.baseState = !0), o);
  }
  function tC(n, o) {
    var l = Ye;
    Ye = l !== 0 && 4 > l ? l : 4, n(!0);
    var d = qd.transition;
    qd.transition = {};
    try {
      n(!1), o();
    } finally {
      Ye = l, qd.transition = d;
    }
  }
  function r0() {
    return fn().memoizedState;
  }
  function nC(n, o, l) {
    var d = Vr(n);
    if (l = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null }, o0(n)) i0(o, l);
    else if (l = Dg(n, o, l, d), l !== null) {
      var y = $t();
      Sn(l, n, d, y), s0(l, o, d);
    }
  }
  function rC(n, o, l) {
    var d = Vr(n), y = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (o0(n)) i0(o, y);
    else {
      var b = n.alternate;
      if (n.lanes === 0 && (b === null || b.lanes === 0) && (b = o.lastRenderedReducer, b !== null)) try {
        var P = o.lastRenderedState, V = b(P, l);
        if (y.hasEagerState = !0, y.eagerState = V, xn(V, P)) {
          var G = o.interleaved;
          G === null ? (y.next = y, Wd(o)) : (y.next = G.next, G.next = y), o.interleaved = y;
          return;
        }
      } catch {
      } finally {
      }
      l = Dg(n, o, y, d), l !== null && (y = $t(), Sn(l, n, d, y), s0(l, o, d));
    }
  }
  function o0(n) {
    var o = n.alternate;
    return n === ot || o !== null && o === ot;
  }
  function i0(n, o) {
    Vs = Dl = !0;
    var l = n.pending;
    l === null ? o.next = o : (o.next = l.next, l.next = o), n.pending = o;
  }
  function s0(n, o, l) {
    if ((l & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, si(n, l);
    }
  }
  var Ll = { readContext: dn, useCallback: jt, useContext: jt, useEffect: jt, useImperativeHandle: jt, useInsertionEffect: jt, useLayoutEffect: jt, useMemo: jt, useReducer: jt, useRef: jt, useState: jt, useDebugValue: jt, useDeferredValue: jt, useTransition: jt, useMutableSource: jt, useSyncExternalStore: jt, useId: jt, unstable_isNewReconciler: !1 }, oC = { readContext: dn, useCallback: function(n, o) {
    return Ln().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: dn, useEffect: Kg, useImperativeHandle: function(n, o, l) {
    return l = l != null ? l.concat([n]) : null, zl(
      4194308,
      4,
      Zg.bind(null, o, n),
      l
    );
  }, useLayoutEffect: function(n, o) {
    return zl(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return zl(4, 2, n, o);
  }, useMemo: function(n, o) {
    var l = Ln();
    return o = o === void 0 ? null : o, n = n(), l.memoizedState = [n, o], n;
  }, useReducer: function(n, o, l) {
    var d = Ln();
    return o = l !== void 0 ? l(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = nC.bind(null, ot, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = Ln();
    return n = { current: n }, o.memoizedState = n;
  }, useState: Gg, useDebugValue: rf, useDeferredValue: function(n) {
    return Ln().memoizedState = n;
  }, useTransition: function() {
    var n = Gg(!1), o = n[0];
    return n = tC.bind(null, n[1]), Ln().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, l) {
    var d = ot, y = Ln();
    if (tt) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else {
      if (l = o(), St === null) throw Error(r(349));
      (_o & 30) !== 0 || Vg(d, o, l);
    }
    y.memoizedState = l;
    var b = { value: l, getSnapshot: o };
    return y.queue = b, Kg(Wg.bind(
      null,
      d,
      b,
      n
    ), [n]), d.flags |= 2048, Us(9, Bg.bind(null, d, b, l, o), void 0, null), l;
  }, useId: function() {
    var n = Ln(), o = St.identifierPrefix;
    if (tt) {
      var l = nr, d = tr;
      l = (d & ~(1 << 32 - Zt(d) - 1)).toString(32) + l, o = ":" + o + "R" + l, l = Bs++, 0 < l && (o += "H" + l.toString(32)), o += ":";
    } else l = eC++, o = ":" + o + "r" + l.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, iC = {
    readContext: dn,
    useCallback: e0,
    useContext: dn,
    useEffect: nf,
    useImperativeHandle: Jg,
    useInsertionEffect: qg,
    useLayoutEffect: Qg,
    useMemo: t0,
    useReducer: ef,
    useRef: Xg,
    useState: function() {
      return ef(Ws);
    },
    useDebugValue: rf,
    useDeferredValue: function(n) {
      var o = fn();
      return n0(o, yt.memoizedState, n);
    },
    useTransition: function() {
      var n = ef(Ws)[0], o = fn().memoizedState;
      return [n, o];
    },
    useMutableSource: Fg,
    useSyncExternalStore: Hg,
    useId: r0,
    unstable_isNewReconciler: !1
  }, sC = { readContext: dn, useCallback: e0, useContext: dn, useEffect: nf, useImperativeHandle: Jg, useInsertionEffect: qg, useLayoutEffect: Qg, useMemo: t0, useReducer: tf, useRef: Xg, useState: function() {
    return tf(Ws);
  }, useDebugValue: rf, useDeferredValue: function(n) {
    var o = fn();
    return yt === null ? o.memoizedState = n : n0(o, yt.memoizedState, n);
  }, useTransition: function() {
    var n = tf(Ws)[0], o = fn().memoizedState;
    return [n, o];
  }, useMutableSource: Fg, useSyncExternalStore: Hg, useId: r0, unstable_isNewReconciler: !1 };
  function bn(n, o) {
    if (n && n.defaultProps) {
      o = A({}, o), n = n.defaultProps;
      for (var l in n) o[l] === void 0 && (o[l] = n[l]);
      return o;
    }
    return o;
  }
  function of(n, o, l, d) {
    o = n.memoizedState, l = l(d, o), l = l == null ? o : A({}, o, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var $l = { isMounted: function(n) {
    return (n = n._reactInternals) ? Dn(n) === n : !1;
  }, enqueueSetState: function(n, o, l) {
    n = n._reactInternals;
    var d = $t(), y = Vr(n), b = or(d, y);
    b.payload = o, l != null && (b.callback = l), o = Lr(n, b, y), o !== null && (Sn(o, n, y, d), Il(o, n, y));
  }, enqueueReplaceState: function(n, o, l) {
    n = n._reactInternals;
    var d = $t(), y = Vr(n), b = or(d, y);
    b.tag = 1, b.payload = o, l != null && (b.callback = l), o = Lr(n, b, y), o !== null && (Sn(o, n, y, d), Il(o, n, y));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var l = $t(), d = Vr(n), y = or(l, d);
    y.tag = 2, o != null && (y.callback = o), o = Lr(n, y, d), o !== null && (Sn(o, n, d, l), Il(o, n, d));
  } };
  function a0(n, o, l, d, y, b, P) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, b, P) : o.prototype && o.prototype.isPureReactComponent ? !Is(l, d) || !Is(y, b) : !0;
  }
  function l0(n, o, l) {
    var d = !1, y = Dr, b = o.contextType;
    return typeof b == "object" && b !== null ? b = dn(b) : (y = Wt(o) ? vo : Tt.current, d = o.contextTypes, b = (d = d != null) ? gi(n, y) : Dr), o = new o(l, b), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = $l, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = y, n.__reactInternalMemoizedMaskedChildContext = b), o;
  }
  function c0(n, o, l, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(l, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(l, d), o.state !== n && $l.enqueueReplaceState(o, o.state, null);
  }
  function sf(n, o, l, d) {
    var y = n.stateNode;
    y.props = l, y.state = n.memoizedState, y.refs = {}, Ud(n);
    var b = o.contextType;
    typeof b == "object" && b !== null ? y.context = dn(b) : (b = Wt(o) ? vo : Tt.current, y.context = gi(n, b)), y.state = n.memoizedState, b = o.getDerivedStateFromProps, typeof b == "function" && (of(n, o, b, l), y.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof y.getSnapshotBeforeUpdate == "function" || typeof y.UNSAFE_componentWillMount != "function" && typeof y.componentWillMount != "function" || (o = y.state, typeof y.componentWillMount == "function" && y.componentWillMount(), typeof y.UNSAFE_componentWillMount == "function" && y.UNSAFE_componentWillMount(), o !== y.state && $l.enqueueReplaceState(y, y.state, null), Tl(n, l, y, d), y.state = n.memoizedState), typeof y.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function Si(n, o) {
    try {
      var l = "", d = o;
      do
        l += J(d), d = d.return;
      while (d);
      var y = l;
    } catch (b) {
      y = `
Error generating stack: ` + b.message + `
` + b.stack;
    }
    return { value: n, source: o, stack: y, digest: null };
  }
  function af(n, o, l) {
    return { value: n, source: null, stack: l ?? null, digest: o ?? null };
  }
  function lf(n, o) {
    try {
      console.error(o.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var aC = typeof WeakMap == "function" ? WeakMap : Map;
  function u0(n, o, l) {
    l = or(-1, l), l.tag = 3, l.payload = { element: null };
    var d = o.value;
    return l.callback = function() {
      Yl || (Yl = !0, _f = d), lf(n, o);
    }, l;
  }
  function d0(n, o, l) {
    l = or(-1, l), l.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var y = o.value;
      l.payload = function() {
        return d(y);
      }, l.callback = function() {
        lf(n, o);
      };
    }
    var b = n.stateNode;
    return b !== null && typeof b.componentDidCatch == "function" && (l.callback = function() {
      lf(n, o), typeof d != "function" && (Fr === null ? Fr = /* @__PURE__ */ new Set([this]) : Fr.add(this));
      var P = o.stack;
      this.componentDidCatch(o.value, { componentStack: P !== null ? P : "" });
    }), l;
  }
  function f0(n, o, l) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new aC();
      var y = /* @__PURE__ */ new Set();
      d.set(o, y);
    } else y = d.get(o), y === void 0 && (y = /* @__PURE__ */ new Set(), d.set(o, y));
    y.has(l) || (y.add(l), n = bC.bind(null, n, o, l), o.then(n, n));
  }
  function p0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function h0(n, o, l, d, y) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (o = or(-1, 1), o.tag = 2, Lr(l, o, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = y, n);
  }
  var lC = N.ReactCurrentOwner, Ut = !1;
  function Lt(n, o, l, d) {
    o.child = n === null ? Ag(o, null, l, d) : wi(o, n.child, l, d);
  }
  function m0(n, o, l, d, y) {
    l = l.render;
    var b = o.ref;
    return ki(o, y), d = Zd(n, o, l, d, b, y), l = Jd(), n !== null && !Ut ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~y, ir(n, o, y)) : (tt && l && Dd(o), o.flags |= 1, Lt(n, o, d, y), o.child);
  }
  function g0(n, o, l, d, y) {
    if (n === null) {
      var b = l.type;
      return typeof b == "function" && !Rf(b) && b.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (o.tag = 15, o.type = b, y0(n, o, b, d, y)) : (n = Zl(l.type, null, d, o, o.mode, y), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (b = n.child, (n.lanes & y) === 0) {
      var P = b.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Is, l(P, d) && n.ref === o.ref) return ir(n, o, y);
    }
    return o.flags |= 1, n = Wr(b, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function y0(n, o, l, d, y) {
    if (n !== null) {
      var b = n.memoizedProps;
      if (Is(b, d) && n.ref === o.ref) if (Ut = !1, o.pendingProps = d = b, (n.lanes & y) !== 0) (n.flags & 131072) !== 0 && (Ut = !0);
      else return o.lanes = n.lanes, ir(n, o, y);
    }
    return cf(n, o, l, d, y);
  }
  function v0(n, o, l) {
    var d = o.pendingProps, y = d.children, b = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, qe(Ei, nn), nn |= l;
    else {
      if ((l & 1073741824) === 0) return n = b !== null ? b.baseLanes | l : l, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, qe(Ei, nn), nn |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = b !== null ? b.baseLanes : l, qe(Ei, nn), nn |= d;
    }
    else b !== null ? (d = b.baseLanes | l, o.memoizedState = null) : d = l, qe(Ei, nn), nn |= d;
    return Lt(n, o, y, l), o.child;
  }
  function x0(n, o) {
    var l = o.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (o.flags |= 512, o.flags |= 2097152);
  }
  function cf(n, o, l, d, y) {
    var b = Wt(l) ? vo : Tt.current;
    return b = gi(o, b), ki(o, y), l = Zd(n, o, l, d, b, y), d = Jd(), n !== null && !Ut ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~y, ir(n, o, y)) : (tt && d && Dd(o), o.flags |= 1, Lt(n, o, l, y), o.child);
  }
  function w0(n, o, l, d, y) {
    if (Wt(l)) {
      var b = !0;
      _l(o);
    } else b = !1;
    if (ki(o, y), o.stateNode === null) Hl(n, o), l0(o, l, d), sf(o, l, d, y), d = !0;
    else if (n === null) {
      var P = o.stateNode, V = o.memoizedProps;
      P.props = V;
      var G = P.context, ie = l.contextType;
      typeof ie == "object" && ie !== null ? ie = dn(ie) : (ie = Wt(l) ? vo : Tt.current, ie = gi(o, ie));
      var de = l.getDerivedStateFromProps, pe = typeof de == "function" || typeof P.getSnapshotBeforeUpdate == "function";
      pe || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (V !== d || G !== ie) && c0(o, P, d, ie), Or = !1;
      var ue = o.memoizedState;
      P.state = ue, Tl(o, d, P, y), G = o.memoizedState, V !== d || ue !== G || Bt.current || Or ? (typeof de == "function" && (of(o, l, de, d), G = o.memoizedState), (V = Or || a0(o, l, V, d, ue, G, ie)) ? (pe || typeof P.UNSAFE_componentWillMount != "function" && typeof P.componentWillMount != "function" || (typeof P.componentWillMount == "function" && P.componentWillMount(), typeof P.UNSAFE_componentWillMount == "function" && P.UNSAFE_componentWillMount()), typeof P.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = G), P.props = d, P.state = G, P.context = ie, d = V) : (typeof P.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      P = o.stateNode, zg(n, o), V = o.memoizedProps, ie = o.type === o.elementType ? V : bn(o.type, V), P.props = ie, pe = o.pendingProps, ue = P.context, G = l.contextType, typeof G == "object" && G !== null ? G = dn(G) : (G = Wt(l) ? vo : Tt.current, G = gi(o, G));
      var we = l.getDerivedStateFromProps;
      (de = typeof we == "function" || typeof P.getSnapshotBeforeUpdate == "function") || typeof P.UNSAFE_componentWillReceiveProps != "function" && typeof P.componentWillReceiveProps != "function" || (V !== pe || ue !== G) && c0(o, P, d, G), Or = !1, ue = o.memoizedState, P.state = ue, Tl(o, d, P, y);
      var Se = o.memoizedState;
      V !== pe || ue !== Se || Bt.current || Or ? (typeof we == "function" && (of(o, l, we, d), Se = o.memoizedState), (ie = Or || a0(o, l, ie, d, ue, Se, G) || !1) ? (de || typeof P.UNSAFE_componentWillUpdate != "function" && typeof P.componentWillUpdate != "function" || (typeof P.componentWillUpdate == "function" && P.componentWillUpdate(d, Se, G), typeof P.UNSAFE_componentWillUpdate == "function" && P.UNSAFE_componentWillUpdate(d, Se, G)), typeof P.componentDidUpdate == "function" && (o.flags |= 4), typeof P.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof P.componentDidUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Se), P.props = d, P.state = Se, P.context = G, d = ie) : (typeof P.componentDidUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof P.getSnapshotBeforeUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return uf(n, o, l, d, b, y);
  }
  function uf(n, o, l, d, y, b) {
    x0(n, o);
    var P = (o.flags & 128) !== 0;
    if (!d && !P) return y && Cg(o, l, !1), ir(n, o, b);
    d = o.stateNode, lC.current = o;
    var V = P && typeof l.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && P ? (o.child = wi(o, n.child, null, b), o.child = wi(o, null, V, b)) : Lt(n, o, V, b), o.memoizedState = d.state, y && Cg(o, l, !0), o.child;
  }
  function b0(n) {
    var o = n.stateNode;
    o.pendingContext ? _g(n, o.pendingContext, o.pendingContext !== o.context) : o.context && _g(n, o.context, !1), Yd(n, o.containerInfo);
  }
  function k0(n, o, l, d, y) {
    return xi(), $d(y), o.flags |= 256, Lt(n, o, l, d), o.child;
  }
  var df = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ff(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function _0(n, o, l) {
    var d = o.pendingProps, y = rt.current, b = !1, P = (o.flags & 128) !== 0, V;
    if ((V = P) || (V = n !== null && n.memoizedState === null ? !1 : (y & 2) !== 0), V ? (b = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (y |= 1), qe(rt, y & 1), n === null)
      return Ld(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (P = d.children, n = d.fallback, b ? (d = o.mode, b = o.child, P = { mode: "hidden", children: P }, (d & 1) === 0 && b !== null ? (b.childLanes = 0, b.pendingProps = P) : b = Jl(P, d, 0, null), n = Mo(n, d, l, null), b.return = o, n.return = o, b.sibling = n, o.child = b, o.child.memoizedState = ff(l), o.memoizedState = df, n) : pf(o, P));
    if (y = n.memoizedState, y !== null && (V = y.dehydrated, V !== null)) return cC(n, o, P, d, V, y, l);
    if (b) {
      b = d.fallback, P = o.mode, y = n.child, V = y.sibling;
      var G = { mode: "hidden", children: d.children };
      return (P & 1) === 0 && o.child !== y ? (d = o.child, d.childLanes = 0, d.pendingProps = G, o.deletions = null) : (d = Wr(y, G), d.subtreeFlags = y.subtreeFlags & 14680064), V !== null ? b = Wr(V, b) : (b = Mo(b, P, l, null), b.flags |= 2), b.return = o, d.return = o, d.sibling = b, o.child = d, d = b, b = o.child, P = n.child.memoizedState, P = P === null ? ff(l) : { baseLanes: P.baseLanes | l, cachePool: null, transitions: P.transitions }, b.memoizedState = P, b.childLanes = n.childLanes & ~l, o.memoizedState = df, d;
    }
    return b = n.child, n = b.sibling, d = Wr(b, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = l), d.return = o, d.sibling = null, n !== null && (l = o.deletions, l === null ? (o.deletions = [n], o.flags |= 16) : l.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function pf(n, o) {
    return o = Jl({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function Fl(n, o, l, d) {
    return d !== null && $d(d), wi(o, n.child, null, l), n = pf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function cC(n, o, l, d, y, b, P) {
    if (l)
      return o.flags & 256 ? (o.flags &= -257, d = af(Error(r(422))), Fl(n, o, P, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (b = d.fallback, y = o.mode, d = Jl({ mode: "visible", children: d.children }, y, 0, null), b = Mo(b, y, P, null), b.flags |= 2, d.return = o, b.return = o, d.sibling = b, o.child = d, (o.mode & 1) !== 0 && wi(o, n.child, null, P), o.child.memoizedState = ff(P), o.memoizedState = df, b);
    if ((o.mode & 1) === 0) return Fl(n, o, P, null);
    if (y.data === "$!") {
      if (d = y.nextSibling && y.nextSibling.dataset, d) var V = d.dgst;
      return d = V, b = Error(r(419)), d = af(b, d, void 0), Fl(n, o, P, d);
    }
    if (V = (P & n.childLanes) !== 0, Ut || V) {
      if (d = St, d !== null) {
        switch (P & -P) {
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
        y = (y & (d.suspendedLanes | P)) !== 0 ? 0 : y, y !== 0 && y !== b.retryLane && (b.retryLane = y, rr(n, y), Sn(d, n, y, -1));
      }
      return Pf(), d = af(Error(r(421))), Fl(n, o, P, d);
    }
    return y.data === "$?" ? (o.flags |= 128, o.child = n.child, o = kC.bind(null, n), y._reactRetry = o, null) : (n = b.treeContext, tn = jr(y.nextSibling), en = o, tt = !0, wn = null, n !== null && (cn[un++] = tr, cn[un++] = nr, cn[un++] = xo, tr = n.id, nr = n.overflow, xo = o), o = pf(o, d.children), o.flags |= 4096, o);
  }
  function S0(n, o, l) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), Bd(n.return, o, l);
  }
  function hf(n, o, l, d, y) {
    var b = n.memoizedState;
    b === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: l, tailMode: y } : (b.isBackwards = o, b.rendering = null, b.renderingStartTime = 0, b.last = d, b.tail = l, b.tailMode = y);
  }
  function C0(n, o, l) {
    var d = o.pendingProps, y = d.revealOrder, b = d.tail;
    if (Lt(n, o, d.children, l), d = rt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && S0(n, l, o);
        else if (n.tag === 19) S0(n, l, o);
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
    if (qe(rt, d), (o.mode & 1) === 0) o.memoizedState = null;
    else switch (y) {
      case "forwards":
        for (l = o.child, y = null; l !== null; ) n = l.alternate, n !== null && jl(n) === null && (y = l), l = l.sibling;
        l = y, l === null ? (y = o.child, o.child = null) : (y = l.sibling, l.sibling = null), hf(o, !1, y, l, b);
        break;
      case "backwards":
        for (l = null, y = o.child, o.child = null; y !== null; ) {
          if (n = y.alternate, n !== null && jl(n) === null) {
            o.child = y;
            break;
          }
          n = y.sibling, y.sibling = l, l = y, y = n;
        }
        hf(o, !0, l, null, b);
        break;
      case "together":
        hf(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function Hl(n, o) {
    (o.mode & 1) === 0 && n !== null && (n.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function ir(n, o, l) {
    if (n !== null && (o.dependencies = n.dependencies), So |= o.lanes, (l & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, l = Wr(n, n.pendingProps), o.child = l, l.return = o; n.sibling !== null; ) n = n.sibling, l = l.sibling = Wr(n, n.pendingProps), l.return = o;
      l.sibling = null;
    }
    return o.child;
  }
  function uC(n, o, l) {
    switch (o.tag) {
      case 3:
        b0(o), xi();
        break;
      case 5:
        $g(o);
        break;
      case 1:
        Wt(o.type) && _l(o);
        break;
      case 4:
        Yd(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, y = o.memoizedProps.value;
        qe(Pl, d._currentValue), d._currentValue = y;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (qe(rt, rt.current & 1), o.flags |= 128, null) : (l & o.child.childLanes) !== 0 ? _0(n, o, l) : (qe(rt, rt.current & 1), n = ir(n, o, l), n !== null ? n.sibling : null);
        qe(rt, rt.current & 1);
        break;
      case 19:
        if (d = (l & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return C0(n, o, l);
          o.flags |= 128;
        }
        if (y = o.memoizedState, y !== null && (y.rendering = null, y.tail = null, y.lastEffect = null), qe(rt, rt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, v0(n, o, l);
    }
    return ir(n, o, l);
  }
  var E0, mf, N0, M0;
  E0 = function(n, o) {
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
  }, mf = function() {
  }, N0 = function(n, o, l, d) {
    var y = n.memoizedProps;
    if (y !== d) {
      n = o.stateNode, ko(On.current);
      var b = null;
      switch (l) {
        case "input":
          y = fe(n, y), d = fe(n, d), b = [];
          break;
        case "select":
          y = A({}, y, { value: void 0 }), d = A({}, d, { value: void 0 }), b = [];
          break;
        case "textarea":
          y = ve(n, y), d = ve(n, d), b = [];
          break;
        default:
          typeof y.onClick != "function" && typeof d.onClick == "function" && (n.onclick = wl);
      }
      co(l, d);
      var P;
      l = null;
      for (ie in y) if (!d.hasOwnProperty(ie) && y.hasOwnProperty(ie) && y[ie] != null) if (ie === "style") {
        var V = y[ie];
        for (P in V) V.hasOwnProperty(P) && (l || (l = {}), l[P] = "");
      } else ie !== "dangerouslySetInnerHTML" && ie !== "children" && ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && ie !== "autoFocus" && (s.hasOwnProperty(ie) ? b || (b = []) : (b = b || []).push(ie, null));
      for (ie in d) {
        var G = d[ie];
        if (V = y != null ? y[ie] : void 0, d.hasOwnProperty(ie) && G !== V && (G != null || V != null)) if (ie === "style") if (V) {
          for (P in V) !V.hasOwnProperty(P) || G && G.hasOwnProperty(P) || (l || (l = {}), l[P] = "");
          for (P in G) G.hasOwnProperty(P) && V[P] !== G[P] && (l || (l = {}), l[P] = G[P]);
        } else l || (b || (b = []), b.push(
          ie,
          l
        )), l = G;
        else ie === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, V = V ? V.__html : void 0, G != null && V !== G && (b = b || []).push(ie, G)) : ie === "children" ? typeof G != "string" && typeof G != "number" || (b = b || []).push(ie, "" + G) : ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && (s.hasOwnProperty(ie) ? (G != null && ie === "onScroll" && Ze("scroll", n), b || V === G || (b = [])) : (b = b || []).push(ie, G));
      }
      l && (b = b || []).push("style", l);
      var ie = b;
      (o.updateQueue = ie) && (o.flags |= 4);
    }
  }, M0 = function(n, o, l, d) {
    l !== d && (o.flags |= 4);
  };
  function Ys(n, o) {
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
  function At(n) {
    var o = n.alternate !== null && n.alternate.child === n.child, l = 0, d = 0;
    if (o) for (var y = n.child; y !== null; ) l |= y.lanes | y.childLanes, d |= y.subtreeFlags & 14680064, d |= y.flags & 14680064, y.return = n, y = y.sibling;
    else for (y = n.child; y !== null; ) l |= y.lanes | y.childLanes, d |= y.subtreeFlags, d |= y.flags, y.return = n, y = y.sibling;
    return n.subtreeFlags |= d, n.childLanes = l, o;
  }
  function dC(n, o, l) {
    var d = o.pendingProps;
    switch (zd(o), o.tag) {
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
        return At(o), null;
      case 1:
        return Wt(o.type) && kl(), At(o), null;
      case 3:
        return d = o.stateNode, _i(), Je(Bt), Je(Tt), Kd(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Nl(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, wn !== null && (Ef(wn), wn = null))), mf(n, o), At(o), null;
      case 5:
        Gd(o);
        var y = ko(Hs.current);
        if (l = o.type, n !== null && o.stateNode != null) N0(n, o, l, d, y), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return At(o), null;
          }
          if (n = ko(On.current), Nl(o)) {
            d = o.stateNode, l = o.type;
            var b = o.memoizedProps;
            switch (d[zn] = o, d[zs] = b, n = (o.mode & 1) !== 0, l) {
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
                for (y = 0; y < js.length; y++) Ze(js[y], d);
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
                xe(d, b), Ze("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!b.multiple }, Ze("invalid", d);
                break;
              case "textarea":
                Ne(d, b), Ze("invalid", d);
            }
            co(l, b), y = null;
            for (var P in b) if (b.hasOwnProperty(P)) {
              var V = b[P];
              P === "children" ? typeof V == "string" ? d.textContent !== V && (b.suppressHydrationWarning !== !0 && xl(d.textContent, V, n), y = ["children", V]) : typeof V == "number" && d.textContent !== "" + V && (b.suppressHydrationWarning !== !0 && xl(
                d.textContent,
                V,
                n
              ), y = ["children", "" + V]) : s.hasOwnProperty(P) && V != null && P === "onScroll" && Ze("scroll", d);
            }
            switch (l) {
              case "input":
                me(d), Ke(d, b, !0);
                break;
              case "textarea":
                me(d), ze(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof b.onClick == "function" && (d.onclick = wl);
            }
            d = y, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            P = y.nodeType === 9 ? y : y.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = Le(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = P.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = P.createElement(l, { is: d.is }) : (n = P.createElement(l), l === "select" && (P = n, d.multiple ? P.multiple = !0 : d.size && (P.size = d.size))) : n = P.createElementNS(n, l), n[zn] = o, n[zs] = d, E0(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (P = us(l, d), l) {
                case "dialog":
                  Ze("cancel", n), Ze("close", n), y = d;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ze("load", n), y = d;
                  break;
                case "video":
                case "audio":
                  for (y = 0; y < js.length; y++) Ze(js[y], n);
                  y = d;
                  break;
                case "source":
                  Ze("error", n), y = d;
                  break;
                case "img":
                case "image":
                case "link":
                  Ze(
                    "error",
                    n
                  ), Ze("load", n), y = d;
                  break;
                case "details":
                  Ze("toggle", n), y = d;
                  break;
                case "input":
                  xe(n, d), y = fe(n, d), Ze("invalid", n);
                  break;
                case "option":
                  y = d;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!d.multiple }, y = A({}, d, { value: void 0 }), Ze("invalid", n);
                  break;
                case "textarea":
                  Ne(n, d), y = ve(n, d), Ze("invalid", n);
                  break;
                default:
                  y = d;
              }
              co(l, y), V = y;
              for (b in V) if (V.hasOwnProperty(b)) {
                var G = V[b];
                b === "style" ? lo(n, G) : b === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, G != null && Vt(n, G)) : b === "children" ? typeof G == "string" ? (l !== "textarea" || G !== "") && It(n, G) : typeof G == "number" && It(n, "" + G) : b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && b !== "autoFocus" && (s.hasOwnProperty(b) ? G != null && b === "onScroll" && Ze("scroll", n) : G != null && E(n, b, G, P));
              }
              switch (l) {
                case "input":
                  me(n), Ke(n, d, !1);
                  break;
                case "textarea":
                  me(n), ze(n);
                  break;
                case "option":
                  d.value != null && n.setAttribute("value", "" + q(d.value));
                  break;
                case "select":
                  n.multiple = !!d.multiple, b = d.value, b != null ? le(n, !!d.multiple, b, !1) : d.defaultValue != null && le(
                    n,
                    !!d.multiple,
                    d.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof y.onClick == "function" && (n.onclick = wl);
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
        return At(o), null;
      case 6:
        if (n && o.stateNode != null) M0(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (l = ko(Hs.current), ko(On.current), Nl(o)) {
            if (d = o.stateNode, l = o.memoizedProps, d[zn] = o, (b = d.nodeValue !== l) && (n = en, n !== null)) switch (n.tag) {
              case 3:
                xl(d.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && xl(d.nodeValue, l, (n.mode & 1) !== 0);
            }
            b && (o.flags |= 4);
          } else d = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(d), d[zn] = o, o.stateNode = d;
        }
        return At(o), null;
      case 13:
        if (Je(rt), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (tt && tn !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) Ig(), xi(), o.flags |= 98560, b = !1;
          else if (b = Nl(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!b) throw Error(r(318));
              if (b = o.memoizedState, b = b !== null ? b.dehydrated : null, !b) throw Error(r(317));
              b[zn] = o;
            } else xi(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            At(o), b = !1;
          } else wn !== null && (Ef(wn), wn = null), b = !0;
          if (!b) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = l, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (rt.current & 1) !== 0 ? vt === 0 && (vt = 3) : Pf())), o.updateQueue !== null && (o.flags |= 4), At(o), null);
      case 4:
        return _i(), mf(n, o), n === null && As(o.stateNode.containerInfo), At(o), null;
      case 10:
        return Vd(o.type._context), At(o), null;
      case 17:
        return Wt(o.type) && kl(), At(o), null;
      case 19:
        if (Je(rt), b = o.memoizedState, b === null) return At(o), null;
        if (d = (o.flags & 128) !== 0, P = b.rendering, P === null) if (d) Ys(b, !1);
        else {
          if (vt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (P = jl(n), P !== null) {
              for (o.flags |= 128, Ys(b, !1), d = P.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = l, l = o.child; l !== null; ) b = l, n = d, b.flags &= 14680066, P = b.alternate, P === null ? (b.childLanes = 0, b.lanes = n, b.child = null, b.subtreeFlags = 0, b.memoizedProps = null, b.memoizedState = null, b.updateQueue = null, b.dependencies = null, b.stateNode = null) : (b.childLanes = P.childLanes, b.lanes = P.lanes, b.child = P.child, b.subtreeFlags = 0, b.deletions = null, b.memoizedProps = P.memoizedProps, b.memoizedState = P.memoizedState, b.updateQueue = P.updateQueue, b.type = P.type, n = P.dependencies, b.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return qe(rt, rt.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          b.tail !== null && nt() > Ni && (o.flags |= 128, d = !0, Ys(b, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = jl(P), n !== null) {
            if (o.flags |= 128, d = !0, l = n.updateQueue, l !== null && (o.updateQueue = l, o.flags |= 4), Ys(b, !0), b.tail === null && b.tailMode === "hidden" && !P.alternate && !tt) return At(o), null;
          } else 2 * nt() - b.renderingStartTime > Ni && l !== 1073741824 && (o.flags |= 128, d = !0, Ys(b, !1), o.lanes = 4194304);
          b.isBackwards ? (P.sibling = o.child, o.child = P) : (l = b.last, l !== null ? l.sibling = P : o.child = P, b.last = P);
        }
        return b.tail !== null ? (o = b.tail, b.rendering = o, b.tail = o.sibling, b.renderingStartTime = nt(), o.sibling = null, l = rt.current, qe(rt, d ? l & 1 | 2 : l & 1), o) : (At(o), null);
      case 22:
      case 23:
        return Mf(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (nn & 1073741824) !== 0 && (At(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : At(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function fC(n, o) {
    switch (zd(o), o.tag) {
      case 1:
        return Wt(o.type) && kl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return _i(), Je(Bt), Je(Tt), Kd(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return Gd(o), null;
      case 13:
        if (Je(rt), n = o.memoizedState, n !== null && n.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          xi();
        }
        return n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 19:
        return Je(rt), null;
      case 4:
        return _i(), null;
      case 10:
        return Vd(o.type._context), null;
      case 22:
      case 23:
        return Mf(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Vl = !1, Dt = !1, pC = typeof WeakSet == "function" ? WeakSet : Set, ke = null;
  function Ci(n, o) {
    var l = n.ref;
    if (l !== null) if (typeof l == "function") try {
      l(null);
    } catch (d) {
      at(n, o, d);
    }
    else l.current = null;
  }
  function gf(n, o, l) {
    try {
      l();
    } catch (d) {
      at(n, o, d);
    }
  }
  var P0 = !1;
  function hC(n, o) {
    if (Nd = ll, n = ag(), xd(n)) {
      if ("selectionStart" in n) var l = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        l = (l = n.ownerDocument) && l.defaultView || window;
        var d = l.getSelection && l.getSelection();
        if (d && d.rangeCount !== 0) {
          l = d.anchorNode;
          var y = d.anchorOffset, b = d.focusNode;
          d = d.focusOffset;
          try {
            l.nodeType, b.nodeType;
          } catch {
            l = null;
            break e;
          }
          var P = 0, V = -1, G = -1, ie = 0, de = 0, pe = n, ue = null;
          t: for (; ; ) {
            for (var we; pe !== l || y !== 0 && pe.nodeType !== 3 || (V = P + y), pe !== b || d !== 0 && pe.nodeType !== 3 || (G = P + d), pe.nodeType === 3 && (P += pe.nodeValue.length), (we = pe.firstChild) !== null; )
              ue = pe, pe = we;
            for (; ; ) {
              if (pe === n) break t;
              if (ue === l && ++ie === y && (V = P), ue === b && ++de === d && (G = P), (we = pe.nextSibling) !== null) break;
              pe = ue, ue = pe.parentNode;
            }
            pe = we;
          }
          l = V === -1 || G === -1 ? null : { start: V, end: G };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (Md = { focusedElem: n, selectionRange: l }, ll = !1, ke = o; ke !== null; ) if (o = ke, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, ke = n;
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
              var Ce = Se.memoizedProps, ct = Se.memoizedState, te = o.stateNode, K = te.getSnapshotBeforeUpdate(o.elementType === o.type ? Ce : bn(o.type, Ce), ct);
              te.__reactInternalSnapshotBeforeUpdate = K;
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
        at(o, o.return, ye);
      }
      if (n = o.sibling, n !== null) {
        n.return = o.return, ke = n;
        break;
      }
      ke = o.return;
    }
    return Se = P0, P0 = !1, Se;
  }
  function Gs(n, o, l) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var y = d = d.next;
      do {
        if ((y.tag & n) === n) {
          var b = y.destroy;
          y.destroy = void 0, b !== void 0 && gf(o, l, b);
        }
        y = y.next;
      } while (y !== d);
    }
  }
  function Bl(n, o) {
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
  function yf(n) {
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
  function R0(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, R0(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[zn], delete o[zs], delete o[Td], delete o[qS], delete o[QS])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function I0(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function T0(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || I0(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function vf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.nodeType === 8 ? l.parentNode.insertBefore(n, o) : l.insertBefore(n, o) : (l.nodeType === 8 ? (o = l.parentNode, o.insertBefore(n, l)) : (o = l, o.appendChild(n)), l = l._reactRootContainer, l != null || o.onclick !== null || (o.onclick = wl));
    else if (d !== 4 && (n = n.child, n !== null)) for (vf(n, o, l), n = n.sibling; n !== null; ) vf(n, o, l), n = n.sibling;
  }
  function xf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.insertBefore(n, o) : l.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (xf(n, o, l), n = n.sibling; n !== null; ) xf(n, o, l), n = n.sibling;
  }
  var Mt = null, kn = !1;
  function $r(n, o, l) {
    for (l = l.child; l !== null; ) j0(n, o, l), l = l.sibling;
  }
  function j0(n, o, l) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function") try {
      Qt.onCommitFiberUnmount(ri, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        Dt || Ci(l, o);
      case 6:
        var d = Mt, y = kn;
        Mt = null, $r(n, o, l), Mt = d, kn = y, Mt !== null && (kn ? (n = Mt, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : Mt.removeChild(l.stateNode));
        break;
      case 18:
        Mt !== null && (kn ? (n = Mt, l = l.stateNode, n.nodeType === 8 ? Id(n.parentNode, l) : n.nodeType === 1 && Id(n, l), Cs(n)) : Id(Mt, l.stateNode));
        break;
      case 4:
        d = Mt, y = kn, Mt = l.stateNode.containerInfo, kn = !0, $r(n, o, l), Mt = d, kn = y;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Dt && (d = l.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          y = d = d.next;
          do {
            var b = y, P = b.destroy;
            b = b.tag, P !== void 0 && ((b & 2) !== 0 || (b & 4) !== 0) && gf(l, o, P), y = y.next;
          } while (y !== d);
        }
        $r(n, o, l);
        break;
      case 1:
        if (!Dt && (Ci(l, o), d = l.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = l.memoizedProps, d.state = l.memoizedState, d.componentWillUnmount();
        } catch (V) {
          at(l, o, V);
        }
        $r(n, o, l);
        break;
      case 21:
        $r(n, o, l);
        break;
      case 22:
        l.mode & 1 ? (Dt = (d = Dt) || l.memoizedState !== null, $r(n, o, l), Dt = d) : $r(n, o, l);
        break;
      default:
        $r(n, o, l);
    }
  }
  function A0(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new pC()), o.forEach(function(d) {
        var y = _C.bind(null, n, d);
        l.has(d) || (l.add(d), d.then(y, y));
      });
    }
  }
  function _n(n, o) {
    var l = o.deletions;
    if (l !== null) for (var d = 0; d < l.length; d++) {
      var y = l[d];
      try {
        var b = n, P = o, V = P;
        e: for (; V !== null; ) {
          switch (V.tag) {
            case 5:
              Mt = V.stateNode, kn = !1;
              break e;
            case 3:
              Mt = V.stateNode.containerInfo, kn = !0;
              break e;
            case 4:
              Mt = V.stateNode.containerInfo, kn = !0;
              break e;
          }
          V = V.return;
        }
        if (Mt === null) throw Error(r(160));
        j0(b, P, y), Mt = null, kn = !1;
        var G = y.alternate;
        G !== null && (G.return = null), y.return = null;
      } catch (ie) {
        at(y, o, ie);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) D0(o, n), o = o.sibling;
  }
  function D0(n, o) {
    var l = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (_n(o, n), $n(n), d & 4) {
          try {
            Gs(3, n, n.return), Bl(3, n);
          } catch (Ce) {
            at(n, n.return, Ce);
          }
          try {
            Gs(5, n, n.return);
          } catch (Ce) {
            at(n, n.return, Ce);
          }
        }
        break;
      case 1:
        _n(o, n), $n(n), d & 512 && l !== null && Ci(l, l.return);
        break;
      case 5:
        if (_n(o, n), $n(n), d & 512 && l !== null && Ci(l, l.return), n.flags & 32) {
          var y = n.stateNode;
          try {
            It(y, "");
          } catch (Ce) {
            at(n, n.return, Ce);
          }
        }
        if (d & 4 && (y = n.stateNode, y != null)) {
          var b = n.memoizedProps, P = l !== null ? l.memoizedProps : b, V = n.type, G = n.updateQueue;
          if (n.updateQueue = null, G !== null) try {
            V === "input" && b.type === "radio" && b.name != null && je(y, b), us(V, P);
            var ie = us(V, b);
            for (P = 0; P < G.length; P += 2) {
              var de = G[P], pe = G[P + 1];
              de === "style" ? lo(y, pe) : de === "dangerouslySetInnerHTML" ? Vt(y, pe) : de === "children" ? It(y, pe) : E(y, de, pe, ie);
            }
            switch (V) {
              case "input":
                Re(y, b);
                break;
              case "textarea":
                De(y, b);
                break;
              case "select":
                var ue = y._wrapperState.wasMultiple;
                y._wrapperState.wasMultiple = !!b.multiple;
                var we = b.value;
                we != null ? le(y, !!b.multiple, we, !1) : ue !== !!b.multiple && (b.defaultValue != null ? le(
                  y,
                  !!b.multiple,
                  b.defaultValue,
                  !0
                ) : le(y, !!b.multiple, b.multiple ? [] : "", !1));
            }
            y[zs] = b;
          } catch (Ce) {
            at(n, n.return, Ce);
          }
        }
        break;
      case 6:
        if (_n(o, n), $n(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          y = n.stateNode, b = n.memoizedProps;
          try {
            y.nodeValue = b;
          } catch (Ce) {
            at(n, n.return, Ce);
          }
        }
        break;
      case 3:
        if (_n(o, n), $n(n), d & 4 && l !== null && l.memoizedState.isDehydrated) try {
          Cs(o.containerInfo);
        } catch (Ce) {
          at(n, n.return, Ce);
        }
        break;
      case 4:
        _n(o, n), $n(n);
        break;
      case 13:
        _n(o, n), $n(n), y = n.child, y.flags & 8192 && (b = y.memoizedState !== null, y.stateNode.isHidden = b, !b || y.alternate !== null && y.alternate.memoizedState !== null || (kf = nt())), d & 4 && A0(n);
        break;
      case 22:
        if (de = l !== null && l.memoizedState !== null, n.mode & 1 ? (Dt = (ie = Dt) || de, _n(o, n), Dt = ie) : _n(o, n), $n(n), d & 8192) {
          if (ie = n.memoizedState !== null, (n.stateNode.isHidden = ie) && !de && (n.mode & 1) !== 0) for (ke = n, de = n.child; de !== null; ) {
            for (pe = ke = de; ke !== null; ) {
              switch (ue = ke, we = ue.child, ue.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Gs(4, ue, ue.return);
                  break;
                case 1:
                  Ci(ue, ue.return);
                  var Se = ue.stateNode;
                  if (typeof Se.componentWillUnmount == "function") {
                    d = ue, l = ue.return;
                    try {
                      o = d, Se.props = o.memoizedProps, Se.state = o.memoizedState, Se.componentWillUnmount();
                    } catch (Ce) {
                      at(d, l, Ce);
                    }
                  }
                  break;
                case 5:
                  Ci(ue, ue.return);
                  break;
                case 22:
                  if (ue.memoizedState !== null) {
                    L0(pe);
                    continue;
                  }
              }
              we !== null ? (we.return = ue, ke = we) : L0(pe);
            }
            de = de.sibling;
          }
          e: for (de = null, pe = n; ; ) {
            if (pe.tag === 5) {
              if (de === null) {
                de = pe;
                try {
                  y = pe.stateNode, ie ? (b = y.style, typeof b.setProperty == "function" ? b.setProperty("display", "none", "important") : b.display = "none") : (V = pe.stateNode, G = pe.memoizedProps.style, P = G != null && G.hasOwnProperty("display") ? G.display : null, V.style.display = vn("display", P));
                } catch (Ce) {
                  at(n, n.return, Ce);
                }
              }
            } else if (pe.tag === 6) {
              if (de === null) try {
                pe.stateNode.nodeValue = ie ? "" : pe.memoizedProps;
              } catch (Ce) {
                at(n, n.return, Ce);
              }
            } else if ((pe.tag !== 22 && pe.tag !== 23 || pe.memoizedState === null || pe === n) && pe.child !== null) {
              pe.child.return = pe, pe = pe.child;
              continue;
            }
            if (pe === n) break e;
            for (; pe.sibling === null; ) {
              if (pe.return === null || pe.return === n) break e;
              de === pe && (de = null), pe = pe.return;
            }
            de === pe && (de = null), pe.sibling.return = pe.return, pe = pe.sibling;
          }
        }
        break;
      case 19:
        _n(o, n), $n(n), d & 4 && A0(n);
        break;
      case 21:
        break;
      default:
        _n(
          o,
          n
        ), $n(n);
    }
  }
  function $n(n) {
    var o = n.flags;
    if (o & 2) {
      try {
        e: {
          for (var l = n.return; l !== null; ) {
            if (I0(l)) {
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
            d.flags & 32 && (It(y, ""), d.flags &= -33);
            var b = T0(n);
            xf(n, b, y);
            break;
          case 3:
          case 4:
            var P = d.stateNode.containerInfo, V = T0(n);
            vf(n, V, P);
            break;
          default:
            throw Error(r(161));
        }
      } catch (G) {
        at(n, n.return, G);
      }
      n.flags &= -3;
    }
    o & 4096 && (n.flags &= -4097);
  }
  function mC(n, o, l) {
    ke = n, z0(n);
  }
  function z0(n, o, l) {
    for (var d = (n.mode & 1) !== 0; ke !== null; ) {
      var y = ke, b = y.child;
      if (y.tag === 22 && d) {
        var P = y.memoizedState !== null || Vl;
        if (!P) {
          var V = y.alternate, G = V !== null && V.memoizedState !== null || Dt;
          V = Vl;
          var ie = Dt;
          if (Vl = P, (Dt = G) && !ie) for (ke = y; ke !== null; ) P = ke, G = P.child, P.tag === 22 && P.memoizedState !== null ? $0(y) : G !== null ? (G.return = P, ke = G) : $0(y);
          for (; b !== null; ) ke = b, z0(b), b = b.sibling;
          ke = y, Vl = V, Dt = ie;
        }
        O0(n);
      } else (y.subtreeFlags & 8772) !== 0 && b !== null ? (b.return = y, ke = b) : O0(n);
    }
  }
  function O0(n) {
    for (; ke !== null; ) {
      var o = ke;
      if ((o.flags & 8772) !== 0) {
        var l = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              Dt || Bl(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !Dt) if (l === null) d.componentDidMount();
              else {
                var y = o.elementType === o.type ? l.memoizedProps : bn(o.type, l.memoizedProps);
                d.componentDidUpdate(y, l.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var b = o.updateQueue;
              b !== null && Lg(o, b, d);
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
                Lg(o, P, l);
              }
              break;
            case 5:
              var V = o.stateNode;
              if (l === null && o.flags & 4) {
                l = V;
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
                var ie = o.alternate;
                if (ie !== null) {
                  var de = ie.memoizedState;
                  if (de !== null) {
                    var pe = de.dehydrated;
                    pe !== null && Cs(pe);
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
          Dt || o.flags & 512 && yf(o);
        } catch (ue) {
          at(o, o.return, ue);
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
  function L0(n) {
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
  function $0(n) {
    for (; ke !== null; ) {
      var o = ke;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var l = o.return;
            try {
              Bl(4, o);
            } catch (G) {
              at(o, l, G);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var y = o.return;
              try {
                d.componentDidMount();
              } catch (G) {
                at(o, y, G);
              }
            }
            var b = o.return;
            try {
              yf(o);
            } catch (G) {
              at(o, b, G);
            }
            break;
          case 5:
            var P = o.return;
            try {
              yf(o);
            } catch (G) {
              at(o, P, G);
            }
        }
      } catch (G) {
        at(o, o.return, G);
      }
      if (o === n) {
        ke = null;
        break;
      }
      var V = o.sibling;
      if (V !== null) {
        V.return = o.return, ke = V;
        break;
      }
      ke = o.return;
    }
  }
  var gC = Math.ceil, Wl = N.ReactCurrentDispatcher, wf = N.ReactCurrentOwner, pn = N.ReactCurrentBatchConfig, Be = 0, St = null, pt = null, Pt = 0, nn = 0, Ei = Ar(0), vt = 0, Xs = null, So = 0, Ul = 0, bf = 0, Ks = null, Yt = null, kf = 0, Ni = 1 / 0, sr = null, Yl = !1, _f = null, Fr = null, Gl = !1, Hr = null, Xl = 0, qs = 0, Sf = null, Kl = -1, ql = 0;
  function $t() {
    return (Be & 6) !== 0 ? nt() : Kl !== -1 ? Kl : Kl = nt();
  }
  function Vr(n) {
    return (n.mode & 1) === 0 ? 1 : (Be & 2) !== 0 && Pt !== 0 ? Pt & -Pt : JS.transition !== null ? (ql === 0 && (ql = il()), ql) : (n = Ye, n !== 0 || (n = window.event, n = n === void 0 ? 16 : Hm(n.type)), n);
  }
  function Sn(n, o, l, d) {
    if (50 < qs) throw qs = 0, Sf = null, Error(r(185));
    go(n, l, d), ((Be & 2) === 0 || n !== St) && (n === St && ((Be & 2) === 0 && (Ul |= l), vt === 4 && Br(n, Pt)), Gt(n, d), l === 1 && Be === 0 && (o.mode & 1) === 0 && (Ni = nt() + 500, Sl && zr()));
  }
  function Gt(n, o) {
    var l = n.callbackNode;
    ol(n, o);
    var d = Zn(n, n === St ? Pt : 0);
    if (d === 0) l !== null && el(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (l != null && el(l), o === 1) n.tag === 0 ? ZS(H0.bind(null, n)) : Eg(H0.bind(null, n)), XS(function() {
        (Be & 6) === 0 && zr();
      }), l = null;
      else {
        switch (jm(d)) {
          case 1:
            l = xs;
            break;
          case 4:
            l = nl;
            break;
          case 16:
            l = ni;
            break;
          case 536870912:
            l = rl;
            break;
          default:
            l = ni;
        }
        l = K0(l, F0.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = l;
    }
  }
  function F0(n, o) {
    if (Kl = -1, ql = 0, (Be & 6) !== 0) throw Error(r(327));
    var l = n.callbackNode;
    if (Mi() && n.callbackNode !== l) return null;
    var d = Zn(n, n === St ? Pt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = Ql(n, d);
    else {
      o = d;
      var y = Be;
      Be |= 2;
      var b = B0();
      (St !== n || Pt !== o) && (sr = null, Ni = nt() + 500, Eo(n, o));
      do
        try {
          xC();
          break;
        } catch (V) {
          V0(n, V);
        }
      while (!0);
      Hd(), Wl.current = b, Be = y, pt !== null ? o = 0 : (St = null, Pt = 0, o = vt);
    }
    if (o !== 0) {
      if (o === 2 && (y = ws(n), y !== 0 && (d = y, o = Cf(n, y))), o === 1) throw l = Xs, Eo(n, 0), Br(n, d), Gt(n, nt()), l;
      if (o === 6) Br(n, d);
      else {
        if (y = n.current.alternate, (d & 30) === 0 && !yC(y) && (o = Ql(n, d), o === 2 && (b = ws(n), b !== 0 && (d = b, o = Cf(n, b))), o === 1)) throw l = Xs, Eo(n, 0), Br(n, d), Gt(n, nt()), l;
        switch (n.finishedWork = y, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            No(n, Yt, sr);
            break;
          case 3:
            if (Br(n, d), (d & 130023424) === d && (o = kf + 500 - nt(), 10 < o)) {
              if (Zn(n, 0) !== 0) break;
              if (y = n.suspendedLanes, (y & d) !== d) {
                $t(), n.pingedLanes |= n.suspendedLanes & y;
                break;
              }
              n.timeoutHandle = Rd(No.bind(null, n, Yt, sr), o);
              break;
            }
            No(n, Yt, sr);
            break;
          case 4:
            if (Br(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, y = -1; 0 < d; ) {
              var P = 31 - Zt(d);
              b = 1 << P, P = o[P], P > y && (y = P), d &= ~b;
            }
            if (d = y, d = nt() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * gC(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Rd(No.bind(null, n, Yt, sr), d);
              break;
            }
            No(n, Yt, sr);
            break;
          case 5:
            No(n, Yt, sr);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return Gt(n, nt()), n.callbackNode === l ? F0.bind(null, n) : null;
  }
  function Cf(n, o) {
    var l = Ks;
    return n.current.memoizedState.isDehydrated && (Eo(n, o).flags |= 256), n = Ql(n, o), n !== 2 && (o = Yt, Yt = l, o !== null && Ef(o)), n;
  }
  function Ef(n) {
    Yt === null ? Yt = n : Yt.push.apply(Yt, n);
  }
  function yC(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var l = o.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var d = 0; d < l.length; d++) {
          var y = l[d], b = y.getSnapshot;
          y = y.value;
          try {
            if (!xn(b(), y)) return !1;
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
  function Br(n, o) {
    for (o &= ~bf, o &= ~Ul, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var l = 31 - Zt(o), d = 1 << l;
      n[l] = -1, o &= ~d;
    }
  }
  function H0(n) {
    if ((Be & 6) !== 0) throw Error(r(327));
    Mi();
    var o = Zn(n, 0);
    if ((o & 1) === 0) return Gt(n, nt()), null;
    var l = Ql(n, o);
    if (n.tag !== 0 && l === 2) {
      var d = ws(n);
      d !== 0 && (o = d, l = Cf(n, d));
    }
    if (l === 1) throw l = Xs, Eo(n, 0), Br(n, o), Gt(n, nt()), l;
    if (l === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, No(n, Yt, sr), Gt(n, nt()), null;
  }
  function Nf(n, o) {
    var l = Be;
    Be |= 1;
    try {
      return n(o);
    } finally {
      Be = l, Be === 0 && (Ni = nt() + 500, Sl && zr());
    }
  }
  function Co(n) {
    Hr !== null && Hr.tag === 0 && (Be & 6) === 0 && Mi();
    var o = Be;
    Be |= 1;
    var l = pn.transition, d = Ye;
    try {
      if (pn.transition = null, Ye = 1, n) return n();
    } finally {
      Ye = d, pn.transition = l, Be = o, (Be & 6) === 0 && zr();
    }
  }
  function Mf() {
    nn = Ei.current, Je(Ei);
  }
  function Eo(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, GS(l)), pt !== null) for (l = pt.return; l !== null; ) {
      var d = l;
      switch (zd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && kl();
          break;
        case 3:
          _i(), Je(Bt), Je(Tt), Kd();
          break;
        case 5:
          Gd(d);
          break;
        case 4:
          _i();
          break;
        case 13:
          Je(rt);
          break;
        case 19:
          Je(rt);
          break;
        case 10:
          Vd(d.type._context);
          break;
        case 22:
        case 23:
          Mf();
      }
      l = l.return;
    }
    if (St = n, pt = n = Wr(n.current, null), Pt = nn = o, vt = 0, Xs = null, bf = Ul = So = 0, Yt = Ks = null, bo !== null) {
      for (o = 0; o < bo.length; o++) if (l = bo[o], d = l.interleaved, d !== null) {
        l.interleaved = null;
        var y = d.next, b = l.pending;
        if (b !== null) {
          var P = b.next;
          b.next = y, d.next = P;
        }
        l.pending = d;
      }
      bo = null;
    }
    return n;
  }
  function V0(n, o) {
    do {
      var l = pt;
      try {
        if (Hd(), Al.current = Ll, Dl) {
          for (var d = ot.memoizedState; d !== null; ) {
            var y = d.queue;
            y !== null && (y.pending = null), d = d.next;
          }
          Dl = !1;
        }
        if (_o = 0, _t = yt = ot = null, Vs = !1, Bs = 0, wf.current = null, l === null || l.return === null) {
          vt = 1, Xs = o, pt = null;
          break;
        }
        e: {
          var b = n, P = l.return, V = l, G = o;
          if (o = Pt, V.flags |= 32768, G !== null && typeof G == "object" && typeof G.then == "function") {
            var ie = G, de = V, pe = de.tag;
            if ((de.mode & 1) === 0 && (pe === 0 || pe === 11 || pe === 15)) {
              var ue = de.alternate;
              ue ? (de.updateQueue = ue.updateQueue, de.memoizedState = ue.memoizedState, de.lanes = ue.lanes) : (de.updateQueue = null, de.memoizedState = null);
            }
            var we = p0(P);
            if (we !== null) {
              we.flags &= -257, h0(we, P, V, b, o), we.mode & 1 && f0(b, ie, o), o = we, G = ie;
              var Se = o.updateQueue;
              if (Se === null) {
                var Ce = /* @__PURE__ */ new Set();
                Ce.add(G), o.updateQueue = Ce;
              } else Se.add(G);
              break e;
            } else {
              if ((o & 1) === 0) {
                f0(b, ie, o), Pf();
                break e;
              }
              G = Error(r(426));
            }
          } else if (tt && V.mode & 1) {
            var ct = p0(P);
            if (ct !== null) {
              (ct.flags & 65536) === 0 && (ct.flags |= 256), h0(ct, P, V, b, o), $d(Si(G, V));
              break e;
            }
          }
          b = G = Si(G, V), vt !== 4 && (vt = 2), Ks === null ? Ks = [b] : Ks.push(b), b = P;
          do {
            switch (b.tag) {
              case 3:
                b.flags |= 65536, o &= -o, b.lanes |= o;
                var te = u0(b, G, o);
                Og(b, te);
                break e;
              case 1:
                V = G;
                var K = b.type, ne = b.stateNode;
                if ((b.flags & 128) === 0 && (typeof K.getDerivedStateFromError == "function" || ne !== null && typeof ne.componentDidCatch == "function" && (Fr === null || !Fr.has(ne)))) {
                  b.flags |= 65536, o &= -o, b.lanes |= o;
                  var ye = d0(b, V, o);
                  Og(b, ye);
                  break e;
                }
            }
            b = b.return;
          } while (b !== null);
        }
        U0(l);
      } catch (Ee) {
        o = Ee, pt === l && l !== null && (pt = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function B0() {
    var n = Wl.current;
    return Wl.current = Ll, n === null ? Ll : n;
  }
  function Pf() {
    (vt === 0 || vt === 3 || vt === 2) && (vt = 4), St === null || (So & 268435455) === 0 && (Ul & 268435455) === 0 || Br(St, Pt);
  }
  function Ql(n, o) {
    var l = Be;
    Be |= 2;
    var d = B0();
    (St !== n || Pt !== o) && (sr = null, Eo(n, o));
    do
      try {
        vC();
        break;
      } catch (y) {
        V0(n, y);
      }
    while (!0);
    if (Hd(), Be = l, Wl.current = d, pt !== null) throw Error(r(261));
    return St = null, Pt = 0, vt;
  }
  function vC() {
    for (; pt !== null; ) W0(pt);
  }
  function xC() {
    for (; pt !== null && !Qu(); ) W0(pt);
  }
  function W0(n) {
    var o = X0(n.alternate, n, nn);
    n.memoizedProps = n.pendingProps, o === null ? U0(n) : pt = o, wf.current = null;
  }
  function U0(n) {
    var o = n;
    do {
      var l = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (l = dC(l, o, nn), l !== null) {
          pt = l;
          return;
        }
      } else {
        if (l = fC(l, o), l !== null) {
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
  function No(n, o, l) {
    var d = Ye, y = pn.transition;
    try {
      pn.transition = null, Ye = 1, wC(n, o, l, d);
    } finally {
      pn.transition = y, Ye = d;
    }
    return null;
  }
  function wC(n, o, l, d) {
    do
      Mi();
    while (Hr !== null);
    if ((Be & 6) !== 0) throw Error(r(327));
    l = n.finishedWork;
    var y = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var b = l.lanes | l.childLanes;
    if (id(n, b), n === St && (pt = St = null, Pt = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || Gl || (Gl = !0, K0(ni, function() {
      return Mi(), null;
    })), b = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || b) {
      b = pn.transition, pn.transition = null;
      var P = Ye;
      Ye = 1;
      var V = Be;
      Be |= 4, wf.current = null, hC(n, l), D0(l, n), FS(Md), ll = !!Nd, Md = Nd = null, n.current = l, mC(l), tl(), Be = V, Ye = P, pn.transition = b;
    } else n.current = l;
    if (Gl && (Gl = !1, Hr = n, Xl = y), b = n.pendingLanes, b === 0 && (Fr = null), ed(l.stateNode), Gt(n, nt()), o !== null) for (d = n.onRecoverableError, l = 0; l < o.length; l++) y = o[l], d(y.value, { componentStack: y.stack, digest: y.digest });
    if (Yl) throw Yl = !1, n = _f, _f = null, n;
    return (Xl & 1) !== 0 && n.tag !== 0 && Mi(), b = n.pendingLanes, (b & 1) !== 0 ? n === Sf ? qs++ : (qs = 0, Sf = n) : qs = 0, zr(), null;
  }
  function Mi() {
    if (Hr !== null) {
      var n = jm(Xl), o = pn.transition, l = Ye;
      try {
        if (pn.transition = null, Ye = 16 > n ? 16 : n, Hr === null) var d = !1;
        else {
          if (n = Hr, Hr = null, Xl = 0, (Be & 6) !== 0) throw Error(r(331));
          var y = Be;
          for (Be |= 4, ke = n.current; ke !== null; ) {
            var b = ke, P = b.child;
            if ((ke.flags & 16) !== 0) {
              var V = b.deletions;
              if (V !== null) {
                for (var G = 0; G < V.length; G++) {
                  var ie = V[G];
                  for (ke = ie; ke !== null; ) {
                    var de = ke;
                    switch (de.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Gs(8, de, b);
                    }
                    var pe = de.child;
                    if (pe !== null) pe.return = de, ke = pe;
                    else for (; ke !== null; ) {
                      de = ke;
                      var ue = de.sibling, we = de.return;
                      if (R0(de), de === ie) {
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
                var Se = b.alternate;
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
                ke = b;
              }
            }
            if ((b.subtreeFlags & 2064) !== 0 && P !== null) P.return = b, ke = P;
            else e: for (; ke !== null; ) {
              if (b = ke, (b.flags & 2048) !== 0) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  Gs(9, b, b.return);
              }
              var te = b.sibling;
              if (te !== null) {
                te.return = b.return, ke = te;
                break e;
              }
              ke = b.return;
            }
          }
          var K = n.current;
          for (ke = K; ke !== null; ) {
            P = ke;
            var ne = P.child;
            if ((P.subtreeFlags & 2064) !== 0 && ne !== null) ne.return = P, ke = ne;
            else e: for (P = K; ke !== null; ) {
              if (V = ke, (V.flags & 2048) !== 0) try {
                switch (V.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Bl(9, V);
                }
              } catch (Ee) {
                at(V, V.return, Ee);
              }
              if (V === P) {
                ke = null;
                break e;
              }
              var ye = V.sibling;
              if (ye !== null) {
                ye.return = V.return, ke = ye;
                break e;
              }
              ke = V.return;
            }
          }
          if (Be = y, zr(), Qt && typeof Qt.onPostCommitFiberRoot == "function") try {
            Qt.onPostCommitFiberRoot(ri, n);
          } catch {
          }
          d = !0;
        }
        return d;
      } finally {
        Ye = l, pn.transition = o;
      }
    }
    return !1;
  }
  function Y0(n, o, l) {
    o = Si(l, o), o = u0(n, o, 1), n = Lr(n, o, 1), o = $t(), n !== null && (go(n, 1, o), Gt(n, o));
  }
  function at(n, o, l) {
    if (n.tag === 3) Y0(n, n, l);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        Y0(o, n, l);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (Fr === null || !Fr.has(d))) {
          n = Si(l, n), n = d0(o, n, 1), o = Lr(o, n, 1), n = $t(), o !== null && (go(o, 1, n), Gt(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function bC(n, o, l) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = $t(), n.pingedLanes |= n.suspendedLanes & l, St === n && (Pt & l) === l && (vt === 4 || vt === 3 && (Pt & 130023424) === Pt && 500 > nt() - kf ? Eo(n, 0) : bf |= l), Gt(n, o);
  }
  function G0(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = ii, ii <<= 1, (ii & 130023424) === 0 && (ii = 4194304)));
    var l = $t();
    n = rr(n, o), n !== null && (go(n, o, l), Gt(n, l));
  }
  function kC(n) {
    var o = n.memoizedState, l = 0;
    o !== null && (l = o.retryLane), G0(n, l);
  }
  function _C(n, o) {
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
    d !== null && d.delete(o), G0(n, l);
  }
  var X0;
  X0 = function(n, o, l) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || Bt.current) Ut = !0;
    else {
      if ((n.lanes & l) === 0 && (o.flags & 128) === 0) return Ut = !1, uC(n, o, l);
      Ut = (n.flags & 131072) !== 0;
    }
    else Ut = !1, tt && (o.flags & 1048576) !== 0 && Ng(o, El, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        Hl(n, o), n = o.pendingProps;
        var y = gi(o, Tt.current);
        ki(o, l), y = Zd(null, o, d, n, y, l);
        var b = Jd();
        return o.flags |= 1, typeof y == "object" && y !== null && typeof y.render == "function" && y.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, Wt(d) ? (b = !0, _l(o)) : b = !1, o.memoizedState = y.state !== null && y.state !== void 0 ? y.state : null, Ud(o), y.updater = $l, o.stateNode = y, y._reactInternals = o, sf(o, d, n, l), o = uf(null, o, d, !0, b, l)) : (o.tag = 0, tt && b && Dd(o), Lt(null, o, y, l), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (Hl(n, o), n = o.pendingProps, y = d._init, d = y(d._payload), o.type = d, y = o.tag = CC(d), n = bn(d, n), y) {
            case 0:
              o = cf(null, o, d, n, l);
              break e;
            case 1:
              o = w0(null, o, d, n, l);
              break e;
            case 11:
              o = m0(null, o, d, n, l);
              break e;
            case 14:
              o = g0(null, o, d, bn(d.type, n), l);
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
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : bn(d, y), cf(n, o, d, y, l);
      case 1:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : bn(d, y), w0(n, o, d, y, l);
      case 3:
        e: {
          if (b0(o), n === null) throw Error(r(387));
          d = o.pendingProps, b = o.memoizedState, y = b.element, zg(n, o), Tl(o, d, null, l);
          var P = o.memoizedState;
          if (d = P.element, b.isDehydrated) if (b = { element: d, isDehydrated: !1, cache: P.cache, pendingSuspenseBoundaries: P.pendingSuspenseBoundaries, transitions: P.transitions }, o.updateQueue.baseState = b, o.memoizedState = b, o.flags & 256) {
            y = Si(Error(r(423)), o), o = k0(n, o, d, l, y);
            break e;
          } else if (d !== y) {
            y = Si(Error(r(424)), o), o = k0(n, o, d, l, y);
            break e;
          } else for (tn = jr(o.stateNode.containerInfo.firstChild), en = o, tt = !0, wn = null, l = Ag(o, null, d, l), o.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (xi(), d === y) {
              o = ir(n, o, l);
              break e;
            }
            Lt(n, o, d, l);
          }
          o = o.child;
        }
        return o;
      case 5:
        return $g(o), n === null && Ld(o), d = o.type, y = o.pendingProps, b = n !== null ? n.memoizedProps : null, P = y.children, Pd(d, y) ? P = null : b !== null && Pd(d, b) && (o.flags |= 32), x0(n, o), Lt(n, o, P, l), o.child;
      case 6:
        return n === null && Ld(o), null;
      case 13:
        return _0(n, o, l);
      case 4:
        return Yd(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = wi(o, null, d, l) : Lt(n, o, d, l), o.child;
      case 11:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : bn(d, y), m0(n, o, d, y, l);
      case 7:
        return Lt(n, o, o.pendingProps, l), o.child;
      case 8:
        return Lt(n, o, o.pendingProps.children, l), o.child;
      case 12:
        return Lt(n, o, o.pendingProps.children, l), o.child;
      case 10:
        e: {
          if (d = o.type._context, y = o.pendingProps, b = o.memoizedProps, P = y.value, qe(Pl, d._currentValue), d._currentValue = P, b !== null) if (xn(b.value, P)) {
            if (b.children === y.children && !Bt.current) {
              o = ir(n, o, l);
              break e;
            }
          } else for (b = o.child, b !== null && (b.return = o); b !== null; ) {
            var V = b.dependencies;
            if (V !== null) {
              P = b.child;
              for (var G = V.firstContext; G !== null; ) {
                if (G.context === d) {
                  if (b.tag === 1) {
                    G = or(-1, l & -l), G.tag = 2;
                    var ie = b.updateQueue;
                    if (ie !== null) {
                      ie = ie.shared;
                      var de = ie.pending;
                      de === null ? G.next = G : (G.next = de.next, de.next = G), ie.pending = G;
                    }
                  }
                  b.lanes |= l, G = b.alternate, G !== null && (G.lanes |= l), Bd(
                    b.return,
                    l,
                    o
                  ), V.lanes |= l;
                  break;
                }
                G = G.next;
              }
            } else if (b.tag === 10) P = b.type === o.type ? null : b.child;
            else if (b.tag === 18) {
              if (P = b.return, P === null) throw Error(r(341));
              P.lanes |= l, V = P.alternate, V !== null && (V.lanes |= l), Bd(P, l, o), P = b.sibling;
            } else P = b.child;
            if (P !== null) P.return = b;
            else for (P = b; P !== null; ) {
              if (P === o) {
                P = null;
                break;
              }
              if (b = P.sibling, b !== null) {
                b.return = P.return, P = b;
                break;
              }
              P = P.return;
            }
            b = P;
          }
          Lt(n, o, y.children, l), o = o.child;
        }
        return o;
      case 9:
        return y = o.type, d = o.pendingProps.children, ki(o, l), y = dn(y), d = d(y), o.flags |= 1, Lt(n, o, d, l), o.child;
      case 14:
        return d = o.type, y = bn(d, o.pendingProps), y = bn(d.type, y), g0(n, o, d, y, l);
      case 15:
        return y0(n, o, o.type, o.pendingProps, l);
      case 17:
        return d = o.type, y = o.pendingProps, y = o.elementType === d ? y : bn(d, y), Hl(n, o), o.tag = 1, Wt(d) ? (n = !0, _l(o)) : n = !1, ki(o, l), l0(o, d, y), sf(o, d, y, l), uf(null, o, d, !0, n, l);
      case 19:
        return C0(n, o, l);
      case 22:
        return v0(n, o, l);
    }
    throw Error(r(156, o.tag));
  };
  function K0(n, o) {
    return Ja(n, o);
  }
  function SC(n, o, l, d) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function hn(n, o, l, d) {
    return new SC(n, o, l, d);
  }
  function Rf(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function CC(n) {
    if (typeof n == "function") return Rf(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === U) return 11;
      if (n === W) return 14;
    }
    return 2;
  }
  function Wr(n, o) {
    var l = n.alternate;
    return l === null ? (l = hn(n.tag, o, n.key, n.mode), l.elementType = n.elementType, l.type = n.type, l.stateNode = n.stateNode, l.alternate = n, n.alternate = l) : (l.pendingProps = o, l.type = n.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = n.flags & 14680064, l.childLanes = n.childLanes, l.lanes = n.lanes, l.child = n.child, l.memoizedProps = n.memoizedProps, l.memoizedState = n.memoizedState, l.updateQueue = n.updateQueue, o = n.dependencies, l.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, l.sibling = n.sibling, l.index = n.index, l.ref = n.ref, l;
  }
  function Zl(n, o, l, d, y, b) {
    var P = 2;
    if (d = n, typeof n == "function") Rf(n) && (P = 1);
    else if (typeof n == "string") P = 5;
    else e: switch (n) {
      case j:
        return Mo(l.children, y, b, o);
      case O:
        P = 8, y |= 8;
        break;
      case B:
        return n = hn(12, l, o, y | 2), n.elementType = B, n.lanes = b, n;
      case Y:
        return n = hn(13, l, o, y), n.elementType = Y, n.lanes = b, n;
      case I:
        return n = hn(19, l, o, y), n.elementType = I, n.lanes = b, n;
      case H:
        return Jl(l, y, b, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case Z:
            P = 10;
            break e;
          case X:
            P = 9;
            break e;
          case U:
            P = 11;
            break e;
          case W:
            P = 14;
            break e;
          case L:
            P = 16, d = null;
            break e;
        }
        throw Error(r(130, n == null ? n : typeof n, ""));
    }
    return o = hn(P, l, o, y), o.elementType = n, o.type = d, o.lanes = b, o;
  }
  function Mo(n, o, l, d) {
    return n = hn(7, n, d, o), n.lanes = l, n;
  }
  function Jl(n, o, l, d) {
    return n = hn(22, n, d, o), n.elementType = H, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function If(n, o, l) {
    return n = hn(6, n, null, o), n.lanes = l, n;
  }
  function Tf(n, o, l) {
    return o = hn(4, n.children !== null ? n.children : [], n.key, o), o.lanes = l, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function EC(n, o, l, d, y) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = mo(0), this.expirationTimes = mo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mo(0), this.identifierPrefix = d, this.onRecoverableError = y, this.mutableSourceEagerHydrationData = null;
  }
  function jf(n, o, l, d, y, b, P, V, G) {
    return n = new EC(n, o, l, V, G), o === 1 ? (o = 1, b === !0 && (o |= 8)) : o = 0, b = hn(3, null, null, o), n.current = b, b.stateNode = n, b.memoizedState = { element: d, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Ud(b), n;
  }
  function NC(n, o, l) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: R, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: l };
  }
  function q0(n) {
    if (!n) return Dr;
    n = n._reactInternals;
    e: {
      if (Dn(n) !== n || n.tag !== 1) throw Error(r(170));
      var o = n;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if (Wt(o.type)) {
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
      if (Wt(l)) return Sg(n, l, o);
    }
    return o;
  }
  function Q0(n, o, l, d, y, b, P, V, G) {
    return n = jf(l, d, !0, n, y, b, P, V, G), n.context = q0(null), l = n.current, d = $t(), y = Vr(l), b = or(d, y), b.callback = o ?? null, Lr(l, b, y), n.current.lanes = y, go(n, y, d), Gt(n, d), n;
  }
  function ec(n, o, l, d) {
    var y = o.current, b = $t(), P = Vr(y);
    return l = q0(l), o.context === null ? o.context = l : o.pendingContext = l, o = or(b, P), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = Lr(y, o, P), n !== null && (Sn(n, y, P, b), Il(n, y, P)), P;
  }
  function tc(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function Z0(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < o ? l : o;
    }
  }
  function Af(n, o) {
    Z0(n, o), (n = n.alternate) && Z0(n, o);
  }
  function MC() {
    return null;
  }
  var J0 = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Df(n) {
    this._internalRoot = n;
  }
  nc.prototype.render = Df.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    ec(n, o, null, null);
  }, nc.prototype.unmount = Df.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      Co(function() {
        ec(null, n, null, null);
      }), o[Jn] = null;
    }
  };
  function nc(n) {
    this._internalRoot = n;
  }
  nc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = zm();
      n = { blockedOn: null, target: n, priority: o };
      for (var l = 0; l < Rr.length && o !== 0 && o < Rr[l].priority; l++) ;
      Rr.splice(l, 0, n), l === 0 && $m(n);
    }
  };
  function zf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function rc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function ey() {
  }
  function PC(n, o, l, d, y) {
    if (y) {
      if (typeof d == "function") {
        var b = d;
        d = function() {
          var ie = tc(P);
          b.call(ie);
        };
      }
      var P = Q0(o, d, n, 0, null, !1, !1, "", ey);
      return n._reactRootContainer = P, n[Jn] = P.current, As(n.nodeType === 8 ? n.parentNode : n), Co(), P;
    }
    for (; y = n.lastChild; ) n.removeChild(y);
    if (typeof d == "function") {
      var V = d;
      d = function() {
        var ie = tc(G);
        V.call(ie);
      };
    }
    var G = jf(n, 0, !1, null, null, !1, !1, "", ey);
    return n._reactRootContainer = G, n[Jn] = G.current, As(n.nodeType === 8 ? n.parentNode : n), Co(function() {
      ec(o, G, l, d);
    }), G;
  }
  function oc(n, o, l, d, y) {
    var b = l._reactRootContainer;
    if (b) {
      var P = b;
      if (typeof y == "function") {
        var V = y;
        y = function() {
          var G = tc(P);
          V.call(G);
        };
      }
      ec(o, P, n, y);
    } else P = PC(l, o, n, y, d);
    return tc(P);
  }
  Am = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var l = ho(o.pendingLanes);
          l !== 0 && (si(o, l | 1), Gt(o, nt()), (Be & 6) === 0 && (Ni = nt() + 500, zr()));
        }
        break;
      case 13:
        Co(function() {
          var d = rr(n, 1);
          if (d !== null) {
            var y = $t();
            Sn(d, n, 1, y);
          }
        }), Af(n, 1);
    }
  }, sd = function(n) {
    if (n.tag === 13) {
      var o = rr(n, 134217728);
      if (o !== null) {
        var l = $t();
        Sn(o, n, 134217728, l);
      }
      Af(n, 134217728);
    }
  }, Dm = function(n) {
    if (n.tag === 13) {
      var o = Vr(n), l = rr(n, o);
      if (l !== null) {
        var d = $t();
        Sn(l, n, o, d);
      }
      Af(n, o);
    }
  }, zm = function() {
    return Ye;
  }, Om = function(n, o) {
    var l = Ye;
    try {
      return Ye = n, o();
    } finally {
      Ye = l;
    }
  }, ps = function(n, o, l) {
    switch (o) {
      case "input":
        if (Re(n, l), o = l.name, l.type === "radio" && o != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < l.length; o++) {
            var d = l[o];
            if (d !== n && d.form === n.form) {
              var y = bl(d);
              if (!y) throw Error(r(90));
              ge(d), Re(d, y);
            }
          }
        }
        break;
      case "textarea":
        De(n, l);
        break;
      case "select":
        o = l.value, o != null && le(n, !!l.multiple, o, !1);
    }
  }, Xa = Nf, Ka = Co;
  var RC = { usingClientEntryPoint: !1, Events: [Os, hi, bl, Ya, Ga, Nf] }, Qs = { findFiberByHostInstance: yo, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, IC = { bundleType: Qs.bundleType, version: Qs.version, rendererPackageName: Qs.rendererPackageName, rendererConfig: Qs.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: N.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = Qa(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: Qs.findFiberByHostInstance || MC, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ic = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ic.isDisabled && ic.supportsFiber) try {
      ri = ic.inject(IC), Qt = ic;
    } catch {
    }
  }
  return Xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = RC, Xt.createPortal = function(n, o) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!zf(o)) throw Error(r(200));
    return NC(n, o, null, l);
  }, Xt.createRoot = function(n, o) {
    if (!zf(n)) throw Error(r(299));
    var l = !1, d = "", y = J0;
    return o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (y = o.onRecoverableError)), o = jf(n, 1, !1, null, null, l, !1, d, y), n[Jn] = o.current, As(n.nodeType === 8 ? n.parentNode : n), new Df(o);
  }, Xt.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = Qa(o), n = n === null ? null : n.stateNode, n;
  }, Xt.flushSync = function(n) {
    return Co(n);
  }, Xt.hydrate = function(n, o, l) {
    if (!rc(o)) throw Error(r(200));
    return oc(null, n, o, !0, l);
  }, Xt.hydrateRoot = function(n, o, l) {
    if (!zf(n)) throw Error(r(405));
    var d = l != null && l.hydratedSources || null, y = !1, b = "", P = J0;
    if (l != null && (l.unstable_strictMode === !0 && (y = !0), l.identifierPrefix !== void 0 && (b = l.identifierPrefix), l.onRecoverableError !== void 0 && (P = l.onRecoverableError)), o = Q0(o, null, n, 1, l ?? null, y, !1, b, P), n[Jn] = o.current, As(n), d) for (n = 0; n < d.length; n++) l = d[n], y = l._getVersion, y = y(l._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [l, y] : o.mutableSourceEagerHydrationData.push(
      l,
      y
    );
    return new nc(o);
  }, Xt.render = function(n, o, l) {
    if (!rc(o)) throw Error(r(200));
    return oc(null, n, o, !1, l);
  }, Xt.unmountComponentAtNode = function(n) {
    if (!rc(n)) throw Error(r(40));
    return n._reactRootContainer ? (Co(function() {
      oc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[Jn] = null;
      });
    }), !0) : !1;
  }, Xt.unstable_batchedUpdates = Nf, Xt.unstable_renderSubtreeIntoContainer = function(n, o, l, d) {
    if (!rc(l)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return oc(n, o, l, !1, d);
  }, Xt.version = "18.3.1-next-f1338f8080-20240426", Xt;
}
var dy;
function gx() {
  if (dy) return Ff.exports;
  dy = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), Ff.exports = VC(), Ff.exports;
}
var fy;
function BC() {
  if (fy) return ac;
  fy = 1;
  var e = gx();
  return ac.createRoot = e.createRoot, ac.hydrateRoot = e.hydrateRoot, ac;
}
var WC = BC(), x = Na();
const yx = /* @__PURE__ */ mx(x), Xo = /* @__PURE__ */ DC({
  __proto__: null,
  default: yx
}, [x]), UC = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function YC(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: UC(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const GC = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, XC = (e) => {
  const t = GC(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Ep = (...e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of r.split(/\s+/))
        i && t.add(i);
  return [...t].join(" ");
}, Pi = {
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
function Bf(e) {
  return e != null;
}
function KC(e, t = {}) {
  var g, w;
  const r = t.attributeNames ?? {}, i = (k) => r[k] ?? k, s = e.size ?? e.width ?? Pi.width, a = e.size ?? e.height ?? Pi.height, c = ((g = e.aliases) == null ? void 0 : g.filter((k) => typeof k == "string" && k.trim() !== "").map((k) => `lucide-${k}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...c], p = ((w = t.className) == null ? void 0 : w.split(" ").filter(Boolean)) ?? [], f = t.includeDefaultClasses === !1 ? Ep(...p) : Ep("lucide", ...u, ...p);
  let m = t.strokeWidth ?? Pi["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const k = Number(m) * Number(e.size ?? e.width ?? Pi.width) / Number(t.size ?? t.width ?? Pi.width);
    Number.isFinite(k) && (m = k);
  }
  return [
    "svg",
    {
      ...Object.entries(Pi).reduce((k, [S, _]) => (k[i(S)] = _, k), {}),
      ..."color" in t && t.color && {
        [i("stroke")]: t.color
      },
      ..."size" in t && Bf(t.size) && {
        [i("width")]: t.size,
        [i("height")]: t.size
      },
      ..."width" in t && Bf(t.width) && {
        [i("width")]: t.width
      },
      ..."height" in t && Bf(t.height) && {
        [i("height")]: t.height
      },
      [i("stroke-width")]: m,
      ...f && {
        [i("class")]: f
      },
      [i("viewBox")]: `0 0 ${s} ${a}`,
      ...t.hasA11yProp === !1 ? {
        [i("aria-hidden")]: "true"
      } : {},
      ..."attributes" in t && t.attributes
    },
    e.node.map((k) => {
      const [S, _, C] = k, M = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ..._ } : _;
      return C ? [S, M, C] : [S, M];
    })
  ];
}
function qC(e, t = {}) {
  return KC(e, {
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
const QC = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, ZC = x.createContext({}), JC = () => x.useContext(ZC), eE = x.forwardRef(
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
    icon: m = {
      node: f,
      aliases: [],
      size: 24
    },
    ...h
  }, g) => {
    const {
      size: w = 24,
      strokeWidth: k = 2,
      absoluteStrokeWidth: S = !1,
      nonScalingStroke: _ = !1,
      color: C = "currentColor",
      className: M = ""
    } = JC() ?? {}, E = !!p || QC(h), [N, D, R = []] = qC(m, {
      color: e ?? C,
      width: r ?? t ?? w,
      height: i ?? t ?? w,
      strokeWidth: s ?? k,
      absoluteStrokeWidth: a ?? S,
      nonScalingStroke: c ?? _,
      className: Ep(M, u),
      hasA11yProp: E,
      attributes: h
    });
    return x.createElement(
      N,
      {
        ref: g,
        ...D
      },
      [
        ...R.map(([j, O]) => x.createElement(j, O)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function he(e, t = [], r = []) {
  const i = typeof e == "string" ? YC(e, t, r) : e, s = x.forwardRef(
    ({ className: a, ...c }, u) => x.createElement(eE, {
      ref: u,
      icon: i,
      className: a,
      ...c
    })
  );
  return i.name && (s.displayName = XC(i.name)), s;
}
const vx = {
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
vx.node;
const su = he(vx), xx = {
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
xx.node;
const tE = he(xx), wx = {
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
wx.node;
const nE = he(wx), bx = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
bx.node;
const rE = he(bx), kx = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
kx.node;
const oE = he(kx), _x = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
_x.node;
const iE = he(_x), Sx = {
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
Sx.node;
const sE = he(Sx), Cx = {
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
Cx.node;
const aE = he(Cx), Ex = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
Ex.node;
const lE = he(Ex), Nx = {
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
Nx.node;
const cE = he(Nx), Mx = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
Mx.node;
const uE = he(Mx), Px = {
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
Px.node;
const dE = he(Px), Rx = {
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
Rx.node;
const mh = he(Rx), Ix = {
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
Ix.node;
const fE = he(Ix), Tx = {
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
Tx.node;
const pE = he(Tx), jx = {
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
jx.node;
const hE = he(jx), Ax = {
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
Ax.node;
const mE = he(Ax), Dx = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
Dx.node;
const gE = he(Dx), zx = {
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
zx.node;
const yE = he(zx), Ox = {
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
Ox.node;
const vE = he(Ox), Lx = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
Lx.node;
const xE = he(Lx), $x = {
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
$x.node;
const wE = he($x), Fx = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Fx.node;
const Hx = he(Fx), Vx = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
Vx.node;
const bE = he(Vx), Bx = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
Bx.node;
const kE = he(Bx), Wx = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
Wx.node;
const gh = he(Wx), Ux = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
Ux.node;
const _E = he(Ux), Yx = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
Yx.node;
const yh = he(Yx), Gx = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
Gx.node;
const SE = he(Gx), Xx = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
Xx.node;
const CE = he(Xx), Kx = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
Kx.node;
const qx = he(Kx), Qx = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
Qx.node;
const EE = he(Qx), Zx = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
Zx.node;
const NE = he(Zx), Jx = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
Jx.node;
const ME = he(Jx), ew = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
ew.node;
const PE = he(ew), tw = {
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
tw.node;
const RE = he(tw), nw = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
nw.node;
const IE = he(nw), rw = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
rw.node;
const TE = he(rw), ow = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
ow.node;
const $c = he(ow), iw = {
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
iw.node;
const jE = he(iw), sw = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
sw.node;
const AE = he(sw), aw = {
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
aw.node;
const DE = he(aw), lw = {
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
lw.node;
const zE = he(lw), cw = {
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
cw.node;
const OE = he(cw), uw = {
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
uw.node;
const LE = he(uw), dw = {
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
dw.node;
const Np = he(dw), fw = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
fw.node;
const $E = he(fw), pw = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
pw.node;
const hw = he(pw), mw = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
mw.node;
const gw = he(mw), yw = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
yw.node;
const FE = he(yw), vw = {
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
vw.node;
const xw = he(vw), ww = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
ww.node;
const HE = he(ww), bw = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
bw.node;
const VE = he(bw), kw = {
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
kw.node;
const BE = he(kw), _w = {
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
_w.node;
const WE = he(_w), Sw = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Sw.node;
const Ko = he(Sw), Cw = {
  name: "power-off",
  size: 24,
  node: [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
Cw.node;
const UE = he(Cw), Ew = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
Ew.node;
const YE = he(Ew), Nw = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
Nw.node;
const GE = he(Nw), Mw = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
Mw.node;
const XE = he(Mw), Pw = {
  name: "rotate-ccw-clock",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ],
  aliases: ["history"]
};
Pw.node;
const KE = he(Pw), Rw = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
Rw.node;
const qE = he(Rw), Iw = {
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
Iw.node;
const QE = he(Iw), Tw = {
  name: "scaling",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]
};
Tw.node;
const ZE = he(Tw), jw = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
jw.node;
const vh = he(jw), Aw = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
Aw.node;
const JE = he(Aw), Dw = {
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
Dw.node;
const eN = he(Dw), zw = {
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
zw.node;
const Ow = he(zw), Lw = {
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
Lw.node;
const tN = he(Lw), $w = {
  name: "split",
  size: 24,
  node: [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]
};
$w.node;
const nN = he($w), Fw = {
  name: "square-function",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ],
  aliases: ["function-square"]
};
Fw.node;
const rN = he(Fw), Hw = {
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
Hw.node;
const oN = he(Hw), Vw = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
Vw.node;
const iN = he(Vw), Bw = {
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
Bw.node;
const sN = he(Bw), Ww = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
Ww.node;
const aN = he(Ww), Uw = {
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
Uw.node;
const lN = he(Uw), Yw = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
Yw.node;
const cN = he(Yw), Gw = {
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
Gw.node;
const uN = he(Gw), Xw = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
Xw.node;
const dN = he(Xw), Kw = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
Kw.node;
const fN = he(Kw), qw = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
qw.node;
const Fc = he(qw), Qw = {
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
Qw.node;
const pN = he(Qw), Zw = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
Zw.node;
const hN = he(Zw), Jw = {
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
Jw.node;
const mN = he(Jw), e1 = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
e1.node;
const gN = he(e1), t1 = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
t1.node;
const ca = he(t1), n1 = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
n1.node;
const yN = he(n1), r1 = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
r1.node;
const vN = he(r1), o1 = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
o1.node;
const py = he(o1), i1 = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
i1.node;
const xN = he(i1), s1 = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
s1.node;
const a1 = he(s1), l1 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
l1.node;
const qo = he(l1), c1 = {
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
c1.node;
const Mp = he(c1);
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
var wN = { value: () => {
} };
function au() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new Pc(r);
}
function Pc(e) {
  this._ = e;
}
function bN(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Pc.prototype = au.prototype = {
  constructor: Pc,
  on: function(e, t) {
    var r = this._, i = bN(e + "", r), s, a = -1, c = i.length;
    if (arguments.length < 2) {
      for (; ++a < c; ) if ((s = (e = i[a]).type) && (s = kN(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < c; )
      if (s = (e = i[a]).type) r[s] = hy(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = hy(r[s], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var r in t) e[r] = t[r].slice();
    return new Pc(e);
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
function kN(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function hy(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = wN, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Pp = "http://www.w3.org/1999/xhtml", my = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Pp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function lu(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), my.hasOwnProperty(t) ? { space: my[t], local: e } : e;
}
function _N(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Pp && t.documentElement.namespaceURI === Pp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function SN(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function u1(e) {
  var t = lu(e);
  return (t.local ? SN : _N)(t);
}
function CN() {
}
function xh(e) {
  return e == null ? CN : function() {
    return this.querySelector(e);
  };
}
function EN(e) {
  typeof e != "function" && (e = xh(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = new Array(c), p, f, m = 0; m < c; ++m)
      (p = a[m]) && (f = e.call(p, p.__data__, m, a)) && ("__data__" in p && (f.__data__ = p.__data__), u[m] = f);
  return new sn(i, this._parents);
}
function NN(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function MN() {
  return [];
}
function d1(e) {
  return e == null ? MN : function() {
    return this.querySelectorAll(e);
  };
}
function PN(e) {
  return function() {
    return NN(e.apply(this, arguments));
  };
}
function RN(e) {
  typeof e == "function" ? e = PN(e) : e = d1(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var c = t[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && (i.push(e.call(p, p.__data__, f, c)), s.push(p));
  return new sn(i, s);
}
function f1(e) {
  return function() {
    return this.matches(e);
  };
}
function p1(e) {
  return function(t) {
    return t.matches(e);
  };
}
var IN = Array.prototype.find;
function TN(e) {
  return function() {
    return IN.call(this.children, e);
  };
}
function jN() {
  return this.firstElementChild;
}
function AN(e) {
  return this.select(e == null ? jN : TN(typeof e == "function" ? e : p1(e)));
}
var DN = Array.prototype.filter;
function zN() {
  return Array.from(this.children);
}
function ON(e) {
  return function() {
    return DN.call(this.children, e);
  };
}
function LN(e) {
  return this.selectAll(e == null ? zN : ON(typeof e == "function" ? e : p1(e)));
}
function $N(e) {
  typeof e != "function" && (e = f1(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new sn(i, this._parents);
}
function h1(e) {
  return new Array(e.length);
}
function FN() {
  return new sn(this._enter || this._groups.map(h1), this._parents);
}
function Hc(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Hc.prototype = {
  constructor: Hc,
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
function HN(e) {
  return function() {
    return e;
  };
}
function VN(e, t, r, i, s, a) {
  for (var c = 0, u, p = t.length, f = a.length; c < f; ++c)
    (u = t[c]) ? (u.__data__ = a[c], i[c] = u) : r[c] = new Hc(e, a[c]);
  for (; c < p; ++c)
    (u = t[c]) && (s[c] = u);
}
function BN(e, t, r, i, s, a, c) {
  var u, p, f = /* @__PURE__ */ new Map(), m = t.length, h = a.length, g = new Array(m), w;
  for (u = 0; u < m; ++u)
    (p = t[u]) && (g[u] = w = c.call(p, p.__data__, u, t) + "", f.has(w) ? s[u] = p : f.set(w, p));
  for (u = 0; u < h; ++u)
    w = c.call(e, a[u], u, a) + "", (p = f.get(w)) ? (i[u] = p, p.__data__ = a[u], f.delete(w)) : r[u] = new Hc(e, a[u]);
  for (u = 0; u < m; ++u)
    (p = t[u]) && f.get(g[u]) === p && (s[u] = p);
}
function WN(e) {
  return e.__data__;
}
function UN(e, t) {
  if (!arguments.length) return Array.from(this, WN);
  var r = t ? BN : VN, i = this._parents, s = this._groups;
  typeof e != "function" && (e = HN(e));
  for (var a = s.length, c = new Array(a), u = new Array(a), p = new Array(a), f = 0; f < a; ++f) {
    var m = i[f], h = s[f], g = h.length, w = YN(e.call(m, m && m.__data__, f, i)), k = w.length, S = u[f] = new Array(k), _ = c[f] = new Array(k), C = p[f] = new Array(g);
    r(m, h, S, _, C, w, t);
    for (var M = 0, E = 0, N, D; M < k; ++M)
      if (N = S[M]) {
        for (M >= E && (E = M + 1); !(D = _[E]) && ++E < k; ) ;
        N._next = D || null;
      }
  }
  return c = new sn(c, i), c._enter = u, c._exit = p, c;
}
function YN(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function GN() {
  return new sn(this._exit || this._groups.map(h1), this._parents);
}
function XN(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function KN(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, c = Math.min(s, a), u = new Array(s), p = 0; p < c; ++p)
    for (var f = r[p], m = i[p], h = f.length, g = u[p] = new Array(h), w, k = 0; k < h; ++k)
      (w = f[k] || m[k]) && (g[k] = w);
  for (; p < s; ++p)
    u[p] = r[p];
  return new sn(u, this._parents);
}
function qN() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], c; --s >= 0; )
      (c = i[s]) && (a && c.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(c, a), a = c);
  return this;
}
function QN(e) {
  e || (e = ZN);
  function t(h, g) {
    return h && g ? e(h.__data__, g.__data__) : !h - !g;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), a = 0; a < i; ++a) {
    for (var c = r[a], u = c.length, p = s[a] = new Array(u), f, m = 0; m < u; ++m)
      (f = c[m]) && (p[m] = f);
    p.sort(t);
  }
  return new sn(s, this._parents).order();
}
function ZN(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function JN() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function eM() {
  return Array.from(this);
}
function tM() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var c = i[s];
      if (c) return c;
    }
  return null;
}
function nM() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function rM() {
  return !this.node();
}
function oM(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, c = s.length, u; a < c; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function iM(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function sM(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function aM(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function lM(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function cM(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function uM(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function dM(e, t) {
  var r = lu(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? sM : iM : typeof t == "function" ? r.local ? uM : cM : r.local ? lM : aM)(r, t));
}
function m1(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function fM(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function pM(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function hM(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function mM(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? fM : typeof t == "function" ? hM : pM)(e, t, r ?? "")) : Gi(this.node(), e);
}
function Gi(e, t) {
  return e.style.getPropertyValue(t) || m1(e).getComputedStyle(e, null).getPropertyValue(t);
}
function gM(e) {
  return function() {
    delete this[e];
  };
}
function yM(e, t) {
  return function() {
    this[e] = t;
  };
}
function vM(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function xM(e, t) {
  return arguments.length > 1 ? this.each((t == null ? gM : typeof t == "function" ? vM : yM)(e, t)) : this.node()[e];
}
function g1(e) {
  return e.trim().split(/^|\s+/);
}
function wh(e) {
  return e.classList || new y1(e);
}
function y1(e) {
  this._node = e, this._names = g1(e.getAttribute("class") || "");
}
y1.prototype = {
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
function v1(e, t) {
  for (var r = wh(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function x1(e, t) {
  for (var r = wh(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function wM(e) {
  return function() {
    v1(this, e);
  };
}
function bM(e) {
  return function() {
    x1(this, e);
  };
}
function kM(e, t) {
  return function() {
    (t.apply(this, arguments) ? v1 : x1)(this, e);
  };
}
function _M(e, t) {
  var r = g1(e + "");
  if (arguments.length < 2) {
    for (var i = wh(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? kM : t ? wM : bM)(r, t));
}
function SM() {
  this.textContent = "";
}
function CM(e) {
  return function() {
    this.textContent = e;
  };
}
function EM(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function NM(e) {
  return arguments.length ? this.each(e == null ? SM : (typeof e == "function" ? EM : CM)(e)) : this.node().textContent;
}
function MM() {
  this.innerHTML = "";
}
function PM(e) {
  return function() {
    this.innerHTML = e;
  };
}
function RM(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function IM(e) {
  return arguments.length ? this.each(e == null ? MM : (typeof e == "function" ? RM : PM)(e)) : this.node().innerHTML;
}
function TM() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function jM() {
  return this.each(TM);
}
function AM() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function DM() {
  return this.each(AM);
}
function zM(e) {
  var t = typeof e == "function" ? e : u1(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function OM() {
  return null;
}
function LM(e, t) {
  var r = typeof e == "function" ? e : u1(e), i = t == null ? OM : typeof t == "function" ? t : xh(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function $M() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function FM() {
  return this.each($M);
}
function HM() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function VM() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function BM(e) {
  return this.select(e ? VM : HM);
}
function WM(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function UM(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function YM(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function GM(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function XM(e, t, r) {
  return function() {
    var i = this.__on, s, a = UM(t);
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
function KM(e, t, r) {
  var i = YM(e + ""), s, a = i.length, c;
  if (arguments.length < 2) {
    var u = this.node().__on;
    if (u) {
      for (var p = 0, f = u.length, m; p < f; ++p)
        for (s = 0, m = u[p]; s < a; ++s)
          if ((c = i[s]).type === m.type && c.name === m.name)
            return m.value;
    }
    return;
  }
  for (u = t ? XM : GM, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function w1(e, t, r) {
  var i = m1(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function qM(e, t) {
  return function() {
    return w1(this, e, t);
  };
}
function QM(e, t) {
  return function() {
    return w1(this, e, t.apply(this, arguments));
  };
}
function ZM(e, t) {
  return this.each((typeof t == "function" ? QM : qM)(e, t));
}
function* JM() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, c; s < a; ++s)
      (c = i[s]) && (yield c);
}
var b1 = [null];
function sn(e, t) {
  this._groups = e, this._parents = t;
}
function Ma() {
  return new sn([[document.documentElement]], b1);
}
function eP() {
  return this;
}
sn.prototype = Ma.prototype = {
  constructor: sn,
  select: EN,
  selectAll: RN,
  selectChild: AN,
  selectChildren: LN,
  filter: $N,
  data: UN,
  enter: FN,
  exit: GN,
  join: XN,
  merge: KN,
  selection: eP,
  order: qN,
  sort: QN,
  call: JN,
  nodes: eM,
  node: tM,
  size: nM,
  empty: rM,
  each: oM,
  attr: dM,
  style: mM,
  property: xM,
  classed: _M,
  text: NM,
  html: IM,
  raise: jM,
  lower: DM,
  append: zM,
  insert: LM,
  remove: FM,
  clone: BM,
  datum: WM,
  on: KM,
  dispatch: ZM,
  [Symbol.iterator]: JM
};
function on(e) {
  return typeof e == "string" ? new sn([[document.querySelector(e)]], [document.documentElement]) : new sn([[e]], b1);
}
var tP = 0;
function gy() {
  this._ = "@" + (++tP).toString(36);
}
gy.prototype = {
  constructor: gy,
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
function nP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function En(e, t) {
  if (e = nP(e), t === void 0 && (t = e.currentTarget), t) {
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
const rP = { passive: !1 }, ua = { capture: !0, passive: !1 };
function Wf(e) {
  e.stopImmediatePropagation();
}
function Hi(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function k1(e) {
  var t = e.document.documentElement, r = on(e).on("dragstart.drag", Hi, ua);
  "onselectstart" in t ? r.on("selectstart.drag", Hi, ua) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function _1(e, t) {
  var r = e.document.documentElement, i = on(e).on("dragstart.drag", null);
  t && (i.on("click.drag", Hi, ua), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var lc = (e) => () => e;
function Rp(e, {
  sourceEvent: t,
  subject: r,
  target: i,
  identifier: s,
  active: a,
  x: c,
  y: u,
  dx: p,
  dy: f,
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
    dx: { value: p, enumerable: !0, configurable: !0 },
    dy: { value: f, enumerable: !0, configurable: !0 },
    _: { value: m }
  });
}
Rp.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function oP(e) {
  return !e.ctrlKey && !e.button;
}
function iP() {
  return this.parentNode;
}
function sP(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function aP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function S1() {
  var e = oP, t = iP, r = sP, i = aP, s = {}, a = au("start", "drag", "end"), c = 0, u, p, f, m, h = 0;
  function g(N) {
    N.on("mousedown.drag", w).filter(i).on("touchstart.drag", _).on("touchmove.drag", C, rP).on("touchend.drag touchcancel.drag", M).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function w(N, D) {
    if (!(m || !e.call(this, N, D))) {
      var R = E(this, t.call(this, N, D), N, D, "mouse");
      R && (on(N.view).on("mousemove.drag", k, ua).on("mouseup.drag", S, ua), k1(N.view), Wf(N), f = !1, u = N.clientX, p = N.clientY, R("start", N));
    }
  }
  function k(N) {
    if (Hi(N), !f) {
      var D = N.clientX - u, R = N.clientY - p;
      f = D * D + R * R > h;
    }
    s.mouse("drag", N);
  }
  function S(N) {
    on(N.view).on("mousemove.drag mouseup.drag", null), _1(N.view, f), Hi(N), s.mouse("end", N);
  }
  function _(N, D) {
    if (e.call(this, N, D)) {
      var R = N.changedTouches, j = t.call(this, N, D), O = R.length, B, Z;
      for (B = 0; B < O; ++B)
        (Z = E(this, j, N, D, R[B].identifier, R[B])) && (Wf(N), Z("start", N, R[B]));
    }
  }
  function C(N) {
    var D = N.changedTouches, R = D.length, j, O;
    for (j = 0; j < R; ++j)
      (O = s[D[j].identifier]) && (Hi(N), O("drag", N, D[j]));
  }
  function M(N) {
    var D = N.changedTouches, R = D.length, j, O;
    for (m && clearTimeout(m), m = setTimeout(function() {
      m = null;
    }, 500), j = 0; j < R; ++j)
      (O = s[D[j].identifier]) && (Wf(N), O("end", N, D[j]));
  }
  function E(N, D, R, j, O, B) {
    var Z = a.copy(), X = En(B || R, D), U, Y, I;
    if ((I = r.call(N, new Rp("beforestart", {
      sourceEvent: R,
      target: g,
      identifier: O,
      active: c,
      x: X[0],
      y: X[1],
      dx: 0,
      dy: 0,
      dispatch: Z
    }), j)) != null)
      return U = I.x - X[0] || 0, Y = I.y - X[1] || 0, function W(L, H, $) {
        var F = X, A;
        switch (L) {
          case "start":
            s[O] = W, A = c++;
            break;
          case "end":
            delete s[O], --c;
          // falls through
          case "drag":
            X = En($ || H, D), A = c;
            break;
        }
        Z.call(
          L,
          N,
          new Rp(L, {
            sourceEvent: H,
            subject: I,
            target: g,
            identifier: O,
            active: A,
            x: X[0] + U,
            y: X[1] + Y,
            dx: X[0] - F[0],
            dy: X[1] - F[1],
            dispatch: Z
          }),
          j
        );
      };
  }
  return g.filter = function(N) {
    return arguments.length ? (e = typeof N == "function" ? N : lc(!!N), g) : e;
  }, g.container = function(N) {
    return arguments.length ? (t = typeof N == "function" ? N : lc(N), g) : t;
  }, g.subject = function(N) {
    return arguments.length ? (r = typeof N == "function" ? N : lc(N), g) : r;
  }, g.touchable = function(N) {
    return arguments.length ? (i = typeof N == "function" ? N : lc(!!N), g) : i;
  }, g.on = function() {
    var N = a.on.apply(a, arguments);
    return N === a ? g : N;
  }, g.clickDistance = function(N) {
    return arguments.length ? (h = (N = +N) * N, g) : Math.sqrt(h);
  }, g;
}
function ns(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function Pa(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function ro() {
}
var zo = 0.7, Xi = 1 / zo, Vi = "\\s*([+-]?\\d+)\\s*", da = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Un = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", lP = /^#([0-9a-f]{3,8})$/, cP = new RegExp(`^rgb\\(${Vi},${Vi},${Vi}\\)$`), uP = new RegExp(`^rgb\\(${Un},${Un},${Un}\\)$`), dP = new RegExp(`^rgba\\(${Vi},${Vi},${Vi},${da}\\)$`), fP = new RegExp(`^rgba\\(${Un},${Un},${Un},${da}\\)$`), pP = new RegExp(`^hsl\\(${da},${Un},${Un}\\)$`), hP = new RegExp(`^hsla\\(${da},${Un},${Un},${da}\\)$`), yy = {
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
ns(ro, Oo, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: vy,
  // Deprecated! Use color.formatHex.
  formatHex: vy,
  formatHex8: mP,
  formatHsl: gP,
  formatRgb: xy,
  toString: xy
});
function vy() {
  return this.rgb().formatHex();
}
function mP() {
  return this.rgb().formatHex8();
}
function gP() {
  return C1(this).formatHsl();
}
function xy() {
  return this.rgb().formatRgb();
}
function Oo(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = lP.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? wy(t) : r === 3 ? new Nt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? cc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? cc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = cP.exec(e)) ? new Nt(t[1], t[2], t[3], 1) : (t = uP.exec(e)) ? new Nt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = dP.exec(e)) ? cc(t[1], t[2], t[3], t[4]) : (t = fP.exec(e)) ? cc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = pP.exec(e)) ? _y(t[1], t[2] / 100, t[3] / 100, 1) : (t = hP.exec(e)) ? _y(t[1], t[2] / 100, t[3] / 100, t[4]) : yy.hasOwnProperty(e) ? wy(yy[e]) : e === "transparent" ? new Nt(NaN, NaN, NaN, 0) : null;
}
function wy(e) {
  return new Nt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function cc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Nt(e, t, r, i);
}
function bh(e) {
  return e instanceof ro || (e = Oo(e)), e ? (e = e.rgb(), new Nt(e.r, e.g, e.b, e.opacity)) : new Nt();
}
function Ip(e, t, r, i) {
  return arguments.length === 1 ? bh(e) : new Nt(e, t, r, i ?? 1);
}
function Nt(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
ns(Nt, Ip, Pa(ro, {
  brighter(e) {
    return e = e == null ? Xi : Math.pow(Xi, e), new Nt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? zo : Math.pow(zo, e), new Nt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Nt(jo(this.r), jo(this.g), jo(this.b), Vc(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: by,
  // Deprecated! Use color.formatHex.
  formatHex: by,
  formatHex8: yP,
  formatRgb: ky,
  toString: ky
}));
function by() {
  return `#${To(this.r)}${To(this.g)}${To(this.b)}`;
}
function yP() {
  return `#${To(this.r)}${To(this.g)}${To(this.b)}${To((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ky() {
  const e = Vc(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${jo(this.r)}, ${jo(this.g)}, ${jo(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Vc(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function jo(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function To(e) {
  return e = jo(e), (e < 16 ? "0" : "") + e.toString(16);
}
function _y(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Nn(e, t, r, i);
}
function C1(e) {
  if (e instanceof Nn) return new Nn(e.h, e.s, e.l, e.opacity);
  if (e instanceof ro || (e = Oo(e)), !e) return new Nn();
  if (e instanceof Nn) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), c = NaN, u = a - s, p = (a + s) / 2;
  return u ? (t === a ? c = (r - i) / u + (r < i) * 6 : r === a ? c = (i - t) / u + 2 : c = (t - r) / u + 4, u /= p < 0.5 ? a + s : 2 - a - s, c *= 60) : u = p > 0 && p < 1 ? 0 : c, new Nn(c, u, p, e.opacity);
}
function vP(e, t, r, i) {
  return arguments.length === 1 ? C1(e) : new Nn(e, t, r, i ?? 1);
}
function Nn(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
ns(Nn, vP, Pa(ro, {
  brighter(e) {
    return e = e == null ? Xi : Math.pow(Xi, e), new Nn(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? zo : Math.pow(zo, e), new Nn(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new Nt(
      Uf(e >= 240 ? e - 240 : e + 120, s, i),
      Uf(e, s, i),
      Uf(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new Nn(Sy(this.h), uc(this.s), uc(this.l), Vc(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Vc(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Sy(this.h)}, ${uc(this.s) * 100}%, ${uc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Sy(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function uc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Uf(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const E1 = Math.PI / 180, N1 = 180 / Math.PI, Bc = 18, M1 = 0.96422, P1 = 1, R1 = 0.82521, I1 = 4 / 29, Bi = 6 / 29, T1 = 3 * Bi * Bi, xP = Bi * Bi * Bi;
function j1(e) {
  if (e instanceof Yn) return new Yn(e.l, e.a, e.b, e.opacity);
  if (e instanceof dr) return A1(e);
  e instanceof Nt || (e = bh(e));
  var t = Kf(e.r), r = Kf(e.g), i = Kf(e.b), s = Yf((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / P1), a, c;
  return t === r && r === i ? a = c = s : (a = Yf((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / M1), c = Yf((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / R1)), new Yn(116 * s - 16, 500 * (a - s), 200 * (s - c), e.opacity);
}
function wP(e, t, r, i) {
  return arguments.length === 1 ? j1(e) : new Yn(e, t, r, i ?? 1);
}
function Yn(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
ns(Yn, wP, Pa(ro, {
  brighter(e) {
    return new Yn(this.l + Bc * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new Yn(this.l - Bc * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = M1 * Gf(t), e = P1 * Gf(e), r = R1 * Gf(r), new Nt(
      Xf(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      Xf(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      Xf(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function Yf(e) {
  return e > xP ? Math.pow(e, 1 / 3) : e / T1 + I1;
}
function Gf(e) {
  return e > Bi ? e * e * e : T1 * (e - I1);
}
function Xf(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function Kf(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function bP(e) {
  if (e instanceof dr) return new dr(e.h, e.c, e.l, e.opacity);
  if (e instanceof Yn || (e = j1(e)), e.a === 0 && e.b === 0) return new dr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * N1;
  return new dr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function kP(e, t, r, i) {
  return arguments.length === 1 ? bP(e) : new dr(e, t, r, i ?? 1);
}
function dr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function A1(e) {
  if (isNaN(e.h)) return new Yn(e.l, 0, 0, e.opacity);
  var t = e.h * E1;
  return new Yn(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
ns(dr, kP, Pa(ro, {
  brighter(e) {
    return new dr(this.h, this.c, this.l + Bc * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new dr(this.h, this.c, this.l - Bc * (e ?? 1), this.opacity);
  },
  rgb() {
    return A1(this).rgb();
  }
}));
var D1 = -0.14861, kh = 1.78277, _h = -0.29227, cu = -0.90649, fa = 1.97294, Cy = fa * cu, Ey = fa * kh, Ny = kh * _h - cu * D1;
function _P(e) {
  if (e instanceof Ao) return new Ao(e.h, e.s, e.l, e.opacity);
  e instanceof Nt || (e = bh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Ny * i + Cy * t - Ey * r) / (Ny + Cy - Ey), a = i - s, c = (fa * (r - s) - _h * a) / cu, u = Math.sqrt(c * c + a * a) / (fa * s * (1 - s)), p = u ? Math.atan2(c, a) * N1 - 120 : NaN;
  return new Ao(p < 0 ? p + 360 : p, u, s, e.opacity);
}
function Tp(e, t, r, i) {
  return arguments.length === 1 ? _P(e) : new Ao(e, t, r, i ?? 1);
}
function Ao(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
ns(Ao, Tp, Pa(ro, {
  brighter(e) {
    return e = e == null ? Xi : Math.pow(Xi, e), new Ao(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? zo : Math.pow(zo, e), new Ao(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * E1, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new Nt(
      255 * (t + r * (D1 * i + kh * s)),
      255 * (t + r * (_h * i + cu * s)),
      255 * (t + r * (fa * i)),
      this.opacity
    );
  }
}));
var uu = (e) => () => e;
function z1(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function SP(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function CP(e, t) {
  var r = t - e;
  return r ? z1(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : uu(isNaN(e) ? t : e);
}
function EP(e) {
  return (e = +e) == 1 ? Wi : function(t, r) {
    return r - t ? SP(t, r, e) : uu(isNaN(t) ? r : t);
  };
}
function Wi(e, t) {
  var r = t - e;
  return r ? z1(e, r) : uu(isNaN(e) ? t : e);
}
var Wc = (function e(t) {
  var r = EP(t);
  function i(s, a) {
    var c = r((s = Ip(s)).r, (a = Ip(a)).r), u = r(s.g, a.g), p = r(s.b, a.b), f = Wi(s.opacity, a.opacity);
    return function(m) {
      return s.r = c(m), s.g = u(m), s.b = p(m), s.opacity = f(m), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function NP(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function MP(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function PP(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), c;
  for (c = 0; c < i; ++c) s[c] = sa(e[c], t[c]);
  for (; c < r; ++c) a[c] = t[c];
  return function(u) {
    for (c = 0; c < i; ++c) a[c] = s[c](u);
    return a;
  };
}
function RP(e, t) {
  var r = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(i) {
    return r.setTime(e * (1 - i) + t * i), r;
  };
}
function Vn(e, t) {
  return e = +e, t = +t, function(r) {
    return e * (1 - r) + t * r;
  };
}
function IP(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = sa(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var jp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, qf = new RegExp(jp.source, "g");
function TP(e) {
  return function() {
    return e;
  };
}
function jP(e) {
  return function(t) {
    return e(t) + "";
  };
}
function O1(e, t) {
  var r = jp.lastIndex = qf.lastIndex = 0, i, s, a, c = -1, u = [], p = [];
  for (e = e + "", t = t + ""; (i = jp.exec(e)) && (s = qf.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[c] ? u[c] += a : u[++c] = a), (i = i[0]) === (s = s[0]) ? u[c] ? u[c] += s : u[++c] = s : (u[++c] = null, p.push({ i: c, x: Vn(i, s) })), r = qf.lastIndex;
  return r < t.length && (a = t.slice(r), u[c] ? u[c] += a : u[++c] = a), u.length < 2 ? p[0] ? jP(p[0].x) : TP(t) : (t = p.length, function(f) {
    for (var m = 0, h; m < t; ++m) u[(h = p[m]).i] = h.x(f);
    return u.join("");
  });
}
function sa(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? uu(t) : (r === "number" ? Vn : r === "string" ? (i = Oo(t)) ? (t = i, Wc) : O1 : t instanceof Oo ? Wc : t instanceof Date ? RP : MP(t) ? NP : Array.isArray(t) ? PP : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? IP : Vn)(e, t);
}
var My = 180 / Math.PI, Ap = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function L1(e, t, r, i, s, a) {
  var c, u, p;
  return (c = Math.sqrt(e * e + t * t)) && (e /= c, t /= c), (p = e * r + t * i) && (r -= e * p, i -= t * p), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, p /= u), e * i < t * r && (e = -e, t = -t, p = -p, c = -c), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * My,
    skewX: Math.atan(p) * My,
    scaleX: c,
    scaleY: u
  };
}
var dc;
function AP(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Ap : L1(t.a, t.b, t.c, t.d, t.e, t.f);
}
function DP(e) {
  return e == null || (dc || (dc = document.createElementNS("http://www.w3.org/2000/svg", "g")), dc.setAttribute("transform", e), !(e = dc.transform.baseVal.consolidate())) ? Ap : (e = e.matrix, L1(e.a, e.b, e.c, e.d, e.e, e.f));
}
function $1(e, t, r, i) {
  function s(f) {
    return f.length ? f.pop() + " " : "";
  }
  function a(f, m, h, g, w, k) {
    if (f !== h || m !== g) {
      var S = w.push("translate(", null, t, null, r);
      k.push({ i: S - 4, x: Vn(f, h) }, { i: S - 2, x: Vn(m, g) });
    } else (h || g) && w.push("translate(" + h + t + g + r);
  }
  function c(f, m, h, g) {
    f !== m ? (f - m > 180 ? m += 360 : m - f > 180 && (f += 360), g.push({ i: h.push(s(h) + "rotate(", null, i) - 2, x: Vn(f, m) })) : m && h.push(s(h) + "rotate(" + m + i);
  }
  function u(f, m, h, g) {
    f !== m ? g.push({ i: h.push(s(h) + "skewX(", null, i) - 2, x: Vn(f, m) }) : m && h.push(s(h) + "skewX(" + m + i);
  }
  function p(f, m, h, g, w, k) {
    if (f !== h || m !== g) {
      var S = w.push(s(w) + "scale(", null, ",", null, ")");
      k.push({ i: S - 4, x: Vn(f, h) }, { i: S - 2, x: Vn(m, g) });
    } else (h !== 1 || g !== 1) && w.push(s(w) + "scale(" + h + "," + g + ")");
  }
  return function(f, m) {
    var h = [], g = [];
    return f = e(f), m = e(m), a(f.translateX, f.translateY, m.translateX, m.translateY, h, g), c(f.rotate, m.rotate, h, g), u(f.skewX, m.skewX, h, g), p(f.scaleX, f.scaleY, m.scaleX, m.scaleY, h, g), f = m = null, function(w) {
      for (var k = -1, S = g.length, _; ++k < S; ) h[(_ = g[k]).i] = _.x(w);
      return h.join("");
    };
  };
}
var zP = $1(AP, "px, ", "px)", "deg)"), OP = $1(DP, ", ", ")", ")"), LP = 1e-12;
function Py(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function $P(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function FP(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Rc = (function e(t, r, i) {
  function s(a, c) {
    var u = a[0], p = a[1], f = a[2], m = c[0], h = c[1], g = c[2], w = m - u, k = h - p, S = w * w + k * k, _, C;
    if (S < LP)
      C = Math.log(g / f) / t, _ = function(j) {
        return [
          u + j * w,
          p + j * k,
          f * Math.exp(t * j * C)
        ];
      };
    else {
      var M = Math.sqrt(S), E = (g * g - f * f + i * S) / (2 * f * r * M), N = (g * g - f * f - i * S) / (2 * g * r * M), D = Math.log(Math.sqrt(E * E + 1) - E), R = Math.log(Math.sqrt(N * N + 1) - N);
      C = (R - D) / t, _ = function(j) {
        var O = j * C, B = Py(D), Z = f / (r * M) * (B * FP(t * O + D) - $P(D));
        return [
          u + Z * w,
          p + Z * k,
          f * B / Py(t * O + D)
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
function F1(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var c = e((s = Tp(s)).h, (a = Tp(a)).h), u = Wi(s.s, a.s), p = Wi(s.l, a.l), f = Wi(s.opacity, a.opacity);
      return function(m) {
        return s.h = c(m), s.s = u(m), s.l = p(Math.pow(m, r)), s.opacity = f(m), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
F1(CP);
F1(Wi);
var Ki = 0, ra = 0, Js = 0, H1 = 1e3, Uc, oa, Yc = 0, Lo = 0, du = 0, pa = typeof performance == "object" && performance.now ? performance : Date, V1 = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Sh() {
  return Lo || (V1(HP), Lo = pa.now() + du);
}
function HP() {
  Lo = 0;
}
function Gc() {
  this._call = this._time = this._next = null;
}
Gc.prototype = B1.prototype = {
  constructor: Gc,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Sh() : +r) + (t == null ? 0 : +t), !this._next && oa !== this && (oa ? oa._next = this : Uc = this, oa = this), this._call = e, this._time = r, Dp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Dp());
  }
};
function B1(e, t, r) {
  var i = new Gc();
  return i.restart(e, t, r), i;
}
function VP() {
  Sh(), ++Ki;
  for (var e = Uc, t; e; )
    (t = Lo - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Ki;
}
function Ry() {
  Lo = (Yc = pa.now()) + du, Ki = ra = 0;
  try {
    VP();
  } finally {
    Ki = 0, WP(), Lo = 0;
  }
}
function BP() {
  var e = pa.now(), t = e - Yc;
  t > H1 && (du -= t, Yc = e);
}
function WP() {
  for (var e, t = Uc, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : Uc = r);
  oa = e, Dp(i);
}
function Dp(e) {
  if (!Ki) {
    ra && (ra = clearTimeout(ra));
    var t = e - Lo;
    t > 24 ? (e < 1 / 0 && (ra = setTimeout(Ry, Math.ceil(e - pa.now() - du) + 1)), Js && (Js = clearInterval(Js))) : (Js || (Yc = pa.now(), Js = setInterval(BP, H1)), Ki = 1, V1(Ry));
  }
}
function Iy(e, t, r) {
  var i = new Gc();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function UP(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Ch = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(Ch);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(Ch);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(Ch);
function Xc(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var Eh = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(Eh);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(Eh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(Eh);
var qi = 2 * Math.PI, Nh = 1, Mh = 0.3;
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= qi);
  function s(a) {
    return t * Xc(- --a) * Math.sin((i - a) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * qi);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Nh, Mh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= qi);
  function s(a) {
    return 1 - t * Xc(a = +a) * Math.sin((a + i) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * qi);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Nh, Mh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= qi);
  function s(a) {
    return ((a = a * 2 - 1) < 0 ? t * Xc(-a) * Math.sin((i - a) / r) : 2 - t * Xc(a) * Math.sin((i + a) / r)) / 2;
  }
  return s.amplitude = function(a) {
    return e(a, r * qi);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Nh, Mh);
var YP = au("start", "end", "cancel", "interrupt"), GP = [], W1 = 0, Ty = 1, zp = 2, Ic = 3, jy = 4, Op = 5, Tc = 6;
function fu(e, t, r, i, s, a) {
  var c = e.__transition;
  if (!c) e.__transition = {};
  else if (r in c) return;
  XP(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: YP,
    tween: GP,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: W1
  });
}
function Ph(e, t) {
  var r = jn(e, t);
  if (r.state > W1) throw new Error("too late; already scheduled");
  return r;
}
function Kn(e, t) {
  var r = jn(e, t);
  if (r.state > Ic) throw new Error("too late; already running");
  return r;
}
function jn(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function XP(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = B1(a, 0, r.time);
  function a(f) {
    r.state = Ty, r.timer.restart(c, r.delay, r.time), r.delay <= f && c(f - r.delay);
  }
  function c(f) {
    var m, h, g, w;
    if (r.state !== Ty) return p();
    for (m in i)
      if (w = i[m], w.name === r.name) {
        if (w.state === Ic) return Iy(c);
        w.state === jy ? (w.state = Tc, w.timer.stop(), w.on.call("interrupt", e, e.__data__, w.index, w.group), delete i[m]) : +m < t && (w.state = Tc, w.timer.stop(), w.on.call("cancel", e, e.__data__, w.index, w.group), delete i[m]);
      }
    if (Iy(function() {
      r.state === Ic && (r.state = jy, r.timer.restart(u, r.delay, r.time), u(f));
    }), r.state = zp, r.on.call("start", e, e.__data__, r.index, r.group), r.state === zp) {
      for (r.state = Ic, s = new Array(g = r.tween.length), m = 0, h = -1; m < g; ++m)
        (w = r.tween[m].value.call(e, e.__data__, r.index, r.group)) && (s[++h] = w);
      s.length = h + 1;
    }
  }
  function u(f) {
    for (var m = f < r.duration ? r.ease.call(null, f / r.duration) : (r.timer.restart(p), r.state = Op, 1), h = -1, g = s.length; ++h < g; )
      s[h].call(e, m);
    r.state === Op && (r.on.call("end", e, e.__data__, r.index, r.group), p());
  }
  function p() {
    r.state = Tc, r.timer.stop(), delete i[t];
    for (var f in i) return;
    delete e.__transition;
  }
}
function jc(e, t) {
  var r = e.__transition, i, s, a = !0, c;
  if (r) {
    t = t == null ? null : t + "";
    for (c in r) {
      if ((i = r[c]).name !== t) {
        a = !1;
        continue;
      }
      s = i.state > zp && i.state < Op, i.state = Tc, i.timer.stop(), i.on.call(s ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[c];
    }
    a && delete e.__transition;
  }
}
function KP(e) {
  return this.each(function() {
    jc(this, e);
  });
}
function qP(e, t) {
  var r, i;
  return function() {
    var s = Kn(this, e), a = s.tween;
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
function QP(e, t, r) {
  var i, s;
  if (typeof r != "function") throw new Error();
  return function() {
    var a = Kn(this, e), c = a.tween;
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
function ZP(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = jn(this.node(), r).tween, s = 0, a = i.length, c; s < a; ++s)
      if ((c = i[s]).name === e)
        return c.value;
    return null;
  }
  return this.each((t == null ? qP : QP)(r, e, t));
}
function Rh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = Kn(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return jn(s, i).value[t];
  };
}
function U1(e, t) {
  var r;
  return (typeof t == "number" ? Vn : t instanceof Oo ? Wc : (r = Oo(t)) ? (t = r, Wc) : O1)(e, t);
}
function JP(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function e4(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function t4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttribute(e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function n4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttributeNS(e.space, e.local);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function r4(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttribute(e) : (c = this.getAttribute(e), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function o4(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (c = this.getAttributeNS(e.space, e.local), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function i4(e, t) {
  var r = lu(e), i = r === "transform" ? OP : U1;
  return this.attrTween(e, typeof t == "function" ? (r.local ? o4 : r4)(r, i, Rh(this, "attr." + e, t)) : t == null ? (r.local ? e4 : JP)(r) : (r.local ? n4 : t4)(r, i, t));
}
function s4(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function a4(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function l4(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && a4(e, a)), r;
  }
  return s._value = t, s;
}
function c4(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && s4(e, a)), r;
  }
  return s._value = t, s;
}
function u4(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = lu(e);
  return this.tween(r, (i.local ? l4 : c4)(i, t));
}
function d4(e, t) {
  return function() {
    Ph(this, e).delay = +t.apply(this, arguments);
  };
}
function f4(e, t) {
  return t = +t, function() {
    Ph(this, e).delay = t;
  };
}
function p4(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? d4 : f4)(t, e)) : jn(this.node(), t).delay;
}
function h4(e, t) {
  return function() {
    Kn(this, e).duration = +t.apply(this, arguments);
  };
}
function m4(e, t) {
  return t = +t, function() {
    Kn(this, e).duration = t;
  };
}
function g4(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? h4 : m4)(t, e)) : jn(this.node(), t).duration;
}
function y4(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Kn(this, e).ease = t;
  };
}
function v4(e) {
  var t = this._id;
  return arguments.length ? this.each(y4(t, e)) : jn(this.node(), t).ease;
}
function x4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    Kn(this, e).ease = r;
  };
}
function w4(e) {
  if (typeof e != "function") throw new Error();
  return this.each(x4(this._id, e));
}
function b4(e) {
  typeof e != "function" && (e = f1(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new yr(i, this._parents, this._name, this._id);
}
function k4(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), c = new Array(i), u = 0; u < a; ++u)
    for (var p = t[u], f = r[u], m = p.length, h = c[u] = new Array(m), g, w = 0; w < m; ++w)
      (g = p[w] || f[w]) && (h[w] = g);
  for (; u < i; ++u)
    c[u] = t[u];
  return new yr(c, this._parents, this._name, this._id);
}
function _4(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function S4(e, t, r) {
  var i, s, a = _4(t) ? Ph : Kn;
  return function() {
    var c = a(this, e), u = c.on;
    u !== i && (s = (i = u).copy()).on(t, r), c.on = s;
  };
}
function C4(e, t) {
  var r = this._id;
  return arguments.length < 2 ? jn(this.node(), r).on.on(e) : this.each(S4(r, e, t));
}
function E4(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function N4() {
  return this.on("end.remove", E4(this._id));
}
function M4(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = xh(e));
  for (var i = this._groups, s = i.length, a = new Array(s), c = 0; c < s; ++c)
    for (var u = i[c], p = u.length, f = a[c] = new Array(p), m, h, g = 0; g < p; ++g)
      (m = u[g]) && (h = e.call(m, m.__data__, g, u)) && ("__data__" in m && (h.__data__ = m.__data__), f[g] = h, fu(f[g], t, r, g, f, jn(m, r)));
  return new yr(a, this._parents, t, r);
}
function P4(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = d1(e));
  for (var i = this._groups, s = i.length, a = [], c = [], u = 0; u < s; ++u)
    for (var p = i[u], f = p.length, m, h = 0; h < f; ++h)
      if (m = p[h]) {
        for (var g = e.call(m, m.__data__, h, p), w, k = jn(m, r), S = 0, _ = g.length; S < _; ++S)
          (w = g[S]) && fu(w, t, r, S, g, k);
        a.push(g), c.push(m);
      }
  return new yr(a, c, t, r);
}
var R4 = Ma.prototype.constructor;
function I4() {
  return new R4(this._groups, this._parents);
}
function T4(e, t) {
  var r, i, s;
  return function() {
    var a = Gi(this, e), c = (this.style.removeProperty(e), Gi(this, e));
    return a === c ? null : a === r && c === i ? s : s = t(r = a, i = c);
  };
}
function Y1(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function j4(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = Gi(this, e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function A4(e, t, r) {
  var i, s, a;
  return function() {
    var c = Gi(this, e), u = r(this), p = u + "";
    return u == null && (p = u = (this.style.removeProperty(e), Gi(this, e))), c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u));
  };
}
function D4(e, t) {
  var r, i, s, a = "style." + t, c = "end." + a, u;
  return function() {
    var p = Kn(this, e), f = p.on, m = p.value[a] == null ? u || (u = Y1(t)) : void 0;
    (f !== r || s !== m) && (i = (r = f).copy()).on(c, s = m), p.on = i;
  };
}
function z4(e, t, r) {
  var i = (e += "") == "transform" ? zP : U1;
  return t == null ? this.styleTween(e, T4(e, i)).on("end.style." + e, Y1(e)) : typeof t == "function" ? this.styleTween(e, A4(e, i, Rh(this, "style." + e, t))).each(D4(this._id, e)) : this.styleTween(e, j4(e, i, t), r).on("end.style." + e, null);
}
function O4(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function L4(e, t, r) {
  var i, s;
  function a() {
    var c = t.apply(this, arguments);
    return c !== s && (i = (s = c) && O4(e, c, r)), i;
  }
  return a._value = t, a;
}
function $4(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, L4(e, t, r ?? ""));
}
function F4(e) {
  return function() {
    this.textContent = e;
  };
}
function H4(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function V4(e) {
  return this.tween("text", typeof e == "function" ? H4(Rh(this, "text", e)) : F4(e == null ? "" : e + ""));
}
function B4(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function W4(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && B4(s)), t;
  }
  return i._value = e, i;
}
function U4(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, W4(e));
}
function Y4() {
  for (var e = this._name, t = this._id, r = G1(), i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      if (p = c[f]) {
        var m = jn(p, t);
        fu(p, e, r, f, c, {
          time: m.time + m.delay + m.duration,
          delay: 0,
          duration: m.duration,
          ease: m.ease
        });
      }
  return new yr(i, this._parents, e, r);
}
function G4() {
  var e, t, r = this, i = r._id, s = r.size();
  return new Promise(function(a, c) {
    var u = { value: c }, p = { value: function() {
      --s === 0 && a();
    } };
    r.each(function() {
      var f = Kn(this, i), m = f.on;
      m !== e && (t = (e = m).copy(), t._.cancel.push(u), t._.interrupt.push(u), t._.end.push(p)), f.on = t;
    }), s === 0 && a();
  });
}
var X4 = 0;
function yr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function G1() {
  return ++X4;
}
var ar = Ma.prototype;
yr.prototype = {
  constructor: yr,
  select: M4,
  selectAll: P4,
  selectChild: ar.selectChild,
  selectChildren: ar.selectChildren,
  filter: b4,
  merge: k4,
  selection: I4,
  transition: Y4,
  call: ar.call,
  nodes: ar.nodes,
  node: ar.node,
  size: ar.size,
  empty: ar.empty,
  each: ar.each,
  on: C4,
  attr: i4,
  attrTween: u4,
  style: z4,
  styleTween: $4,
  text: V4,
  textTween: U4,
  remove: N4,
  tween: ZP,
  delay: p4,
  duration: g4,
  ease: v4,
  easeVarying: w4,
  end: G4,
  [Symbol.iterator]: ar[Symbol.iterator]
};
var K4 = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: UP
};
function q4(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function Q4(e) {
  var t, r;
  e instanceof yr ? (t = e._id, e = e._name) : (t = G1(), (r = K4).time = Sh(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && fu(p, e, t, f, c, r || q4(p, t));
  return new yr(i, this._parents, e, t);
}
Ma.prototype.interrupt = KP;
Ma.prototype.transition = Q4;
var fc = (e) => () => e;
function Z4(e, {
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
function fr(e, t, r) {
  this.k = e, this.x = t, this.y = r;
}
fr.prototype = {
  constructor: fr,
  scale: function(e) {
    return e === 1 ? this : new fr(this.k * e, this.x, this.y);
  },
  translate: function(e, t) {
    return e === 0 & t === 0 ? this : new fr(this.k, this.x + this.k * e, this.y + this.k * t);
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
var pu = new fr(1, 0, 0);
X1.prototype = fr.prototype;
function X1(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return pu;
  return e.__zoom;
}
function Qf(e) {
  e.stopImmediatePropagation();
}
function ea(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function J4(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function eR() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Ay() {
  return this.__zoom || pu;
}
function tR(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function nR() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function rR(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], c = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    c > a ? (a + c) / 2 : Math.min(0, a) || Math.max(0, c)
  );
}
function K1() {
  var e = J4, t = eR, r = rR, i = tR, s = nR, a = [0, 1 / 0], c = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, p = Rc, f = au("start", "zoom", "end"), m, h, g, w = 500, k = 150, S = 0, _ = 10;
  function C(I) {
    I.property("__zoom", Ay).on("wheel.zoom", O, { passive: !1 }).on("mousedown.zoom", B).on("dblclick.zoom", Z).filter(s).on("touchstart.zoom", X).on("touchmove.zoom", U).on("touchend.zoom touchcancel.zoom", Y).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(I, W, L, H) {
    var $ = I.selection ? I.selection() : I;
    $.property("__zoom", Ay), I !== $ ? D(I, W, L, H) : $.interrupt().each(function() {
      R(this, arguments).event(H).start().zoom(null, typeof W == "function" ? W.apply(this, arguments) : W).end();
    });
  }, C.scaleBy = function(I, W, L, H) {
    C.scaleTo(I, function() {
      var $ = this.__zoom.k, F = typeof W == "function" ? W.apply(this, arguments) : W;
      return $ * F;
    }, L, H);
  }, C.scaleTo = function(I, W, L, H) {
    C.transform(I, function() {
      var $ = t.apply(this, arguments), F = this.__zoom, A = L == null ? N($) : typeof L == "function" ? L.apply(this, arguments) : L, T = F.invert(A), z = typeof W == "function" ? W.apply(this, arguments) : W;
      return r(E(M(F, z), A, T), $, c);
    }, L, H);
  }, C.translateBy = function(I, W, L, H) {
    C.transform(I, function() {
      return r(this.__zoom.translate(
        typeof W == "function" ? W.apply(this, arguments) : W,
        typeof L == "function" ? L.apply(this, arguments) : L
      ), t.apply(this, arguments), c);
    }, null, H);
  }, C.translateTo = function(I, W, L, H, $) {
    C.transform(I, function() {
      var F = t.apply(this, arguments), A = this.__zoom, T = H == null ? N(F) : typeof H == "function" ? H.apply(this, arguments) : H;
      return r(pu.translate(T[0], T[1]).scale(A.k).translate(
        typeof W == "function" ? -W.apply(this, arguments) : -W,
        typeof L == "function" ? -L.apply(this, arguments) : -L
      ), F, c);
    }, H, $);
  };
  function M(I, W) {
    return W = Math.max(a[0], Math.min(a[1], W)), W === I.k ? I : new fr(W, I.x, I.y);
  }
  function E(I, W, L) {
    var H = W[0] - L[0] * I.k, $ = W[1] - L[1] * I.k;
    return H === I.x && $ === I.y ? I : new fr(I.k, H, $);
  }
  function N(I) {
    return [(+I[0][0] + +I[1][0]) / 2, (+I[0][1] + +I[1][1]) / 2];
  }
  function D(I, W, L, H) {
    I.on("start.zoom", function() {
      R(this, arguments).event(H).start();
    }).on("interrupt.zoom end.zoom", function() {
      R(this, arguments).event(H).end();
    }).tween("zoom", function() {
      var $ = this, F = arguments, A = R($, F).event(H), T = t.apply($, F), z = L == null ? N(T) : typeof L == "function" ? L.apply($, F) : L, ee = Math.max(T[1][0] - T[0][0], T[1][1] - T[0][1]), oe = $.__zoom, J = typeof W == "function" ? W.apply($, F) : W, Q = p(oe.invert(z).concat(ee / oe.k), J.invert(z).concat(ee / J.k));
      return function(se) {
        if (se === 1) se = J;
        else {
          var q = Q(se), re = ee / q[2];
          se = new fr(re, z[0] - q[0] * re, z[1] - q[1] * re);
        }
        A.zoom(null, se);
      };
    });
  }
  function R(I, W, L) {
    return !L && I.__zooming || new j(I, W);
  }
  function j(I, W) {
    this.that = I, this.args = W, this.active = 0, this.sourceEvent = null, this.extent = t.apply(I, W), this.taps = 0;
  }
  j.prototype = {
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
      var W = on(this.that).datum();
      f.call(
        I,
        this.that,
        new Z4(I, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: f
        }),
        W
      );
    }
  };
  function O(I, ...W) {
    if (!e.apply(this, arguments)) return;
    var L = R(this, W).event(I), H = this.__zoom, $ = Math.max(a[0], Math.min(a[1], H.k * Math.pow(2, i.apply(this, arguments)))), F = En(I);
    if (L.wheel)
      (L.mouse[0][0] !== F[0] || L.mouse[0][1] !== F[1]) && (L.mouse[1] = H.invert(L.mouse[0] = F)), clearTimeout(L.wheel);
    else {
      if (H.k === $) return;
      L.mouse = [F, H.invert(F)], jc(this), L.start();
    }
    ea(I), L.wheel = setTimeout(A, k), L.zoom("mouse", r(E(M(H, $), L.mouse[0], L.mouse[1]), L.extent, c));
    function A() {
      L.wheel = null, L.end();
    }
  }
  function B(I, ...W) {
    if (g || !e.apply(this, arguments)) return;
    var L = I.currentTarget, H = R(this, W, !0).event(I), $ = on(I.view).on("mousemove.zoom", z, !0).on("mouseup.zoom", ee, !0), F = En(I, L), A = I.clientX, T = I.clientY;
    k1(I.view), Qf(I), H.mouse = [F, this.__zoom.invert(F)], jc(this), H.start();
    function z(oe) {
      if (ea(oe), !H.moved) {
        var J = oe.clientX - A, Q = oe.clientY - T;
        H.moved = J * J + Q * Q > S;
      }
      H.event(oe).zoom("mouse", r(E(H.that.__zoom, H.mouse[0] = En(oe, L), H.mouse[1]), H.extent, c));
    }
    function ee(oe) {
      $.on("mousemove.zoom mouseup.zoom", null), _1(oe.view, H.moved), ea(oe), H.event(oe).end();
    }
  }
  function Z(I, ...W) {
    if (e.apply(this, arguments)) {
      var L = this.__zoom, H = En(I.changedTouches ? I.changedTouches[0] : I, this), $ = L.invert(H), F = L.k * (I.shiftKey ? 0.5 : 2), A = r(E(M(L, F), H, $), t.apply(this, W), c);
      ea(I), u > 0 ? on(this).transition().duration(u).call(D, A, H, I) : on(this).call(C.transform, A, H, I);
    }
  }
  function X(I, ...W) {
    if (e.apply(this, arguments)) {
      var L = I.touches, H = L.length, $ = R(this, W, I.changedTouches.length === H).event(I), F, A, T, z;
      for (Qf(I), A = 0; A < H; ++A)
        T = L[A], z = En(T, this), z = [z, this.__zoom.invert(z), T.identifier], $.touch0 ? !$.touch1 && $.touch0[2] !== z[2] && ($.touch1 = z, $.taps = 0) : ($.touch0 = z, F = !0, $.taps = 1 + !!m);
      m && (m = clearTimeout(m)), F && ($.taps < 2 && (h = z[0], m = setTimeout(function() {
        m = null;
      }, w)), jc(this), $.start());
    }
  }
  function U(I, ...W) {
    if (this.__zooming) {
      var L = R(this, W).event(I), H = I.changedTouches, $ = H.length, F, A, T, z;
      for (ea(I), F = 0; F < $; ++F)
        A = H[F], T = En(A, this), L.touch0 && L.touch0[2] === A.identifier ? L.touch0[0] = T : L.touch1 && L.touch1[2] === A.identifier && (L.touch1[0] = T);
      if (A = L.that.__zoom, L.touch1) {
        var ee = L.touch0[0], oe = L.touch0[1], J = L.touch1[0], Q = L.touch1[1], se = (se = J[0] - ee[0]) * se + (se = J[1] - ee[1]) * se, q = (q = Q[0] - oe[0]) * q + (q = Q[1] - oe[1]) * q;
        A = M(A, Math.sqrt(se / q)), T = [(ee[0] + J[0]) / 2, (ee[1] + J[1]) / 2], z = [(oe[0] + Q[0]) / 2, (oe[1] + Q[1]) / 2];
      } else if (L.touch0) T = L.touch0[0], z = L.touch0[1];
      else return;
      L.zoom("touch", r(E(A, T, z), L.extent, c));
    }
  }
  function Y(I, ...W) {
    if (this.__zooming) {
      var L = R(this, W).event(I), H = I.changedTouches, $ = H.length, F, A;
      for (Qf(I), g && clearTimeout(g), g = setTimeout(function() {
        g = null;
      }, w), F = 0; F < $; ++F)
        A = H[F], L.touch0 && L.touch0[2] === A.identifier ? delete L.touch0 : L.touch1 && L.touch1[2] === A.identifier && delete L.touch1;
      if (L.touch1 && !L.touch0 && (L.touch0 = L.touch1, delete L.touch1), L.touch0) L.touch0[1] = this.__zoom.invert(L.touch0[0]);
      else if (L.end(), L.taps === 2 && (A = En(A, this), Math.hypot(h[0] - A[0], h[1] - A[1]) < _)) {
        var T = on(this).on("dblclick.zoom");
        T && T.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(I) {
    return arguments.length ? (i = typeof I == "function" ? I : fc(+I), C) : i;
  }, C.filter = function(I) {
    return arguments.length ? (e = typeof I == "function" ? I : fc(!!I), C) : e;
  }, C.touchable = function(I) {
    return arguments.length ? (s = typeof I == "function" ? I : fc(!!I), C) : s;
  }, C.extent = function(I) {
    return arguments.length ? (t = typeof I == "function" ? I : fc([[+I[0][0], +I[0][1]], [+I[1][0], +I[1][1]]]), C) : t;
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
    return arguments.length ? (S = (I = +I) * I, C) : Math.sqrt(S);
  }, C.tapDistance = function(I) {
    return arguments.length ? (_ = +I, C) : _;
  }, C;
}
const Rn = {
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
}, ha = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], q1 = ["Enter", " ", "Escape"], Q1 = {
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
var Qi;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(Qi || (Qi = {}));
var Do;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(Do || (Do = {}));
var ma;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(ma || (ma = {}));
const Z1 = {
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
var qr;
(function(e) {
  e.Bezier = "default", e.Straight = "straight", e.Step = "step", e.SmoothStep = "smoothstep", e.SimpleBezier = "simplebezier";
})(qr || (qr = {}));
var Kc;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(Kc || (Kc = {}));
var Pe;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(Pe || (Pe = {}));
const Dy = {
  [Pe.Left]: Pe.Right,
  [Pe.Right]: Pe.Left,
  [Pe.Top]: Pe.Bottom,
  [Pe.Bottom]: Pe.Top
}, J1 = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, oR = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Ih = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), Ra = (e, t = [0, 0]) => {
  const { width: r, height: i } = An(e), s = e.origin ?? t, a = r * s[0], c = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - c
  };
}, iR = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const c = typeof a == "string";
    let u = !t.nodeLookup && !c ? a : void 0;
    return t.nodeLookup && (u = c ? t.nodeLookup.get(a) : Ih(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, hu(s, qc(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? mu(i) : { x: 0, y: 0, width: 0, height: 0 };
}, Ia = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = hu(r, qc(s)), i = !0);
  }), i ? mu(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Th = (e, t, [r, i, s] = [0, 0, 1], a = !1, c = !1) => {
  const u = (t.x - r) / s, p = (t.y - i) / s, f = t.width / s, m = t.height / s, h = [];
  for (const g of e.values()) {
    const { measured: w, selectable: k = !0, hidden: S = !1 } = g;
    if (c && !k || S)
      continue;
    const _ = w.width ?? g.width ?? g.initialWidth ?? 0, C = w.height ?? g.height ?? g.initialHeight ?? 0, { x: M, y: E } = g.internals.positionAbsolute, N = rb(u, p, f, m, M, E, _, C), D = _ * C, R = a && N > 0;
    (!g.internals.handleBounds || R || N >= D || g.dragging) && h.push(g);
  }
  return h;
}, sR = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function aR(e, t) {
  const r = /* @__PURE__ */ new Map(), i = t != null && t.nodes ? new Set(t.nodes.map((s) => s.id)) : null;
  return e.forEach((s) => {
    let a;
    if (t != null && t.includeHiddenNodes) {
      const { width: c, height: u } = An(s);
      a = c > 0 && u > 0;
    } else
      a = !!(s.measured.width && s.measured.height && !s.hidden);
    a && (!i || i.has(s.id)) && r.set(s.id, s);
  }), r;
}
async function lR({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, c) {
  if (e.size === 0)
    return !0;
  const u = aR(e, c), p = Ia(u), f = Ah(p, t, r, (c == null ? void 0 : c.minZoom) ?? s, (c == null ? void 0 : c.maxZoom) ?? a, (c == null ? void 0 : c.padding) ?? 0.1);
  return await i.setViewport(f, {
    duration: c == null ? void 0 : c.duration,
    ease: c == null ? void 0 : c.ease,
    interpolate: c == null ? void 0 : c.interpolate
  }), !0;
}
function eb({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
  const c = r.get(e), u = c.parentId ? r.get(c.parentId) : void 0, { x: p, y: f } = u ? u.internals.positionAbsolute : { x: 0, y: 0 }, m = c.origin ?? i;
  let h = c.extent || s;
  if (c.extent === "parent" && !c.expandParent)
    if (!u)
      a == null || a("005", Rn.error005());
    else {
      const { width: w, height: k } = An(u);
      w && k && (h = [
        [p, f],
        [p + w, f + k]
      ]);
    }
  else u && Fo(c.extent) && (h = [
    [c.extent[0][0] + p, c.extent[0][1] + f],
    [c.extent[1][0] + p, c.extent[1][1] + f]
  ]);
  const g = Fo(h) ? $o(t, h, c.measured) : t;
  return (c.measured.width === void 0 || c.measured.height === void 0) && (a == null || a("015", Rn.error015())), {
    position: {
      x: g.x - p + (c.measured.width ?? 0) * m[0],
      y: g.y - f + (c.measured.height ?? 0) * m[1]
    },
    positionAbsolute: g
  };
}
async function cR({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((g) => g.id)), c = [];
  for (const g of r) {
    if (g.deletable === !1)
      continue;
    const w = a.has(g.id), k = !w && g.parentId && c.find((S) => S.id === g.parentId);
    (w || k) && c.push(g);
  }
  const u = new Set(t.map((g) => g.id)), p = i.filter((g) => g.deletable !== !1), m = sR(c, p);
  for (const g of p)
    u.has(g.id) && !m.find((k) => k.id === g.id) && m.push(g);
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
const Zi = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), $o = (e = { x: 0, y: 0 }, t, r) => ({
  x: Zi(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: Zi(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function tb(e, t, r) {
  const { width: i, height: s } = An(r), { x: a, y: c } = r.internals.positionAbsolute;
  return $o(e, [
    [a, c],
    [a + i, c + s]
  ], t);
}
const zy = (e, t, r) => e < t ? Zi(Math.abs(e - t), 1, t) / t : e > r ? -Zi(Math.abs(e - r), 1, t) / t : 0, jh = (e, t, r = 15, i = 40) => {
  const s = zy(e.x, i, t.width - i) * r, a = zy(e.y, i, t.height - i) * r;
  return [s, a];
}, hu = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), Lp = ({ x: e, y: t, width: r, height: i }) => ({
  x: e,
  y: t,
  x2: e + r,
  y2: t + i
}), mu = ({ x: e, y: t, x2: r, y2: i }) => ({
  x: e,
  y: t,
  width: r - e,
  height: i - t
}), ga = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Ih(e) ? e.internals.positionAbsolute : Ra(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, qc = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Ih(e) ? e.internals.positionAbsolute : Ra(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, nb = (e, t) => mu(hu(Lp(e), Lp(t))), rb = (e, t, r, i, s, a, c, u) => {
  const p = Math.max(0, Math.min(e + r, s + c) - Math.max(e, s)), f = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(p * f);
}, Qc = (e, t) => rb(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), Oy = (e) => Mn(e.width) && Mn(e.height) && Mn(e.x) && Mn(e.y), Mn = (e) => !isNaN(e) && isFinite(e), ob = (e, t) => (r, i) => {
}, Ta = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), ja = ({ x: e, y: t }, [r, i, s], a = !1, c = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? Ta(u, c) : u;
}, Ji = ({ x: e, y: t }, [r, i, s]) => ({
  x: e * s + r,
  y: t * s + i
});
function Ri(e, t) {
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
function uR(e, t, r) {
  if (typeof e == "string" || typeof e == "number") {
    const i = Ri(e, r), s = Ri(e, t);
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
    const i = Ri(e.top ?? e.y ?? 0, r), s = Ri(e.bottom ?? e.y ?? 0, r), a = Ri(e.left ?? e.x ?? 0, t), c = Ri(e.right ?? e.x ?? 0, t);
    return { top: i, right: c, bottom: s, left: a, x: a + c, y: i + s };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function dR(e, t, r, i, s, a) {
  const { x: c, y: u } = Ji(e, [t, r, i]), { x: p, y: f } = Ji({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), m = s - p, h = a - f;
  return {
    left: Math.floor(c),
    top: Math.floor(u),
    right: Math.floor(m),
    bottom: Math.floor(h)
  };
}
const Ah = (e, t, r, i, s, a) => {
  const c = uR(a, t, r), u = (t - c.x) / e.width, p = (r - c.y) / e.height, f = Math.min(u, p), m = Zi(f, i, s), h = e.x + e.width / 2, g = e.y + e.height / 2, w = t / 2 - h * m, k = r / 2 - g * m, S = dR(e, w, k, m, t, r), _ = {
    left: Math.min(S.left - c.left, 0),
    top: Math.min(S.top - c.top, 0),
    right: Math.min(S.right - c.right, 0),
    bottom: Math.min(S.bottom - c.bottom, 0)
  };
  return {
    x: w - _.left + _.right,
    y: k - _.top + _.bottom,
    zoom: m
  };
}, ya = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function Fo(e) {
  return e != null && e !== "parent";
}
function An(e) {
  var t, r;
  return {
    width: ((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight ?? 0
  };
}
function ib(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function sb(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, c = i.get(r);
  if (c) {
    const u = c.origin || s;
    a.x += c.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += c.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function Ly(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function fR() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function pR(e) {
  return { ...Q1, ...e || {} };
}
function ab(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function aa(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: c } = Pn(e), u = ja({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: c - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: p, y: f } = r ? Ta(u, t) : u;
  return {
    xSnapped: p,
    ySnapped: f,
    ...u
  };
}
const Dh = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), lb = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, hR = ["INPUT", "SELECT", "TEXTAREA"];
function cb(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : hR.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const ub = (e) => "clientX" in e, Pn = (e, t) => {
  var a, c;
  const r = ub(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (c = e.touches) == null ? void 0 : c[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, $y = (e, t, r, i, s) => {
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
      ...Dh(c)
    };
  });
};
function db({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: c, targetControlY: u }) {
  const p = e * 0.125 + s * 0.375 + c * 0.375 + r * 0.125, f = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, m = Math.abs(p - e), h = Math.abs(f - t);
  return [p, f, m, h];
}
function pc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Fy({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case Pe.Left:
      return [t - pc(t - i, a), r];
    case Pe.Right:
      return [t + pc(i - t, a), r];
    case Pe.Top:
      return [t, r - pc(r - s, a)];
    case Pe.Bottom:
      return [t, r + pc(s - r, a)];
  }
}
function fb({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top, curvature: c = 0.25 }) {
  const [u, p] = Fy({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c
  }), [f, m] = Fy({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c
  }), [h, g, w, k] = db({
    sourceX: e,
    sourceY: t,
    targetX: i,
    targetY: s,
    sourceControlX: u,
    sourceControlY: p,
    targetControlX: f,
    targetControlY: m
  });
  return [
    `M${e},${t} C${u},${p} ${f},${m} ${i},${s}`,
    h,
    g,
    w,
    k
  ];
}
function pb({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, c = Math.abs(i - t) / 2, u = i < t ? i + c : i - c;
  return [a, u, s, c];
}
function mR({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const c = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return c + u;
}
function gR({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
  const a = hu(qc(e), qc(t));
  a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1);
  const c = {
    x: -s[0] / s[2],
    y: -s[1] / s[2],
    width: r / s[2],
    height: i / s[2]
  };
  return Qc(c, mu(a)) > 0;
}
const yR = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, vR = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), xR = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", Rn.error006()), t;
  const i = r.getEdgeId || yR;
  let s;
  return J1(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, vR(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function hb({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, c, u] = pb({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, c, u];
}
const Hy = {
  [Pe.Left]: { x: -1, y: 0 },
  [Pe.Right]: { x: 1, y: 0 },
  [Pe.Top]: { x: 0, y: -1 },
  [Pe.Bottom]: { x: 0, y: 1 }
}, wR = ({ source: e, sourcePosition: t = Pe.Bottom, target: r }) => t === Pe.Left || t === Pe.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, Vy = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), bR = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function kR({ source: e, sourcePosition: t = Pe.Bottom, target: r, targetPosition: i = Pe.Top, center: s, offset: a, stepPosition: c }) {
  const u = Hy[t], p = Hy[i], f = { x: e.x + u.x * a, y: e.y + u.y * a }, m = { x: r.x + p.x * a, y: r.y + p.y * a }, h = wR({
    source: f,
    sourcePosition: t,
    target: m
  }), g = h.x !== 0 ? "x" : "y", w = h[g];
  let k = [], S, _;
  const C = { x: 0, y: 0 }, M = { x: 0, y: 0 }, [, , E, N] = pb({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[g] * p[g] === -1) {
    g === "x" ? (S = s.x ?? f.x + (m.x - f.x) * c, _ = s.y ?? (f.y + m.y) / 2) : (S = s.x ?? (f.x + m.x) / 2, _ = s.y ?? f.y + (m.y - f.y) * c);
    const O = [
      { x: S, y: f.y },
      { x: S, y: m.y }
    ], B = [
      { x: f.x, y: _ },
      { x: m.x, y: _ }
    ];
    u[g] === w ? k = g === "x" ? O : B : k = g === "x" ? B : O;
  } else {
    const O = [{ x: f.x, y: m.y }], B = [{ x: m.x, y: f.y }];
    if (g === "x" ? k = u.x === w ? B : O : k = u.y === w ? O : B, t === i) {
      const I = Math.abs(e[g] - r[g]);
      if (I <= a) {
        const W = Math.min(a - 1, a - I);
        u[g] === w ? C[g] = (f[g] > e[g] ? -1 : 1) * W : M[g] = (m[g] > r[g] ? -1 : 1) * W;
      }
    }
    if (t !== i) {
      const I = g === "x" ? "y" : "x", W = u[g] === p[I], L = f[I] > m[I], H = f[I] < m[I];
      (u[g] === 1 && (!W && L || W && H) || u[g] !== 1 && (!W && H || W && L)) && (k = g === "x" ? O : B);
    }
    const Z = { x: f.x + C.x, y: f.y + C.y }, X = { x: m.x + M.x, y: m.y + M.y }, U = Math.max(Math.abs(Z.x - k[0].x), Math.abs(X.x - k[0].x)), Y = Math.max(Math.abs(Z.y - k[0].y), Math.abs(X.y - k[0].y));
    U >= Y ? (S = (Z.x + X.x) / 2, _ = k[0].y) : (S = k[0].x, _ = (Z.y + X.y) / 2);
  }
  const D = { x: f.x + C.x, y: f.y + C.y }, R = { x: m.x + M.x, y: m.y + M.y }, j = [];
  for (const O of [e, D, ...k, R, r]) {
    const [B, Z] = j.slice(-2);
    Z && bR(B, Z, O) && j.pop(), j.push(O);
  }
  return [j, S, _, E, N];
}
function _R(e, t, r, i) {
  const s = Math.min(Vy(e, t) / 2, Vy(t, r) / 2, i), { x: a, y: c } = t;
  if (e.x === a && a === r.x || e.y === c && c === r.y)
    return `L${a} ${c}`;
  if (e.y === c) {
    const f = e.x < r.x ? -1 : 1, m = e.y < r.y ? 1 : -1;
    return `L ${a + s * f},${c}Q ${a},${c} ${a},${c + s * m}`;
  }
  const u = e.x < r.x ? 1 : -1, p = e.y < r.y ? -1 : 1;
  return `L ${a},${c + s * p}Q ${a},${c} ${a + s * u},${c}`;
}
function $p({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top, borderRadius: c = 5, centerX: u, centerY: p, offset: f = 20, stepPosition: m = 0.5 }) {
  const [h, g, w, k, S] = kR({
    source: { x: e, y: t },
    sourcePosition: r,
    target: { x: i, y: s },
    targetPosition: a,
    center: { x: u, y: p },
    offset: f,
    stepPosition: m
  });
  let _ = `M${h[0].x} ${h[0].y}`;
  for (let C = 1; C < h.length - 1; C++)
    _ += _R(h[C - 1], h[C], h[C + 1], c);
  return _ += `L${h[h.length - 1].x} ${h[h.length - 1].y}`, [_, g, w, k, S];
}
function By(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function SR(e) {
  var h;
  const { sourceNode: t, targetNode: r } = e;
  if (!By(t) || !By(r))
    return null;
  const i = t.internals.handleBounds || Wy(t.handles), s = r.internals.handleBounds || Wy(r.handles), a = Uy((i == null ? void 0 : i.source) ?? [], e.sourceHandle), c = Uy(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === Qi.Strict ? (s == null ? void 0 : s.target) ?? [] : ((s == null ? void 0 : s.target) ?? []).concat((s == null ? void 0 : s.source) ?? []),
    e.targetHandle
  );
  if (!a || !c)
    return (h = e.onError) == null || h.call(e, "008", Rn.error008(a ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const u = (a == null ? void 0 : a.position) || Pe.Bottom, p = (c == null ? void 0 : c.position) || Pe.Top, f = Ho(t, a, u), m = Ho(r, c, p);
  return {
    sourceX: f.x,
    sourceY: f.y,
    targetX: m.x,
    targetY: m.y,
    sourcePosition: u,
    targetPosition: p
  };
}
function Wy(e) {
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
function Ho(e, t, r = Pe.Left, i = !1) {
  const s = ((t == null ? void 0 : t.x) ?? 0) + e.internals.positionAbsolute.x, a = ((t == null ? void 0 : t.y) ?? 0) + e.internals.positionAbsolute.y, { width: c, height: u } = t ?? An(e);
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
function Uy(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function Fp(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function CR(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((c, u) => ([u.markerStart || i, u.markerEnd || s].forEach((p) => {
    if (p && typeof p == "object") {
      const f = Fp(p, t);
      a.has(f) || (c.push({ id: f, color: p.color || r, ...p }), a.add(f));
    }
  }), c), []).sort((c, u) => c.id.localeCompare(u.id));
}
const mb = 1e3, ER = 10, zh = {
  nodeOrigin: [0, 0],
  nodeExtent: ha,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, NR = {
  ...zh,
  checkEquality: !0
};
function Oh(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function MR(e, t, r) {
  const i = Oh(zh, r);
  for (const s of e.values())
    if (s.parentId)
      $h(s, e, t, i);
    else {
      const a = Ra(s, i.nodeOrigin), c = Fo(s.extent) ? s.extent : i.nodeExtent, u = $o(a, c, An(s));
      s.internals.positionAbsolute = u;
    }
}
function PR(e, t) {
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
function Lh(e) {
  return e === "manual";
}
function Hp(e, t, r, i = {}) {
  var m, h;
  const s = Oh(NR, i), a = { i: 0 }, c = new Map(t), u = s != null && s.elevateNodesOnSelect && !Lh(s.zIndexMode) ? mb : 0;
  let p = e.length > 0, f = !1;
  t.clear(), r.clear();
  for (const g of e) {
    let w = c.get(g.id);
    if (s.checkEquality && g === (w == null ? void 0 : w.internals.userNode))
      t.set(g.id, w);
    else {
      const k = Ra(g, s.nodeOrigin), S = Fo(g.extent) ? g.extent : s.nodeExtent, _ = $o(k, S, An(g));
      w = {
        ...s.defaults,
        ...g,
        measured: {
          width: (m = g.measured) == null ? void 0 : m.width,
          height: (h = g.measured) == null ? void 0 : h.height
        },
        internals: {
          positionAbsolute: _,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: PR(g, w),
          z: gb(g, u, s.zIndexMode),
          userNode: g
        }
      }, t.set(g.id, w);
    }
    (w.measured === void 0 || w.measured.width === void 0 || w.measured.height === void 0) && !w.hidden && (p = !1), g.parentId && $h(w, t, r, i, a), f || (f = g.selected ?? !1);
  }
  return { nodesInitialized: p, hasSelectedNodes: f };
}
function RR(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function $h(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: c, nodeExtent: u, zIndexMode: p } = Oh(zh, i), f = e.parentId, m = t.get(f);
  if (!m) {
    console.warn(`Parent node ${f} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  RR(e, r), s && !m.parentId && m.internals.rootParentIndex === void 0 && p === "auto" && (m.internals.rootParentIndex = ++s.i, m.internals.z = m.internals.z + s.i * ER), s && m.internals.rootParentIndex !== void 0 && (s.i = m.internals.rootParentIndex);
  const h = a && !Lh(p) ? mb : 0, { x: g, y: w, z: k } = IR(e, m, c, u, h, p), { positionAbsolute: S } = e.internals, _ = g !== S.x || w !== S.y;
  (_ || k !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: _ ? { x: g, y: w } : S,
      z: k
    }
  });
}
function gb(e, t, r) {
  const i = Mn(e.zIndex) ? e.zIndex : 0;
  return Lh(r) ? i : i + (e.selected ? t : 0);
}
function IR(e, t, r, i, s, a) {
  const { x: c, y: u } = t.internals.positionAbsolute, p = An(e), f = Ra(e, r), m = Fo(e.extent) ? $o(f, e.extent, p) : f;
  let h = $o({ x: c + m.x, y: u + m.y }, i, p);
  e.extent === "parent" && (h = tb(h, p, t));
  const g = gb(e, s, a), w = t.internals.z ?? 0;
  return {
    x: h.x,
    y: h.y,
    z: w >= g ? w + 1 : g
  };
}
function Fh(e, t, r, i = [0, 0]) {
  var c;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const p = t.get(u.parentId);
    if (!p)
      continue;
    const f = ((c = a.get(u.parentId)) == null ? void 0 : c.expandedRect) ?? ga(p), m = nb(f, u.rect);
    a.set(u.parentId, { expandedRect: m, parent: p });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: p }, f) => {
    var E;
    const m = p.internals.positionAbsolute, h = An(p), g = p.origin ?? i, w = u.x < m.x ? Math.round(Math.abs(m.x - u.x)) : 0, k = u.y < m.y ? Math.round(Math.abs(m.y - u.y)) : 0, S = Math.max(h.width, Math.round(u.width)), _ = Math.max(h.height, Math.round(u.height)), C = (S - h.width) * g[0], M = (_ - h.height) * g[1];
    (w > 0 || k > 0 || C || M) && (s.push({
      id: f,
      type: "position",
      position: {
        x: p.position.x - w + C,
        y: p.position.y - k + M
      }
    }), (E = r.get(f)) == null || E.forEach((N) => {
      e.some((D) => D.id === N.id) || s.push({
        id: N.id,
        type: "position",
        position: {
          x: N.position.x + w,
          y: N.position.y + k
        }
      });
    })), (h.width < u.width || h.height < u.height || w || k) && s.push({
      id: f,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: S + (w ? g[0] * w - C : 0),
        height: _ + (k ? g[1] * k - M : 0)
      }
    });
  }), s;
}
function TR(e, t, r, i, s, a, c) {
  const u = i == null ? void 0 : i.querySelector(".xyflow__viewport");
  let p = !1;
  if (!u)
    return { changes: [], updatedInternals: p };
  const f = [], m = window.getComputedStyle(u), { m22: h } = new window.DOMMatrixReadOnly(m.transform), g = [];
  for (const w of e.values()) {
    const k = t.get(w.id);
    if (!k)
      continue;
    if (k.hidden) {
      t.set(k.id, {
        ...k,
        internals: {
          ...k.internals,
          handleBounds: void 0
        }
      }), p = !0;
      continue;
    }
    const S = Dh(w.nodeElement), _ = k.measured.width !== S.width || k.measured.height !== S.height;
    if (!!(S.width && S.height && (_ || !k.internals.handleBounds || w.force))) {
      const M = w.nodeElement.getBoundingClientRect(), E = Fo(k.extent) ? k.extent : a;
      let { positionAbsolute: N } = k.internals;
      if (k.parentId && k.extent === "parent") {
        const R = t.get(k.parentId);
        R && (N = tb(N, S, R));
      } else E && (N = $o(N, E, S));
      const D = {
        ...k,
        measured: S,
        internals: {
          ...k.internals,
          positionAbsolute: N,
          handleBounds: {
            source: $y("source", w.nodeElement, M, h, k.id),
            target: $y("target", w.nodeElement, M, h, k.id)
          }
        }
      };
      t.set(k.id, D), k.parentId && $h(D, t, r, { nodeOrigin: s, zIndexMode: c }), p = !0, _ && (f.push({
        id: k.id,
        type: "dimensions",
        dimensions: S
      }), k.expandParent && k.parentId && g.push({
        id: k.id,
        parentId: k.parentId,
        rect: ga(D, s)
      }));
    }
  }
  if (g.length > 0) {
    const w = Fh(g, t, r, s);
    f.push(...w);
  }
  return { changes: f, updatedInternals: p };
}
async function jR({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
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
function Yy(e, t, r, i, s, a) {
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
function yb(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: c = null, targetHandle: u = null } = i, p = { edgeId: i.id, source: s, target: a, sourceHandle: c, targetHandle: u }, f = `${s}-${c}--${a}-${u}`, m = `${a}-${u}--${s}-${c}`;
    Yy("source", p, m, e, s, c), Yy("target", p, f, e, a, u), t.set(i.id, i);
  }
}
function vb(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : vb(r, t) : !1;
}
function Gy(e, t, r) {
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
function AR(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [c, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !vb(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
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
function Zf({ nodeId: e, dragItems: t, nodeLookup: r, dragging: i = !0 }) {
  var c, u, p;
  const s = [];
  for (const [f, m] of t) {
    const h = (c = r.get(f)) == null ? void 0 : c.internals.userNode;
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
      position: ((p = t.get(e)) == null ? void 0 : p.position) || a.position,
      dragging: i
    } : s[0],
    s
  ];
}
function DR({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, c = Ta(a, t);
  return {
    x: c.x - a.x,
    y: c.y - a.y
  };
}
function zR({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, c = 0, u = /* @__PURE__ */ new Map(), p = !1, f = { x: 0, y: 0 }, m = null, h = !1, g = null, w = !1, k = !1, S = null;
  function _({ noDragClassName: M, handleSelector: E, domNode: N, isSelectable: D, nodeId: R, nodeClickDistance: j = 0 }) {
    g = on(N);
    function O({ x: U, y: Y }) {
      const { nodeLookup: I, nodeExtent: W, snapGrid: L, snapToGrid: H, nodeOrigin: $, onNodeDrag: F, onSelectionDrag: A, onError: T, updateNodePositions: z } = t();
      a = { x: U, y: Y };
      let ee = !1;
      const oe = u.size > 1, J = oe && W ? Lp(Ia(u)) : null, Q = oe && H ? DR({
        dragItems: u,
        snapGrid: L,
        x: U,
        y: Y
      }) : null;
      for (const [se, q] of u) {
        if (!I.has(se))
          continue;
        let re = { x: U - q.distance.x, y: Y - q.distance.y };
        H && (re = Q ? {
          x: Math.round(re.x + Q.x),
          y: Math.round(re.y + Q.y)
        } : Ta(re, L));
        let ae = null;
        if (oe && W && !q.extent && J) {
          const { positionAbsolute: ce } = q.internals, fe = ce.x - J.x + W[0][0], xe = ce.x + q.measured.width - J.x2 + W[1][0], je = ce.y - J.y + W[0][1], Re = ce.y + q.measured.height - J.y2 + W[1][1];
          ae = [
            [fe, je],
            [xe, Re]
          ];
        }
        const { position: me, positionAbsolute: ge } = eb({
          nodeId: se,
          nextPosition: re,
          nodeLookup: I,
          nodeExtent: ae || W,
          nodeOrigin: $,
          onError: T
        });
        ee = ee || q.position.x !== me.x || q.position.y !== me.y, q.position = me, q.internals.positionAbsolute = ge;
      }
      if (k = k || ee, !!ee && (z(u, !0), S && (i || F || !R && A))) {
        const [se, q] = Zf({
          nodeId: R,
          dragItems: u,
          nodeLookup: I
        });
        i == null || i(S, u, se, q), F == null || F(S, se, q), R || A == null || A(S, q);
      }
    }
    async function B() {
      if (!m)
        return;
      const { transform: U, panBy: Y, autoPanSpeed: I, autoPanOnNodeDrag: W } = t();
      if (!W) {
        p = !1, cancelAnimationFrame(c);
        return;
      }
      const [L, H] = jh(f, m, I);
      (L !== 0 || H !== 0) && (a.x = (a.x ?? 0) - L / U[2], a.y = (a.y ?? 0) - H / U[2], await Y({ x: L, y: H }) && O(a)), c = requestAnimationFrame(B);
    }
    function Z(U) {
      var J, Q;
      const { nodeLookup: Y, multiSelectionActive: I, nodesDraggable: W, transform: L, snapGrid: H, snapToGrid: $, selectNodesOnDrag: F, onNodeDragStart: A, onSelectionDragStart: T, unselectNodesAndEdges: z } = t();
      h = !0;
      const ee = !!R && !I && !((J = Y.get(R)) != null && J.selected);
      (!F || !D) && !I && R && ((Q = Y.get(R)) != null && Q.selected || z()), D && F && R && (e == null || e(R));
      const oe = aa(U.sourceEvent, { transform: L, snapGrid: H, snapToGrid: $, containerBounds: m });
      if (a = oe, u = AR(Y, W, oe, R, ee), u.size > 0 && (r || A || !R && T)) {
        const [se, q] = Zf({
          nodeId: R,
          dragItems: u,
          nodeLookup: Y
        });
        r == null || r(U.sourceEvent, u, se, q), A == null || A(U.sourceEvent, se, q), R || T == null || T(U.sourceEvent, q);
      }
    }
    const X = S1().clickDistance(j).on("start", (U) => {
      const { domNode: Y, nodeDragThreshold: I, transform: W, snapGrid: L, snapToGrid: H } = t();
      m = (Y == null ? void 0 : Y.getBoundingClientRect()) || null, w = !1, k = !1, S = U.sourceEvent, I === 0 && Z(U), a = aa(U.sourceEvent, { transform: W, snapGrid: L, snapToGrid: H, containerBounds: m }), f = Pn(U.sourceEvent, m);
    }).on("drag", (U) => {
      const { autoPanOnNodeDrag: Y, transform: I, snapGrid: W, snapToGrid: L, nodeDragThreshold: H, nodeLookup: $ } = t(), F = aa(U.sourceEvent, { transform: I, snapGrid: W, snapToGrid: L, containerBounds: m });
      if (S = U.sourceEvent, (U.sourceEvent.type === "touchmove" && U.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      R && !$.has(R)) && (w = !0), !w) {
        if (!p && Y && h && (p = !0, B()), !h) {
          const A = Pn(U.sourceEvent, m), T = A.x - f.x, z = A.y - f.y;
          Math.sqrt(T * T + z * z) > H && Z(U);
        }
        (a.x !== F.xSnapped || a.y !== F.ySnapped) && u && h && (f = Pn(U.sourceEvent, m), O(F));
      }
    }).on("end", (U) => {
      if (!h || w) {
        w && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (p = !1, h = !1, cancelAnimationFrame(c), u.size > 0) {
        const { nodeLookup: Y, updateNodePositions: I, onNodeDragStop: W, onSelectionDragStop: L } = t();
        if (k && (I(u, !1), k = !1), s || W || !R && L) {
          const [H, $] = Zf({
            nodeId: R,
            dragItems: u,
            nodeLookup: Y,
            dragging: !1
          });
          s == null || s(U.sourceEvent, u, H, $), W == null || W(U.sourceEvent, H, $), R || L == null || L(U.sourceEvent, $);
        }
      }
    }).filter((U) => {
      const Y = U.target;
      return !U.button && (!M || !Gy(Y, `.${M}`, N)) && (!E || Gy(Y, E, N));
    });
    g.call(X);
  }
  function C() {
    g == null || g.on(".drag", null);
  }
  return {
    update: _,
    destroy: C
  };
}
function OR(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    Qc(s, ga(a)) > 0 && i.push(a);
  return i;
}
const LR = 250;
function $R(e, t, r, i) {
  var u, p;
  let s = [], a = 1 / 0;
  const c = OR(e, r, t + LR);
  for (const f of c) {
    const m = [...((u = f.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((p = f.internals.handleBounds) == null ? void 0 : p.target) ?? []];
    for (const h of m) {
      if (i.nodeId === h.nodeId && i.type === h.type && i.id === h.id)
        continue;
      const { x: g, y: w } = Ho(f, h, h.position, !0), k = Math.sqrt(Math.pow(g - e.x, 2) + Math.pow(w - e.y, 2));
      k > t || (k < a ? (s = [{ ...h, x: g, y: w }], a = k) : k === a && s.push({ ...h, x: g, y: w }));
    }
  }
  if (!s.length)
    return null;
  if (s.length > 1) {
    const f = i.type === "source" ? "target" : "source";
    return s.find((m) => m.type === f) ?? s[0];
  }
  return s[0];
}
function xb(e, t, r, i, s, a = !1) {
  var f, m, h;
  const c = i.get(e);
  if (!c)
    return null;
  const u = s === "strict" ? (f = c.internals.handleBounds) == null ? void 0 : f[t] : [...((m = c.internals.handleBounds) == null ? void 0 : m.source) ?? [], ...((h = c.internals.handleBounds) == null ? void 0 : h.target) ?? []], p = (r ? u == null ? void 0 : u.find((g) => g.id === r) : u == null ? void 0 : u[0]) ?? null;
  return p && a ? { ...p, ...Ho(c, p, p.position, !0) } : p;
}
function wb(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function FR(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const bb = () => !0;
function HR(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: c, domNode: u, nodeLookup: p, lib: f, autoPanOnConnect: m, flowId: h, panBy: g, cancelConnection: w, onConnectStart: k, onConnect: S, onConnectEnd: _, isValidConnection: C = bb, onReconnectEnd: M, updateConnection: E, getTransform: N, getFromHandle: D, autoPanSpeed: R, dragThreshold: j = 1, handleDomNode: O }) {
  const B = lb(e.target);
  let Z = 0, X;
  const { x: U, y: Y } = Pn(e), I = wb(a, O), W = u == null ? void 0 : u.getBoundingClientRect();
  let L = !1;
  if (!W || !I)
    return;
  const H = xb(s, I, i, p, t);
  if (!H)
    return;
  let $ = Pn(e, W), F = !1, A = null, T = !1, z = null;
  function ee() {
    if (!m || !W)
      return;
    const [me, ge] = jh($, W, R);
    g({ x: me, y: ge }), Z = requestAnimationFrame(ee);
  }
  const oe = {
    ...H,
    nodeId: s,
    type: I,
    position: H.position
  }, J = p.get(s);
  let se = {
    inProgress: !0,
    isValid: null,
    from: Ho(J, oe, Pe.Left, !0),
    fromHandle: oe,
    fromPosition: oe.position,
    fromNode: J,
    to: $,
    toHandle: null,
    toPosition: Dy[oe.position],
    toNode: null,
    pointer: $
  };
  function q() {
    L = !0, E(se), k == null || k(e, { nodeId: s, handleId: i, handleType: I });
  }
  j === 0 && q();
  function re(me) {
    if (!L) {
      const { x: Re, y: Ke } = Pn(me), st = Re - U, lt = Ke - Y;
      if (!(st * st + lt * lt > j * j))
        return;
      q();
    }
    if (!D() || !oe) {
      ae(me);
      return;
    }
    const ge = N();
    $ = Pn(me, W), X = $R(ja($, ge, !1, [1, 1]), r, p, oe), F || (ee(), F = !0);
    const ce = kb(me, {
      handle: X,
      connectionMode: t,
      fromNodeId: s,
      fromHandleId: i,
      fromType: c ? "target" : "source",
      isValidConnection: C,
      doc: B,
      lib: f,
      flowId: h,
      nodeLookup: p
    });
    z = ce.handleDomNode, A = ce.connection, T = FR(!!X, ce.isValid);
    const fe = p.get(s), xe = fe ? Ho(fe, oe, Pe.Left, !0) : se.from, je = {
      ...se,
      from: xe,
      isValid: T,
      to: ce.toHandle && T ? Ji({ x: ce.toHandle.x, y: ce.toHandle.y }, ge) : $,
      toHandle: ce.toHandle,
      toPosition: T && ce.toHandle ? ce.toHandle.position : Dy[oe.position],
      toNode: ce.toHandle ? p.get(ce.toHandle.nodeId) : null,
      pointer: $
    };
    E(je), se = je;
  }
  function ae(me) {
    if (!("touches" in me && me.touches.length > 0)) {
      if (L) {
        (X || z) && A && T && (S == null || S(A));
        const { inProgress: ge, ...ce } = se, fe = {
          ...ce,
          toPosition: se.toHandle ? se.toPosition : null
        };
        _ == null || _(me, fe), a && (M == null || M(me, fe));
      }
      w(), cancelAnimationFrame(Z), F = !1, T = !1, A = null, z = null, B.removeEventListener("mousemove", re), B.removeEventListener("mouseup", ae), B.removeEventListener("touchmove", re), B.removeEventListener("touchend", ae);
    }
  }
  B.addEventListener("mousemove", re), B.addEventListener("mouseup", ae), B.addEventListener("touchmove", re), B.addEventListener("touchend", ae);
}
function kb(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: c, lib: u, flowId: p, isValidConnection: f = bb, nodeLookup: m }) {
  const h = a === "target", g = t ? c.querySelector(`.${u}-flow__handle[data-id="${p}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x: w, y: k } = Pn(e), S = c.elementFromPoint(w, k), _ = S != null && S.classList.contains(`${u}-flow__handle`) ? S : g, C = {
    handleDomNode: _,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (_) {
    const M = wb(void 0, _), E = _.getAttribute("data-nodeid"), N = _.getAttribute("data-handleid"), D = _.classList.contains("connectable"), R = _.classList.contains("connectableend");
    if (!E || !M)
      return C;
    const j = {
      source: h ? E : i,
      sourceHandle: h ? N : s,
      target: h ? i : E,
      targetHandle: h ? s : N
    };
    C.connection = j;
    const B = D && R && (r === Qi.Strict ? h && M === "source" || !h && M === "target" : E !== i || N !== s);
    C.isValid = B && f(j), C.toHandle = xb(E, M, N, m, r, !0);
  }
  return C;
}
const Vp = {
  onPointerDown: HR,
  isValid: kb
};
function VR({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = on(e);
  function a({ translateExtent: u, width: p, height: f, zoomStep: m = 1, pannable: h = !0, zoomable: g = !0, inversePan: w = !1 }) {
    const k = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const N = r(), D = E.sourceEvent.ctrlKey && ya() ? 10 : 1, R = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * m, j = N[2] * Math.pow(2, R * D);
      t.scaleTo(j);
    };
    let S = [0, 0];
    const _ = (E) => {
      (E.sourceEvent.type === "mousedown" || E.sourceEvent.type === "touchstart") && (S = [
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
      ], R = [D[0] - S[0], D[1] - S[1]];
      S = D;
      const j = i() * Math.max(N[2], Math.log(N[2])) * (w ? -1 : 1), O = {
        x: N[0] - R[0] * j,
        y: N[1] - R[1] * j
      }, B = [
        [0, 0],
        [p, f]
      ];
      t.setViewportConstrained({
        x: O.x,
        y: O.y,
        zoom: N[2]
      }, B, u);
    }, M = K1().on("start", _).on("zoom", h ? C : null).on("zoom.wheel", g ? k : null);
    s.call(M, {});
  }
  function c() {
    s.on("zoom", null);
  }
  return {
    update: a,
    destroy: c,
    pointer: En
  };
}
const gu = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), Jf = ({ x: e, y: t, zoom: r }) => pu.translate(e, t).scale(r), Kr = (e, t) => e.target.closest(`.${t}`), _b = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), BR = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, ep = (e, t = 0, r = BR, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, Sb = (e) => {
  const t = e.ctrlKey && ya() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function WR({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: c, onPanZoomStart: u, onPanZoom: p, onPanZoomEnd: f }) {
  return (m) => {
    if (Kr(m, t))
      return m.ctrlKey && m.preventDefault(), !1;
    m.preventDefault(), m.stopImmediatePropagation();
    const h = r.property("__zoom").k || 1;
    if (m.ctrlKey && c) {
      const _ = En(m), C = Sb(m), M = h * Math.pow(2, C);
      i.scaleTo(r, M, _, m);
      return;
    }
    const g = m.deltaMode === 1 ? 20 : 1;
    let w = s === Do.Vertical ? 0 : m.deltaX * g, k = s === Do.Horizontal ? 0 : m.deltaY * g;
    !ya() && m.shiftKey && s !== Do.Vertical && (w = m.deltaY * g, k = 0), i.translateBy(
      r,
      -(w / h) * a,
      -(k / h) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const S = gu(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? p == null || p(m, S) : (e.isPanScrolling = !0, u == null || u(m, S)), e.panScrollTimeout = setTimeout(() => {
      f == null || f(m, S), e.isPanScrolling = !1;
    }, 150);
  };
}
function UR({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", c = !t && a && !i.ctrlKey, u = Kr(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), c || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function YR({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, c, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = gu(i.transform);
    e.mouseButton = ((c = i.sourceEvent) == null ? void 0 : c.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function GR({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var c, u;
    e.usedRightMouseButton = !!(r && _b(t, e.mouseButton ?? 0)), (c = a.sourceEvent) != null && c.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, gu(a.transform)));
  };
}
function XR({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (c) => {
    var u;
    if (!((u = c.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && _b(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && c.sourceEvent && a(c.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
      const p = gu(c.transform);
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
function KR({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: c, userSelectionActive: u, noWheelClassName: p, noPanClassName: f, lib: m, connectionInProgress: h }) {
  return (g) => {
    var C;
    const w = t || r, k = i && g.ctrlKey, S = g.type === "wheel";
    if (g.button === 1 && g.type === "mousedown" && (Kr(g, `${m}-flow__node`) || Kr(g, `${m}-flow__edge`) || Kr(g, `${m}-flow__selection`) || Kr(g, `${m}-flow__nodesselection`)))
      return !0;
    if (!s && !w && !a && !c && !i || u || h && !S || Kr(g, p) && S || Kr(g, f) && (!S || a && S && !t) || !i && g.ctrlKey && S)
      return !1;
    if (!i && g.type === "touchstart" && ((C = g.touches) == null ? void 0 : C.length) > 1)
      return g.preventDefault(), !1;
    if (!w && !a && !k && S || !s && (g.type === "mousedown" || g.type === "touchstart") || Array.isArray(s) && !s.includes(g.button) && g.type === "mousedown")
      return !1;
    const _ = Array.isArray(s) && s.includes(g.button) || !g.button || g.button <= 1;
    return (!g.ctrlKey || S || e) && _;
  };
}
function qR({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: c, onPanZoomEnd: u, onDraggingChange: p }) {
  const f = {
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
  const g = typeof ResizeObserver < "u" ? new ResizeObserver((Y) => {
    const I = Y[0];
    I != null && I.contentRect && (h = [
      [0, 0],
      [I.contentRect.width, I.contentRect.height]
    ]);
  }) : null;
  g == null || g.observe(e);
  const w = K1().extent(() => h).scaleExtent([t, r]).translateExtent(i), k = on(e).call(w);
  N({
    x: s.x,
    y: s.y,
    zoom: Zi(s.zoom, t, r)
  }, [
    [0, 0],
    [m.width, m.height]
  ], i);
  const S = k.on("wheel.zoom"), _ = k.on("dblclick.zoom");
  w.wheelDelta(Sb);
  async function C(Y, I) {
    return k ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? sa : Rc).transform(ep(k, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  function M({ noWheelClassName: Y, noPanClassName: I, onPaneContextMenu: W, userSelectionActive: L, panOnScroll: H, panOnDrag: $, panOnScrollMode: F, panOnScrollSpeed: A, preventScrolling: T, zoomOnPinch: z, zoomOnScroll: ee, zoomOnDoubleClick: oe, panActivationKeyPressed: J = !1, zoomActivationKeyPressed: Q, lib: se, onTransformChange: q, connectionInProgress: re, paneClickDistance: ae, selectionOnDrag: me }) {
    L && !f.isZoomingOrPanning && w.on("zoom", null);
    const ge = H && !Q && !L;
    w.clickDistance(me ? 1 / 0 : !Mn(ae) || ae < 0 ? 0 : ae);
    const ce = ge ? WR({
      zoomPanValues: f,
      noWheelClassName: Y,
      d3Selection: k,
      d3Zoom: w,
      panOnScrollMode: F,
      panOnScrollSpeed: A,
      zoomOnPinch: z,
      onPanZoomStart: c,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : UR({
      noWheelClassName: Y,
      preventScrolling: T,
      d3ZoomHandler: S
    });
    k.on("wheel.zoom", ce, { passive: !1 });
    const fe = YR({
      zoomPanValues: f,
      onDraggingChange: p,
      onPanZoomStart: c
    });
    w.on("start", fe);
    const xe = GR({
      zoomPanValues: f,
      panOnDrag: $,
      onPaneContextMenu: !!W,
      onPanZoom: a,
      onTransformChange: q
    });
    w.on("zoom", xe);
    const je = XR({
      zoomPanValues: f,
      panOnDrag: $,
      panOnScroll: H,
      onPaneContextMenu: W,
      onPanZoomEnd: u,
      onDraggingChange: p
    });
    w.on("end", je);
    const Re = KR({
      panActivationKeyPressed: J,
      zoomActivationKeyPressed: Q,
      panOnDrag: $,
      zoomOnScroll: ee,
      panOnScroll: H,
      zoomOnDoubleClick: oe,
      zoomOnPinch: z,
      userSelectionActive: L,
      noPanClassName: I,
      noWheelClassName: Y,
      lib: se,
      connectionInProgress: re
    });
    w.filter(Re), oe ? k.on("dblclick.zoom", _) : k.on("dblclick.zoom", null);
  }
  function E() {
    w.on("zoom", null), g == null || g.disconnect();
  }
  async function N(Y, I, W) {
    const L = Jf(Y), H = w == null ? void 0 : w.constrain()(L, I, W);
    return H && await C(H), H;
  }
  async function D(Y, I) {
    const W = Jf(Y);
    return await C(W, I), W;
  }
  function R(Y) {
    if (k) {
      const I = Jf(Y), W = k.property("__zoom");
      (W.k !== Y.zoom || W.x !== Y.x || W.y !== Y.y) && (w == null || w.transform(k, I, null, { sync: !0 }));
    }
  }
  function j() {
    const Y = k ? X1(k.node()) : { x: 0, y: 0, k: 1 };
    return { x: Y.x, y: Y.y, zoom: Y.k };
  }
  async function O(Y, I) {
    return k ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? sa : Rc).scaleTo(ep(k, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  async function B(Y, I) {
    return k ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? sa : Rc).scaleBy(ep(k, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  function Z(Y) {
    w == null || w.scaleExtent(Y);
  }
  function X(Y) {
    w == null || w.translateExtent(Y);
  }
  function U(Y) {
    const I = !Mn(Y) || Y < 0 ? 0 : Y;
    w == null || w.clickDistance(I);
  }
  return {
    update: M,
    destroy: E,
    setViewport: D,
    setViewportConstrained: N,
    getViewport: j,
    scaleTo: O,
    scaleBy: B,
    setScaleExtent: Z,
    setTranslateExtent: X,
    syncViewport: R,
    setClickDistance: U
  };
}
var es;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(es || (es = {}));
function QR({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const c = e - t, u = r - i, p = [c > 0 ? 1 : c < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return c && s && (p[0] = p[0] * -1), u && a && (p[1] = p[1] * -1), p;
}
function Xy(e) {
  const t = e.includes("right") || e.includes("left"), r = e.includes("bottom") || e.includes("top"), i = e.includes("left"), s = e.includes("top");
  return {
    isHorizontal: t,
    isVertical: r,
    affectsX: i,
    affectsY: s
  };
}
function Yr(e, t) {
  return Math.max(0, t - e);
}
function Gr(e, t) {
  return Math.max(0, e - t);
}
function hc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function Ky(e, t) {
  return e ? !t : t;
}
function ZR(e, t, r, i, s, a, c, u) {
  let { affectsX: p, affectsY: f } = t;
  const { isHorizontal: m, isVertical: h } = t, g = m && h, { xSnapped: w, ySnapped: k } = r, { minWidth: S, maxWidth: _, minHeight: C, maxHeight: M } = i, { x: E, y: N, width: D, height: R, aspectRatio: j } = e;
  let O = Math.floor(m ? w - e.pointerX : 0), B = Math.floor(h ? k - e.pointerY : 0);
  const Z = D + (p ? -O : O), X = R + (f ? -B : B), U = -a[0] * D, Y = -a[1] * R;
  let I = hc(Z, S, _), W = hc(X, C, M);
  if (c) {
    let $ = 0, F = 0;
    p && O < 0 ? $ = Yr(E + O + U, c[0][0]) : !p && O > 0 && ($ = Gr(E + Z + U, c[1][0])), f && B < 0 ? F = Yr(N + B + Y, c[0][1]) : !f && B > 0 && (F = Gr(N + X + Y, c[1][1])), I = Math.max(I, $), W = Math.max(W, F);
  }
  if (u) {
    let $ = 0, F = 0;
    p && O > 0 ? $ = Gr(E + O, u[0][0]) : !p && O < 0 && ($ = Yr(E + Z, u[1][0])), f && B > 0 ? F = Gr(N + B, u[0][1]) : !f && B < 0 && (F = Yr(N + X, u[1][1])), I = Math.max(I, $), W = Math.max(W, F);
  }
  if (s) {
    if (m) {
      const $ = hc(Z / j, C, M) * j;
      if (I = Math.max(I, $), c) {
        let F = 0;
        !p && !f || p && !f && g ? F = Gr(N + Y + Z / j, c[1][1]) * j : F = Yr(N + Y + (p ? O : -O) / j, c[0][1]) * j, I = Math.max(I, F);
      }
      if (u) {
        let F = 0;
        !p && !f || p && !f && g ? F = Yr(N + Z / j, u[1][1]) * j : F = Gr(N + (p ? O : -O) / j, u[0][1]) * j, I = Math.max(I, F);
      }
    }
    if (h) {
      const $ = hc(X * j, S, _) / j;
      if (W = Math.max(W, $), c) {
        let F = 0;
        !p && !f || f && !p && g ? F = Gr(E + X * j + U, c[1][0]) / j : F = Yr(E + (f ? B : -B) * j + U, c[0][0]) / j, W = Math.max(W, F);
      }
      if (u) {
        let F = 0;
        !p && !f || f && !p && g ? F = Yr(E + X * j, u[1][0]) / j : F = Gr(E + (f ? B : -B) * j, u[0][0]) / j, W = Math.max(W, F);
      }
    }
  }
  B = B + (B < 0 ? W : -W), O = O + (O < 0 ? I : -I), s && (g ? Z > X * j ? B = (Ky(p, f) ? -O : O) / j : O = (Ky(p, f) ? -B : B) * j : m ? (B = O / j, f = p) : (O = B * j, p = f));
  const L = p ? E + O : E, H = f ? N + B : N;
  return {
    width: D + (p ? -O : O),
    height: R + (f ? -B : B),
    x: a[0] * O * (p ? -1 : 1) + L,
    y: a[1] * B * (f ? -1 : 1) + H
  };
}
const Cb = { width: 0, height: 0, x: 0, y: 0 }, JR = {
  ...Cb,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function e5(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, c = e.measured.height ?? 0, u = r[0] * a, p = r[1] * c;
  return [
    [i - u, s - p],
    [i + a - u, s + c - p]
  ];
}
function t5({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = on(e);
  let c = {
    controlDirection: Xy("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: f, boundaries: m, keepAspectRatio: h, resizeDirection: g, onResizeStart: w, onResize: k, onResizeEnd: S, shouldResize: _ }) {
    let C = { ...Cb }, M = { ...JR };
    c = {
      boundaries: m,
      resizeDirection: g,
      keepAspectRatio: h,
      controlDirection: Xy(f)
    };
    let E, N = null, D = [], R, j, O;
    const B = S1().on("start", (Z) => {
      const { nodeLookup: X, transform: U, snapGrid: Y, snapToGrid: I, nodeOrigin: W, paneDomNode: L } = r();
      if (E = X.get(t), !E)
        return;
      N = (L == null ? void 0 : L.getBoundingClientRect()) ?? null;
      const { xSnapped: H, ySnapped: $ } = aa(Z.sourceEvent, {
        transform: U,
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
        pointerX: H,
        pointerY: $,
        aspectRatio: C.width / C.height
      }, R = void 0, j = Fo(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (R = X.get(E.parentId)), R && E.extent === "parent" && (j = [
        [0, 0],
        [R.measured.width, R.measured.height]
      ]), D = [], O = void 0;
      for (const [F, A] of X)
        if (A.parentId === t && (D.push({
          id: F,
          position: { ...A.position },
          extent: A.extent
        }), A.extent === "parent" || A.expandParent)) {
          const T = e5(A, E, A.origin ?? W);
          O ? O = [
            [Math.min(T[0][0], O[0][0]), Math.min(T[0][1], O[0][1])],
            [Math.max(T[1][0], O[1][0]), Math.max(T[1][1], O[1][1])]
          ] : O = T;
        }
      w == null || w(Z, { ...C });
    }).on("drag", (Z) => {
      const { transform: X, snapGrid: U, snapToGrid: Y, nodeOrigin: I } = r(), W = aa(Z.sourceEvent, {
        transform: X,
        snapGrid: U,
        snapToGrid: Y,
        containerBounds: N
      }), L = [];
      if (!E)
        return;
      const { x: H, y: $, width: F, height: A } = C, T = {}, z = E.origin ?? I, { width: ee, height: oe, x: J, y: Q } = ZR(M, c.controlDirection, W, c.boundaries, c.keepAspectRatio, z, j, O), se = ee !== F, q = oe !== A, re = J !== H && se, ae = Q !== $ && q;
      if (!re && !ae && !se && !q)
        return;
      const me = {
        prevValues: { ...C },
        startX: M.x,
        startY: M.y,
        childNodes: D.map((xe) => ({
          ...xe,
          position: { ...xe.position }
        }))
      };
      if ((re || ae || z[0] === 1 || z[1] === 1) && (T.x = re ? J : C.x, T.y = ae ? Q : C.y, C.x = T.x, C.y = T.y, D.length > 0)) {
        const xe = J - H, je = Q - $;
        for (const Re of D)
          Re.position = {
            x: Re.position.x - xe + z[0] * (ee - F),
            y: Re.position.y - je + z[1] * (oe - A)
          }, L.push(Re);
      }
      if ((se || q) && (T.width = se && (!c.resizeDirection || c.resizeDirection === "horizontal") ? ee : C.width, T.height = q && (!c.resizeDirection || c.resizeDirection === "vertical") ? oe : C.height, C.width = T.width, C.height = T.height), R && E.expandParent) {
        const xe = z[0] * (T.width ?? 0);
        T.x && T.x < xe && (C.x = xe, M.x = M.x - (T.x - xe));
        const je = z[1] * (T.height ?? 0);
        T.y && T.y < je && (C.y = je, M.y = M.y - (T.y - je));
      }
      const ge = QR({
        width: C.width,
        prevWidth: F,
        height: C.height,
        prevHeight: A,
        affectsX: c.controlDirection.affectsX,
        affectsY: c.controlDirection.affectsY
      }), ce = { ...C, direction: ge };
      if ((_ == null ? void 0 : _(Z, ce)) === !1) {
        C = me.prevValues, M.x = me.startX, M.y = me.startY, D.forEach((xe, je) => {
          xe.position = me.childNodes[je].position;
        });
        return;
      }
      k == null || k(Z, ce), i(T, L);
    }).on("end", (Z) => {
      S == null || S(Z, { ...C }), s == null || s({ ...C });
    });
    a.call(B);
  }
  function p() {
    a.on(".drag", null);
  }
  return {
    update: u,
    destroy: p
  };
}
var tp = { exports: {} }, np = {}, rp = { exports: {} }, op = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qy;
function n5() {
  if (qy) return op;
  qy = 1;
  var e = Na();
  function t(h, g) {
    return h === g && (h !== 0 || 1 / h === 1 / g) || h !== h && g !== g;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, c = e.useDebugValue;
  function u(h, g) {
    var w = g(), k = i({ inst: { value: w, getSnapshot: g } }), S = k[0].inst, _ = k[1];
    return a(
      function() {
        S.value = w, S.getSnapshot = g, p(S) && _({ inst: S });
      },
      [h, w, g]
    ), s(
      function() {
        return p(S) && _({ inst: S }), h(function() {
          p(S) && _({ inst: S });
        });
      },
      [h]
    ), c(w), w;
  }
  function p(h) {
    var g = h.getSnapshot;
    h = h.value;
    try {
      var w = g();
      return !r(h, w);
    } catch {
      return !0;
    }
  }
  function f(h, g) {
    return g();
  }
  var m = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? f : u;
  return op.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : m, op;
}
var Qy;
function r5() {
  return Qy || (Qy = 1, rp.exports = n5()), rp.exports;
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
var Zy;
function o5() {
  if (Zy) return np;
  Zy = 1;
  var e = Na(), t = r5();
  function r(f, m) {
    return f === m && (f !== 0 || 1 / f === 1 / m) || f !== f && m !== m;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, c = e.useEffect, u = e.useMemo, p = e.useDebugValue;
  return np.useSyncExternalStoreWithSelector = function(f, m, h, g, w) {
    var k = a(null);
    if (k.current === null) {
      var S = { hasValue: !1, value: null };
      k.current = S;
    } else S = k.current;
    k = u(
      function() {
        function C(R) {
          if (!M) {
            if (M = !0, E = R, R = g(R), w !== void 0 && S.hasValue) {
              var j = S.value;
              if (w(j, R))
                return N = j;
            }
            return N = R;
          }
          if (j = N, i(E, R)) return j;
          var O = g(R);
          return w !== void 0 && w(j, O) ? (E = R, j) : (E = R, N = O);
        }
        var M = !1, E, N, D = h === void 0 ? null : h;
        return [
          function() {
            return C(m());
          },
          D === null ? void 0 : function() {
            return C(D());
          }
        ];
      },
      [m, h, g, w]
    );
    var _ = s(f, k[0], k[1]);
    return c(
      function() {
        S.hasValue = !0, S.value = _;
      },
      [_]
    ), p(_), _;
  }, np;
}
var Jy;
function i5() {
  return Jy || (Jy = 1, tp.exports = o5()), tp.exports;
}
var s5 = i5();
const a5 = /* @__PURE__ */ mx(s5), l5 = {}, ev = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (m, h) => {
    const g = typeof m == "function" ? m(t) : m;
    if (!Object.is(g, t)) {
      const w = t;
      t = h ?? (typeof g != "object" || g === null) ? g : Object.assign({}, t, g), r.forEach((k) => k(t, w));
    }
  }, s = () => t, p = { setState: i, getState: s, getInitialState: () => f, subscribe: (m) => (r.add(m), () => r.delete(m)), destroy: () => {
    (l5 ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, f = t = e(i, s, p);
  return p;
}, c5 = (e) => e ? ev(e) : ev, { useDebugValue: u5 } = yx, { useSyncExternalStoreWithSelector: d5 } = a5, f5 = (e) => e;
function Eb(e, t = f5, r) {
  const i = d5(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return u5(i), i;
}
const tv = (e, t) => {
  const r = c5(e), i = (s, a = t) => Eb(r, s, a);
  return Object.assign(i, r), i;
}, p5 = (e, t) => e ? tv(e, t) : tv;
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
var Aa = gx();
const yu = x.createContext(null), h5 = yu.Provider, Nb = Rn.error001("react");
function Ve(e, t) {
  const r = x.useContext(yu);
  if (r === null)
    throw new Error(Nb);
  return Eb(r, e, t);
}
function Qe() {
  const e = x.useContext(yu);
  if (e === null)
    throw new Error(Nb);
  return x.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const nv = { display: "none" }, m5 = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, Mb = "react-flow__node-desc", Pb = "react-flow__edge-desc", g5 = "react-flow__aria-live", y5 = (e) => e.ariaLiveMessage, v5 = (e) => e.ariaLabelConfig;
function x5({ rfId: e }) {
  const t = Ve(y5);
  return v.jsx("div", { id: `${g5}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: m5, children: t });
}
function w5({ rfId: e, disableKeyboardA11y: t }) {
  const r = Ve(v5);
  return v.jsxs(v.Fragment, { children: [v.jsx("div", { id: `${Mb}-${e}`, style: nv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), v.jsx("div", { id: `${Pb}-${e}`, style: nv, children: r["edge.a11yDescription.default"] }), !t && v.jsx(x5, { rfId: e })] });
}
const vu = x.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const c = `${e}`.split("-");
  return v.jsx("div", { className: mt(["react-flow__panel", r, ...c]), style: i, ref: a, ...s, children: t });
});
vu.displayName = "Panel";
const rv = "https://reactflow.dev?utm_source=attribution";
function b5({ proOptions: e, position: t = "bottom-right" }) {
  return x.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : v.jsx(vu, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${rv}`, children: v.jsx("a", { href: rv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const k5 = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, mc = (e) => e.id;
function _5(e, t) {
  return it(e.selectedNodes.map(mc), t.selectedNodes.map(mc)) && it(e.selectedEdges.map(mc), t.selectedEdges.map(mc));
}
function S5({ onSelectionChange: e }) {
  const t = Qe(), { selectedNodes: r, selectedEdges: i } = Ve(k5, _5);
  return x.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const C5 = (e) => !!e.onSelectionChangeHandlers;
function E5({ onSelectionChange: e }) {
  const t = Ve(C5);
  return e || t ? v.jsx(S5, { onSelectionChange: e }) : null;
}
const Rb = [0, 0], N5 = { x: 0, y: 0, zoom: 1 }, M5 = [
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
], ov = [...M5, "rfId"], P5 = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), iv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: ha,
  nodeOrigin: Rb,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function R5(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: c, reset: u, setDefaultNodesAndEdges: p } = Ve(P5, it), f = Qe();
  x.useEffect(() => (p(e.defaultNodes, e.defaultEdges), () => {
    m.current = iv, u();
  }), []);
  const m = x.useRef(iv);
  return x.useEffect(
    () => {
      for (const h of ov) {
        const g = e[h], w = m.current[h];
        g !== w && (typeof e[h] > "u" || (h === "nodes" ? t(g) : h === "edges" ? r(g) : h === "minZoom" ? i(g) : h === "maxZoom" ? s(g) : h === "translateExtent" ? a(g) : h === "nodeExtent" ? c(g) : h === "ariaLabelConfig" ? f.setState({ ariaLabelConfig: pR(g) }) : h === "fitView" ? f.setState({ fitViewQueued: g }) : h === "fitViewOptions" ? f.setState({ fitViewOptions: g }) : f.setState({ [h]: g })));
      }
      m.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    ov.map((h) => e[h])
  ), null;
}
function sv() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function I5(e) {
  var i;
  const [t, r] = x.useState(e === "system" ? null : e);
  return x.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = sv(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = sv()) != null && i.matches ? "dark" : "light";
}
const av = typeof document < "u" ? document : null;
function va(e = null, t = { target: av, actInsideInputWithModifier: !0 }) {
  const [r, i] = x.useState(!1), s = x.useRef(!1), a = x.useRef(/* @__PURE__ */ new Set([])), [c, u] = x.useMemo(() => {
    if (e !== null) {
      const f = (Array.isArray(e) ? e : [e]).filter((h) => typeof h == "string").map((h) => h.replace(/\+/g, `
`).replace(`

`, `
+`).split(`
`)), m = f.reduce((h, g) => h.concat(...g), []);
      return [f, m];
    }
    return [[], []];
  }, [e]);
  return x.useEffect(() => {
    const p = (t == null ? void 0 : t.target) ?? av, f = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const m = (w) => {
        var _, C;
        if (s.current = w.ctrlKey || w.metaKey || w.shiftKey || w.altKey, (!s.current || s.current && !f) && cb(w))
          return !1;
        const S = cv(w.code, u);
        if (a.current.add(w[S]), lv(c, a.current, !1)) {
          const M = ((C = (_ = w.composedPath) == null ? void 0 : _.call(w)) == null ? void 0 : C[0]) || w.target, E = (M == null ? void 0 : M.nodeName) === "BUTTON" || (M == null ? void 0 : M.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && w.preventDefault(), i(!0);
        }
      }, h = (w) => {
        const k = cv(w.code, u);
        lv(c, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(w[k]), w.key === "Meta" && a.current.clear(), s.current = !1;
      }, g = () => {
        a.current.clear(), i(!1);
      };
      return p == null || p.addEventListener("keydown", m), p == null || p.addEventListener("keyup", h), window.addEventListener("blur", g), window.addEventListener("contextmenu", g), () => {
        p == null || p.removeEventListener("keydown", m), p == null || p.removeEventListener("keyup", h), window.removeEventListener("blur", g), window.removeEventListener("contextmenu", g);
      };
    }
  }, [e, i]), r;
}
function lv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function cv(e, t) {
  return t.includes(e) ? "code" : "key";
}
const T5 = () => {
  const e = Qe();
  return x.useMemo(() => ({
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
      const { width: i, height: s, minZoom: a, maxZoom: c, panZoom: u } = e.getState(), p = Ah(t, i, s, a, c, (r == null ? void 0 : r.padding) ?? 0.1);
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
      }, m = r.snapGrid ?? s, h = r.snapToGrid ?? a;
      return ja(f, i, h, m);
    },
    flowToScreenPosition: (t) => {
      const { transform: r, domNode: i } = e.getState();
      if (!i)
        return t;
      const { x: s, y: a } = i.getBoundingClientRect(), c = Ji(t, r);
      return {
        x: c.x + s,
        y: c.y + a
      };
    }
  }), []);
};
function Ib(e, t) {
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
      j5(p, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function j5(e, t) {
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
function Tb(e, t) {
  return Ib(e, t);
}
function jb(e, t) {
  return Ib(e, t);
}
function Io(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function Fi(e, t = /* @__PURE__ */ new Set()) {
  const r = [];
  for (const [i, s] of e) {
    const a = t.has(i);
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(Io(s.id, a));
  }
  return r;
}
function uv({ items: e = [], lookup: t }) {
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
function dv(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const A5 = ob();
function Ab(e, t, r = {}) {
  return xR(e, t, {
    ...r,
    onError: r.onError ?? A5
  });
}
const fv = (e) => oR(e), D5 = (e) => J1(e);
function Db(e) {
  return x.forwardRef(e);
}
const zb = typeof window < "u" ? x.useLayoutEffect : x.useEffect;
function pv(e) {
  const [t, r] = x.useState(BigInt(0)), [i] = x.useState(() => z5(() => r((s) => s + BigInt(1))));
  return zb(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function z5(e) {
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
const Ob = x.createContext(null);
function O5({ children: e }) {
  const t = Qe(), r = x.useCallback((u) => {
    const { nodes: p = [], setNodes: f, hasDefaultNodes: m, onNodesChange: h, nodeLookup: g, fitViewQueued: w, onNodesChangeMiddlewareMap: k } = t.getState();
    let S = p;
    for (const C of u)
      S = typeof C == "function" ? C(S) : C;
    let _ = uv({
      items: S,
      lookup: g
    });
    for (const C of k.values())
      _ = C(_);
    m && f(S), _.length > 0 ? h == null || h(_) : w && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: M, setNodes: E } = t.getState();
      C && E(M);
    });
  }, []), i = pv(r), s = x.useCallback((u) => {
    const { edges: p = [], setEdges: f, hasDefaultEdges: m, onEdgesChange: h, edgeLookup: g } = t.getState();
    let w = p;
    for (const k of u)
      w = typeof k == "function" ? k(w) : k;
    m ? f(w) : h && h(uv({
      items: w,
      lookup: g
    }));
  }, []), a = pv(s), c = x.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return v.jsx(Ob.Provider, { value: c, children: e });
}
function L5() {
  const e = x.useContext(Ob);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const $5 = (e) => !!e.panZoom;
function rs() {
  const e = T5(), t = Qe(), r = L5(), i = Ve($5), s = x.useMemo(() => {
    const a = (h) => t.getState().nodeLookup.get(h), c = (h) => {
      r.nodeQueue.push(h);
    }, u = (h) => {
      r.edgeQueue.push(h);
    }, p = (h) => {
      var C, M;
      const { nodeLookup: g, nodeOrigin: w } = t.getState(), k = fv(h) ? h : g.get(h.id), S = k.parentId ? sb(k.position, k.measured, k.parentId, g, w) : k.position, _ = {
        ...k,
        position: S,
        width: ((C = k.measured) == null ? void 0 : C.width) ?? k.width,
        height: ((M = k.measured) == null ? void 0 : M.height) ?? k.height
      };
      return ga(_, k.parentId ? void 0 : w);
    }, f = (h, g, w = { replace: !1 }) => {
      c((k) => k.map((S) => {
        if (S.id === h) {
          const _ = typeof g == "function" ? g(S) : g;
          return w.replace && fv(_) ? _ : { ...S, ..._ };
        }
        return S;
      }));
    }, m = (h, g, w = { replace: !1 }) => {
      u((k) => k.map((S) => {
        if (S.id === h) {
          const _ = typeof g == "function" ? g(S) : g;
          return w.replace && D5(_) ? _ : { ...S, ..._ };
        }
        return S;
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
        r.nodeQueue.push((w) => [...w, ...g]);
      },
      addEdges: (h) => {
        const g = Array.isArray(h) ? h : [h];
        r.edgeQueue.push((w) => [...w, ...g]);
      },
      toObject: () => {
        const { nodes: h = [], edges: g = [], transform: w } = t.getState(), [k, S, _] = w;
        return {
          nodes: h.map((C) => ({ ...C })),
          edges: g.map((C) => ({ ...C })),
          viewport: {
            x: k,
            y: S,
            zoom: _
          }
        };
      },
      deleteElements: async ({ nodes: h = [], edges: g = [] }) => {
        const { nodes: w, edges: k, onNodesDelete: S, onEdgesDelete: _, triggerNodeChanges: C, triggerEdgeChanges: M, onDelete: E, onBeforeDelete: N } = t.getState(), { nodes: D, edges: R } = await cR({
          nodesToRemove: h,
          edgesToRemove: g,
          nodes: w,
          edges: k,
          onBeforeDelete: N
        }), j = R.length > 0, O = D.length > 0;
        if (j) {
          const B = R.map(dv);
          _ == null || _(R), M(B);
        }
        if (O) {
          const B = D.map(dv);
          S == null || S(D), C(B);
        }
        return (O || j) && (E == null || E({ nodes: D, edges: R })), { deletedNodes: D, deletedEdges: R };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (h, g = !0, w) => {
        const k = Oy(h), S = k ? h : p(h), _ = w !== void 0;
        if (!S)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (w || t.getState().nodes).filter((M) => {
          const E = t.getState().nodeLookup.get(M.id);
          if (E && !k && (M.id === h.id || !E.internals.positionAbsolute))
            return !1;
          const N = ga(_ ? M : E, C), D = Qc(N, S);
          return g && D > 0 || D >= N.width * N.height || D >= S.width * S.height;
        });
      },
      isNodeIntersecting: (h, g, w = !0) => {
        const S = Oy(h) ? h : p(h);
        if (!S)
          return !1;
        const _ = Qc(S, g);
        return w && _ > 0 || _ >= g.width * g.height || _ >= S.width * S.height;
      },
      updateNode: f,
      updateNodeData: (h, g, w = { replace: !1 }) => {
        f(h, (k) => {
          const S = typeof g == "function" ? g(k) : g;
          return w.replace ? { ...k, data: S } : { ...k, data: { ...k.data, ...S } };
        }, w);
      },
      updateEdge: m,
      updateEdgeData: (h, g, w = { replace: !1 }) => {
        m(h, (k) => {
          const S = typeof g == "function" ? g(k) : g;
          return w.replace ? { ...k, data: S } : { ...k, data: { ...k.data, ...S } };
        }, w);
      },
      getNodesBounds: (h) => {
        const { nodeLookup: g, nodeOrigin: w } = t.getState();
        return iR(h, { nodeLookup: g, nodeOrigin: w });
      },
      getHandleConnections: ({ type: h, id: g, nodeId: w }) => {
        var k;
        return Array.from(((k = t.getState().connectionLookup.get(`${w}-${h}${g ? `-${g}` : ""}`)) == null ? void 0 : k.values()) ?? []);
      },
      getNodeConnections: ({ type: h, handleId: g, nodeId: w }) => {
        var k;
        return Array.from(((k = t.getState().connectionLookup.get(`${w}${h ? g ? `-${h}-${g}` : `-${h}` : ""}`)) == null ? void 0 : k.values()) ?? []);
      },
      fitView: async (h) => {
        const g = t.getState().fitViewResolver ?? fR();
        return t.setState({ fitViewQueued: !0, fitViewOptions: h, fitViewResolver: g }), r.nodeQueue.push((w) => [...w]), g.promise;
      }
    };
  }, []);
  return x.useMemo(() => ({
    ...s,
    ...e,
    viewportInitialized: i
  }), [i]);
}
const hv = (e) => e.selected, F5 = typeof window < "u" ? window : void 0;
function H5({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = Qe(), { deleteElements: i } = rs(), s = va(e, { actInsideInputWithModifier: !1 }), a = va(t, { target: F5 });
  x.useEffect(() => {
    if (s) {
      const { edges: c, nodes: u } = r.getState();
      i({ nodes: u.filter(hv), edges: c.filter(hv) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), x.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function V5(e) {
  const t = Qe();
  x.useEffect(() => {
    const r = () => {
      var s, a, c, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = Dh(e.current);
      (i.height === 0 || i.width === 0) && ((u = (c = t.getState()).onError) == null || u.call(c, "004", Rn.error004())), t.setState({ width: i.width || 500, height: i.height || 500 });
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
const xu = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, B5 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function W5({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: c = Do.Free, zoomOnDoubleClick: u = !0, panOnDrag: p = !0, defaultViewport: f, translateExtent: m, minZoom: h, maxZoom: g, zoomActivationKeyCode: w, preventScrolling: k = !0, children: S, noWheelClassName: _, noPanClassName: C, onViewportChange: M, isControlledViewport: E, paneClickDistance: N, selectionOnDrag: D }) {
  const R = Qe(), j = x.useRef(null), { userSelectionActive: O, lib: B, connectionInProgress: Z } = Ve(B5, it), X = va(w), U = x.useRef();
  V5(j);
  const Y = x.useCallback((I) => {
    M == null || M({ x: I[0], y: I[1], zoom: I[2] }), E || R.setState({ transform: I });
  }, [M, E]);
  return x.useEffect(() => {
    if (j.current) {
      U.current = qR({
        domNode: j.current,
        minZoom: h,
        maxZoom: g,
        translateExtent: m,
        viewport: f,
        onDraggingChange: (H) => R.setState(($) => $.paneDragging === H ? $ : { paneDragging: H }),
        onPanZoomStart: (H, $) => {
          const { onViewportChangeStart: F, onMoveStart: A } = R.getState();
          A == null || A(H, $), F == null || F($);
        },
        onPanZoom: (H, $) => {
          const { onViewportChange: F, onMove: A } = R.getState();
          A == null || A(H, $), F == null || F($);
        },
        onPanZoomEnd: (H, $) => {
          const { onViewportChangeEnd: F, onMoveEnd: A } = R.getState();
          A == null || A(H, $), F == null || F($);
        }
      });
      const { x: I, y: W, zoom: L } = U.current.getViewport();
      return R.setState({
        panZoom: U.current,
        transform: [I, W, L],
        domNode: j.current.closest(".react-flow")
      }), () => {
        var H;
        (H = U.current) == null || H.destroy();
      };
    }
  }, []), x.useEffect(() => {
    var I;
    (I = U.current) == null || I.update({
      onPaneContextMenu: e,
      zoomOnScroll: t,
      zoomOnPinch: r,
      panOnScroll: i,
      panActivationKeyPressed: s,
      panOnScrollSpeed: a,
      panOnScrollMode: c,
      zoomOnDoubleClick: u,
      panOnDrag: p,
      zoomActivationKeyPressed: X,
      preventScrolling: k,
      noPanClassName: C,
      userSelectionActive: O,
      noWheelClassName: _,
      lib: B,
      onTransformChange: Y,
      connectionInProgress: Z,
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
    X,
    k,
    C,
    O,
    _,
    B,
    Y,
    Z,
    D,
    N
  ]), v.jsx("div", { className: "react-flow__renderer", ref: j, style: xu, children: S });
}
const U5 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function Y5() {
  const { userSelectionActive: e, userSelectionRect: t } = Ve(U5, it);
  return e && t ? v.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const ip = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, G5 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function X5({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = ma.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: c, onSelectionStart: u, onSelectionEnd: p, onPaneClick: f, onPaneContextMenu: m, onPaneScroll: h, onPaneMouseEnter: g, onPaneMouseMove: w, onPaneMouseLeave: k, children: S }) {
  const _ = x.useRef(0), C = Qe(), { userSelectionActive: M, elementsSelectable: E, dragging: N, panBy: D, autoPanSpeed: R } = Ve(G5, it), j = E && (e || M), O = x.useRef(null), B = x.useRef(), Z = x.useRef(/* @__PURE__ */ new Set()), X = x.useRef(/* @__PURE__ */ new Set()), U = x.useRef(!1), Y = x.useRef(!1), I = x.useRef({ x: 0, y: 0 }), W = x.useRef(!1), L = (q) => {
    if (Y.current || U.current || C.getState().connection.inProgress) {
      Y.current = !1, U.current = !1;
      return;
    }
    const { connectionClickStartHandle: re, connection: ae, onClickConnectEnd: me, resetSelectedElements: ge } = C.getState();
    if (re) {
      const ce = structuredClone(ae);
      delete ce.inProgress, ce.toPosition = ce.toHandle ? ce.toHandle.position : null, me == null || me(q.nativeEvent, ce), C.setState({ connectionClickStartHandle: null });
    }
    f == null || f(q), ge(), C.setState({ nodesSelectionActive: !1 });
  }, H = (q) => {
    if (Array.isArray(i) && (i != null && i.includes(2))) {
      q.preventDefault();
      return;
    }
    m == null || m(q);
  }, $ = h ? (q) => h(q) : void 0, F = (q) => {
    Y.current && (q.stopPropagation(), Y.current = !1);
  }, A = (q) => {
    var Re, Ke;
    if (q.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: re, transform: ae } = C.getState();
    if (B.current = re == null ? void 0 : re.getBoundingClientRect(), !B.current)
      return;
    const me = q.target === O.current;
    if (!me && !!q.target.closest(".nokey") || !e || !(c && me || t) || q.button !== 0 || !q.isPrimary)
      return;
    (Ke = (Re = q.target) == null ? void 0 : Re.setPointerCapture) == null || Ke.call(Re, q.pointerId), Y.current = !1;
    const { x: fe, y: xe } = Pn(q.nativeEvent, B.current), je = ja({ x: fe, y: xe }, ae);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: je.x,
        startY: je.y,
        x: fe,
        y: xe
      }
    }), me || (q.stopPropagation(), q.preventDefault());
  };
  function T(q, re) {
    const { userSelectionRect: ae } = C.getState();
    if (!ae)
      return;
    const { transform: me, nodeLookup: ge, edgeLookup: ce, connectionLookup: fe, triggerNodeChanges: xe, triggerEdgeChanges: je, defaultEdgeOptions: Re } = C.getState(), Ke = { x: ae.startX, y: ae.startY }, { x: st, y: lt } = Ji(Ke, me), le = {
      startX: Ke.x,
      startY: Ke.y,
      x: q < st ? q : st,
      y: re < lt ? re : lt,
      width: Math.abs(q - st),
      height: Math.abs(re - lt)
    }, ve = Z.current, Ne = X.current;
    Z.current = new Set(Th(ge, le, me, r === ma.Partial, !0).map((ze) => ze.id)), X.current = /* @__PURE__ */ new Set();
    const De = (Re == null ? void 0 : Re.selectable) ?? !0;
    for (const ze of Z.current) {
      const Le = fe.get(ze);
      if (Le)
        for (const { edgeId: gt } of Le.values()) {
          const ft = ce.get(gt);
          ft && (ft.selectable ?? De) && X.current.add(gt);
        }
    }
    if (!Ly(ve, Z.current)) {
      const ze = Fi(ge, Z.current);
      xe(ze);
    }
    if (!Ly(Ne, X.current)) {
      const ze = Fi(ce, X.current);
      je(ze);
    }
    C.setState({
      userSelectionRect: le,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function z() {
    if (!s || !B.current)
      return;
    const [q, re] = jh(I.current, B.current, R);
    D({ x: q, y: re }).then((ae) => {
      if (!Y.current || !ae) {
        _.current = requestAnimationFrame(z);
        return;
      }
      const { x: me, y: ge } = I.current;
      T(me, ge), _.current = requestAnimationFrame(z);
    });
  }
  const ee = () => {
    cancelAnimationFrame(_.current), _.current = 0, W.current = !1;
  };
  x.useEffect(() => () => ee(), []);
  const oe = (q) => {
    const { userSelectionRect: re, transform: ae, resetSelectedElements: me } = C.getState();
    if (!B.current || !re)
      return;
    const { x: ge, y: ce } = Pn(q.nativeEvent, B.current);
    I.current = { x: ge, y: ce };
    const fe = Ji({ x: re.startX, y: re.startY }, ae);
    if (!Y.current) {
      const xe = t ? 0 : a;
      if (Math.hypot(ge - fe.x, ce - fe.y) <= xe)
        return;
      me(), u == null || u(q);
    }
    Y.current = !0, W.current || (z(), W.current = !0), T(ge, ce);
  }, J = (q) => {
    var re, ae;
    if (!j) {
      q.target === O.current && C.getState().connection.inProgress && (U.current = !0);
      return;
    }
    q.button === 0 && ((ae = (re = q.target) == null ? void 0 : re.releasePointerCapture) == null || ae.call(re, q.pointerId), !M && q.target === O.current && C.getState().userSelectionRect && (L == null || L(q)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), Y.current && (p == null || p(q), C.setState({
      nodesSelectionActive: Z.current.size > 0
    })), ee());
  }, Q = (q) => {
    var re, ae;
    (ae = (re = q.target) == null ? void 0 : re.releasePointerCapture) == null || ae.call(re, q.pointerId), ee();
  }, se = i === !0 || Array.isArray(i) && i.includes(0);
  return v.jsxs("div", { className: mt(["react-flow__pane", { draggable: se, dragging: N, selection: e }]), onClick: j ? void 0 : ip(L, O), onContextMenu: ip(H, O), onWheel: ip($, O), onPointerEnter: j ? void 0 : g, onPointerMove: j ? oe : w, onPointerUp: J, onPointerCancel: j ? Q : void 0, onPointerDownCapture: j ? A : void 0, onClickCapture: j ? F : void 0, onPointerLeave: k, ref: O, style: xu, children: [S, v.jsx(Y5, {})] });
}
function Bp({ id: e, store: t, unselect: r = !1, nodeRef: i }) {
  const { addSelectedNodes: s, unselectNodesAndEdges: a, multiSelectionActive: c, nodeLookup: u, onError: p } = t.getState(), f = u.get(e);
  if (!f) {
    p == null || p("012", Rn.error012(e));
    return;
  }
  t.setState({ nodesSelectionActive: !1 }), f.selected ? (r || f.selected && c) && (a({ nodes: [f], edges: [] }), requestAnimationFrame(() => {
    var m;
    return (m = i == null ? void 0 : i.current) == null ? void 0 : m.blur();
  })) : s([e]);
}
function Lb({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: c }) {
  const u = Qe(), [p, f] = x.useState(!1), m = x.useRef();
  return x.useEffect(() => {
    if (!t)
      return m.current = zR({
        getStoreItems: () => u.getState(),
        onNodeMouseDown: (h) => {
          Bp({
            id: h,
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
        var h;
        (h = m.current) == null || h.destroy(), m.current = void 0;
      };
  }, [t, u, e]), x.useEffect(() => {
    t || !e.current || !m.current || m.current.update({
      noDragClassName: r,
      handleSelector: i,
      domNode: e.current,
      isSelectable: a,
      nodeId: s,
      nodeClickDistance: c
    });
  }, [r, i, t, a, e, s, c]), p;
}
const K5 = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function $b() {
  const e = Qe();
  return x.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: c, onError: u, updateNodePositions: p, nodeLookup: f, nodeOrigin: m } = e.getState(), h = /* @__PURE__ */ new Map(), g = K5(c), w = s ? a[0] : 5, k = s ? a[1] : 5, S = r.direction.x * w * r.factor, _ = r.direction.y * k * r.factor;
    for (const [, C] of f) {
      if (!g(C))
        continue;
      let M = {
        x: C.internals.positionAbsolute.x + S,
        y: C.internals.positionAbsolute.y + _
      };
      s && (M = Ta(M, a));
      const { position: E, positionAbsolute: N } = eb({
        nodeId: C.id,
        nextPosition: M,
        nodeLookup: f,
        nodeExtent: i,
        nodeOrigin: m,
        onError: u
      });
      C.position = E, C.internals.positionAbsolute = N, h.set(C.id, C);
    }
    p(h);
  }, []);
}
const Hh = x.createContext(null), q5 = Hh.Provider;
Hh.Consumer;
const Fb = () => x.useContext(Hh), Q5 = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), Hb = x.createContext(null);
function Z5({ children: e }) {
  const t = Ve(Q5, it);
  return v.jsx(Hb.Provider, { value: t, children: e });
}
function J5() {
  const e = x.useContext(Hb);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const eI = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, tI = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: c } = i, { fromHandle: u, toHandle: p, isValid: f } = c;
  if (!u && !s)
    return eI;
  const m = (p == null ? void 0 : p.nodeId) === e && (p == null ? void 0 : p.id) === t && (p == null ? void 0 : p.type) === r;
  return {
    connectingFrom: (u == null ? void 0 : u.nodeId) === e && (u == null ? void 0 : u.id) === t && (u == null ? void 0 : u.type) === r,
    connectingTo: m,
    clickConnecting: (s == null ? void 0 : s.nodeId) === e && (s == null ? void 0 : s.id) === t && (s == null ? void 0 : s.type) === r,
    isPossibleEndHandle: a === Qi.Strict ? (u == null ? void 0 : u.type) !== r : e !== (u == null ? void 0 : u.nodeId) || t !== (u == null ? void 0 : u.id),
    connectionInProcess: !!u,
    clickConnectionInProcess: !!s,
    valid: m && f
  };
};
function nI({ type: e = "source", position: t = Pe.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: c, onConnect: u, children: p, className: f, onMouseDown: m, onTouchStart: h, ...g }, w) {
  var W, L;
  const k = c || null, S = e === "target", _ = Qe(), C = Fb(), { connectOnClick: M, noPanClassName: E, rfId: N } = J5(), { connectingFrom: D, connectingTo: R, clickConnecting: j, isPossibleEndHandle: O, connectionInProcess: B, clickConnectionInProcess: Z, valid: X } = Ve(tI(C, k, e), it);
  C || (L = (W = _.getState()).onError) == null || L.call(W, "010", Rn.error010());
  const U = (H) => {
    const { defaultEdgeOptions: $, onConnect: F, hasDefaultEdges: A } = _.getState(), T = {
      ...$,
      ...H
    };
    if (A) {
      const { edges: z, setEdges: ee, onError: oe } = _.getState();
      ee(Ab(T, z, { onError: oe }));
    }
    F == null || F(T), u == null || u(T);
  }, Y = (H) => {
    if (!C)
      return;
    const $ = ub(H.nativeEvent);
    if (s && ($ && H.button === 0 || !$)) {
      const F = _.getState();
      Vp.onPointerDown(H.nativeEvent, {
        handleDomNode: H.currentTarget,
        autoPanOnConnect: F.autoPanOnConnect,
        connectionMode: F.connectionMode,
        connectionRadius: F.connectionRadius,
        domNode: F.domNode,
        nodeLookup: F.nodeLookup,
        lib: F.lib,
        isTarget: S,
        handleId: k,
        nodeId: C,
        flowId: F.rfId,
        panBy: F.panBy,
        cancelConnection: F.cancelConnection,
        onConnectStart: F.onConnectStart,
        onConnectEnd: (...A) => {
          var T, z;
          return (z = (T = _.getState()).onConnectEnd) == null ? void 0 : z.call(T, ...A);
        },
        updateConnection: F.updateConnection,
        onConnect: U,
        isValidConnection: r || ((...A) => {
          var T, z;
          return ((z = (T = _.getState()).isValidConnection) == null ? void 0 : z.call(T, ...A)) ?? !0;
        }),
        getTransform: () => _.getState().transform,
        getFromHandle: () => _.getState().connection.fromHandle,
        autoPanSpeed: F.autoPanSpeed,
        dragThreshold: F.connectionDragThreshold
      });
    }
    $ ? m == null || m(H) : h == null || h(H);
  }, I = (H) => {
    const { onClickConnectStart: $, onClickConnectEnd: F, connectionClickStartHandle: A, connectionMode: T, isValidConnection: z, lib: ee, rfId: oe, nodeLookup: J, connection: Q } = _.getState();
    if (!C || !A && !s)
      return;
    if (!A) {
      $ == null || $(H.nativeEvent, { nodeId: C, handleId: k, handleType: e }), _.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: k } });
      return;
    }
    const se = lb(H.target), q = r || z, { connection: re, isValid: ae } = Vp.isValid(H.nativeEvent, {
      handle: {
        nodeId: C,
        id: k,
        type: e
      },
      connectionMode: T,
      fromNodeId: A.nodeId,
      fromHandleId: A.id || null,
      fromType: A.type,
      isValidConnection: q,
      flowId: oe,
      doc: se,
      lib: ee,
      nodeLookup: J
    });
    ae && re && U(re);
    const me = structuredClone(Q);
    delete me.inProgress, me.toPosition = me.toHandle ? me.toHandle.position : null, F == null || F(H, me), _.setState({ connectionClickStartHandle: null });
  };
  return v.jsx("div", { "data-handleid": k, "data-nodeid": C, "data-handlepos": t, "data-id": `${N}-${C}-${k}-${e}`, className: mt([
    "react-flow__handle",
    `react-flow__handle-${t}`,
    "nodrag",
    E,
    f,
    {
      source: !S,
      target: S,
      connectable: i,
      connectablestart: s,
      connectableend: a,
      clickconnecting: j,
      connectingfrom: D,
      connectingto: R,
      valid: X,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!B || O) && (B || Z ? a : s)
    }
  ]), onMouseDown: Y, onTouchStart: Y, onClick: M ? I : void 0, ref: w, ...g, children: p });
}
const xa = x.memo(Db(nI));
function rI({ data: e, isConnectable: t, sourcePosition: r = Pe.Bottom }) {
  return v.jsxs(v.Fragment, { children: [e == null ? void 0 : e.label, v.jsx(xa, { type: "source", position: r, isConnectable: t })] });
}
function oI({ data: e, isConnectable: t, targetPosition: r = Pe.Top, sourcePosition: i = Pe.Bottom }) {
  return v.jsxs(v.Fragment, { children: [v.jsx(xa, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, v.jsx(xa, { type: "source", position: i, isConnectable: t })] });
}
function iI() {
  return null;
}
function sI({ data: e, isConnectable: t, targetPosition: r = Pe.Top }) {
  return v.jsxs(v.Fragment, { children: [v.jsx(xa, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const Zc = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, mv = {
  input: rI,
  default: oI,
  output: sI,
  group: iI
};
function aI(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const lI = (e) => {
  const { width: t, height: r, x: i, y: s } = Ia(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: Mn(t) ? t : null,
    height: Mn(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function cI({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = Qe(), { width: s, height: a, transformString: c, userSelectionActive: u } = Ve(lI, it), p = $b(), f = x.useRef(null);
  x.useEffect(() => {
    var w;
    r || (w = f.current) == null || w.focus({
      preventScroll: !0
    });
  }, [r]);
  const m = !u && s !== null && a !== null;
  if (Lb({
    nodeRef: f,
    disabled: !m
  }), !m)
    return null;
  const h = e ? (w) => {
    const k = i.getState().nodes.filter((S) => S.selected);
    e(w, k);
  } : void 0, g = (w) => {
    Object.prototype.hasOwnProperty.call(Zc, w.key) && (w.preventDefault(), p({
      direction: Zc[w.key],
      factor: w.shiftKey ? 4 : 1
    }));
  };
  return v.jsx("div", { className: mt(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: c
  }, children: v.jsx("div", { ref: f, className: "react-flow__nodesselection-rect", onContextMenu: h, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : g, style: {
    width: s,
    height: a
  } }) });
}
const gv = typeof window < "u" ? window : void 0, uI = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function Vb({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, paneClickDistance: u, deleteKeyCode: p, selectionKeyCode: f, selectionOnDrag: m, selectionMode: h, onSelectionStart: g, onSelectionEnd: w, multiSelectionKeyCode: k, panActivationKeyCode: S, zoomActivationKeyCode: _, elementsSelectable: C, zoomOnScroll: M, zoomOnPinch: E, panOnScroll: N, panOnScrollSpeed: D, panOnScrollMode: R, zoomOnDoubleClick: j, panOnDrag: O, autoPanOnSelection: B, defaultViewport: Z, translateExtent: X, minZoom: U, maxZoom: Y, preventScrolling: I, onSelectionContextMenu: W, noWheelClassName: L, noPanClassName: H, disableKeyboardA11y: $, onViewportChange: F, isControlledViewport: A }) {
  const { nodesSelectionActive: T, userSelectionActive: z } = Ve(uI, it), ee = va(f, { target: gv }), oe = va(S, { target: gv }), J = oe || O, Q = oe || N, se = m && J !== !0, q = ee || z || se;
  return H5({ deleteKeyCode: p, multiSelectionKeyCode: k }), v.jsx(W5, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: M, zoomOnPinch: E, panOnScroll: Q, panActivationKeyPressed: oe, panOnScrollSpeed: D, panOnScrollMode: R, zoomOnDoubleClick: j, panOnDrag: !ee && J, defaultViewport: Z, translateExtent: X, minZoom: U, maxZoom: Y, zoomActivationKeyCode: _, preventScrolling: I, noWheelClassName: L, noPanClassName: H, onViewportChange: F, isControlledViewport: A, paneClickDistance: u, selectionOnDrag: se, children: v.jsxs(X5, { onSelectionStart: g, onSelectionEnd: w, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, panOnDrag: J, autoPanOnSelection: B, isSelecting: !!q, selectionMode: h, selectionKeyPressed: ee, paneClickDistance: u, selectionOnDrag: se, children: [e, T && v.jsx(cI, { onSelectionContextMenu: W, noPanClassName: H, disableKeyboardA11y: $ })] }) });
}
Vb.displayName = "FlowRenderer";
const dI = x.memo(Vb), fI = (e) => (t) => e ? Th(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function pI(e) {
  return Ve(x.useCallback(fI(e), [e]), it);
}
const hI = (e) => e.updateNodeInternals;
function mI() {
  const e = Ve(hI), [t] = x.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
  return x.useEffect(() => () => {
    t == null || t.disconnect();
  }, [t]), t;
}
function gI({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
  const s = Qe(), a = x.useRef(null), c = x.useRef(null), u = x.useRef(e.sourcePosition), p = x.useRef(e.targetPosition), f = x.useRef(t), m = r && !!e.internals.handleBounds;
  return x.useEffect(() => {
    a.current && !e.hidden && (!m || c.current !== a.current) && (c.current && (i == null || i.unobserve(c.current)), i == null || i.observe(a.current), c.current = a.current);
  }, [m, e.hidden]), x.useEffect(() => () => {
    c.current && (i == null || i.unobserve(c.current), c.current = null);
  }, []), x.useEffect(() => {
    if (a.current) {
      const h = f.current !== t, g = u.current !== e.sourcePosition, w = p.current !== e.targetPosition;
      (h || g || w) && (f.current = t, u.current = e.sourcePosition, p.current = e.targetPosition, s.getState().updateNodeInternals(/* @__PURE__ */ new Map([[e.id, { id: e.id, nodeElement: a.current, force: !0 }]])));
    }
  }, [e.id, t, e.sourcePosition, e.targetPosition]), a;
}
function yI({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: c, nodesDraggable: u, elementsSelectable: p, nodesConnectable: f, nodesFocusable: m, resizeObserver: h, noDragClassName: g, noPanClassName: w, disableKeyboardA11y: k, rfId: S, nodeTypes: _, nodeClickDistance: C, onError: M }) {
  const { node: E, internals: N, isParent: D } = Ve((q) => {
    const re = q.nodeLookup.get(e), ae = q.parentLookup.has(e);
    return {
      node: re,
      internals: re.internals,
      isParent: ae
    };
  }, it);
  let R = E.type || "default", j = (_ == null ? void 0 : _[R]) || mv[R];
  j === void 0 && (M == null || M("003", Rn.error003(R)), R = "default", j = (_ == null ? void 0 : _.default) || mv.default);
  const O = !!(E.draggable || u && typeof E.draggable > "u"), B = !!(E.selectable || p && typeof E.selectable > "u"), Z = !!(E.connectable || f && typeof E.connectable > "u"), X = !!(E.focusable || m && typeof E.focusable > "u"), U = Qe(), Y = ib(E), I = gI({ node: E, nodeType: R, hasDimensions: Y, resizeObserver: h }), W = Lb({
    nodeRef: I,
    disabled: E.hidden || !O,
    noDragClassName: g,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: B,
    nodeClickDistance: C
  }), L = $b();
  if (E.hidden)
    return null;
  const H = An(E), $ = aI(E), F = B || O || t || r || i || s, A = r ? (q) => r(q, { ...N.userNode }) : void 0, T = i ? (q) => i(q, { ...N.userNode }) : void 0, z = s ? (q) => s(q, { ...N.userNode }) : void 0, ee = a ? (q) => a(q, { ...N.userNode }) : void 0, oe = c ? (q) => c(q, { ...N.userNode }) : void 0, J = (q) => {
    const { selectNodesOnDrag: re, nodeDragThreshold: ae } = U.getState();
    B && (!re || !O || ae > 0) && Bp({
      id: e,
      store: U,
      nodeRef: I
    }), t && t(q, { ...N.userNode });
  }, Q = (q) => {
    if (!(cb(q.nativeEvent) || k)) {
      if (q1.includes(q.key) && B) {
        const re = q.key === "Escape";
        Bp({
          id: e,
          store: U,
          unselect: re,
          nodeRef: I
        });
      } else if (O && E.selected && Object.prototype.hasOwnProperty.call(Zc, q.key)) {
        q.preventDefault();
        const { ariaLabelConfig: re } = U.getState();
        U.setState({
          ariaLiveMessage: re["node.a11yDescription.ariaLiveMessage"]({
            direction: q.key.replace("Arrow", "").toLowerCase(),
            x: ~~N.positionAbsolute.x,
            y: ~~N.positionAbsolute.y
          })
        }), L({
          direction: Zc[q.key],
          factor: q.shiftKey ? 4 : 1
        });
      }
    }
  }, se = () => {
    var fe;
    if (k || !((fe = I.current) != null && fe.matches(":focus-visible")))
      return;
    const { transform: q, width: re, height: ae, autoPanOnNodeFocus: me, setCenter: ge } = U.getState();
    if (!me)
      return;
    Th(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: re, height: ae }, q, !0).length > 0 || ge(E.position.x + H.width / 2, E.position.y + H.height / 2, {
      zoom: q[2]
    });
  };
  return v.jsx("div", { className: mt([
    "react-flow__node",
    `react-flow__node-${R}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [w]: O
    },
    E.className,
    {
      selected: E.selected,
      selectable: B,
      parent: D,
      draggable: O,
      dragging: W
    }
  ]), ref: I, style: {
    zIndex: N.z,
    transform: `translate(${N.positionAbsolute.x}px,${N.positionAbsolute.y}px)`,
    pointerEvents: F ? "all" : "none",
    visibility: Y ? "visible" : "hidden",
    ...E.style,
    ...$
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: A, onMouseMove: T, onMouseLeave: z, onContextMenu: ee, onClick: J, onDoubleClick: oe, onKeyDown: X ? Q : void 0, tabIndex: X ? 0 : void 0, onFocus: X ? se : void 0, role: E.ariaRole ?? (X ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": k ? void 0 : `${Mb}-${S}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: v.jsx(q5, { value: e, children: v.jsx(j, { id: e, data: E.data, type: R, positionAbsoluteX: N.positionAbsolute.x, positionAbsoluteY: N.positionAbsolute.y, selected: E.selected ?? !1, selectable: B, draggable: O, deletable: E.deletable ?? !0, isConnectable: Z, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: W, dragHandle: E.dragHandle, zIndex: N.z, parentId: E.parentId, ...H }) }) });
}
var vI = x.memo(yI);
const xI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function Bb(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = Ve(xI, it), a = pI(e.onlyRenderVisibleElements), c = mI();
  return v.jsx("div", { className: "react-flow__nodes", style: xu, children: a.map((u) => (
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
    v.jsx(vI, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: c, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
Bb.displayName = "NodeRenderer";
const wI = x.memo(Bb);
function bI(e) {
  return Ve(x.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), c = r.nodeLookup.get(s.target);
        a && c && gR({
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
const kI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return v.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, _I = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return v.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, yv = {
  [Kc.Arrow]: kI,
  [Kc.ArrowClosed]: _I
};
function SI(e) {
  const t = Qe();
  return x.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(yv, e) ? yv[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", Rn.error009(e)), null);
  }, [e]);
}
const CI = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: c, orient: u = "auto-start-reverse" }) => {
  const p = SI(t);
  return p ? v.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: v.jsx(p, { color: r, strokeWidth: c }) }) : null;
}, Wb = ({ defaultColor: e, rfId: t }) => {
  const r = Ve((a) => a.edges), i = Ve((a) => a.defaultEdgeOptions), s = x.useMemo(() => CR(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? v.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: v.jsx("defs", { children: s.map((a) => v.jsx(CI, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
Wb.displayName = "MarkerDefinitions";
var EI = x.memo(Wb);
function Ub({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: c = [2, 4], labelBgBorderRadius: u = 2, children: p, className: f, ...m }) {
  const [h, g] = x.useState({ x: 1, y: 0, width: 0, height: 0 }), w = mt(["react-flow__edge-textwrapper", f]), k = x.useRef(null);
  return x.useEffect(() => {
    if (k.current) {
      const S = k.current.getBBox();
      g({
        x: S.x,
        y: S.y,
        width: S.width,
        height: S.height
      });
    }
  }, [r]), r ? v.jsxs("g", { transform: `translate(${e - h.width / 2} ${t - h.height / 2})`, className: w, visibility: h.width ? "visible" : "hidden", ...m, children: [s && v.jsx("rect", { width: h.width + 2 * c[0], x: -c[0], y: -c[1], height: h.height + 2 * c[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), v.jsx("text", { className: "react-flow__edge-text", y: h.height / 2, dy: "0.3em", ref: k, style: i, children: r }), p] }) : null;
}
Ub.displayName = "EdgeText";
const NI = x.memo(Ub);
function wu({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p, interactionWidth: f = 20, ...m }) {
  return v.jsxs(v.Fragment, { children: [v.jsx("path", { ...m, d: e, fill: "none", className: mt(["react-flow__edge-path", m.className]) }), f ? v.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: f, className: "react-flow__edge-interaction" }) : null, i && Mn(t) && Mn(r) ? v.jsx(NI, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p }) : null] });
}
function vv({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === Pe.Left || e === Pe.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function Yb({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top }) {
  const [c, u] = vv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [p, f] = vv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [m, h, g, w] = db({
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
    m,
    h,
    g,
    w
  ];
}
function Gb(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c, targetPosition: u, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: k, markerEnd: S, markerStart: _, interactionWidth: C }) => {
    const [M, E, N] = Yb({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), D = e.isInternal ? void 0 : t;
    return v.jsx(wu, { id: D, path: M, labelX: E, labelY: N, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: k, markerEnd: S, markerStart: _, interactionWidth: C });
  });
}
const MI = Gb({ isInternal: !1 }), Xb = Gb({ isInternal: !0 });
MI.displayName = "SimpleBezierEdge";
Xb.displayName = "SimpleBezierEdgeInternal";
function Kb(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, sourcePosition: w = Pe.Bottom, targetPosition: k = Pe.Top, markerEnd: S, markerStart: _, pathOptions: C, interactionWidth: M }) => {
    const [E, N, D] = $p({
      sourceX: r,
      sourceY: i,
      sourcePosition: w,
      targetX: s,
      targetY: a,
      targetPosition: k,
      borderRadius: C == null ? void 0 : C.borderRadius,
      offset: C == null ? void 0 : C.offset,
      stepPosition: C == null ? void 0 : C.stepPosition
    }), R = e.isInternal ? void 0 : t;
    return v.jsx(wu, { id: R, path: E, labelX: N, labelY: D, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: S, markerStart: _, interactionWidth: M });
  });
}
const qb = Kb({ isInternal: !1 }), Qb = Kb({ isInternal: !0 });
qb.displayName = "SmoothStepEdge";
Qb.displayName = "SmoothStepEdgeInternal";
function Zb(e) {
  return x.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return v.jsx(qb, { ...r, id: i, pathOptions: x.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const PI = Zb({ isInternal: !1 }), Jb = Zb({ isInternal: !0 });
PI.displayName = "StepEdge";
Jb.displayName = "StepEdgeInternal";
function ek(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: w, markerStart: k, interactionWidth: S }) => {
    const [_, C, M] = hb({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return v.jsx(wu, { id: E, path: _, labelX: C, labelY: M, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: w, markerStart: k, interactionWidth: S });
  });
}
const RI = ek({ isInternal: !1 }), tk = ek({ isInternal: !0 });
RI.displayName = "StraightEdge";
tk.displayName = "StraightEdgeInternal";
function nk(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c = Pe.Bottom, targetPosition: u = Pe.Top, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: k, markerEnd: S, markerStart: _, pathOptions: C, interactionWidth: M }) => {
    const [E, N, D] = fb({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), R = e.isInternal ? void 0 : t;
    return v.jsx(wu, { id: R, path: E, labelX: N, labelY: D, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: k, markerEnd: S, markerStart: _, interactionWidth: M });
  });
}
const II = nk({ isInternal: !1 }), rk = nk({ isInternal: !0 });
II.displayName = "BezierEdge";
rk.displayName = "BezierEdgeInternal";
const xv = {
  default: rk,
  straight: tk,
  step: Jb,
  smoothstep: Qb,
  simplebezier: Xb
}, wv = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, TI = (e, t, r) => r === Pe.Left ? e - t : r === Pe.Right ? e + t : e, jI = (e, t, r) => r === Pe.Top ? e - t : r === Pe.Bottom ? e + t : e, bv = "react-flow__edgeupdater";
function kv({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: c, type: u }) {
  return v.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: c, className: mt([bv, `${bv}-${u}`]), cx: TI(t, i, e), cy: jI(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function AI({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: c, sourcePosition: u, targetPosition: p, onReconnect: f, onReconnectStart: m, onReconnectEnd: h, setReconnecting: g, setUpdateHover: w }) {
  const k = Qe(), S = (N, D) => {
    if (N.button !== 0)
      return;
    const { autoPanOnConnect: R, domNode: j, connectionMode: O, connectionRadius: B, lib: Z, onConnectStart: X, cancelConnection: U, nodeLookup: Y, rfId: I, panBy: W, updateConnection: L } = k.getState(), H = D.type === "target", $ = (T, z) => {
      g(!1), h == null || h(T, r, D.type, z);
    }, F = (T) => f == null ? void 0 : f(r, T), A = (T, z) => {
      g(!0), m == null || m(N, r, D.type), X == null || X(T, z);
    };
    Vp.onPointerDown(N.nativeEvent, {
      autoPanOnConnect: R,
      connectionMode: O,
      connectionRadius: B,
      domNode: j,
      handleId: D.id,
      nodeId: D.nodeId,
      nodeLookup: Y,
      isTarget: H,
      edgeUpdaterType: D.type,
      lib: Z,
      flowId: I,
      cancelConnection: U,
      panBy: W,
      isValidConnection: (...T) => {
        var z, ee;
        return ((ee = (z = k.getState()).isValidConnection) == null ? void 0 : ee.call(z, ...T)) ?? !0;
      },
      onConnect: F,
      onConnectStart: A,
      onConnectEnd: (...T) => {
        var z, ee;
        return (ee = (z = k.getState()).onConnectEnd) == null ? void 0 : ee.call(z, ...T);
      },
      onReconnectEnd: $,
      updateConnection: L,
      getTransform: () => k.getState().transform,
      getFromHandle: () => k.getState().connection.fromHandle,
      dragThreshold: k.getState().connectionDragThreshold,
      handleDomNode: N.currentTarget
    });
  }, _ = (N) => S(N, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (N) => S(N, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), M = () => w(!0), E = () => w(!1);
  return v.jsxs(v.Fragment, { children: [(e === !0 || e === "source") && v.jsx(kv, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: _, onMouseEnter: M, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && v.jsx(kv, { position: p, centerX: a, centerY: c, radius: t, onMouseDown: C, onMouseEnter: M, onMouseOut: E, type: "target" })] });
}
function DI({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: w, rfId: k, edgeTypes: S, noPanClassName: _, onError: C, disableKeyboardA11y: M }) {
  let E = Ve((ge) => ge.edgeLookup.get(e));
  const N = Ve((ge) => ge.defaultEdgeOptions);
  E = N ? { ...N, ...E } : E;
  let D = E.type || "default", R = (S == null ? void 0 : S[D]) || xv[D];
  R === void 0 && (C == null || C("011", Rn.error011(D)), D = "default", R = (S == null ? void 0 : S.default) || xv.default);
  const j = !!(E.focusable || t && typeof E.focusable > "u"), O = typeof h < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), B = !!(E.selectable || i && typeof E.selectable > "u"), Z = x.useRef(null), [X, U] = x.useState(!1), [Y, I] = x.useState(!1), W = Qe(), { zIndex: L = E.zIndex, sourceX: H, sourceY: $, targetX: F, targetY: A, sourcePosition: T, targetPosition: z } = Ve(x.useCallback((ge) => {
    const ce = ge.nodeLookup.get(E.source), fe = ge.nodeLookup.get(E.target);
    if (!ce || !fe)
      return wv;
    const xe = SR({
      id: e,
      sourceNode: ce,
      targetNode: fe,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: ge.connectionMode,
      onError: C
    }), je = mR({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: ce,
      targetNode: fe,
      elevateOnSelect: ge.elevateEdgesOnSelect,
      zIndexMode: ge.zIndexMode
    });
    return {
      ...xe || wv,
      zIndex: je
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), it), ee = x.useMemo(() => E.markerStart ? `url('#${Fp(E.markerStart, k)}')` : void 0, [E.markerStart, k]), oe = x.useMemo(() => E.markerEnd ? `url('#${Fp(E.markerEnd, k)}')` : void 0, [E.markerEnd, k]);
  if (E.hidden || H === null || $ === null || F === null || A === null)
    return null;
  const J = (ge) => {
    var je;
    const { addSelectedEdges: ce, unselectNodesAndEdges: fe, multiSelectionActive: xe } = W.getState();
    B && (W.setState({ nodesSelectionActive: !1 }), E.selected && xe ? (fe({ nodes: [], edges: [E] }), (je = Z.current) == null || je.blur()) : ce([e])), s && s(ge, E);
  }, Q = a ? (ge) => {
    a(ge, { ...E });
  } : void 0, se = c ? (ge) => {
    c(ge, { ...E });
  } : void 0, q = u ? (ge) => {
    u(ge, { ...E });
  } : void 0, re = p ? (ge) => {
    p(ge, { ...E });
  } : void 0, ae = f ? (ge) => {
    f(ge, { ...E });
  } : void 0, me = (ge) => {
    var ce;
    if (!M && q1.includes(ge.key) && B) {
      const { unselectNodesAndEdges: fe, addSelectedEdges: xe } = W.getState();
      ge.key === "Escape" ? ((ce = Z.current) == null || ce.blur(), fe({ edges: [E] })) : xe([e]);
    }
  };
  return v.jsx("svg", { style: { zIndex: L }, children: v.jsxs("g", { className: mt([
    "react-flow__edge",
    `react-flow__edge-${D}`,
    E.className,
    _,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !B && !s,
      updating: X,
      selectable: B
    }
  ]), onClick: J, onDoubleClick: Q, onContextMenu: se, onMouseEnter: q, onMouseMove: re, onMouseLeave: ae, onKeyDown: j ? me : void 0, tabIndex: j ? 0 : void 0, role: E.ariaRole ?? (j ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": j ? `${Pb}-${k}` : void 0, ref: Z, ...E.domAttributes, children: [!Y && v.jsx(R, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: B, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: H, sourceY: $, targetX: F, targetY: A, sourcePosition: T, targetPosition: z, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: ee, markerEnd: oe, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), O && v.jsx(AI, { edge: E, isReconnectable: O, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: w, sourceX: H, sourceY: $, targetX: F, targetY: A, sourcePosition: T, targetPosition: z, setUpdateHover: U, setReconnecting: I })] }) });
}
var zI = x.memo(DI);
const OI = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function ok({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: c, onEdgeMouseEnter: u, onEdgeMouseMove: p, onEdgeMouseLeave: f, onEdgeClick: m, reconnectRadius: h, onEdgeDoubleClick: g, onReconnectStart: w, onReconnectEnd: k, disableKeyboardA11y: S }) {
  const { edgesFocusable: _, edgesReconnectable: C, elementsSelectable: M, onError: E } = Ve(OI, it), N = bI(t);
  return v.jsxs("div", { className: "react-flow__edges", children: [v.jsx(EI, { defaultColor: e, rfId: r }), N.map((D) => v.jsx(zI, { id: D, edgesFocusable: _, edgesReconnectable: C, elementsSelectable: M, noPanClassName: s, onReconnect: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, onClick: m, reconnectRadius: h, onDoubleClick: g, onReconnectStart: w, onReconnectEnd: k, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: S }, D))] });
}
ok.displayName = "EdgeRenderer";
const LI = x.memo(ok), _v = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function $I({ children: e }) {
  const t = Qe(), r = x.useRef(null), [i] = x.useState(() => t.getState().transform);
  return zb(() => {
    let s = null;
    const a = () => {
      const c = t.getState().transform;
      s && c[0] === s[0] && c[1] === s[1] && c[2] === s[2] || (s = c, r.current && (r.current.style.transform = _v(c)));
    };
    return a(), t.subscribe(a);
  }, [t]), v.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: _v(i) }, children: e });
}
function FI(e) {
  const t = rs(), r = x.useRef(!1);
  x.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const HI = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function VI(e) {
  const t = Ve(HI), r = Qe();
  return x.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function BI(e) {
  return e.connection.inProgress ? { ...e.connection, to: ja(e.connection.to, e.transform) } : { ...e.connection };
}
function WI(e) {
  return BI;
}
function UI(e) {
  const t = WI();
  return Ve(t, it);
}
const YI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function GI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: c, isValid: u, inProgress: p } = Ve(YI, it);
  return !(a && s && p) ? null : v.jsx("svg", { style: e, width: a, height: c, className: "react-flow__connectionline react-flow__container", children: v.jsx("g", { className: mt(["react-flow__connection", ab(u)]), children: v.jsx(ik, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const ik = ({ style: e, type: t = qr.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: c, fromHandle: u, fromPosition: p, to: f, toNode: m, toHandle: h, toPosition: g, pointer: w } = UI();
  if (!s)
    return;
  if (r)
    return v.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: c, fromHandle: u, fromX: a.x, fromY: a.y, toX: f.x, toY: f.y, fromPosition: p, toPosition: g, connectionStatus: ab(i), toNode: m, toHandle: h, pointer: w });
  let k = "";
  const S = {
    sourceX: a.x,
    sourceY: a.y,
    sourcePosition: p,
    targetX: f.x,
    targetY: f.y,
    targetPosition: g
  };
  switch (t) {
    case qr.Bezier:
      [k] = fb(S);
      break;
    case qr.SimpleBezier:
      [k] = Yb(S);
      break;
    case qr.Step:
      [k] = $p({
        ...S,
        borderRadius: 0
      });
      break;
    case qr.SmoothStep:
      [k] = $p(S);
      break;
    default:
      [k] = hb(S);
  }
  return v.jsx("path", { d: k, fill: "none", className: "react-flow__connection-path", style: e });
};
ik.displayName = "ConnectionLine";
const XI = {};
function Sv(e = XI) {
  x.useRef(e), Qe(), x.useEffect(() => {
  }, [e]);
}
function KI() {
  Qe(), x.useRef(!1), x.useEffect(() => {
  }, []);
}
function sk({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: c, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, onSelectionContextMenu: h, onSelectionStart: g, onSelectionEnd: w, connectionLineType: k, connectionLineStyle: S, connectionLineComponent: _, connectionLineContainerStyle: C, selectionKeyCode: M, selectionOnDrag: E, selectionMode: N, multiSelectionKeyCode: D, panActivationKeyCode: R, zoomActivationKeyCode: j, deleteKeyCode: O, onlyRenderVisibleElements: B, elementsSelectable: Z, defaultViewport: X, translateExtent: U, minZoom: Y, maxZoom: I, preventScrolling: W, defaultMarkerColor: L, zoomOnScroll: H, zoomOnPinch: $, panOnScroll: F, panOnScrollSpeed: A, panOnScrollMode: T, zoomOnDoubleClick: z, panOnDrag: ee, autoPanOnSelection: oe, onPaneClick: J, onPaneMouseEnter: Q, onPaneMouseMove: se, onPaneMouseLeave: q, onPaneScroll: re, onPaneContextMenu: ae, paneClickDistance: me, nodeClickDistance: ge, onEdgeContextMenu: ce, onEdgeMouseEnter: fe, onEdgeMouseMove: xe, onEdgeMouseLeave: je, reconnectRadius: Re, onReconnect: Ke, onReconnectStart: st, onReconnectEnd: lt, noDragClassName: le, noWheelClassName: ve, noPanClassName: Ne, disableKeyboardA11y: De, nodeExtent: ze, rfId: Le, viewport: gt, onViewportChange: ft, nodesDraggable: Vt }) {
  return Sv(e), Sv(t), KI(), FI(r), VI(gt), v.jsx(dI, { onPaneClick: J, onPaneMouseEnter: Q, onPaneMouseMove: se, onPaneMouseLeave: q, onPaneContextMenu: ae, onPaneScroll: re, paneClickDistance: me, deleteKeyCode: O, selectionKeyCode: M, selectionOnDrag: E, selectionMode: N, onSelectionStart: g, onSelectionEnd: w, multiSelectionKeyCode: D, panActivationKeyCode: R, zoomActivationKeyCode: j, elementsSelectable: Z, zoomOnScroll: H, zoomOnPinch: $, zoomOnDoubleClick: z, panOnScroll: F, panOnScrollSpeed: A, panOnScrollMode: T, panOnDrag: ee, autoPanOnSelection: oe, defaultViewport: X, translateExtent: U, minZoom: Y, maxZoom: I, onSelectionContextMenu: h, preventScrolling: W, noDragClassName: le, noWheelClassName: ve, noPanClassName: Ne, disableKeyboardA11y: De, onViewportChange: ft, isControlledViewport: !!gt, children: v.jsxs($I, { children: [v.jsx(LI, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: c, onReconnect: Ke, onReconnectStart: st, onReconnectEnd: lt, onlyRenderVisibleElements: B, onEdgeContextMenu: ce, onEdgeMouseEnter: fe, onEdgeMouseMove: xe, onEdgeMouseLeave: je, reconnectRadius: Re, defaultMarkerColor: L, noPanClassName: Ne, disableKeyboardA11y: De, rfId: Le }), v.jsx(GI, { style: S, type: k, component: _, containerStyle: C }), v.jsx("div", { className: "react-flow__edgelabel-renderer" }), v.jsx(wI, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, nodeClickDistance: ge, onlyRenderVisibleElements: B, noPanClassName: Ne, noDragClassName: le, disableKeyboardA11y: De, nodeExtent: ze, rfId: Le, nodesDraggable: Vt }), v.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
sk.displayName = "GraphView";
const qI = x.memo(sk), QI = ob(), Cv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p = 0.5, maxZoom: f = 2, nodeOrigin: m, nodeExtent: h, zIndexMode: g = "basic" } = {}) => {
  const w = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), C = i ?? t ?? [], M = r ?? e ?? [], E = m ?? [0, 0], N = h ?? ha;
  yb(S, _, C);
  const { nodesInitialized: D } = Hp(M, w, k, {
    nodeOrigin: E,
    nodeExtent: N,
    zIndexMode: g
  });
  let R = [0, 0, 1];
  if (c && s && a) {
    const j = Ia(w, {
      filter: (X) => !!((X.width || X.initialWidth) && (X.height || X.initialHeight))
    }), { x: O, y: B, zoom: Z } = Ah(j, s, a, p, f, (u == null ? void 0 : u.padding) ?? 0.1);
    R = [O, B, Z];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: R,
    nodes: M,
    nodesInitialized: D,
    nodeLookup: w,
    parentLookup: k,
    edges: C,
    edgeLookup: _,
    connectionLookup: S,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: r !== void 0,
    hasDefaultEdges: i !== void 0,
    panZoom: null,
    minZoom: p,
    maxZoom: f,
    translateExtent: ha,
    nodeExtent: N,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: Qi.Strict,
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
    connection: { ...Z1 },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: QI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: Q1,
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
}, ZI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p, maxZoom: f, nodeOrigin: m, nodeExtent: h, zIndexMode: g }) => p5((w, k) => {
  async function S() {
    const { nodeLookup: _, panZoom: C, fitViewOptions: M, fitViewResolver: E, width: N, height: D, minZoom: R, maxZoom: j } = k();
    C && (await lR({
      nodes: _,
      width: N,
      height: D,
      panZoom: C,
      minZoom: R,
      maxZoom: j
    }, M), E == null || E.resolve(!0), w({ fitViewResolver: null }));
  }
  return {
    ...Cv({
      nodes: e,
      edges: t,
      width: s,
      height: a,
      fitView: c,
      fitViewOptions: u,
      minZoom: p,
      maxZoom: f,
      nodeOrigin: m,
      nodeExtent: h,
      defaultNodes: r,
      defaultEdges: i,
      zIndexMode: g
    }),
    setNodes: (_) => {
      const { nodeLookup: C, parentLookup: M, nodeOrigin: E, nodeExtent: N, elevateNodesOnSelect: D, fitViewQueued: R, zIndexMode: j, nodesSelectionActive: O } = k(), { nodesInitialized: B, hasSelectedNodes: Z } = Hp(_, C, M, {
        nodeOrigin: E,
        nodeExtent: N,
        elevateNodesOnSelect: D,
        checkEquality: !0,
        zIndexMode: j
      }), X = O && Z;
      R && B ? (S(), w({
        nodes: _,
        nodesInitialized: B,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: X
      })) : w({ nodes: _, nodesInitialized: B, nodesSelectionActive: X });
    },
    setEdges: (_) => {
      const { connectionLookup: C, edgeLookup: M } = k();
      yb(C, M, _), w({ edges: _ });
    },
    setDefaultNodesAndEdges: (_, C) => {
      if (_) {
        const { setNodes: M } = k();
        M(_), w({ hasDefaultNodes: !0 });
      }
      if (C) {
        const { setEdges: M } = k();
        M(C), w({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registered at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (_) => {
      const { triggerNodeChanges: C, nodeLookup: M, parentLookup: E, domNode: N, nodeOrigin: D, nodeExtent: R, debug: j, fitViewQueued: O, zIndexMode: B } = k(), { changes: Z, updatedInternals: X } = TR(_, M, E, N, D, R, B);
      X && (MR(M, E, { nodeOrigin: D, nodeExtent: R, zIndexMode: B }), O ? (S(), w({ fitViewQueued: !1, fitViewOptions: void 0 })) : w({}), (Z == null ? void 0 : Z.length) > 0 && (j && console.log("React Flow: trigger node changes", Z), C == null || C(Z)));
    },
    updateNodePositions: (_, C = !1) => {
      const M = [];
      let E = [];
      const { nodeLookup: N, triggerNodeChanges: D, connection: R, updateConnection: j, onNodesChangeMiddlewareMap: O } = k();
      for (const [B, Z] of _) {
        const X = N.get(B), U = !!(X != null && X.expandParent && (X != null && X.parentId) && (Z != null && Z.position)), Y = {
          id: B,
          type: "position",
          position: U ? {
            x: Math.max(0, Z.position.x),
            y: Math.max(0, Z.position.y)
          } : Z.position,
          dragging: C
        };
        if (X && R.inProgress && R.fromNode.id === X.id) {
          const I = Ho(X, R.fromHandle, Pe.Left, !0);
          j({ ...R, from: I });
        }
        U && X.parentId && M.push({
          id: B,
          parentId: X.parentId,
          rect: {
            ...Z.internals.positionAbsolute,
            width: Z.measured.width ?? 0,
            height: Z.measured.height ?? 0
          }
        }), E.push(Y);
      }
      if (M.length > 0) {
        const { parentLookup: B, nodeOrigin: Z } = k(), X = Fh(M, N, B, Z);
        E.push(...X);
      }
      for (const B of O.values())
        E = B(E);
      D(E);
    },
    triggerNodeChanges: (_) => {
      const { onNodesChange: C, setNodes: M, nodes: E, hasDefaultNodes: N, debug: D } = k();
      if (_ != null && _.length) {
        if (N) {
          const R = Tb(_, E);
          M(R);
        }
        D && console.log("React Flow: trigger node changes", _), C == null || C(_);
      }
    },
    triggerEdgeChanges: (_) => {
      const { onEdgesChange: C, setEdges: M, edges: E, hasDefaultEdges: N, debug: D } = k();
      if (_ != null && _.length) {
        if (N) {
          const R = jb(_, E);
          M(R);
        }
        D && console.log("React Flow: trigger edge changes", _), C == null || C(_);
      }
    },
    addSelectedNodes: (_) => {
      const { multiSelectionActive: C, edgeLookup: M, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: D } = k();
      if (C) {
        const R = _.map((j) => Io(j, !0));
        N(R);
        return;
      }
      N(Fi(E, /* @__PURE__ */ new Set([..._]))), D(Fi(M));
    },
    addSelectedEdges: (_) => {
      const { multiSelectionActive: C, edgeLookup: M, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: D } = k();
      if (C) {
        const R = _.map((j) => Io(j, !0));
        D(R);
        return;
      }
      D(Fi(M, /* @__PURE__ */ new Set([..._]))), N(Fi(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: _, edges: C } = {}) => {
      const { edges: M, nodes: E, nodeLookup: N, triggerNodeChanges: D, triggerEdgeChanges: R } = k(), j = _ || E, O = C || M, B = [];
      for (const X of j)
        X.selected && B.push(Io(X.id, !1));
      const Z = [];
      for (const X of O)
        X.selected && Z.push(Io(X.id, !1));
      D(B), R(Z);
    },
    setMinZoom: (_) => {
      const { panZoom: C, maxZoom: M } = k();
      C == null || C.setScaleExtent([_, M]), w({ minZoom: _ });
    },
    setMaxZoom: (_) => {
      const { panZoom: C, minZoom: M } = k();
      C == null || C.setScaleExtent([M, _]), w({ maxZoom: _ });
    },
    setTranslateExtent: (_) => {
      var C;
      (C = k().panZoom) == null || C.setTranslateExtent(_), w({ translateExtent: _ });
    },
    resetSelectedElements: () => {
      const { edges: _, nodes: C, triggerNodeChanges: M, triggerEdgeChanges: E, elementsSelectable: N } = k();
      if (!N)
        return;
      const D = C.reduce((j, O) => O.selected ? [...j, Io(O.id, !1)] : j, []), R = _.reduce((j, O) => O.selected ? [...j, Io(O.id, !1)] : j, []);
      M(D), E(R);
    },
    setNodeExtent: (_) => {
      const { nodes: C, nodeLookup: M, parentLookup: E, nodeOrigin: N, elevateNodesOnSelect: D, nodeExtent: R, zIndexMode: j } = k();
      _[0][0] === R[0][0] && _[0][1] === R[0][1] && _[1][0] === R[1][0] && _[1][1] === R[1][1] || (Hp(C, M, E, {
        nodeOrigin: N,
        nodeExtent: _,
        elevateNodesOnSelect: D,
        checkEquality: !1,
        zIndexMode: j
      }), w({ nodeExtent: _ }));
    },
    panBy: (_) => {
      const { transform: C, width: M, height: E, panZoom: N, translateExtent: D } = k();
      return jR({ delta: _, panZoom: N, transform: C, translateExtent: D, width: M, height: E });
    },
    setCenter: async (_, C, M) => {
      const { width: E, height: N, maxZoom: D, panZoom: R } = k();
      if (!R)
        return !1;
      const j = typeof (M == null ? void 0 : M.zoom) < "u" ? M.zoom : D;
      return await R.setViewport({
        x: E / 2 - _ * j,
        y: N / 2 - C * j,
        zoom: j
      }, { duration: M == null ? void 0 : M.duration, ease: M == null ? void 0 : M.ease, interpolate: M == null ? void 0 : M.interpolate }), !0;
    },
    cancelConnection: () => {
      w({
        connection: { ...Z1 }
      });
    },
    updateConnection: (_) => {
      w({ connection: _ });
    },
    reset: () => w({ ...Cv() })
  };
}, Object.is);
function ak({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: c, initialMaxZoom: u, initialFitViewOptions: p, fitView: f, nodeOrigin: m, nodeExtent: h, zIndexMode: g, children: w }) {
  const [k] = x.useState(() => ZI({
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
    nodeOrigin: m,
    nodeExtent: h,
    zIndexMode: g
  }));
  return v.jsx(h5, { value: k, children: v.jsx(O5, { children: v.jsx(Z5, { children: w }) }) });
}
function JI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: c, fitView: u, fitViewOptions: p, minZoom: f, maxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: w }) {
  return x.useContext(yu) ? v.jsx(v.Fragment, { children: e }) : v.jsx(ak, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: c, fitView: u, initialFitViewOptions: p, initialMinZoom: f, initialMaxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: w, children: e });
}
const eT = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function tT({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: c, onNodeClick: u, onEdgeClick: p, onInit: f, onMove: m, onMoveStart: h, onMoveEnd: g, onConnect: w, onConnectStart: k, onConnectEnd: S, onClickConnectStart: _, onClickConnectEnd: C, onNodeMouseEnter: M, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: D, onNodeDoubleClick: R, onNodeDragStart: j, onNodeDrag: O, onNodeDragStop: B, onNodesDelete: Z, onEdgesDelete: X, onDelete: U, onSelectionChange: Y, onSelectionDragStart: I, onSelectionDrag: W, onSelectionDragStop: L, onSelectionContextMenu: H, onSelectionStart: $, onSelectionEnd: F, onBeforeDelete: A, connectionMode: T, connectionLineType: z = qr.Bezier, connectionLineStyle: ee, connectionLineComponent: oe, connectionLineContainerStyle: J, deleteKeyCode: Q = "Backspace", selectionKeyCode: se = "Shift", selectionOnDrag: q = !1, selectionMode: re = ma.Full, panActivationKeyCode: ae = "Space", multiSelectionKeyCode: me = ya() ? "Meta" : "Control", zoomActivationKeyCode: ge = ya() ? "Meta" : "Control", snapToGrid: ce, snapGrid: fe, onlyRenderVisibleElements: xe = !1, selectNodesOnDrag: je, nodesDraggable: Re, autoPanOnNodeFocus: Ke, nodesConnectable: st, nodesFocusable: lt, nodeOrigin: le = Rb, edgesFocusable: ve, edgesReconnectable: Ne, elementsSelectable: De = !0, defaultViewport: ze = N5, minZoom: Le = 0.5, maxZoom: gt = 2, translateExtent: ft = ha, preventScrolling: Vt = !0, nodeExtent: It, defaultMarkerColor: qt = "#b1b1b7", zoomOnScroll: zt = !0, zoomOnPinch: vn = !0, panOnScroll: lo = !1, panOnScrollSpeed: Ot = 0.5, panOnScrollMode: co = Do.Free, zoomOnDoubleClick: us = !0, panOnDrag: ds = !0, onPaneClick: fs, onPaneMouseEnter: ps, onPaneMouseMove: Cr, onPaneMouseLeave: Er, onPaneScroll: Ua, onPaneContextMenu: Ya, paneClickDistance: Ga = 1, nodeClickDistance: Xa = 0, children: Ka, onReconnect: hs, onReconnectStart: qa, onReconnectEnd: uo, onEdgeContextMenu: ms, onEdgeDoubleClick: fo, onEdgeMouseEnter: Yu, onEdgeMouseMove: po, onEdgeMouseLeave: ei, reconnectRadius: ti = 10, onNodesChange: gs, onEdgesChange: Gu, noDragClassName: Xu = "nodrag", noWheelClassName: Ku = "nowheel", noPanClassName: Dn = "nopan", fitView: ys, fitViewOptions: vs, connectOnClick: qu, attributionPosition: Qa, proOptions: Za, defaultEdgeOptions: Ja, elevateNodesOnSelect: el = !0, elevateEdgesOnSelect: Qu = !1, disableKeyboardA11y: tl = !1, autoPanOnConnect: nt, autoPanOnNodeDrag: Zu, autoPanOnSelection: xs = !0, autoPanSpeed: nl, connectionRadius: ni, isValidConnection: Ju, onError: rl, style: ri, id: Qt, nodeDragThreshold: ed, connectionDragThreshold: Zt, viewport: td, onViewportChange: nd, width: rd, height: oi, colorMode: ii = "light", debug: ho, onScroll: Zn, ariaLabelConfig: od, zIndexMode: ol = "basic", ...ws }, il) {
  const mo = Qt || "1", go = I5(ii), id = x.useCallback((si) => {
    si.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), Zn == null || Zn(si);
  }, [Zn]);
  return v.jsx("div", { "data-testid": "rf__wrapper", ...ws, onScroll: id, style: { ...ri, ...eT }, ref: il, className: mt(["react-flow", s, go]), id: Qt, role: "application", children: v.jsxs(JI, { nodes: e, edges: t, width: rd, height: oi, fitView: ys, fitViewOptions: vs, minZoom: Le, maxZoom: gt, nodeOrigin: le, nodeExtent: It, zIndexMode: ol, children: [v.jsx(R5, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: w, onConnectStart: k, onConnectEnd: S, onClickConnectStart: _, onClickConnectEnd: C, nodesDraggable: Re, autoPanOnNodeFocus: Ke, nodesConnectable: st, nodesFocusable: lt, edgesFocusable: ve, edgesReconnectable: Ne, elementsSelectable: De, elevateNodesOnSelect: el, elevateEdgesOnSelect: Qu, minZoom: Le, maxZoom: gt, nodeExtent: It, onNodesChange: gs, onEdgesChange: Gu, snapToGrid: ce, snapGrid: fe, connectionMode: T, translateExtent: ft, connectOnClick: qu, defaultEdgeOptions: Ja, fitView: ys, fitViewOptions: vs, onNodesDelete: Z, onEdgesDelete: X, onDelete: U, onNodeDragStart: j, onNodeDrag: O, onNodeDragStop: B, onSelectionDrag: W, onSelectionDragStart: I, onSelectionDragStop: L, onMove: m, onMoveStart: h, onMoveEnd: g, noPanClassName: Dn, nodeOrigin: le, rfId: mo, autoPanOnConnect: nt, autoPanOnNodeDrag: Zu, autoPanSpeed: nl, onError: rl, connectionRadius: ni, isValidConnection: Ju, selectNodesOnDrag: je, nodeDragThreshold: ed, connectionDragThreshold: Zt, onBeforeDelete: A, debug: ho, ariaLabelConfig: od, zIndexMode: ol }), v.jsx(qI, { onInit: f, onNodeClick: u, onEdgeClick: p, onNodeMouseEnter: M, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: D, onNodeDoubleClick: R, nodeTypes: a, edgeTypes: c, connectionLineType: z, connectionLineStyle: ee, connectionLineComponent: oe, connectionLineContainerStyle: J, selectionKeyCode: se, selectionOnDrag: q, selectionMode: re, deleteKeyCode: Q, multiSelectionKeyCode: me, panActivationKeyCode: ae, zoomActivationKeyCode: ge, onlyRenderVisibleElements: xe, defaultViewport: ze, translateExtent: ft, minZoom: Le, maxZoom: gt, preventScrolling: Vt, zoomOnScroll: zt, zoomOnPinch: vn, zoomOnDoubleClick: us, panOnScroll: lo, panOnScrollSpeed: Ot, panOnScrollMode: co, panOnDrag: ds, autoPanOnSelection: xs, onPaneClick: fs, onPaneMouseEnter: ps, onPaneMouseMove: Cr, onPaneMouseLeave: Er, onPaneScroll: Ua, onPaneContextMenu: Ya, paneClickDistance: Ga, nodeClickDistance: Xa, onSelectionContextMenu: H, onSelectionStart: $, onSelectionEnd: F, onReconnect: hs, onReconnectStart: qa, onReconnectEnd: uo, onEdgeContextMenu: ms, onEdgeDoubleClick: fo, onEdgeMouseEnter: Yu, onEdgeMouseMove: po, onEdgeMouseLeave: ei, reconnectRadius: ti, defaultMarkerColor: qt, noDragClassName: Xu, noWheelClassName: Ku, noPanClassName: Dn, rfId: mo, disableKeyboardA11y: tl, nodeExtent: It, viewport: td, onViewportChange: nd, nodesDraggable: Re }), v.jsx(E5, { onSelectionChange: Y }), Ka, v.jsx(b5, { proOptions: Za, position: Qa }), v.jsx(w5, { rfId: mo, disableKeyboardA11y: tl })] }) });
}
var nT = Db(tT);
function rT() {
  const e = Qe();
  return x.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((c) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${c}"]`);
      u && a.set(c, { id: c, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function oT(e) {
  const [t, r] = x.useState(e), i = x.useCallback((s) => r((a) => Tb(s, a)), []);
  return [t, r, i];
}
function iT(e) {
  const [t, r] = x.useState(e), i = x.useCallback((s) => r((a) => jb(s, a)), []);
  return [t, r, i];
}
function sT({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return v.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: mt(["react-flow__background-pattern", r, i]) });
}
function aT({ radius: e, className: t }) {
  return v.jsx("circle", { cx: e, cy: e, r: e, className: mt(["react-flow__background-pattern", "dots", t]) });
}
var hr;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(hr || (hr = {}));
const lT = {
  [hr.Dots]: 1,
  [hr.Lines]: 1,
  [hr.Cross]: 6
}, cT = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function lk({
  id: e,
  variant: t = hr.Dots,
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
  patternClassName: m
}) {
  const h = x.useRef(null), { transform: g, patternId: w } = Ve(cT, it), k = i || lT[t], S = t === hr.Dots, _ = t === hr.Cross, C = Array.isArray(r) ? r : [r, r], M = [C[0] * g[2] || 1, C[1] * g[2] || 1], E = k * g[2], N = Array.isArray(a) ? a : [a, a], D = _ ? [E, E] : M, R = [
    N[0] * g[2] + D[0] / 2,
    N[1] * g[2] + D[1] / 2
  ], j = `${w}${e || ""}`;
  return v.jsxs("svg", { className: mt(["react-flow__background", f]), style: {
    ...p,
    ...xu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": c
  }, ref: h, "data-testid": "rf__background", children: [v.jsx("pattern", { id: j, x: g[0] % M[0], y: g[1] % M[1], width: M[0], height: M[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${R[0]},-${R[1]})`, children: S ? v.jsx(aT, { radius: E / 2, className: m }) : v.jsx(sT, { dimensions: D, lineWidth: s, variant: t, className: m }) }), v.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${j})` })] });
}
lk.displayName = "Background";
const uT = x.memo(lk);
function dT() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: v.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function fT() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: v.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function pT() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: v.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function hT() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: v.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function mT() {
  return v.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: v.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function gc({ children: e, className: t, ...r }) {
  return v.jsx("button", { type: "button", className: mt(["react-flow__controls-button", t]), ...r, children: e });
}
const gT = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function ck({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: c, onFitView: u, onInteractiveChange: p, className: f, children: m, position: h = "bottom-left", orientation: g = "vertical", "aria-label": w }) {
  const k = Qe(), { isInteractive: S, minZoomReached: _, maxZoomReached: C, ariaLabelConfig: M } = Ve(gT, it), { zoomIn: E, zoomOut: N, fitView: D } = rs(), R = () => {
    E(), a == null || a();
  }, j = () => {
    N(), c == null || c();
  }, O = () => {
    D(s), u == null || u();
  }, B = () => {
    k.setState({
      nodesDraggable: !S,
      nodesConnectable: !S,
      elementsSelectable: !S
    }), p == null || p(!S);
  }, Z = g === "horizontal" ? "horizontal" : "vertical";
  return v.jsxs(vu, { className: mt(["react-flow__controls", Z, f]), position: h, style: e, "data-testid": "rf__controls", "aria-label": w ?? M["controls.ariaLabel"], children: [t && v.jsxs(v.Fragment, { children: [v.jsx(gc, { onClick: R, className: "react-flow__controls-zoomin", title: M["controls.zoomIn.ariaLabel"], "aria-label": M["controls.zoomIn.ariaLabel"], disabled: C, children: v.jsx(dT, {}) }), v.jsx(gc, { onClick: j, className: "react-flow__controls-zoomout", title: M["controls.zoomOut.ariaLabel"], "aria-label": M["controls.zoomOut.ariaLabel"], disabled: _, children: v.jsx(fT, {}) })] }), r && v.jsx(gc, { className: "react-flow__controls-fitview", onClick: O, title: M["controls.fitView.ariaLabel"], "aria-label": M["controls.fitView.ariaLabel"], children: v.jsx(pT, {}) }), i && v.jsx(gc, { className: "react-flow__controls-interactive", onClick: B, title: M["controls.interactive.ariaLabel"], "aria-label": M["controls.interactive.ariaLabel"], children: S ? v.jsx(mT, {}) : v.jsx(hT, {}) }), m] });
}
ck.displayName = "Controls";
const yT = x.memo(ck);
function vT({ id: e, x: t, y: r, width: i, height: s, style: a, color: c, strokeColor: u, strokeWidth: p, className: f, borderRadius: m, shapeRendering: h, selected: g, onClick: w }) {
  const { background: k, backgroundColor: S } = a || {}, _ = c || k || S;
  return v.jsx("rect", { className: mt(["react-flow__minimap-node", { selected: g }, f]), x: t, y: r, rx: m, ry: m, width: i, height: s, style: {
    fill: _,
    stroke: u,
    strokeWidth: p
  }, shapeRendering: h, onClick: w ? (C) => w(C, e) : void 0 });
}
const xT = x.memo(vT), wT = (e) => e.nodes.map((t) => t.id), sp = (e) => e instanceof Function ? e : () => e;
function bT({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = xT,
  onClick: c
}) {
  const u = Ve(wT, it), p = sp(t), f = sp(e), m = sp(r), h = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return v.jsx(v.Fragment, { children: u.map((g) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    v.jsx(_T, { id: g, nodeColorFunc: p, nodeStrokeColorFunc: f, nodeClassNameFunc: m, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: c, shapeRendering: h }, g)
  )) });
}
function kT({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: c, NodeComponent: u, onClick: p }) {
  const { node: f, x: m, y: h, width: g, height: w } = Ve((k) => {
    const S = k.nodeLookup.get(e);
    if (!S)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const _ = S.internals.userNode, { x: C, y: M } = S.internals.positionAbsolute, { width: E, height: N } = An(_);
    return {
      node: _,
      x: C,
      y: M,
      width: E,
      height: N
    };
  }, it);
  return !f || f.hidden || !ib(f) ? null : v.jsx(u, { x: m, y: h, width: g, height: w, style: f.style, selected: !!f.selected, className: i(f), color: t(f), borderRadius: s, strokeColor: r(f), strokeWidth: a, shapeRendering: c, onClick: p, id: f.id });
}
const _T = x.memo(kT);
var ST = x.memo(bT);
const CT = 200, ET = 150, NT = (e) => !e.hidden, MT = (e) => {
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
    boundingRect: r ? nb(Ia(e.nodeLookup, { filter: NT }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, Ev = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, PT = (e, t) => Ev(e.viewBB, t.viewBB) && Ev(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, RT = "react-flow__minimap-desc";
function uk({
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
  maskStrokeColor: m,
  maskStrokeWidth: h,
  position: g = "bottom-right",
  onClick: w,
  onNodeClick: k,
  pannable: S = !1,
  zoomable: _ = !1,
  ariaLabel: C,
  inversePan: M,
  zoomStep: E = 1,
  offsetScale: N = 5
}) {
  const D = Qe(), R = x.useRef(null), { boundingRect: j, panZoom: O, viewBB: B, rfId: Z, translateExtent: X, flowWidth: U, flowHeight: Y, ariaLabelConfig: I } = Ve(MT, PT), W = (e == null ? void 0 : e.width) ?? CT, L = (e == null ? void 0 : e.height) ?? ET, H = j.width / W, $ = j.height / L, F = Math.max(H, $), A = F * W, T = F * L, z = N * F, ee = j.x - (A - j.width) / 2 - z, oe = j.y - (T - j.height) / 2 - z, J = A + z * 2, Q = T + z * 2, se = `${RT}-${Z}`, q = x.useRef(0), re = x.useRef();
  q.current = F, x.useEffect(() => {
    const fe = D.getState().panZoom;
    if (R.current && fe)
      return re.current = VR({
        domNode: R.current,
        panZoom: fe,
        getTransform: () => D.getState().transform,
        getViewScale: () => q.current
      }), () => {
        var xe;
        (xe = re.current) == null || xe.destroy();
      };
  }, [O]), x.useEffect(() => {
    var fe;
    (fe = re.current) == null || fe.update({
      translateExtent: X,
      width: U,
      height: Y,
      inversePan: M,
      pannable: S,
      zoomStep: E,
      zoomable: _
    });
  }, [S, _, M, E, X, U, Y]);
  const ae = w ? (fe) => {
    var Re;
    const [xe, je] = ((Re = re.current) == null ? void 0 : Re.pointer(fe)) || [0, 0];
    w(fe, { x: xe, y: je });
  } : void 0, me = x.useCallback((fe, xe) => {
    const je = D.getState().nodeLookup.get(xe).internals.userNode;
    k == null || k(fe, je);
  }, [k]), ge = k ? me : void 0, ce = C ?? I["minimap.ariaLabel"];
  return v.jsx(vu, { position: g, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof m == "string" ? m : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof h == "number" ? h * F : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
  }, className: mt(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: v.jsxs("svg", { width: W, height: L, viewBox: `${ee} ${oe} ${J} ${Q}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": se, ref: R, onClick: ae, children: [ce && v.jsx("title", { id: se, children: ce }), v.jsx(ST, { onClick: ge, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: c, nodeComponent: u }), v.jsx("path", { className: "react-flow__minimap-mask", d: `M${ee - z},${oe - z}h${J + z * 2}v${Q + z * 2}h${-J - z * 2}z
        M${B.x},${B.y}h${B.width}v${B.height}h${-B.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
uk.displayName = "MiniMap";
const IT = x.memo(uk), TT = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, jT = {
  [es.Line]: "right",
  [es.Handle]: "bottom-right"
};
function AT({ nodeId: e, position: t, variant: r = es.Handle, className: i, style: s = void 0, children: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: h = !1, resizeDirection: g, autoScale: w = !0, shouldResize: k, onResizeStart: S, onResize: _, onResizeEnd: C }) {
  const M = Fb(), E = typeof e == "string" ? e : M, N = Qe(), D = x.useRef(null), R = r === es.Handle, j = Ve(x.useCallback(TT(R && w), [R, w]), it), O = x.useRef(null), B = t ?? jT[r];
  x.useEffect(() => {
    if (!(!D.current || !E))
      return O.current || (O.current = t5({
        domNode: D.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: X, transform: U, snapGrid: Y, snapToGrid: I, nodeOrigin: W, domNode: L } = N.getState();
          return {
            nodeLookup: X,
            transform: U,
            snapGrid: Y,
            snapToGrid: I,
            nodeOrigin: W,
            paneDomNode: L
          };
        },
        onChange: (X, U) => {
          const { triggerNodeChanges: Y, nodeLookup: I, parentLookup: W, nodeOrigin: L } = N.getState(), H = [], $ = { x: X.x, y: X.y }, F = I.get(E);
          if (F && F.expandParent && F.parentId) {
            const A = F.origin ?? L, T = X.width ?? F.measured.width ?? 0, z = X.height ?? F.measured.height ?? 0, ee = {
              id: F.id,
              parentId: F.parentId,
              rect: {
                width: T,
                height: z,
                ...sb({
                  x: X.x ?? F.position.x,
                  y: X.y ?? F.position.y
                }, { width: T, height: z }, F.parentId, I, A)
              }
            }, oe = Fh([ee], I, W, L);
            H.push(...oe), $.x = X.x ? Math.max(A[0] * T, X.x) : void 0, $.y = X.y ? Math.max(A[1] * z, X.y) : void 0;
          }
          if ($.x !== void 0 && $.y !== void 0) {
            const A = {
              id: E,
              type: "position",
              position: { ...$ }
            };
            H.push(A);
          }
          if (X.width !== void 0 && X.height !== void 0) {
            const T = {
              id: E,
              type: "dimensions",
              resizing: !0,
              setAttributes: g ? g === "horizontal" ? "width" : "height" : !0,
              dimensions: {
                width: X.width,
                height: X.height
              }
            };
            H.push(T);
          }
          for (const A of U) {
            const T = {
              ...A,
              type: "position"
            };
            H.push(T);
          }
          Y(H);
        },
        onEnd: ({ width: X, height: U }) => {
          const Y = {
            id: E,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: X,
              height: U
            }
          };
          N.getState().triggerNodeChanges([Y]);
        }
      })), O.current.update({
        controlPosition: B,
        boundaries: {
          minWidth: u,
          minHeight: p,
          maxWidth: f,
          maxHeight: m
        },
        keepAspectRatio: h,
        resizeDirection: g,
        onResizeStart: S,
        onResize: _,
        onResizeEnd: C,
        shouldResize: k
      }), () => {
        var X;
        (X = O.current) == null || X.destroy();
      };
  }, [
    B,
    u,
    p,
    f,
    m,
    h,
    S,
    _,
    C,
    k
  ]);
  const Z = B.split("-");
  return v.jsx("div", { className: mt(["react-flow__resize-control", "nodrag", ...Z, r, i]), ref: D, style: {
    ...s,
    scale: j,
    ...c && { [R ? "backgroundColor" : "borderColor"]: c }
  }, children: a });
}
x.memo(AT);
function dk(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = dk(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function fk() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = dk(e)) && (i && (i += " "), i += t);
  return i;
}
const DT = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, zT = (e, t) => ({
  classGroupId: e,
  validator: t
}), pk = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), Jc = "-", Nv = [], OT = "arbitrary..", LT = (e) => {
  const t = FT(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return $T(c);
      const u = c.split(Jc), p = u[0] === "" && u.length > 1 ? 1 : 0;
      return hk(u, p, t);
    },
    getConflictingClassGroupIds: (c, u) => {
      if (u) {
        const p = i[c], f = r[c];
        return p ? f ? DT(f, p) : p : f || Nv;
      }
      return r[c] || Nv;
    }
  };
}, hk = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const f = hk(e, t + 1, a);
    if (f) return f;
  }
  const c = r.validators;
  if (c === null)
    return;
  const u = t === 0 ? e.join(Jc) : e.slice(t).join(Jc), p = c.length;
  for (let f = 0; f < p; f++) {
    const m = c[f];
    if (m.validator(u))
      return m.classGroupId;
  }
}, $T = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? OT + i : void 0;
})(), FT = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return HT(r, t);
}, HT = (e, t) => {
  const r = pk();
  for (const i in e) {
    const s = e[i];
    Vh(s, r, i, t);
  }
  return r;
}, Vh = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const c = e[a];
    VT(c, t, r, i);
  }
}, VT = (e, t, r, i) => {
  if (typeof e == "string") {
    BT(e, t, r);
    return;
  }
  if (typeof e == "function") {
    WT(e, t, r, i);
    return;
  }
  UT(e, t, r, i);
}, BT = (e, t, r) => {
  const i = e === "" ? t : mk(t, e);
  i.classGroupId = r;
}, WT = (e, t, r, i) => {
  if (YT(e)) {
    Vh(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(zT(r, e));
}, UT = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let c = 0; c < a; c++) {
    const [u, p] = s[c];
    Vh(p, mk(t, u), r, i);
  }
}, mk = (e, t) => {
  let r = e;
  const i = t.split(Jc), s = i.length;
  for (let a = 0; a < s; a++) {
    const c = i[a];
    let u = r.nextPart.get(c);
    u || (u = pk(), r.nextPart.set(c, u)), r = u;
  }
  return r;
}, YT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, GT = (e) => {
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
}, ia = "!", Mv = ":", XT = [], Pv = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), KT = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let i = (s) => {
    const a = [];
    let c = 0, u = 0, p = 0, f;
    const m = s.length;
    for (let _ = 0; _ < m; _++) {
      const C = s[_];
      if (c === 0 && u === 0) {
        if (C === Mv) {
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
        for (; ++_ < m; ) {
          const M = s[_];
          if (M === "\\") _++;
          else if (M === C) break;
        }
    }
    const h = a.length === 0 ? s : s.slice(p);
    let g = h, w = !1;
    h.endsWith(ia) ? (g = h.slice(0, -1), w = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      h.startsWith(ia) && (g = h.slice(1), w = !0)
    );
    const k = w && h.startsWith(ia) ? ia.length : 0, S = f && f > p ? f - p - k : void 0;
    return Pv(a, w, g, S);
  };
  if (t) {
    const s = t + Mv, a = i;
    i = (c) => c.startsWith(s) ? a(c.slice(s.length)) : Pv(XT, !1, c, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, qT = (e) => {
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
}, QT = (e) => ({
  cache: GT(e.cacheSize),
  parseClassName: KT(e),
  sortModifiers: qT(e),
  postfixLookupClassGroupIds: ZT(e),
  ...LT(e)
}), ZT = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, JT = /\s+/, e3 = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: c
  } = t, u = [], p = e.trim().split(JT);
  let f = "";
  for (let m = p.length - 1; m >= 0; m -= 1) {
    const h = p[m], {
      isExternal: g,
      modifiers: w,
      hasImportantModifier: k,
      baseClassName: S,
      maybePostfixModifierPosition: _
    } = r(h);
    if (g) {
      f = h + (f.length > 0 ? " " + f : f);
      continue;
    }
    let C = !!_, M;
    if (C) {
      const j = S.substring(0, _);
      M = i(j);
      const O = M && c[M] ? i(S) : void 0;
      O && O !== M && (M = O, C = !1);
    } else
      M = i(S);
    if (!M) {
      if (!C) {
        f = h + (f.length > 0 ? " " + f : f);
        continue;
      }
      if (M = i(S), !M) {
        f = h + (f.length > 0 ? " " + f : f);
        continue;
      }
      C = !1;
    }
    const E = w.length === 0 ? "" : w.length === 1 ? w[0] : a(w).join(":"), N = k ? E + ia : E, D = N + M;
    if (u.indexOf(D) > -1)
      continue;
    u.push(D);
    const R = s(M, C);
    for (let j = 0; j < R.length; ++j) {
      const O = R[j];
      u.push(N + O);
    }
    f = h + (f.length > 0 ? " " + f : f);
  }
  return f;
}, t3 = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = gk(r)) && (s && (s += " "), s += i);
  return s;
}, gk = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = gk(e[i])) && (r && (r += " "), r += t);
  return r;
}, n3 = (e, ...t) => {
  let r, i, s, a;
  const c = (p) => {
    const f = t.reduce((m, h) => h(m), e());
    return r = QT(f), i = r.cache.get, s = r.cache.set, a = u, u(p);
  }, u = (p) => {
    const f = i(p);
    if (f)
      return f;
    const m = e3(p, r);
    return s(p, m), m;
  };
  return a = c, (...p) => a(t3(...p));
}, r3 = [], xt = (e) => {
  const t = (r) => r[e] || r3;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, yk = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, vk = /^\((?:(\w[\w-]*):)?(.+)\)$/i, o3 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, i3 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, s3 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, xk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, a3 = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, l3 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, c3 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Xr = (e) => o3.test(e), Oe = (e) => !!e && !Number.isNaN(Number(e)), Fn = (e) => !!e && Number.isInteger(Number(e)), ap = (e) => e.endsWith("%") && Oe(e.slice(0, -1)), lr = (e) => i3.test(e), wk = () => !0, u3 = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  s3.test(e) && !xk.test(e)
), d3 = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  a3.test(e) && !xk.test(e)
), Bh = () => !1, f3 = (e) => l3.test(e), p3 = (e) => c3.test(e), h3 = (e) => !be(e) && !_e(e), m3 = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), g3 = (e) => kr(e, _k, Bh), be = (e) => yk.test(e), Po = (e) => kr(e, Sk, u3), y3 = (e) => kr(e, Ck, d3), v3 = (e) => kr(e, M3, Oe), x3 = (e) => kr(e, Nk, wk), w3 = (e) => kr(e, Ek, Bh), b3 = (e) => kr(e, bk, Bh), k3 = (e) => kr(e, kk, p3), yc = (e) => kr(e, Mk, f3), _e = (e) => vk.test(e), Ii = (e) => oo(e, Sk), _3 = (e) => oo(e, Ck, !0), S3 = (e) => oo(e, Ek), Rv = (e) => oo(e, bk), C3 = (e) => oo(e, _k), E3 = (e) => oo(e, kk), vc = (e) => oo(e, Mk, !0), N3 = (e) => oo(e, Nk, !0), kr = (e, t, r) => {
  const i = yk.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, oo = (e, t, r = !1) => {
  const i = vk.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, bk = (e) => e === "position" || e === "percentage", kk = (e) => e === "image" || e === "url", _k = (e) => e === "length" || e === "size" || e === "bg-size", Sk = (e) => e === "length", Ck = (e) => e !== "color", M3 = (e) => e === "number", Ek = (e) => e === "family-name", Nk = (e) => e === "number" || e === "weight", Mk = (e) => e === "shadow", P3 = () => {
  const e = xt("color"), t = xt("font"), r = xt("text"), i = xt("font-weight"), s = xt("tracking"), a = xt("leading"), c = xt("breakpoint"), u = xt("container"), p = xt("spacing"), f = xt("radius"), m = xt("shadow"), h = xt("inset-shadow"), g = xt("text-shadow"), w = xt("drop-shadow"), k = xt("blur"), S = xt("perspective"), _ = xt("aspect"), C = xt("ease"), M = xt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], N = () => [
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
  ], D = () => [...N(), _e, be], R = () => ["auto", "hidden", "clip", "visible", "scroll"], j = () => ["auto", "contain", "none"], O = () => [_e, be, p], B = () => [Xr, "full", "auto", ...O()], Z = () => [Fn, "none", "subgrid", _e, be], X = () => ["auto", {
    span: ["full", Fn, _e, be]
  }, Fn, _e, be], U = () => [Fn, "auto", _e, be], Y = () => ["auto", "min", "max", "fr", _e, be], I = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], W = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], L = () => ["auto", ...O()], H = () => [Xr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...O()], $ = () => [u, Xr, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...O()], F = () => [Xr, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...O()], A = () => [e, _e, be], T = () => [...N(), Rv, b3, {
    position: [_e, be]
  }], z = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], ee = () => ["auto", "cover", "contain", C3, g3, {
    size: [_e, be]
  }], oe = () => [ap, Ii, Po], J = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    f,
    _e,
    be
  ], Q = () => ["", Oe, Ii, Po], se = () => ["solid", "dashed", "dotted", "double"], q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], re = () => [Oe, ap, _3, y3], ae = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    k,
    _e,
    be
  ], me = () => ["none", Oe, _e, be], ge = () => ["none", Oe, _e, be], ce = () => [Oe, _e, be], fe = () => [Xr, "full", ...O()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [lr],
      breakpoint: [lr],
      color: [wk],
      container: [lr],
      "drop-shadow": [lr],
      ease: ["in", "out", "in-out"],
      font: [h3],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [lr],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [lr],
      shadow: [lr],
      spacing: ["px", Oe],
      text: [lr],
      "text-shadow": [lr],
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
        aspect: ["auto", "square", Xr, be, _e, _]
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
      "container-named": [m3],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Oe, "auto", be, _e, u]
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
        overscroll: j()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": j()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": j()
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
        z: [Fn, "auto", _e, be]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Xr, "full", "auto", u, ...O()]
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
        flex: [Oe, Xr, "auto", "initial", "none", _e, be]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Oe, _e, be]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Oe, _e, be]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Fn, "first", "last", "none", _e, be]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": Z()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: X()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": U()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": U()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": Z()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: X()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": U()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": U()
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
        gap: O()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": O()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": O()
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
        p: O()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: O()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: O()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: O()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: O()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: O()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: O()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: O()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: O()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: O()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: O()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: L()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: L()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: L()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: L()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: L()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: L()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: L()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: L()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: L()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: L()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: L()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": O()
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
        "space-y": O()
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
        inline: ["auto", ...$()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...$()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...$()]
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
        text: ["base", r, Ii, Po]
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
        font: [i, N3, x3]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", ap, be]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [S3, w3, t]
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
        "line-clamp": [Oe, "none", _e, be]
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
          ...O()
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
        placeholder: A()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: A()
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
        decoration: [Oe, "from-font", "auto", Ii, Rv, Po]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: A()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [Oe, "auto", _e, be]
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
        indent: O()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [Fn, _e, be]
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
        bg: z()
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
          }, Fn, _e, be],
          radial: ["", _e, be],
          conic: ["", Fn, _e, be]
        }, E3, k3]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: A()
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
        from: A()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: A()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: A()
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
        border: Q()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": Q()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": Q()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": Q()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": Q()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": Q()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": Q()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": Q()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": Q()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": Q()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": Q()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": Q()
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
        "divide-y": Q()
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
        border: A()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": A()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": A()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": A()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": A()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": A()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": A()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": A()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": A()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": A()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": A()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: A()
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
        "outline-offset": [Oe, _e, be]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Oe, Ii, Po]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: A()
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
          vc,
          yc
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: A()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", h, vc, yc]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": A()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: Q()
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
        ring: A()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Oe, Po]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": A()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": Q()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": A()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", g, vc, yc]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": A()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [Oe, _e, be]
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
        "mask-linear-from": re()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": re()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": A()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": A()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": re()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": re()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": A()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": A()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": re()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": re()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": A()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": A()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": re()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": re()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": A()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": A()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": re()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": re()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": A()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": A()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": re()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": re()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": A()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": A()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": re()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": re()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": A()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": A()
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
        "mask-radial-from": A()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": A()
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
        "mask-conic": [Oe]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": re()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": re()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": A()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": A()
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
        mask: z()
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
        brightness: [Oe, _e, be]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Oe, _e, be]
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
          w,
          vc,
          yc
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": A()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", Oe, _e, be]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Oe, _e, be]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Oe, _e, be]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Oe, _e, be]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Oe, _e, be]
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
        "backdrop-brightness": [Oe, _e, be]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Oe, _e, be]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Oe, _e, be]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Oe, _e, be]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Oe, _e, be]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Oe, _e, be]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Oe, _e, be]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Oe, _e, be]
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
        "border-spacing": O()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": O()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": O()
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
        duration: [Oe, "initial", _e, be]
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
        delay: [Oe, _e, be]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", M, _e, be]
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
        perspective: [S, _e, be]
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
        rotate: me()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": me()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": me()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": me()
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
        zoom: [Fn, _e, be]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: A()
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
        caret: A()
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
        "scrollbar-thumb": A()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": A()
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
        "scroll-m": O()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": O()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": O()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": O()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": O()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": O()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": O()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": O()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": O()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": O()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": O()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": O()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": O()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": O()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": O()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": O()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": O()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": O()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": O()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": O()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": O()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": O()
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
        fill: ["none", ...A()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [Oe, Ii, Po, v3]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...A()]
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
}, R3 = /* @__PURE__ */ n3(P3), Ue = (...e) => R3(fk(e)), pr = () => Math.random().toString(36).slice(2, 10);
let Wh = null;
const Wp = /* @__PURE__ */ new Set();
function I3(e) {
  Wh = e, Wp.forEach((t) => t());
}
const T3 = (e) => (Wp.add(e), () => void Wp.delete(e));
function In(e) {
  return x.useSyncExternalStore(T3, () => e(Wh));
}
const Di = (e) => Wh.callWS(e), zi = (e) => (e == null ? void 0 : e.message) ?? String(e), Vo = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: su },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: yh },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: $c },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: Fc },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: xw },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: Np },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: ca }
}, Pk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, Uh = {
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
function wa(e) {
  return e == null ? "indisponible" : typeof e == "boolean" ? e ? "vrai" : "faux" : typeof e == "number" ? String(Math.round(e * 1e4) / 1e4) : Array.isArray(e) ? `[${e.map(wa).join(", ")}]` : String(e);
}
function Rk(e, t) {
  const r = Number(e), i = e.trim() && Number.isFinite(r) ? String(Math.round(r * 100) / 100) : e;
  return t ? `${i} ${t}` : i;
}
function j3(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
var A3 = Object.defineProperty, os = (e, t) => A3(e, "name", { value: t, configurable: !0 }), Ik = !!(typeof window < "u" && window.document && window.document.createElement);
function Me(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ os(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
os(Me, "composeEventHandlers");
function D3(e) {
  var t;
  if (!Ik)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
os(D3, "getOwnerWindow");
function Up(e) {
  if (!Ik)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
os(Up, "getOwnerDocument");
function Tk(e, t = !1) {
  const { activeElement: r } = Up(e);
  if (!(r != null && r.nodeName))
    return null;
  if (jk(r) && r.contentDocument)
    return Tk(r.contentDocument.body, t);
  if (t) {
    const i = r.getAttribute("aria-activedescendant");
    if (i) {
      const s = Up(r).getElementById(i);
      if (s)
        return s;
    }
  }
  return r;
}
os(Tk, "getActiveElement");
function jk(e) {
  return e.tagName === "IFRAME";
}
os(jk, "isFrame");
var z3 = Object.defineProperty, Yh = (e, t) => z3(e, "name", { value: t, configurable: !0 });
function Yp(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Yh(Yp, "setRef");
function Bo(...e) {
  return (t) => {
    let r = !1;
    const i = e.map((s) => {
      const a = Yp(s, t);
      return !r && typeof a == "function" && (r = !0), a;
    });
    if (r)
      return () => {
        for (let s = 0; s < i.length; s++) {
          const a = i[s];
          typeof a == "function" ? a() : Yp(e[s], null);
        }
      };
  };
}
Yh(Bo, "composeRefs");
function Fe(...e) {
  return x.useCallback(Bo(...e), e);
}
Yh(Fe, "useComposedRefs");
var O3 = Object.defineProperty, mn = (e, t) => O3(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function L3(e, t) {
  const r = x.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ mn((a) => {
    const { children: c, ...u } = a, p = x.useMemo(() => u, Object.values(u));
    return /* @__PURE__ */ v.jsx(r.Provider, { value: p, children: c });
  }, "Provider");
  i.displayName = e + "Provider";
  function s(a, c = {}) {
    const { optional: u = !1 } = c, p = x.useContext(r);
    if (p) return p;
    if (t !== void 0) return t;
    if (!u)
      throw new Error(`\`${a}\` must be used within \`${e}\``);
  }
  return mn(s, "useContext"), [i, s];
}
mn(L3, "createContext");
// @__NO_SIDE_EFFECTS__
function yn(e, t = []) {
  let r = [];
  function i(a, c) {
    const u = x.createContext(c);
    u.displayName = a + "Context";
    const p = r.length;
    r = [...r, c];
    const f = /* @__PURE__ */ mn((h) => {
      var C;
      const { scope: g, children: w, ...k } = h, S = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[p]) || u, _ = x.useMemo(() => k, Object.values(k));
      return /* @__PURE__ */ v.jsx(S.Provider, { value: _, children: w });
    }, "Provider");
    f.displayName = a + "Provider";
    function m(h, g, w = {}) {
      var C;
      const { optional: k = !1 } = w, S = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[p]) || u, _ = x.useContext(S);
      if (_) return _;
      if (c !== void 0) return c;
      if (!k)
        throw new Error(`\`${h}\` must be used within \`${a}\``);
    }
    return mn(m, "useContext"), [f, m];
  }
  mn(i, "createContext");
  const s = /* @__PURE__ */ mn(() => {
    const a = r.map((c) => x.createContext(c));
    return /* @__PURE__ */ mn(function(u) {
      const p = (u == null ? void 0 : u[e]) || a;
      return x.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: p } }),
        [u, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = e, [i, Ak(s, ...t)];
}
mn(yn, "createContextScope");
function Ak(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = /* @__PURE__ */ mn(() => {
    const i = e.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ mn(function(a) {
      const c = i.reduce((u, { useScope: p, scopeName: f }) => {
        const h = p(a)[`__scope${f}`];
        return { ...u, ...h };
      }, {});
      return x.useMemo(() => ({ [`__scope${t.scopeName}`]: c }), [c]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = t.scopeName, r;
}
mn(Ak, "composeContextScopes");
var dt = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {
}, $3 = Object.defineProperty, F3 = (e, t) => $3(e, "name", { value: t, configurable: !0 }), H3 = Xo[" useId ".trim().toString()] || (() => {
}), V3 = 0;
function kt(e) {
  const [t, r] = x.useState(H3());
  return dt(() => {
    e || r((i) => i ?? String(V3++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
F3(kt, "useId");
var B3 = Object.defineProperty, W3 = (e, t) => B3(e, "name", { value: t, configurable: !0 }), Iv = Xo[" useEffectEvent ".trim().toString()], Tv = Xo[" useInsertionEffect ".trim().toString()];
function Dk(e) {
  if (typeof Iv == "function")
    return Iv(e);
  const t = x.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Tv == "function" ? Tv(() => {
    t.current = e;
  }) : dt(() => {
    t.current = e;
  }), x.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
W3(Dk, "useEffectEvent");
var U3 = Object.defineProperty, Da = (e, t) => U3(e, "name", { value: t, configurable: !0 }), Y3 = Xo[" useInsertionEffect ".trim().toString()] || dt;
function vr({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ Da(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, c] = zk({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, p = u ? e : s, f = x.useCallback(
    (m) => {
      var h;
      if (u) {
        const g = Ok(m) ? m(e) : m;
        g !== e && ((h = c.current) == null || h.call(c, g));
      } else
        a(m);
    },
    [u, e, a, c]
  );
  return [p, f];
}
Da(vr, "useControllableState");
function zk({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = x.useState(e), s = x.useRef(r), a = x.useRef(t);
  return Y3(() => {
    a.current = t;
  }, [t]), x.useEffect(() => {
    var c;
    s.current !== r && ((c = a.current) == null || c.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
Da(zk, "useUncontrolledState");
function Ok(e) {
  return typeof e == "function";
}
Da(Ok, "isFunction");
var jv = Symbol("RADIX:SYNC_STATE");
function G3(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: c, caller: u } = t, p = s !== void 0, f = Dk(c), m = [{ ...r, state: a }];
  i && m.push(i);
  const [h, g] = x.useReducer(
    (_, C) => {
      if (C.type === jv)
        return { ..._, state: C.state };
      const M = e(_, C);
      return p && !Object.is(M.state, _.state) && f(M.state), M;
    },
    ...m
  ), w = h.state, k = x.useRef(w);
  x.useEffect(() => {
    k.current !== w && (k.current = w, p || f(w));
  }, [w, k, p]);
  const S = x.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return x.useEffect(() => {
    p && !Object.is(s, h.state) && g({ type: jv, state: s });
  }, [s, h.state, p]), [S, g];
}
Da(G3, "useControllableStateReducer");
var X3 = Object.defineProperty, an = (e, t) => X3(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Tn(e) {
  const t = x.forwardRef((r, i) => {
    let { children: s, ...a } = r, c = null, u = !1;
    const p = [];
    s = Wk(s), x.Children.forEach(s, (g) => {
      var w;
      if (Vk(g)) {
        u = !0;
        const k = g;
        let S = "child" in k.props ? k.props.child : k.props.children;
        for (; Gh(S) && typeof eu == "function"; )
          S = eu(S._payload);
        c = q3(k, S), p.push((w = c == null ? void 0 : c.props) == null ? void 0 : w.children);
      } else
        p.push(g);
    }), c ? c = x.cloneElement(c, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && x.Children.count(s) === 1 && x.isValidElement(s) && (c = s)
    );
    const f = c ? Hk(c) : void 0, m = Fe(i, f);
    if (!c) {
      if (s || s === 0)
        throw new Error(
          u ? J3(e) : Z3(e)
        );
      return s;
    }
    const h = Fk(a, c.props ?? {});
    return c.type !== x.Fragment && (h.ref = i ? m : f), x.cloneElement(c, h);
  });
  return t.displayName = `${e}.Slot`, t;
}
an(Tn, "createSlot");
var K3 = /* @__PURE__ */ Tn("Slot"), Lk = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function $k(e) {
  const t = /* @__PURE__ */ an((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = Lk, t;
}
an($k, "createSlottable");
var q3 = /* @__PURE__ */ an((e, t) => "child" in e.props ? x.isValidElement(t) ? x.cloneElement(t, void 0, e.props.children(t.props.children)) : null : x.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function Fk(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const p = a(...u);
      return s(...u), p;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = Uk(a, s));
  }
  return { ...e, ...r };
}
an(Fk, "mergeProps");
function Hk(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
an(Hk, "getElementRef");
function Vk(e) {
  return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Lk;
}
an(Vk, "isSlottable");
var Q3 = Symbol.for("react.lazy");
function Gh(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === Q3 && "_payload" in e && Bk(e._payload);
}
an(Gh, "isLazyComponent");
function Bk(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
an(Bk, "isPromiseLike");
function Wk(e) {
  let t = e;
  for (; Gh(t) && typeof eu == "function"; )
    t = eu(t._payload);
  return t;
}
an(Wk, "useUnwrappedLazy");
function Uk(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
an(Uk, "concatAriaDescribedby");
var Z3 = /* @__PURE__ */ an((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), J3 = /* @__PURE__ */ an((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), eu = Xo[" use ".trim().toString()], ej = Object.defineProperty, tj = (e, t) => ej(e, "name", { value: t, configurable: !0 }), nj = [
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
], He = nj.reduce((e, t) => {
  const r = /* @__PURE__ */ Tn(`Primitive.${t}`), i = x.forwardRef((s, a) => {
    const { asChild: c, ...u } = s, p = c ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ v.jsx(p, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function Xh(e, t) {
  e && Aa.flushSync(() => e.dispatchEvent(t));
}
tj(Xh, "dispatchDiscreteCustomEvent");
var rj = Object.defineProperty, oj = (e, t) => rj(e, "name", { value: t, configurable: !0 }), Av = Xo[" useInsertionEffect ".trim().toString()];
function gn(e) {
  const t = x.useRef(e);
  return typeof Av == "function" ? Av(() => {
    t.current = e;
  }) : dt(() => {
    t.current = e;
  }), x.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
oj(gn, "useCallbackRef");
var ij = Object.defineProperty, Et = (e, t) => ij(e, "name", { value: t, configurable: !0 }), Gp = "dismissableLayer.update", sj = "dismissableLayer.pointerDownOutside", aj = "dismissableLayer.focusOutside", Dv, Yk = x.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), za = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Et(function(t, r) {
    const {
      disableOutsidePointerEvents: i = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: c,
      onFocusOutside: u,
      onInteractOutside: p,
      onDismiss: f,
      ...m
    } = t, h = x.useContext(Yk), [g, w] = x.useState(null), k = (g == null ? void 0 : g.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, S] = x.useState({}), _ = Fe(r, w), C = Array.from(h.layers), [M] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = M ? C.indexOf(M) : -1, N = g ? C.indexOf(g) : -1, D = h.layersWithOutsidePointerEventsDisabled.size > 0, R = N >= E, j = x.useRef(!1), O = Xk(
      (U) => {
        c == null || c(U), p == null || p(U), U.defaultPrevented || f == null || f();
      },
      {
        ownerDocument: k,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: j,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: x.useCallback(
          (U) => {
            if (!(U instanceof Node))
              return !1;
            const Y = [...h.branches].some(
              (I) => I.contains(U)
            );
            return R && !Y;
          },
          [h.branches, R]
        )
      }
    ), B = Kk((U) => {
      if (s && j.current)
        return;
      const Y = U.target;
      [...h.branches].some((W) => W.contains(Y)) || (u == null || u(U), p == null || p(U), U.defaultPrevented || f == null || f());
    }, k), Z = g ? N === C.length - 1 : !1, X = gn((U) => {
      U.key === "Escape" && (a == null || a(U), !U.defaultPrevented && f && (U.preventDefault(), f()));
    });
    return x.useEffect(() => {
      if (Z)
        return k.addEventListener("keydown", X, { capture: !0 }), () => k.removeEventListener("keydown", X, { capture: !0 });
    }, [k, Z, X]), x.useEffect(() => {
      if (g)
        return i && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (Dv = k.body.style.pointerEvents, k.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(g)), h.layers.add(g), Xp(), () => {
          i && (h.layersWithOutsidePointerEventsDisabled.delete(g), h.layersWithOutsidePointerEventsDisabled.size === 0 && (k.body.style.pointerEvents = Dv));
        };
    }, [g, k, i, h]), x.useEffect(() => () => {
      g && (h.layers.delete(g), h.layersWithOutsidePointerEventsDisabled.delete(g), Xp());
    }, [g, h]), x.useEffect(() => {
      const U = /* @__PURE__ */ Et(() => S({}), "handleUpdate");
      return document.addEventListener(Gp, U), () => document.removeEventListener(Gp, U);
    }, []), /* @__PURE__ */ v.jsx(
      He.div,
      {
        ...m,
        ref: _,
        style: {
          pointerEvents: D ? R ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: Me(t.onFocusCapture, B.onFocusCapture),
        onBlurCapture: Me(t.onBlurCapture, B.onBlurCapture),
        onPointerDownCapture: Me(
          t.onPointerDownCapture,
          O.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function Gk() {
  const e = x.useContext(Yk), [t, r] = x.useState(null);
  return x.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Et(Gk, "useDismissableLayerSurface");
var lj = /* @__PURE__ */ Et(() => !0, "IS_TRUE");
function Xk(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: c = lj
  } = t, u = gn(e), p = x.useRef(!1), f = x.useRef(!1), m = x.useRef(/* @__PURE__ */ new Map()), h = x.useRef(() => {
  });
  return x.useEffect(() => {
    function g() {
      f.current = !1, s.current = !1, m.current.clear();
    }
    Et(g, "resetOutsideInteraction");
    function w() {
      return Array.from(m.current.values()).some(Boolean);
    }
    Et(w, "isOutsideInteractionIntercepted");
    function k(E) {
      if (!f.current)
        return;
      const N = E.target;
      N instanceof Node && [...a].some((R) => R.contains(N)) || m.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        f.current && h.current();
      }, 0);
    }
    Et(k, "handleInteractionCapture");
    function S(E) {
      f.current && m.current.set(E.type, !1);
    }
    Et(S, "handleInteractionBubble");
    const _ = /* @__PURE__ */ Et((E) => {
      if (E.target && !p.current) {
        let N = function() {
          r.removeEventListener("click", h.current);
          const R = w();
          g(), R || Kh(
            sj,
            u,
            D,
            { discrete: !0 }
          );
        };
        if (Et(N, "handleAndDispatchPointerDownOutsideEvent"), !c(E.target)) {
          r.removeEventListener("click", h.current), g(), p.current = !1;
          return;
        }
        const D = { originalEvent: E };
        f.current = !0, s.current = i && E.button === 0, m.current.clear(), !i || E.button !== 0 ? N() : (r.removeEventListener("click", h.current), h.current = N, r.addEventListener("click", h.current, { once: !0 }));
      } else
        r.removeEventListener("click", h.current), g();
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
      r.addEventListener(E, k, !0), r.addEventListener(E, S);
    const M = window.setTimeout(() => {
      r.addEventListener("pointerdown", _);
    }, 0);
    return () => {
      window.clearTimeout(M), r.removeEventListener("pointerdown", _), r.removeEventListener("click", h.current);
      for (const E of C)
        r.removeEventListener(E, k, !0), r.removeEventListener(E, S);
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
    onPointerDownCapture: /* @__PURE__ */ Et(() => p.current = !0, "onPointerDownCapture")
  };
}
Et(Xk, "usePointerDownOutside");
function Kk(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = gn(e), i = x.useRef(!1);
  return x.useEffect(() => {
    const s = /* @__PURE__ */ Et((a) => {
      a.target && !i.current && Kh(aj, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Et(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Et(() => i.current = !1, "onBlurCapture")
  };
}
Et(Kk, "useFocusOutside");
function Xp() {
  const e = new CustomEvent(Gp);
  document.dispatchEvent(e);
}
Et(Xp, "dispatchUpdate");
function Kh(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? Xh(s, a) : s.dispatchEvent(a);
}
Et(Kh, "handleAndDispatchCustomEvent");
var cj = Object.defineProperty, ht = (e, t) => cj(e, "name", { value: t, configurable: !0 }), lp = "focusScope.autoFocusOnMount", cp = "focusScope.autoFocusOnUnmount", zv = { bubbles: !1, cancelable: !0 }, bu = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ht(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: c,
      onUnmountAutoFocus: u,
      ...p
    } = t, [f, m] = x.useState(null), h = gn(c), g = gn(u), w = x.useRef(null), k = Fe(r, m), S = x.useRef(a);
    x.useEffect(() => {
      S.current = a;
    });
    const _ = x.useCallback(
      (E) => {
        var N;
        return E ? f != null && f.contains(E) ? !0 : !!((N = S.current) != null && N.some((D) => D.contains(E))) : !1;
      },
      [f]
    ), C = x.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    x.useEffect(() => {
      if (s) {
        let E = function(j) {
          if (C.paused || !f) return;
          const O = j.target;
          _(O) ? w.current = O : cr(w.current, { select: !0 });
        }, N = function(j) {
          if (C.paused || !f) return;
          const O = j.relatedTarget;
          O !== null && (_(O) || cr(w.current, { select: !0 }));
        }, D = function(j) {
          if (document.activeElement === document.body)
            for (const B of j)
              B.removedNodes.length > 0 && cr(f);
        };
        ht(E, "handleFocusIn"), ht(N, "handleFocusOut"), ht(D, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", N);
        const R = new MutationObserver(D);
        return f && R.observe(f, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", N), R.disconnect();
        };
      }
    }, [s, f, C.paused, _]), x.useEffect(() => {
      if (f) {
        Ov.add(C);
        const E = document.activeElement;
        if (!f.contains(E)) {
          const D = new CustomEvent(lp, zv);
          f.addEventListener(lp, h), f.dispatchEvent(D), D.defaultPrevented || (Qk(n2(qh(f)), { select: !0 }), document.activeElement === E && cr(f));
        }
        return () => {
          f.removeEventListener(lp, h);
          const D = f.ownerDocument, R = CustomEvent;
          setTimeout(() => {
            const j = new R(cp, zv);
            f.addEventListener(cp, g), f.dispatchEvent(j), j.defaultPrevented || cr(E ?? D.body, { select: !0 }), f.removeEventListener(cp, g), Ov.remove(C);
          }, 0);
        };
      }
    }, [f, h, g, C]);
    const M = x.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const N = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, D = document.activeElement;
        if (N && D) {
          const R = E.currentTarget, [j, O] = Zk(R);
          j && O ? !E.shiftKey && D === O ? (E.preventDefault(), i && cr(j, { select: !0 })) : E.shiftKey && D === j && (E.preventDefault(), i && cr(O, { select: !0 })) : D === R && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ v.jsx(He.div, { tabIndex: -1, ...p, ref: k, onKeyDown: M });
  }, "FocusScope")
), qk = x.createContext(null);
function ku({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ v.jsx(qk.Provider, { value: e, children: t }) : t;
}
ht(ku, "FocusScopeBranchProvider");
function _u() {
  const [e, t] = x.useState([]), r = x.useMemo(
    () => ({
      add: /* @__PURE__ */ ht((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ ht((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
ht(_u, "useFocusScopeBranchRegistry");
function Su(e) {
  const t = x.useContext(qk);
  x.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
ht(Su, "useFocusScopeBranch");
function Qk(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if (cr(i, { select: t }), document.activeElement !== r) return;
}
ht(Qk, "focusFirst");
function Zk(e) {
  const t = qh(e), r = Kp(t, e), i = Kp(t.reverse(), e);
  return [r, i];
}
ht(Zk, "getTabbableEdges");
function qh(e) {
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
ht(qh, "getTabbableCandidates");
function Kp(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : Jk(i, { upTo: t })))
      return i;
}
ht(Kp, "findVisible");
function Jk(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
ht(Jk, "isHidden");
function e2(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
ht(e2, "isSelectableInput");
function cr(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && e2(e) && t && e.select();
  }
}
ht(cr, "focus");
var Ov = t2();
function t2() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = qp(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = qp(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
ht(t2, "createFocusScopesStack");
function qp(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
ht(qp, "arrayRemove");
function n2(e) {
  return e.filter((t) => t.tagName !== "A");
}
ht(n2, "removeLinks");
var uj = Object.defineProperty, dj = (e, t) => uj(e, "name", { value: t, configurable: !0 }), Oa = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ dj(function(t, r) {
    var p;
    const { container: i, ...s } = t, [a, c] = x.useState(!1);
    dt(() => c(!0), []);
    const u = i || a && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return u ? Aa.createPortal(/* @__PURE__ */ v.jsx(He.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), fj = Object.defineProperty, xr = (e, t) => fj(e, "name", { value: t, configurable: !0 });
function r2(e, t) {
  return x.useReducer((r, i) => t[r][i] ?? r, e);
}
xr(r2, "useStateMachine");
var qn = /* @__PURE__ */ xr((e) => {
  const { present: t, children: r } = e, i = o2(t), s = typeof r == "function" ? r({ present: i.isPresent }) : x.Children.only(r), a = i2(i.ref, s2(s));
  return typeof r == "function" || i.isPresent ? x.cloneElement(s, { ref: a }) : null;
}, "Presence");
function o2(e) {
  const [t, r] = x.useState(), i = x.useRef(null), s = x.useRef(e), a = x.useRef("none"), c = x.useRef(void 0), u = e ? "mounted" : "unmounted", [p, f] = r2(u, {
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
  return x.useEffect(() => {
    p === "mounted" ? (a.current = c.current ?? Oi(i.current), c.current = void 0) : a.current = "none";
  }, [p]), dt(() => {
    const m = i.current, h = s.current;
    if (h !== e) {
      const w = a.current, k = Oi(m);
      e ? (c.current = k, f("MOUNT")) : k === "none" || (m == null ? void 0 : m.display) === "none" ? f("UNMOUNT") : f(h && w !== k ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, f]), dt(() => {
    if (t) {
      let m;
      const h = t.ownerDocument.defaultView ?? window, g = /* @__PURE__ */ xr((k) => {
        const _ = Oi(i.current).includes(CSS.escape(k.animationName));
        if (k.target === t && _ && (f("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", m = h.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), w = /* @__PURE__ */ xr((k) => {
        k.target === t && (a.current = Oi(i.current));
      }, "handleAnimationStart");
      return t.addEventListener("animationstart", w), t.addEventListener("animationcancel", g), t.addEventListener("animationend", g), () => {
        h.clearTimeout(m), t.removeEventListener("animationstart", w), t.removeEventListener("animationcancel", g), t.removeEventListener("animationend", g);
      };
    } else
      f("ANIMATION_END");
  }, [t, f]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: x.useCallback((m) => {
      if (m) {
        const h = getComputedStyle(m);
        i.current = h, c.current = Oi(h);
      } else
        i.current = null;
      r(m);
    }, [])
  };
}
xr(o2, "usePresence");
function Qp(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
xr(Qp, "setRef");
function i2(...e) {
  const t = x.useRef(e);
  return t.current = e, x.useCallback((r) => {
    const i = t.current;
    let s = !1;
    const a = i.map((c) => {
      const u = Qp(c, r);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let c = 0; c < a.length; c++) {
          const u = a[c];
          typeof u == "function" ? u() : Qp(i[c], null);
        }
      };
  }, []);
}
xr(i2, "useStableComposedRefs");
function Oi(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
xr(Oi, "getAnimationName");
function s2(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
xr(s2, "getElementRef");
var pj = Object.defineProperty, Qh = (e, t) => pj(e, "name", { value: t, configurable: !0 }), xc = 0, Hn = null;
function hj(e) {
  return is(), e.children;
}
Qh(hj, "FocusGuards");
function is() {
  x.useEffect(() => {
    Hn || (Hn = { start: Zp(), end: Zp() });
    const { start: e, end: t } = Hn;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), xc++, () => {
      xc === 1 && (Hn == null || Hn.start.remove(), Hn == null || Hn.end.remove(), Hn = null), xc = Math.max(0, xc - 1);
    };
  }, []);
}
Qh(is, "useFocusGuards");
function Zp() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
Qh(Zp, "createFocusGuard");
var Bn = function() {
  return Bn = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Bn.apply(this, arguments);
};
function a2(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function mj(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var Ac = "right-scroll-bar-position", Dc = "width-before-scroll-bar", gj = "with-scroll-bars-hidden", yj = "--removed-body-scroll-bar-size";
function up(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function vj(e, t) {
  var r = x.useState(function() {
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
var xj = typeof window < "u" ? x.useLayoutEffect : x.useEffect, Lv = /* @__PURE__ */ new WeakMap();
function wj(e, t) {
  var r = vj(null, function(i) {
    return e.forEach(function(s) {
      return up(s, i);
    });
  });
  return xj(function() {
    var i = Lv.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), c = r.current;
      s.forEach(function(u) {
        a.has(u) || up(u, null);
      }), a.forEach(function(u) {
        s.has(u) || up(u, c);
      });
    }
    Lv.set(r, e);
  }, [e]), r;
}
function bj(e) {
  return e;
}
function kj(e, t) {
  t === void 0 && (t = bj);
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
        var m = c;
        c = [], m.forEach(a);
      }, f = function() {
        return Promise.resolve().then(p);
      };
      f(), r = {
        push: function(m) {
          c.push(m), f();
        },
        filter: function(m) {
          return c = c.filter(m), r;
        }
      };
    }
  };
  return s;
}
function _j(e) {
  e === void 0 && (e = {});
  var t = kj(null);
  return t.options = Bn({ async: !0, ssr: !1 }, e), t;
}
var l2 = function(e) {
  var t = e.sideCar, r = a2(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return x.createElement(i, Bn({}, r));
};
l2.isSideCarExport = !0;
function Sj(e, t) {
  return e.useMedium(t), l2;
}
var c2 = _j(), dp = function() {
}, Cu = x.forwardRef(function(e, t) {
  var r = x.useRef(null), i = x.useState({
    onScrollCapture: dp,
    onWheelCapture: dp,
    onTouchMoveCapture: dp
  }), s = i[0], a = i[1], c = e.forwardProps, u = e.children, p = e.className, f = e.removeScrollBar, m = e.enabled, h = e.shards, g = e.sideCar, w = e.noRelative, k = e.noIsolation, S = e.inert, _ = e.allowPinchZoom, C = e.as, M = C === void 0 ? "div" : C, E = e.gapMode, N = a2(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), D = g, R = wj([r, t]), j = Bn(Bn({}, N), s);
  return x.createElement(
    x.Fragment,
    null,
    m && x.createElement(D, { sideCar: c2, removeScrollBar: f, shards: h, noRelative: w, noIsolation: k, inert: S, setCallbacks: a, allowPinchZoom: !!_, lockRef: r, gapMode: E }),
    c ? x.cloneElement(x.Children.only(u), Bn(Bn({}, j), { ref: R })) : x.createElement(M, Bn({}, j, { className: p, ref: R }), u)
  );
});
Cu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Cu.classNames = {
  fullWidth: Dc,
  zeroRight: Ac
};
var Cj = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Ej() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Cj();
  return t && e.setAttribute("nonce", t), e;
}
function Nj(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Mj(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Pj = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = Ej()) && (Nj(t, r), Mj(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Rj = function() {
  var e = Pj();
  return function(t, r) {
    x.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, u2 = function() {
  var e = Rj(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, Ij = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, fp = function(e) {
  return parseInt(e || "", 10) || 0;
}, Tj = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [fp(r), fp(i), fp(s)];
}, jj = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Ij;
  var t = Tj(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, Aj = u2(), Ui = "data-scroll-locked", Dj = function(e, t, r, i) {
  var s = e.left, a = e.top, c = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(gj, ` {
   overflow: hidden `).concat(i, `;
   padding-right: `).concat(u, "px ").concat(i, `;
  }
  body[`).concat(Ui, `] {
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
  
  .`).concat(Ac, ` {
    right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(Dc, ` {
    margin-right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(Ac, " .").concat(Ac, ` {
    right: 0 `).concat(i, `;
  }
  
  .`).concat(Dc, " .").concat(Dc, ` {
    margin-right: 0 `).concat(i, `;
  }
  
  body[`).concat(Ui, `] {
    `).concat(yj, ": ").concat(u, `px;
  }
`);
}, $v = function() {
  var e = parseInt(document.body.getAttribute(Ui) || "0", 10);
  return isFinite(e) ? e : 0;
}, zj = function() {
  x.useEffect(function() {
    return document.body.setAttribute(Ui, ($v() + 1).toString()), function() {
      var e = $v() - 1;
      e <= 0 ? document.body.removeAttribute(Ui) : document.body.setAttribute(Ui, e.toString());
    };
  }, []);
}, Oj = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  zj();
  var a = x.useMemo(function() {
    return jj(s);
  }, [s]);
  return x.createElement(Aj, { styles: Dj(a, !t, s, r ? "" : "!important") });
}, Jp = !1;
if (typeof window < "u")
  try {
    var wc = Object.defineProperty({}, "passive", {
      get: function() {
        return Jp = !0, !0;
      }
    });
    window.addEventListener("test", wc, wc), window.removeEventListener("test", wc, wc);
  } catch {
    Jp = !1;
  }
var Ti = Jp ? { passive: !1 } : !1, Lj = function(e) {
  return e.tagName === "TEXTAREA";
}, d2 = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !Lj(e) && r[t] === "visible")
  );
}, $j = function(e) {
  return d2(e, "overflowY");
}, Fj = function(e) {
  return d2(e, "overflowX");
}, Fv = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = f2(e, i);
    if (s) {
      var a = p2(e, i), c = a[1], u = a[2];
      if (c > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, Hj = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, Vj = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, f2 = function(e, t) {
  return e === "v" ? $j(t) : Fj(t);
}, p2 = function(e, t) {
  return e === "v" ? Hj(t) : Vj(t);
}, Bj = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Wj = function(e, t, r, i, s) {
  var a = Bj(e, window.getComputedStyle(t).direction), c = a * i, u = r.target, p = t.contains(u), f = !1, m = c > 0, h = 0, g = 0;
  do {
    if (!u)
      break;
    var w = p2(e, u), k = w[0], S = w[1], _ = w[2], C = S - _ - a * k;
    (k || C) && f2(e, u) && (h += C, g += k);
    var M = u.parentNode;
    u = M && M.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? M.host : M;
  } while (
    // portaled content
    !p && u !== document.body || // self content
    p && (t.contains(u) || t === u)
  );
  return (m && Math.abs(h) < 1 || !m && Math.abs(g) < 1) && (f = !0), f;
}, bc = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Hv = function(e) {
  return [e.deltaX, e.deltaY];
}, Vv = function(e) {
  return e && "current" in e ? e.current : e;
}, Uj = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Yj = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Gj = 0, ji = [];
function Xj(e) {
  var t = x.useRef([]), r = x.useRef([0, 0]), i = x.useRef(), s = x.useState(Gj++)[0], a = x.useState(u2)[0], c = x.useRef(e);
  x.useEffect(function() {
    c.current = e;
  }, [e]), x.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var S = mj([e.lockRef.current], (e.shards || []).map(Vv), !0).filter(Boolean);
      return S.forEach(function(_) {
        return _.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), S.forEach(function(_) {
          return _.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = x.useCallback(function(S, _) {
    if ("touches" in S && S.touches.length === 2 || S.type === "wheel" && S.ctrlKey)
      return !c.current.allowPinchZoom;
    var C = bc(S), M = r.current, E = "deltaX" in S ? S.deltaX : M[0] - C[0], N = "deltaY" in S ? S.deltaY : M[1] - C[1], D, R = S.target, j = Math.abs(E) > Math.abs(N) ? "h" : "v";
    if ("touches" in S && j === "h" && R.type === "range")
      return !1;
    var O = window.getSelection(), B = O && O.anchorNode, Z = B ? B === R || B.contains(R) : !1;
    if (Z)
      return !1;
    var X = Fv(j, R);
    if (!X)
      return !0;
    if (X ? D = j : (D = j === "v" ? "h" : "v", X = Fv(j, R)), !X)
      return !1;
    if (!i.current && "changedTouches" in S && (E || N) && (i.current = D), !D)
      return !0;
    var U = i.current || D;
    return Wj(U, _, S, U === "h" ? E : N);
  }, []), p = x.useCallback(function(S) {
    var _ = S;
    if (!(!ji.length || ji[ji.length - 1] !== a)) {
      var C = "deltaY" in _ ? Hv(_) : bc(_), M = t.current.filter(function(D) {
        return D.name === _.type && (D.target === _.target || _.target === D.shadowParent) && Uj(D.delta, C);
      })[0];
      if (M && M.should) {
        _.cancelable && _.preventDefault();
        return;
      }
      if (!M) {
        var E = (c.current.shards || []).map(Vv).filter(Boolean).filter(function(D) {
          return D.contains(_.target);
        }), N = E.length > 0 ? u(_, E[0]) : !c.current.noIsolation;
        N && _.cancelable && _.preventDefault();
      }
    }
  }, []), f = x.useCallback(function(S, _, C, M) {
    var E = { name: S, delta: _, target: C, should: M, shadowParent: Kj(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(N) {
        return N !== E;
      });
    }, 1);
  }, []), m = x.useCallback(function(S) {
    r.current = bc(S), i.current = void 0;
  }, []), h = x.useCallback(function(S) {
    f(S.type, Hv(S), S.target, u(S, e.lockRef.current));
  }, []), g = x.useCallback(function(S) {
    f(S.type, bc(S), S.target, u(S, e.lockRef.current));
  }, []);
  x.useEffect(function() {
    return ji.push(a), e.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: g
    }), document.addEventListener("wheel", p, Ti), document.addEventListener("touchmove", p, Ti), document.addEventListener("touchstart", m, Ti), function() {
      ji = ji.filter(function(S) {
        return S !== a;
      }), document.removeEventListener("wheel", p, Ti), document.removeEventListener("touchmove", p, Ti), document.removeEventListener("touchstart", m, Ti);
    };
  }, []);
  var w = e.removeScrollBar, k = e.inert;
  return x.createElement(
    x.Fragment,
    null,
    k ? x.createElement(a, { styles: Yj(s) }) : null,
    w ? x.createElement(Oj, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Kj(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const qj = Sj(c2, Xj);
var La = x.forwardRef(function(e, t) {
  return x.createElement(Cu, Bn({}, e, { ref: t, sideCar: qj }));
});
La.classNames = Cu.classNames;
var Qj = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Ai = /* @__PURE__ */ new WeakMap(), kc = /* @__PURE__ */ new WeakMap(), _c = {}, pp = 0, h2 = function(e) {
  return e && (e.host || h2(e.parentNode));
}, Zj = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = h2(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, Jj = function(e, t, r, i) {
  var s = Zj(t, Array.isArray(e) ? e : [e]);
  _c[r] || (_c[r] = /* @__PURE__ */ new WeakMap());
  var a = _c[r], c = [], u = /* @__PURE__ */ new Set(), p = new Set(s), f = function(h) {
    !h || u.has(h) || (u.add(h), f(h.parentNode));
  };
  s.forEach(f);
  var m = function(h) {
    !h || p.has(h) || Array.prototype.forEach.call(h.children, function(g) {
      if (u.has(g))
        m(g);
      else
        try {
          var w = g.getAttribute(i), k = w !== null && w !== "false", S = (Ai.get(g) || 0) + 1, _ = (a.get(g) || 0) + 1;
          Ai.set(g, S), a.set(g, _), c.push(g), S === 1 && k && kc.set(g, !0), _ === 1 && g.setAttribute(r, "true"), k || g.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", g, C);
        }
    });
  };
  return m(t), u.clear(), pp++, function() {
    c.forEach(function(h) {
      var g = Ai.get(h) - 1, w = a.get(h) - 1;
      Ai.set(h, g), a.set(h, w), g || (kc.has(h) || h.removeAttribute(i), kc.delete(h)), w || h.removeAttribute(r);
    }), pp--, pp || (Ai = /* @__PURE__ */ new WeakMap(), Ai = /* @__PURE__ */ new WeakMap(), kc = /* @__PURE__ */ new WeakMap(), _c = {});
  };
}, Eu = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = Qj(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), Jj(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, eA = Object.defineProperty, ln = (e, t) => eA(e, "name", { value: t, configurable: !0 }), Zh = "Dialog", [m2, s8] = /* @__PURE__ */ yn(Zh), [tA, Qn] = m2(Zh), g2 = /* @__PURE__ */ ln((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !0
  } = e, u = x.useRef(null), p = x.useRef(null), { nodes: f, registry: m } = _u(), [h, g] = vr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Zh
  }), [w, k] = x.useState(0), [S, _] = x.useState(0);
  return /* @__PURE__ */ v.jsx(
    tA,
    {
      scope: t,
      triggerRef: u,
      contentRef: p,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: w > 0,
      descriptionPresent: S > 0,
      setTitleCount: k,
      setDescriptionCount: _,
      open: h,
      onOpenChange: g,
      onOpenToggle: x.useCallback(() => g((C) => !C), [g]),
      modal: c,
      branchNodes: f,
      branchRegistry: m,
      children: r
    }
  );
}, "Dialog"), y2 = "DialogPortal", [nA, v2] = m2(y2, {
  forceMount: void 0
}), x2 = /* @__PURE__ */ ln((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = Qn(y2, t);
  return /* @__PURE__ */ v.jsx(nA, { scope: t, forceMount: r, children: x.Children.map(i, (c) => /* @__PURE__ */ v.jsx(qn, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Oa, { asChild: !0, container: s, children: c }) })) });
}, "DialogPortal"), eh = "DialogOverlay", w2 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ln(function(t, r) {
    const i = v2(eh, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = Qn(eh, t.__scopeDialog);
    return c.modal ? /* @__PURE__ */ v.jsx(qn, { present: s || c.open, children: /* @__PURE__ */ v.jsx(oA, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), rA = /* @__PURE__ */ Tn("DialogOverlay.RemoveScroll"), oA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Qn(eh, i), c = Gk(), u = Fe(r, c);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ v.jsx(
        La,
        {
          as: rA,
          allowPinchZoom: !0,
          shards: x.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((p) => ({ current: p }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ v.jsx(
            He.div,
            {
              "data-state": Jh(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), ba = "DialogContent", b2 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ln(function(t, r) {
    const i = v2(ba, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = Qn(ba, t.__scopeDialog);
    return /* @__PURE__ */ v.jsx(qn, { present: s || c.open, children: c.modal ? /* @__PURE__ */ v.jsx(iA, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(sA, { ...a, ref: r }) });
  }, "DialogContent")
), iA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const i = Qn(ba, t.__scopeDialog), s = x.useRef(null), a = Fe(r, i.contentRef, s);
    return x.useEffect(() => {
      const c = s.current;
      if (c) return Eu(c);
    }, []), /* @__PURE__ */ v.jsx(
      k2,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        onCloseAutoFocus: Me(t.onCloseAutoFocus, (c) => {
          var u;
          c.preventDefault(), (u = i.triggerRef.current) == null || u.focus();
        }),
        onPointerDownOutside: Me(t.onPointerDownOutside, (c) => {
          const u = c.detail.originalEvent, p = u.button === 0 && u.ctrlKey === !0;
          (u.button === 2 || p) && c.preventDefault();
        }),
        onFocusOutside: Me(
          t.onFocusOutside,
          (c) => c.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), sA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const i = Qn(ba, t.__scopeDialog), s = x.useRef(!1), a = x.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      k2,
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
          var f, m;
          (f = t.onInteractOutside) == null || f.call(t, c), c.defaultPrevented || (s.current = !0, c.detail.originalEvent.type === "pointerdown" && (a.current = !0));
          const u = c.target;
          ((m = i.triggerRef.current) == null ? void 0 : m.contains(u)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.current && c.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), k2 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const {
      __scopeDialog: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      "aria-describedby": u,
      children: p,
      ...f
    } = t, m = Qn(ba, i);
    return is(), /* @__PURE__ */ v.jsx(ku, { registry: m.branchRegistry, children: /* @__PURE__ */ v.jsx(
      bu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: m.branchNodes,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ v.jsx(
          za,
          {
            role: "dialog",
            id: m.contentId,
            "aria-labelledby": m.titlePresent ? m.titleId : void 0,
            "aria-describedby": m.descriptionPresent ? _2(u, m.descriptionId) : u,
            "data-state": Jh(m.open),
            ...f,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => m.onOpenChange(!1),
            children: p
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), aA = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ln(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Qn("DialogTitle", i), { setTitleCount: c } = a;
    return dt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ v.jsx(He.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), lA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Qn("DialogDescription", i), { setDescriptionCount: c } = a;
    return dt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ v.jsx(He.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), cA = "DialogClose", uA = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ln(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Qn(cA, i);
    return /* @__PURE__ */ v.jsx(
      He.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: Me(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function _2(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
ln(_2, "concatAriaDescribedby");
function Jh(e) {
  return e ? "open" : "closed";
}
ln(Jh, "getState");
var dA = Object.defineProperty, wt = (e, t) => dA(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Nu(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ yn(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), c = /* @__PURE__ */ wt((S) => {
    const { scope: _, children: C } = S, M = x.useRef(null), E = x.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ v.jsx(s, { scope: _, itemMap: E, collectionRef: M, children: C });
  }, "CollectionProvider");
  c.displayName = t;
  const u = e + "CollectionSlot", p = /* @__PURE__ */ Tn(u), f = x.forwardRef(
    (S, _) => {
      const { scope: C, children: M } = S, E = a(u, C), N = Fe(_, E.collectionRef);
      return /* @__PURE__ */ v.jsx(p, { ref: N, children: M });
    }
  );
  f.displayName = u;
  const m = e + "CollectionItemSlot", h = "data-radix-collection-item", g = /* @__PURE__ */ Tn(m), w = x.forwardRef(
    (S, _) => {
      const { scope: C, children: M, ...E } = S, N = x.useRef(null), D = Fe(_, N), R = a(m, C);
      return x.useEffect(() => (R.itemMap.set(N, { ref: N, ...E }), () => void R.itemMap.delete(N))), /* @__PURE__ */ v.jsx(g, { [h]: "", ref: D, children: M });
    }
  );
  w.displayName = m;
  function k(S) {
    const _ = a(e + "CollectionConsumer", S);
    return x.useCallback(() => {
      const M = _.collectionRef.current;
      if (!M) return [];
      const E = Array.from(M.querySelectorAll(`[${h}]`));
      return Array.from(_.itemMap.values()).sort(
        (R, j) => E.indexOf(R.ref.current) - E.indexOf(j.ref.current)
      );
    }, [_.collectionRef, _.itemMap]);
  }
  return wt(k, "useCollection"), [
    { Provider: c, Slot: f, ItemSlot: w },
    k,
    i
  ];
}
wt(Nu, "createCollection");
var Bv = /* @__PURE__ */ new WeakMap(), ut, rn, Sc = (rn = class extends Map {
  constructor(r) {
    super(r);
    ry(this, ut);
    Of(this, ut, [...super.keys()]), Bv.set(this, !0);
  }
  set(r, i) {
    return Bv.get(this) && !this.has(r) && Rt(this, ut).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), c = a ? this.size : this.size + 1, u = em(r), p = u >= 0 ? Math.min(u, c - 1) : Math.max(c + u, 0);
    if (a ? Rt(this, ut).indexOf(i) === p : p === this.size)
      return this.set(i, s), this;
    const f = Rt(this, ut).filter((h) => h !== i);
    f.splice(p, 0, i);
    const m = f.map((h) => [
      h,
      h === i ? s : this.get(h)
    ]);
    this.clear();
    for (const [h, g] of m)
      this.set(h, g);
    return this;
  }
  with(r, i, s) {
    const a = new rn(this);
    return a.insert(r, i, s), a;
  }
  before(r) {
    const i = Rt(this, ut).indexOf(r) - 1;
    if (!(i < 0))
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, i, s) {
    const a = Rt(this, ut).indexOf(r);
    if (a === -1)
      return this;
    const c = Rt(this, ut).indexOf(i), u = c !== -1 && c < a ? a - 1 : a;
    return this.insert(u, i, s);
  }
  after(r) {
    let i = Rt(this, ut).indexOf(r);
    if (i = i === -1 || i === this.size - 1 ? -1 : i + 1, i !== -1)
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, i, s) {
    const a = Rt(this, ut).indexOf(r);
    if (a === -1)
      return this;
    const c = Rt(this, ut).indexOf(i), u = c !== -1 && c <= a ? a : a + 1;
    return this.insert(u, i, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Of(this, ut, []), super.clear();
  }
  delete(r) {
    const i = super.delete(r);
    return i && Rt(this, ut).splice(Rt(this, ut).indexOf(r), 1), i;
  }
  deleteAt(r) {
    const i = this.keyAt(r);
    return i !== void 0 ? this.delete(i) : !1;
  }
  at(r) {
    const i = zc(Rt(this, ut), r);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(r) {
    const i = zc(Rt(this, ut), r);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(r) {
    return Rt(this, ut).indexOf(r);
  }
  keyAt(r) {
    return zc(Rt(this, ut), r);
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
    return new rn(s);
  }
  map(r, i) {
    const s = [];
    let a = 0;
    for (const c of this)
      s.push([c[0], Reflect.apply(r, i, [c, a, this])]), a++;
    return new rn(s);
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
    return new rn(i);
  }
  toReversed() {
    const r = new rn();
    for (let i = this.size - 1; i >= 0; i--) {
      const s = this.keyAt(i), a = this.get(s);
      r.set(s, a);
    }
    return r;
  }
  toSpliced(...r) {
    const i = [...this.entries()];
    return i.splice(...r), new rn(i);
  }
  slice(r, i) {
    const s = new rn();
    for (const a of Rt(this, ut).slice(r, i))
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
}, ut = new WeakMap(), wt(rn, "OrderedDict"), rn);
function zc(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = S2(e, t);
  return r === -1 ? void 0 : e[r];
}
wt(zc, "at");
function S2(e, t) {
  const r = e.length, i = em(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
wt(S2, "toSafeIndex");
function em(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
wt(em, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function fA(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ yn(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [c, u] = r(t);
  c.displayName = e + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ wt(({ state: R, ...j }) => R ? /* @__PURE__ */ v.jsx(m, { ...j, state: R }) : /* @__PURE__ */ v.jsx(f, { ...j }), "CollectionProvider");
  p.displayName = t;
  const f = /* @__PURE__ */ wt((R) => {
    const j = M();
    return /* @__PURE__ */ v.jsx(m, { ...R, state: j });
  }, "CollectionInit");
  f.displayName = e + "CollectionInit";
  const m = /* @__PURE__ */ wt((R) => {
    const { scope: j, children: O, state: B } = R, Z = x.useRef(null), [X, U] = x.useState(
      null
    ), Y = Fe(Z, U), [I, W] = B, L = x.useRef(
      new Sc()
    ), H = x.useCallback(() => {
      const $ = L.current;
      return N2($) || $.sort(Oc), $;
    }, []);
    return x.useEffect(() => {
      if (!X)
        return;
      const $ = M2(() => {
        W((F) => {
          const A = F.toSorted(Oc);
          return A.some(([z], ee) => F.keyAt(ee) !== z) ? A : F;
        });
      });
      return $.observe(X, {
        childList: !0,
        subtree: !0
      }), () => {
        $.disconnect();
      };
    }, [X, W]), /* @__PURE__ */ v.jsx(
      s,
      {
        scope: j,
        collectionElementRef: Y,
        collectionElementRefObject: Z,
        getCollection: H,
        setCollection: W,
        registryRef: L,
        children: /* @__PURE__ */ v.jsx(
          c,
          {
            scope: j,
            collectionElement: X,
            collection: I,
            children: O
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  m.displayName = e + "CollectionProviderImpl";
  const h = e + "CollectionSlot", g = /* @__PURE__ */ Tn(h), w = x.forwardRef(
    (R, j) => {
      const { scope: O, children: B } = R, Z = a(h, O), X = Fe(j, Z.collectionElementRef);
      return /* @__PURE__ */ v.jsx(g, { ref: X, children: B });
    }
  );
  w.displayName = h;
  const k = e + "CollectionItemSlot", S = "data-radix-collection-item", _ = /* @__PURE__ */ Tn(k), C = x.forwardRef(
    (R, j) => {
      const { scope: O, children: B, ...Z } = R, X = x.useRef(null), U = a(k, O), { setCollection: Y, registryRef: I } = U, W = x.useRef(Z);
      C2(W.current, Z) || (W.current = Z);
      const L = W.current, H = x.useCallback(
        (A) => {
          const T = I.current;
          A ? T.set(A, {
            ...W.current,
            element: A
          }) : X.current && T.delete(X.current);
        },
        [I]
      ), $ = Fe(j, H, X);
      dt(() => {
        const A = X.current, T = I.current;
        A && T.has(A) && T.set(A, { ...L, element: A });
      }, [L, I]);
      const F = x.useRef(null);
      return x.useEffect(() => {
        const A = X.current, T = F.current;
        ((T == null ? void 0 : T.element) ?? null) === A && (!A || (T == null ? void 0 : T.itemData) === L) || (F.current = A ? { element: A, itemData: L } : null, Y((z) => {
          const ee = new Sc(z);
          return T && T.element !== A && ee.delete(T.element), A && ee.set(A, { ...L, element: A }), ee.sort(Oc);
        }));
      }), x.useEffect(() => () => {
        const A = F.current;
        F.current = null, A && Y((T) => {
          if (!T.has(A.element))
            return T;
          const z = new Sc(T);
          return z.delete(A.element), z;
        });
      }, [Y]), /* @__PURE__ */ v.jsx(_, { [S]: "", ref: $, children: B });
    }
  );
  C.displayName = k;
  function M() {
    return x.useState(new Sc());
  }
  wt(M, "useInitCollection");
  function E(R) {
    const { collection: j } = u(e + "CollectionConsumer", R);
    return j;
  }
  wt(E, "useCollection");
  function N(R) {
    const { getCollection: j } = a(e + "CollectionConsumer", R);
    return j;
  }
  return wt(N, "useGetCollection"), [
    { Provider: p, Slot: w, ItemSlot: C },
    {
      createCollectionScope: i,
      useCollection: E,
      useGetCollection: N,
      useInitCollection: M
    }
  ];
}
wt(fA, "createCollection");
function C2(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
wt(C2, "shallowEqual");
function E2(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
wt(E2, "isElementPreceding");
function N2(e) {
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
wt(N2, "isInDocumentOrder");
function Oc(e, t) {
  return !e[1].element || !t[1].element ? 0 : E2(e[1].element, t[1].element) ? -1 : 1;
}
wt(Oc, "sortByDocumentPosition");
function M2(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
wt(M2, "getChildListObserver");
var pA = Object.defineProperty, hA = (e, t) => pA(e, "name", { value: t, configurable: !0 }), mA = {
  LTR: "ltr"
}, gA = x.createContext(void 0);
function Mu(e) {
  const t = x.useContext(gA);
  return e || t || mA.LTR;
}
hA(Mu, "useDirection");
const yA = ["top", "right", "bottom", "left"], Jr = Math.min, mr = Math.max, tu = Math.round, Cc = Math.floor, gr = (e) => ({
  x: e,
  y: e
}), vA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function P2(e, t, r) {
  return mr(e, Jr(t, r));
}
function wr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function eo(e) {
  return e.split("-")[0];
}
function ss(e) {
  return e.split("-")[1];
}
function tm(e) {
  return e === "x" ? "y" : "x";
}
function nm(e) {
  return e === "y" ? "height" : "width";
}
function Wn(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function rm(e) {
  return tm(Wn(e));
}
function xA(e, t, r) {
  r === void 0 && (r = !1);
  const i = ss(e), s = rm(e), a = nm(s);
  let c = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (c = nu(c)), [c, nu(c)];
}
function wA(e) {
  const t = nu(e);
  return [th(e), t, th(t)];
}
function th(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const Wv = ["left", "right"], Uv = ["right", "left"], bA = ["top", "bottom"], kA = ["bottom", "top"];
function _A(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? Uv : Wv : t ? Wv : Uv;
    case "left":
    case "right":
      return t ? bA : kA;
    default:
      return [];
  }
}
function SA(e, t, r, i) {
  const s = ss(e);
  let a = _A(eo(e), r === "start", i);
  return s && (a = a.map((c) => c + "-" + s), t && (a = a.concat(a.map(th)))), a;
}
function nu(e) {
  const t = eo(e);
  return vA[t] + e.slice(t.length);
}
function CA(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function R2(e) {
  return typeof e != "number" ? CA(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function ru(e) {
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
function Yv(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = Wn(t), c = rm(t), u = nm(c), p = eo(t), f = a === "y", m = i.x + i.width / 2 - s.width / 2, h = i.y + i.height / 2 - s.height / 2, g = i[u] / 2 - s[u] / 2;
  let w;
  switch (p) {
    case "top":
      w = {
        x: m,
        y: i.y - s.height
      };
      break;
    case "bottom":
      w = {
        x: m,
        y: i.y + i.height
      };
      break;
    case "right":
      w = {
        x: i.x + i.width,
        y: h
      };
      break;
    case "left":
      w = {
        x: i.x - s.width,
        y: h
      };
      break;
    default:
      w = {
        x: i.x,
        y: i.y
      };
  }
  const k = ss(t);
  return k && (w[c] += g * (k === "end" ? 1 : -1) * (r && f ? -1 : 1)), w;
}
async function EA(e, t) {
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
    rootBoundary: m = "viewport",
    elementContext: h = "floating",
    altBoundary: g = !1,
    padding: w = 0
  } = wr(t, e), k = R2(w), _ = u[g ? h === "floating" ? "reference" : "floating" : h], C = ru(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(_))) == null || r ? _ : _.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
    boundary: f,
    rootBoundary: m,
    strategy: p
  })), M = h === "floating" ? {
    x: i,
    y: s,
    width: c.floating.width,
    height: c.floating.height
  } : c.reference, E = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u.floating)), N = await (a.isElement == null ? void 0 : a.isElement(E)) && await (a.getScale == null ? void 0 : a.getScale(E)) || {
    x: 1,
    y: 1
  }, D = ru(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: u,
    rect: M,
    offsetParent: E,
    strategy: p
  }) : M);
  return {
    top: (C.top - D.top + k.top) / N.y,
    bottom: (D.bottom - C.bottom + k.bottom) / N.y,
    left: (C.left - D.left + k.left) / N.x,
    right: (D.right - C.right + k.right) / N.x
  };
}
const NA = 50, MA = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: c
  } = r, u = c.detectOverflow ? c : {
    ...c,
    detectOverflow: EA
  }, p = await (c.isRTL == null ? void 0 : c.isRTL(t));
  let f = await c.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: m,
    y: h
  } = Yv(f, i, p), g = i, w = 0;
  const k = {};
  for (let S = 0; S < a.length; S++) {
    const _ = a[S];
    if (!_)
      continue;
    const {
      name: C,
      fn: M
    } = _, {
      x: E,
      y: N,
      data: D,
      reset: R
    } = await M({
      x: m,
      y: h,
      initialPlacement: i,
      placement: g,
      strategy: s,
      middlewareData: k,
      rects: f,
      platform: u,
      elements: {
        reference: e,
        floating: t
      }
    });
    m = E ?? m, h = N ?? h, k[C] = {
      ...k[C],
      ...D
    }, R && w < NA && (w++, typeof R == "object" && (R.placement && (g = R.placement), R.rects && (f = R.rects === !0 ? await c.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : R.rects), {
      x: m,
      y: h
    } = Yv(f, g, p)), S = -1);
  }
  return {
    x: m,
    y: h,
    placement: g,
    strategy: s,
    middlewareData: k
  };
}, PA = (e) => ({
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
      padding: m = 0
    } = wr(e, t) || {};
    if (f == null)
      return {};
    const h = R2(m), g = {
      x: r,
      y: i
    }, w = rm(s), k = nm(w), S = await c.getDimensions(f), _ = w === "y", C = _ ? "top" : "left", M = _ ? "bottom" : "right", E = _ ? "clientHeight" : "clientWidth", N = a.reference[k] + a.reference[w] - g[w] - a.floating[k], D = g[w] - a.reference[w], R = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(f));
    let j = R ? R[E] : 0;
    (!j || !await (c.isElement == null ? void 0 : c.isElement(R))) && (j = u.floating[E] || a.floating[k]);
    const O = N / 2 - D / 2, B = j / 2 - S[k] / 2 - 1, Z = Jr(h[C], B), X = Jr(h[M], B), U = j - S[k] - X, Y = j / 2 - S[k] / 2 + O, I = P2(Z, Y, U), W = !p.arrow && ss(s) != null && Y !== I && a.reference[k] / 2 - (Y < Z ? Z : X) - S[k] / 2 < 0, L = W ? Y < Z ? Y - Z : Y - U : 0;
    return {
      [w]: g[w] + L,
      data: {
        [w]: I,
        centerOffset: Y - I - L,
        ...W && {
          alignmentOffset: L
        }
      },
      reset: W
    };
  }
}), RA = function(e) {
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
        mainAxis: m = !0,
        crossAxis: h = !0,
        fallbackPlacements: g,
        fallbackStrategy: w = "bestFit",
        fallbackAxisSideDirection: k = "none",
        flipAlignment: S = !0,
        ..._
      } = wr(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = eo(s), M = Wn(u), E = eo(u) === u, N = await (p.isRTL == null ? void 0 : p.isRTL(f.floating)), D = g || (E || !S ? [nu(u)] : wA(u)), R = k !== "none";
      !g && R && D.push(...SA(u, S, k, N));
      const j = [u, ...D], O = await p.detectOverflow(t, _), B = [];
      let Z = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (m && B.push(O[C]), h) {
        const I = xA(s, c, N);
        B.push(O[I[0]], O[I[1]]);
      }
      if (Z = [...Z, {
        placement: s,
        overflows: B
      }], !B.every((I) => I <= 0)) {
        var X, U;
        const I = (((X = a.flip) == null ? void 0 : X.index) || 0) + 1, W = j[I];
        if (W && (!(h === "alignment" ? M !== Wn(W) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        Z.every(($) => Wn($.placement) === M ? $.overflows[0] > 0 : !0)))
          return {
            data: {
              index: I,
              overflows: Z
            },
            reset: {
              placement: W
            }
          };
        let L = (U = Z.filter((H) => H.overflows[0] <= 0).sort((H, $) => H.overflows[1] - $.overflows[1])[0]) == null ? void 0 : U.placement;
        if (!L)
          switch (w) {
            case "bestFit": {
              var Y;
              const H = (Y = Z.filter(($) => {
                if (R) {
                  const F = Wn($.placement);
                  return F === M || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  F === "y";
                }
                return !0;
              }).map(($) => [$.placement, $.overflows.filter((F) => F > 0).reduce((F, A) => F + A, 0)]).sort(($, F) => $[1] - F[1])[0]) == null ? void 0 : Y[0];
              H && (L = H);
              break;
            }
            case "initialPlacement":
              L = u;
              break;
          }
        if (s !== L)
          return {
            reset: {
              placement: L
            }
          };
      }
      return {};
    }
  };
};
function Gv(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function Xv(e) {
  return yA.some((t) => e[t] >= 0);
}
const IA = function(e) {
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
      } = wr(e, t);
      switch (s) {
        case "referenceHidden": {
          const c = await i.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), u = Gv(c, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: Xv(u)
            }
          };
        }
        case "escaped": {
          const c = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = Gv(c, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: Xv(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, I2 = /* @__PURE__ */ new Set(["left", "top"]);
async function TA(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), c = eo(r), u = ss(r), p = Wn(r) === "y", f = I2.has(c) ? -1 : 1, m = a && p ? -1 : 1, h = wr(t, e);
  let {
    mainAxis: g,
    crossAxis: w,
    alignmentAxis: k
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return u && typeof k == "number" && (w = u === "end" ? k * -1 : k), p ? {
    x: w * m,
    y: g * f
  } : {
    x: g * f,
    y: w * m
  };
}
const jA = function(e) {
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
      } = t, p = await TA(t, e);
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
}, AA = function(e) {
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
      } = wr(e, t), m = {
        x: r,
        y: i
      }, h = await a.detectOverflow(t, f), g = Wn(s), w = tm(g);
      let k = m[w], S = m[g];
      const _ = (M, E) => P2(E + h[M === "y" ? "top" : "left"], E, E - h[M === "y" ? "bottom" : "right"]);
      c && (k = _(w, k)), u && (S = _(g, S));
      const C = p.fn({
        ...t,
        [w]: k,
        [g]: S
      });
      return {
        ...C,
        data: {
          x: C.x - r,
          y: C.y - i,
          enabled: {
            [w]: c,
            [g]: u
          }
        }
      };
    }
  };
}, DA = function(e) {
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
        mainAxis: m = !0,
        crossAxis: h = !0
      } = wr(e, t), g = {
        x: s,
        y: a
      }, w = Wn(c), k = tm(w);
      let S = g[k], _ = g[w];
      const C = wr(f, t), M = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (m) {
        const D = k === "y" ? "height" : "width", R = u.reference[k] - u.floating[D] + M.mainAxis, j = u.reference[k] + u.reference[D] - M.mainAxis;
        S < R ? S = R : S > j && (S = j);
      }
      if (h) {
        var E, N;
        const D = k === "y" ? "width" : "height", R = I2.has(eo(c)), j = u.reference[w] - u.floating[D] + (R && ((E = p.offset) == null ? void 0 : E[w]) || 0) + (R ? 0 : M.crossAxis), O = u.reference[w] + u.reference[D] + (R ? 0 : ((N = p.offset) == null ? void 0 : N[w]) || 0) - (R ? M.crossAxis : 0);
        _ < j ? _ = j : _ > O && (_ = O);
      }
      return {
        [k]: S,
        [w]: _
      };
    }
  };
}, zA = function(e) {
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
      } = wr(e, t), p = await s.detectOverflow(t, u), f = eo(r), m = ss(r), h = Wn(r) === "y", {
        width: g,
        height: w
      } = i.floating;
      let k, S;
      f === "top" || f === "bottom" ? (k = f, S = m === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (S = f, k = m === "end" ? "top" : "bottom");
      const _ = w - p.top - p.bottom, C = g - p.left - p.right, M = Jr(w - p[k], _), E = Jr(g - p[S], C), N = t.middlewareData.shift, D = !N;
      let R = M, j = E;
      N != null && N.enabled.x && (j = C), N != null && N.enabled.y && (R = _), D && !m && (h ? j = g - 2 * mr(p.left, p.right) : R = w - 2 * mr(p.top, p.bottom)), await c({
        ...t,
        availableWidth: j,
        availableHeight: R
      });
      const O = await s.getDimensions(a.floating);
      return g !== O.width || w !== O.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Pu() {
  return typeof window < "u";
}
function as(e) {
  return T2(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Kt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function _r(e) {
  var t;
  return (t = (T2(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function T2(e) {
  return Pu() ? e instanceof Node || e instanceof Kt(e).Node : !1;
}
function Gn(e) {
  return Pu() ? e instanceof Element || e instanceof Kt(e).Element : !1;
}
function io(e) {
  return Pu() ? e instanceof HTMLElement || e instanceof Kt(e).HTMLElement : !1;
}
function Kv(e) {
  return !Pu() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Kt(e).ShadowRoot;
}
function Ru(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: i,
    display: s
  } = Xn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + r) && s !== "inline" && s !== "contents";
}
function OA(e) {
  return /^(table|td|th)$/.test(as(e));
}
function Iu(e) {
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
const LA = /transform|translate|scale|rotate|perspective|filter/, $A = /paint|layout|strict|content/, Ro = (e) => !!e && e !== "none";
let hp;
function om(e) {
  const t = Gn(e) ? Xn(e) : e;
  return Ro(t.transform) || Ro(t.translate) || Ro(t.scale) || Ro(t.rotate) || Ro(t.perspective) || !im() && (Ro(t.backdropFilter) || Ro(t.filter)) || LA.test(t.willChange || "") || $A.test(t.contain || "");
}
function FA(e) {
  let t = Wo(e);
  for (; io(t) && !ka(t); ) {
    if (om(t))
      return t;
    if (Iu(t))
      return null;
    t = Wo(t);
  }
  return null;
}
function im() {
  return hp == null && (hp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), hp;
}
function ka(e) {
  return /^(html|body|#document)$/.test(as(e));
}
function Xn(e) {
  return Kt(e).getComputedStyle(e);
}
function Tu(e) {
  return Gn(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function Wo(e) {
  if (as(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    Kv(e) && e.host || // Fallback.
    _r(e)
  );
  return Kv(t) ? t.host : t;
}
function j2(e) {
  const t = Wo(e);
  return ka(t) ? (e.ownerDocument || e).body : io(t) && Ru(t) ? t : j2(t);
}
function _a(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = j2(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), c = Kt(s);
  if (a) {
    const u = nh(c);
    return t.concat(c, c.visualViewport || [], Ru(s) ? s : [], u && r ? _a(u) : []);
  } else
    return t.concat(s, _a(s, [], r));
}
function nh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function A2(e) {
  const t = Xn(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = io(e), a = s ? e.offsetWidth : r, c = s ? e.offsetHeight : i, u = tu(r) !== a || tu(i) !== c;
  return u && (r = a, i = c), {
    width: r,
    height: i,
    $: u
  };
}
function sm(e) {
  return Gn(e) ? e : e.contextElement;
}
function Yi(e) {
  const t = sm(e);
  if (!io(t))
    return gr(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = A2(t);
  let c = (a ? tu(r.width) : r.width) / i, u = (a ? tu(r.height) : r.height) / s;
  return (!c || !Number.isFinite(c)) && (c = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: c,
    y: u
  };
}
const HA = /* @__PURE__ */ gr(0);
function D2(e) {
  const t = Kt(e);
  return !im() || !t.visualViewport ? HA : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function VA(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === Kt(e);
}
function Uo(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = sm(e);
  let c = gr(1);
  t && (i ? Gn(i) && (c = Yi(i)) : c = Yi(e));
  const u = VA(a, r, i) ? D2(a) : gr(0);
  let p = (s.left + u.x) / c.x, f = (s.top + u.y) / c.y, m = s.width / c.x, h = s.height / c.y;
  if (a && i) {
    const g = Kt(a), w = Gn(i) ? Kt(i) : i;
    let k = g, S = nh(k);
    for (; S && w !== k; ) {
      const _ = Yi(S), C = S.getBoundingClientRect(), M = Xn(S), E = C.left + (S.clientLeft + parseFloat(M.paddingLeft)) * _.x, N = C.top + (S.clientTop + parseFloat(M.paddingTop)) * _.y;
      p *= _.x, f *= _.y, m *= _.x, h *= _.y, p += E, f += N, k = Kt(S), S = nh(k);
    }
  }
  return ru({
    width: m,
    height: h,
    x: p,
    y: f
  });
}
function ju(e, t) {
  const r = Tu(e).scrollLeft;
  return t ? t.left + r : Uo(_r(e)).left + r;
}
function z2(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - ju(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function BA(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", c = _r(i), u = t ? Iu(t.floating) : !1;
  if (i === c || u && a)
    return r;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, f = gr(1);
  const m = gr(0), h = io(i);
  if ((h || !a) && ((as(i) !== "body" || Ru(c)) && (p = Tu(i)), h)) {
    const w = Uo(i);
    f = Yi(i), m.x = w.x + i.clientLeft, m.y = w.y + i.clientTop;
  }
  const g = c && !h && !a ? z2(c, p) : gr(0);
  return {
    width: r.width * f.x,
    height: r.height * f.y,
    x: r.x * f.x - p.scrollLeft * f.x + m.x + g.x,
    y: r.y * f.y - p.scrollTop * f.y + m.y + g.y
  };
}
function WA(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function UA(e) {
  const t = Tu(e), r = e.ownerDocument.body, i = mr(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = mr(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + ju(e);
  const c = -t.scrollTop;
  return Xn(r).direction === "rtl" && (a += mr(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: c
  };
}
const YA = 25;
function GA(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = Kt(e), a = _r(e), c = s.visualViewport;
  let u = a.clientWidth, p = a.clientHeight, f = 0, m = 0;
  if (c) {
    const g = !im() || t === "fixed";
    i ? g || (f = -c.offsetLeft, m = -c.offsetTop) : (u = c.width, p = c.height, g && (f = c.offsetLeft, m = c.offsetTop));
  }
  if (ju(a) <= 0) {
    const g = a.ownerDocument, w = g.body, k = getComputedStyle(w), S = g.compatMode === "CSS1Compat" && parseFloat(k.marginLeft) + parseFloat(k.marginRight) || 0, _ = Math.abs(a.clientWidth - w.clientWidth - S), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? _ / 2 : _;
    C <= YA && (u -= C);
  }
  return {
    width: u,
    height: p,
    x: f,
    y: m
  };
}
function XA(e, t) {
  const r = Uo(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = Yi(e), c = e.clientWidth * a.x, u = e.clientHeight * a.y, p = s * a.x, f = i * a.y;
  return {
    width: c,
    height: u,
    x: p,
    y: f
  };
}
function qv(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = GA(e, r, t);
  else if (t === "document")
    i = UA(_r(e));
  else if (Gn(t))
    i = XA(t, r);
  else {
    const s = D2(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return ru(i);
}
function KA(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = _a(e, [], !1).filter((u) => Gn(u) && as(u) !== "body"), s = null;
  const a = Xn(e).position === "fixed";
  let c = a ? Wo(e) : e;
  for (; Gn(c) && !ka(c); ) {
    const u = Xn(c), p = om(c), f = s ? s.position : a ? "fixed" : "";
    !p && (f === "fixed" || f === "absolute" && u.position === "static") ? i = i.filter((h) => h !== c) : s = u, c = Wo(c);
  }
  return t.set(e, i), i;
}
function qA(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const c = [...r === "clippingAncestors" ? Iu(t) ? [] : KA(t, this._c) : [].concat(r), i], u = qv(t, c[0], s);
  let p = u.top, f = u.right, m = u.bottom, h = u.left;
  for (let g = 1; g < c.length; g++) {
    const w = qv(t, c[g], s);
    p = mr(w.top, p), f = Jr(w.right, f), m = Jr(w.bottom, m), h = mr(w.left, h);
  }
  return {
    width: f - h,
    height: m - p,
    x: h,
    y: p
  };
}
function QA(e) {
  const {
    width: t,
    height: r
  } = A2(e);
  return {
    width: t,
    height: r
  };
}
function ZA(e, t, r) {
  const i = io(t), s = _r(t), a = r === "fixed", c = Uo(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = gr(0);
  if ((i || !a) && ((as(t) !== "body" || Ru(s)) && (u = Tu(t)), i)) {
    const g = Uo(t, !0, a, t);
    p.x = g.x + t.clientLeft, p.y = g.y + t.clientTop;
  }
  !i && s && (p.x = ju(s));
  const f = s && !i && !a ? z2(s, u) : gr(0), m = c.left + u.scrollLeft - p.x - f.x, h = c.top + u.scrollTop - p.y - f.y;
  return {
    x: m,
    y: h,
    width: c.width,
    height: c.height
  };
}
function mp(e) {
  return Xn(e).position === "static";
}
function Qv(e, t) {
  if (!io(e) || Xn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return _r(e) === r && (r = r.ownerDocument.body), r;
}
function O2(e, t) {
  const r = Kt(e);
  if (Iu(e))
    return r;
  if (!io(e)) {
    let s = Wo(e);
    for (; s && !ka(s); ) {
      if (Gn(s) && !mp(s))
        return s;
      s = Wo(s);
    }
    return r;
  }
  let i = Qv(e, t);
  for (; i && OA(i) && mp(i); )
    i = Qv(i, t);
  return i && ka(i) && mp(i) && !om(i) ? r : i || FA(e) || r;
}
const JA = async function(e) {
  const t = this.getOffsetParent || O2, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: ZA(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function eD(e) {
  return Xn(e).direction === "rtl";
}
const tD = {
  convertOffsetParentRelativeRectToViewportRelativeRect: BA,
  getDocumentElement: _r,
  getClippingRect: qA,
  getOffsetParent: O2,
  getElementRects: JA,
  getClientRects: WA,
  getDimensions: QA,
  getScale: Yi,
  isElement: Gn,
  isRTL: eD
};
function L2(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function nD(e, t, r) {
  let i = null, s;
  const a = _r(e);
  function c() {
    var m;
    clearTimeout(s), (m = i) == null || m.disconnect(), i = null;
  }
  function u(m, h) {
    m === void 0 && (m = !1), h === void 0 && (h = 1), c();
    const g = e.getBoundingClientRect(), {
      left: w,
      top: k,
      width: S,
      height: _
    } = g;
    if (m || t(), !S || !_)
      return;
    const C = Cc(k), M = Cc(a.clientWidth - (w + S)), E = Cc(a.clientHeight - (k + _)), N = Cc(w), R = {
      rootMargin: -C + "px " + -M + "px " + -E + "px " + -N + "px",
      threshold: mr(0, Jr(1, h)) || 1
    };
    let j = !0;
    function O(B) {
      const Z = B[0].intersectionRatio;
      if (!L2(g, e.getBoundingClientRect()))
        return u();
      if (Z !== h) {
        if (!j)
          return u();
        Z ? u(!1, Z) : s = setTimeout(() => {
          u(!1, 1e-7);
        }, 1e3);
      }
      j = !1;
    }
    try {
      i = new IntersectionObserver(O, {
        ...R,
        // Handle <iframe>s
        root: a.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(O, R);
    }
    i.observe(e);
  }
  const p = Kt(e), f = () => u(r);
  return p.addEventListener("resize", f), u(!0), () => {
    p.removeEventListener("resize", f), c();
  };
}
function rD(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: c = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = i, f = sm(e), m = s || a ? [...f ? _a(f) : [], ...t ? _a(t) : []] : [];
  m.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const h = f && u ? nD(f, r, a) : null;
  let g = -1, w = null;
  c && (w = new ResizeObserver((C) => {
    let [M] = C;
    M && M.target === f && w && t && (w.unobserve(t), cancelAnimationFrame(g), g = requestAnimationFrame(() => {
      var E;
      (E = w) == null || E.observe(t);
    })), r();
  }), f && !p && w.observe(f), t && w.observe(t));
  let k, S = p ? Uo(e) : null;
  p && _();
  function _() {
    const C = Uo(e);
    S && !L2(S, C) && r(), S = C, k = requestAnimationFrame(_);
  }
  return r(), () => {
    var C;
    m.forEach((M) => {
      s && M.removeEventListener("scroll", r), a && M.removeEventListener("resize", r);
    }), h == null || h(), (C = w) == null || C.disconnect(), w = null, p && cancelAnimationFrame(k);
  };
}
const oD = jA, iD = AA, sD = RA, aD = zA, lD = IA, Zv = PA, cD = DA, uD = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...tD,
    ...s.platform,
    _c: i
  };
  return MA(e, t, {
    ...s,
    platform: a
  });
};
var dD = typeof document < "u", fD = function() {
}, Lc = dD ? x.useLayoutEffect : fD;
function ou(e, t) {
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
        if (!ou(e[i], t[i]))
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
      if (!(a === "_owner" && e.$$typeof) && !ou(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function $2(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Jv(e, t) {
  const r = $2(e);
  return Math.round(t * r) / r;
}
function gp(e) {
  const t = x.useRef(e);
  return Lc(() => {
    t.current = e;
  }), t;
}
function pD(e) {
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
  } = e, [m, h] = x.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [g, w] = x.useState(i);
  ou(g, i) || w(i);
  const [k, S] = x.useState(null), [_, C] = x.useState(null), M = x.useCallback(($) => {
    $ !== R.current && (R.current = $, S($));
  }, []), E = x.useCallback(($) => {
    $ !== j.current && (j.current = $, C($));
  }, []), N = a || k, D = c || _, R = x.useRef(null), j = x.useRef(null), O = x.useRef(m), B = p != null, Z = gp(p), X = gp(s), U = gp(f), Y = x.useCallback(() => {
    if (!R.current || !j.current)
      return;
    const $ = {
      placement: t,
      strategy: r,
      middleware: g
    };
    X.current && ($.platform = X.current), uD(R.current, j.current, $).then((F) => {
      const A = {
        ...F,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: U.current !== !1
      };
      I.current && !ou(O.current, A) && (O.current = A, Aa.flushSync(() => {
        h(A);
      }));
    });
  }, [g, t, r, X, U]);
  Lc(() => {
    f === !1 && O.current.isPositioned && (O.current.isPositioned = !1, h(($) => ({
      ...$,
      isPositioned: !1
    })));
  }, [f]);
  const I = x.useRef(!1);
  Lc(() => (I.current = !0, () => {
    I.current = !1;
  }), []), Lc(() => {
    if (N && (R.current = N), D && (j.current = D), N && D) {
      if (Z.current)
        return Z.current(N, D, Y);
      Y();
    }
  }, [N, D, Y, Z, B]);
  const W = x.useMemo(() => ({
    reference: R,
    floating: j,
    setReference: M,
    setFloating: E
  }), [M, E]), L = x.useMemo(() => ({
    reference: N,
    floating: D
  }), [N, D]), H = x.useMemo(() => {
    const $ = {
      position: r,
      left: 0,
      top: 0
    };
    if (!L.floating)
      return $;
    const F = Jv(L.floating, m.x), A = Jv(L.floating, m.y);
    return u ? {
      ...$,
      transform: "translate(" + F + "px, " + A + "px)",
      ...$2(L.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: F,
      top: A
    };
  }, [r, u, L.floating, m.x, m.y]);
  return x.useMemo(() => ({
    ...m,
    update: Y,
    refs: W,
    elements: L,
    floatingStyles: H
  }), [m, Y, W, L, H]);
}
const hD = (e) => {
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
      return i && t(i) ? i.current != null ? Zv({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? Zv({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, mD = (e, t) => {
  const r = oD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, gD = (e, t) => {
  const r = iD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, yD = (e, t) => ({
  fn: cD(e).fn,
  options: [e, t]
}), vD = (e, t) => {
  const r = sD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, xD = (e, t) => {
  const r = aD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, wD = (e, t) => {
  const r = lD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, bD = (e, t) => {
  const r = hD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var kD = Object.defineProperty, _D = (e, t) => kD(e, "name", { value: t, configurable: !0 });
function am(e) {
  const [t, r] = x.useState(void 0);
  return dt(() => {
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
            const f = c.borderBoxSize, m = Array.isArray(f) ? f[0] : f;
            u = m.inlineSize, p = m.blockSize;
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
_D(am, "useSize");
var SD = Object.defineProperty, Qr = (e, t) => SD(e, "name", { value: t, configurable: !0 }), ex = {
  Partial: "partial"
}, tx = {
  Optimized: "optimized",
  Always: "always"
}, F2 = "Popper", [H2, so] = /* @__PURE__ */ yn(F2), [CD, V2] = H2(F2), Au = /* @__PURE__ */ Qr((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = x.useState(null), [a, c] = x.useState(void 0);
  return /* @__PURE__ */ v.jsx(
    CD,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: c,
      children: r
    }
  );
}, "Popper"), ED = "PopperAnchor", Du = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qr(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, c = V2(ED, i), u = x.useRef(null), p = c.onAnchorChange, f = x.useCallback(
      (S) => {
        u.current = S, S && p(S);
      },
      [p]
    ), m = Fe(r, f), h = x.useRef(null);
    x.useEffect(() => {
      if (!s)
        return;
      const S = h.current;
      h.current = s.current, S !== h.current && p(h.current);
    });
    const g = c.placementState && Ou(c.placementState), w = g == null ? void 0 : g[0], k = g == null ? void 0 : g[1];
    return s ? null : /* @__PURE__ */ v.jsx(
      He.div,
      {
        "data-radix-popper-side": w,
        "data-radix-popper-align": k,
        ...a,
        ref: m
      }
    );
  }, "PopperAnchor")
), B2 = "PopperContent", [ND, a8] = H2(B2), zu = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qr(function(t, r) {
    var re, ae, me, ge, ce, fe, xe;
    const {
      __scopePopper: i,
      side: s = "bottom",
      sideOffset: a = 0,
      align: c = "center",
      alignOffset: u = 0,
      arrowPadding: p = 0,
      avoidCollisions: f = !0,
      collisionBoundary: m = [],
      collisionPadding: h = 0,
      sticky: g = ex.Partial,
      hideWhenDetached: w = !1,
      updatePositionStrategy: k = tx.Optimized,
      onPlaced: S,
      ..._
    } = t, C = V2(B2, i), [M, E] = x.useState(null), N = Fe(r, E), [D, R] = x.useState(null), j = am(D), O = (j == null ? void 0 : j.width) ?? 0, B = (j == null ? void 0 : j.height) ?? 0, Z = s + (c !== "center" ? "-" + c : ""), X = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, U = Array.isArray(m) ? m : [m], Y = U.length > 0, I = {
      padding: X,
      boundary: U.filter(W2),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: Y
    }, { refs: W, floatingStyles: L, placement: H, isPositioned: $, middlewareData: F } = pD({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: Z,
      whileElementsMounted: /* @__PURE__ */ Qr((...je) => rD(...je, {
        animationFrame: k === tx.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        mD({ mainAxis: a + B, alignmentAxis: u }),
        f && gD({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...g === ex.Partial ? { limiter: yD() } : {},
          ...I
        }),
        f && vD({ ...I }),
        xD({
          ...I,
          apply: /* @__PURE__ */ Qr(({ elements: je, rects: Re, availableWidth: Ke, availableHeight: st }) => {
            const { width: lt, height: le } = Re.reference, ve = je.floating.style;
            ve.setProperty("--radix-popper-available-width", `${Ke}px`), ve.setProperty("--radix-popper-available-height", `${st}px`), ve.setProperty("--radix-popper-anchor-width", `${lt}px`), ve.setProperty("--radix-popper-anchor-height", `${le}px`);
          }, "apply")
        }),
        D && bD({ element: D, padding: p }),
        MD({ arrowWidth: O, arrowHeight: B }),
        w && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        wD(
          Y ? { strategy: "referenceHidden", ...I } : {
            strategy: "referenceHidden",
            padding: I.padding,
            altBoundary: I.altBoundary
          }
        )
      ]
    }), A = C.setPlacementState;
    dt(() => (A(H), () => {
      A(void 0);
    }), [H, A]);
    const [T, z] = Ou(H), ee = gn(S);
    dt(() => {
      $ && (ee == null || ee());
    }, [$, ee]);
    const oe = (re = F.arrow) == null ? void 0 : re.x, J = (ae = F.arrow) == null ? void 0 : ae.y, Q = ((me = F.arrow) == null ? void 0 : me.centerOffset) !== 0, [se, q] = x.useState();
    return dt(() => {
      M && q(window.getComputedStyle(M).zIndex);
    }, [M]), /* @__PURE__ */ v.jsx(
      "div",
      {
        ref: W.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...L,
          transform: $ ? L.transform : "translate(0, -200%)",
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
          ND,
          {
            scope: i,
            placedSide: T,
            placedAlign: z,
            onArrowChange: R,
            arrowX: oe,
            arrowY: J,
            shouldHideArrow: Q,
            children: /* @__PURE__ */ v.jsx(
              He.div,
              {
                "data-side": T,
                "data-align": z,
                ..._,
                ref: N,
                style: {
                  ..._.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: $ ? (xe = _.style) == null ? void 0 : xe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function W2(e) {
  return e !== null;
}
Qr(W2, "isNotNull");
var MD = /* @__PURE__ */ Qr((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var _, C, M;
    const { placement: r, rects: i, middlewareData: s } = t, c = ((_ = s.arrow) == null ? void 0 : _.centerOffset) !== 0, u = c ? 0 : e.arrowWidth, p = c ? 0 : e.arrowHeight, [f, m] = Ou(r), h = { start: "0%", center: "50%", end: "100%" }[m], g = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, w = (((M = s.arrow) == null ? void 0 : M.y) ?? 0) + p / 2;
    let k = "", S = "";
    return f === "bottom" ? (k = c ? h : `${g}px`, S = `${-p}px`) : f === "top" ? (k = c ? h : `${g}px`, S = `${i.floating.height + p}px`) : f === "right" ? (k = `${-p}px`, S = c ? h : `${w}px`) : f === "left" && (k = `${i.floating.width + p}px`, S = c ? h : `${w}px`), { data: { x: k, y: S } };
  }
}), "transformOrigin");
function Ou(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
Qr(Ou, "getSideAndAlignFromPlacement");
var PD = Object.defineProperty, lm = (e, t) => PD(e, "name", { value: t, configurable: !0 }), yp = !1;
function U2() {
  const [e, t] = x.useState(yp);
  return x.useEffect(() => {
    yp || (yp = !0, t(!0));
  }, []), e;
}
lm(U2, "useIsHydrated");
var Y2 = Xo[" useSyncExternalStore ".trim().toString()];
function G2() {
  return () => {
  };
}
lm(G2, "subscribe");
function X2() {
  return Y2(
    G2,
    () => !0,
    () => !1
  );
}
lm(X2, "useIsHydratedModern");
var RD = typeof Y2 == "function" ? X2 : U2, ID = Object.defineProperty, Qo = (e, t) => ID(e, "name", { value: t, configurable: !0 }), vp = "rovingFocusGroup.onEntryFocus", TD = { bubbles: !1, cancelable: !0 }, Lu = "RovingFocusGroup", [rh, K2, jD] = /* @__PURE__ */ Nu(Lu), [AD, q2] = /* @__PURE__ */ yn(
  Lu,
  [jD]
), nx = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, DD = {
  RTL: "rtl"
}, [zD, OD] = AD(Lu), LD = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qo(function(t, r) {
    return /* @__PURE__ */ v.jsx(rh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ v.jsx(rh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ v.jsx($D, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), $D = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Qo(function(t, r) {
  const {
    __scopeRovingFocusGroup: i,
    orientation: s,
    loop: a = !1,
    dir: c,
    currentTabStopId: u,
    defaultCurrentTabStopId: p,
    onCurrentTabStopIdChange: f,
    onEntryFocus: m,
    preventScrollOnEntryFocus: h = !1,
    ...g
  } = t, w = x.useRef(null), k = Fe(r, w), S = Mu(c), [_, C] = vr({
    prop: u,
    defaultProp: p ?? null,
    onChange: f,
    caller: Lu
  }), [M, E] = x.useState(!1), N = gn(m), D = K2(i), R = x.useRef(!1), [j, O] = x.useState(0);
  return x.useEffect(() => {
    const B = w.current;
    if (B)
      return B.addEventListener(vp, N), () => B.removeEventListener(vp, N);
  }, [N]), /* @__PURE__ */ v.jsx(
    zD,
    {
      scope: i,
      orientation: s,
      dir: S,
      loop: a,
      currentTabStopId: _,
      onItemFocus: x.useCallback(
        (B) => C(B),
        [C]
      ),
      onItemShiftTab: x.useCallback(() => E(!0), []),
      onFocusableItemAdd: x.useCallback(
        () => O((B) => B + 1),
        []
      ),
      onFocusableItemRemove: x.useCallback(
        () => O((B) => B - 1),
        []
      ),
      children: /* @__PURE__ */ v.jsx(
        He.div,
        {
          tabIndex: M || j === 0 ? -1 : 0,
          "data-orientation": s,
          ...g,
          ref: k,
          style: { outline: "none", ...t.style },
          onMouseDown: Me(t.onMouseDown, () => {
            R.current = !0;
          }),
          onFocus: Me(t.onFocus, (B) => {
            const Z = !R.current;
            if (B.target === B.currentTarget && Z && !M) {
              const X = new CustomEvent(vp, TD);
              if (B.currentTarget.dispatchEvent(X), !X.defaultPrevented) {
                const U = D().filter((H) => H.focusable), Y = U.find((H) => H.active), I = U.find((H) => H.id === _), L = [Y, I, ...U].filter(
                  Boolean
                ).map((H) => H.ref.current);
                cm(L, h);
              }
            }
            R.current = !1;
          }),
          onBlur: Me(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), FD = "RovingFocusGroupItem", HD = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qo(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: c,
      children: u,
      ...p
    } = t, f = kt(), m = c || f, h = OD(FD, i), g = h.currentTabStopId === m, w = K2(i), { onFocusableItemAdd: k, onFocusableItemRemove: S, currentTabStopId: _ } = h, C = RD();
    return dt(() => {
      if (!(!C || !s))
        return k(), () => S();
    }, [C, s, k, S]), x.useEffect(() => {
      if (!(C || !s))
        return k(), () => S();
    }, [C, s, k, S]), /* @__PURE__ */ v.jsx(
      rh.ItemSlot,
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
            ...p,
            ref: r,
            onMouseDown: Me(t.onMouseDown, (M) => {
              s ? h.onItemFocus(m) : M.preventDefault();
            }),
            onFocus: Me(t.onFocus, () => h.onItemFocus(m)),
            onKeyDown: Me(t.onKeyDown, (M) => {
              if (M.key === "Tab" && M.shiftKey) {
                h.onItemShiftTab();
                return;
              }
              if (M.target !== M.currentTarget) return;
              const E = Z2(M, h.orientation, h.dir);
              if (E !== void 0) {
                if (M.metaKey || M.ctrlKey || M.altKey || M.shiftKey) return;
                M.preventDefault();
                let D = w().filter((R) => R.focusable).map((R) => R.ref.current);
                if (E === "last") D.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && D.reverse();
                  const R = D.indexOf(M.currentTarget);
                  D = h.loop ? J2(D, R + 1) : D.slice(R + 1);
                }
                setTimeout(() => cm(D));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: g, hasTabStop: _ != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), VD = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Q2(e, t) {
  return t !== DD.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
Qo(Q2, "getDirectionAwareKey");
function Z2(e, t, r) {
  const i = Q2(e.key, r);
  if (!(t === nx.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === nx.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return VD[i];
}
Qo(Z2, "getFocusIntent");
function cm(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
Qo(cm, "focusFirst");
function J2(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Qo(J2, "wrapArray");
var BD = Object.defineProperty, et = (e, t) => BD(e, "name", { value: t, configurable: !0 }), WD = ["Enter", " "], UD = ["ArrowDown", "PageUp", "Home"], e_ = ["ArrowUp", "PageDown", "End"], YD = [...UD, ...e_], $u = "Menu", [oh, GD, XD] = /* @__PURE__ */ Nu($u), [Zo, t_] = /* @__PURE__ */ yn($u, [
  XD,
  so,
  q2
]), um = so(), n_ = q2(), [KD, $a] = Zo($u), [qD, dm] = Zo($u), QD = /* @__PURE__ */ et((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: c = !0 } = e, u = um(t), [p, f] = x.useState(null), m = x.useRef(!1), h = gn(a), g = Mu(s);
  return x.useEffect(() => {
    const w = /* @__PURE__ */ et(() => {
      m.current = !0, document.addEventListener("pointerdown", k, { capture: !0, once: !0 }), document.addEventListener("pointermove", k, { capture: !0, once: !0 });
    }, "handleKeyDown"), k = /* @__PURE__ */ et(() => m.current = !1, "handlePointer");
    return document.addEventListener("keydown", w, { capture: !0 }), () => {
      document.removeEventListener("keydown", w, { capture: !0 }), document.removeEventListener("pointerdown", k, { capture: !0 }), document.removeEventListener("pointermove", k, { capture: !0 });
    };
  }, []), x.useEffect(() => {
    if (!r)
      return;
    const w = /* @__PURE__ */ et(() => h(!1), "handleBlur");
    return window.addEventListener("blur", w), () => window.removeEventListener("blur", w);
  }, [r, h]), /* @__PURE__ */ v.jsx(Au, { ...u, children: /* @__PURE__ */ v.jsx(
    KD,
    {
      scope: t,
      open: r,
      onOpenChange: h,
      content: p,
      onContentChange: f,
      children: /* @__PURE__ */ v.jsx(
        qD,
        {
          scope: t,
          onClose: x.useCallback(() => h(!1), [h]),
          isUsingKeyboardRef: m,
          dir: g,
          modal: c,
          children: i
        }
      )
    }
  ) });
}, "Menu"), ZD = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = um(i);
    return /* @__PURE__ */ v.jsx(Du, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), r_ = "MenuPortal", [JD, ez] = Zo(r_, {
  forceMount: void 0
}), tz = /* @__PURE__ */ et((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = $a(r_, t);
  return /* @__PURE__ */ v.jsx(JD, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(qn, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Oa, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), Zr = "MenuContent", [nz, o_] = Zo(Zr), rz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const i = ez(Zr, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, c = $a(Zr, t.__scopeMenu), u = dm(Zr, t.__scopeMenu);
    return /* @__PURE__ */ v.jsx(oh.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ v.jsx(qn, { present: s || c.open, children: /* @__PURE__ */ v.jsx(oh.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ v.jsx(oz, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(iz, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), oz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const i = $a(Zr, t.__scopeMenu), s = x.useRef(null), a = Fe(r, s);
    return x.useEffect(() => {
      const c = s.current;
      if (c) return Eu(c);
    }, []), /* @__PURE__ */ v.jsx(
      i_,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        disableOutsideScroll: !0,
        onFocusOutside: Me(
          t.onFocusOutside,
          (c) => c.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => i.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), iz = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const i = $a(Zr, t.__scopeMenu);
  return /* @__PURE__ */ v.jsx(
    i_,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), sz = /* @__PURE__ */ Tn("MenuContent.ScrollLock"), i_ = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const {
      __scopeMenu: i,
      loop: s = !1,
      trapFocus: a,
      onOpenAutoFocus: c,
      onCloseAutoFocus: u,
      disableOutsidePointerEvents: p,
      onEntryFocus: f,
      onEscapeKeyDown: m,
      onPointerDownOutside: h,
      onFocusOutside: g,
      onInteractOutside: w,
      onDismiss: k,
      disableOutsideScroll: S,
      ..._
    } = t, C = $a(Zr, i), M = dm(Zr, i), E = um(i), N = n_(i), D = GD(i), [R, j] = x.useState(null), O = x.useRef(null), [B, Z] = x.useState(null);
    Su(B);
    const { nodes: X, registry: U } = _u(), Y = !!(a || S), I = Fe(
      r,
      O,
      C.onContentChange,
      Z
    ), W = x.useRef(0), L = x.useRef(""), H = x.useRef(0), $ = x.useRef(null), F = x.useRef("right"), A = x.useRef(0), T = x.useMemo(
      () => S ? [O, ...X.map((Q) => ({ current: Q }))] : [],
      [O, X, S]
    ), z = S ? La : x.Fragment, ee = S ? {
      as: sz,
      allowPinchZoom: !0,
      shards: T
    } : void 0, oe = /* @__PURE__ */ et((Q) => {
      var xe, je;
      const se = L.current + Q, q = D().filter((Re) => !Re.disabled), re = document.activeElement, ae = (xe = q.find((Re) => Re.ref.current === re)) == null ? void 0 : xe.textValue, me = q.map((Re) => Re.textValue), ge = u_(me, se, ae), ce = (je = q.find((Re) => Re.textValue === ge)) == null ? void 0 : je.ref.current;
      function fe(Re) {
        L.current = Re, window.clearTimeout(W.current), Re !== "" && (W.current = window.setTimeout(() => fe(""), 1e3));
      }
      et(fe, "updateSearch"), fe(se), ce && setTimeout(() => ce.focus());
    }, "handleTypeaheadSearch");
    x.useEffect(() => () => window.clearTimeout(W.current), []), is();
    const J = x.useCallback((Q) => {
      var q, re;
      return F.current === ((q = $.current) == null ? void 0 : q.side) && f_(Q, (re = $.current) == null ? void 0 : re.area);
    }, []);
    return /* @__PURE__ */ v.jsx(
      nz,
      {
        scope: i,
        searchRef: L,
        onItemEnter: x.useCallback(
          (Q) => {
            J(Q) && Q.preventDefault();
          },
          [J]
        ),
        onItemLeave: x.useCallback(
          (Q) => {
            var se;
            J(Q) || ((se = O.current) == null || se.focus(), j(null));
          },
          [J]
        ),
        onTriggerLeave: x.useCallback(
          (Q) => {
            J(Q) && Q.preventDefault();
          },
          [J]
        ),
        pointerGraceTimerRef: H,
        onPointerGraceIntentChange: x.useCallback((Q) => {
          $.current = Q;
        }, []),
        children: /* @__PURE__ */ v.jsx(ku, { registry: Y ? U : null, children: /* @__PURE__ */ v.jsx(z, { ...ee, children: /* @__PURE__ */ v.jsx(
          bu,
          {
            asChild: !0,
            trapped: a,
            branches: X,
            onMountAutoFocus: Me(c, (Q) => {
              var se;
              Q.preventDefault(), (se = O.current) == null || se.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: u,
            children: /* @__PURE__ */ v.jsx(
              za,
              {
                asChild: !0,
                disableOutsidePointerEvents: p,
                onEscapeKeyDown: m,
                onPointerDownOutside: h,
                onFocusOutside: g,
                onInteractOutside: w,
                onDismiss: k,
                children: /* @__PURE__ */ v.jsx(
                  LD,
                  {
                    asChild: !0,
                    ...N,
                    dir: M.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: R,
                    onCurrentTabStopIdChange: j,
                    onEntryFocus: Me(f, (Q) => {
                      M.isUsingKeyboardRef.current || Q.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ v.jsx(
                      zu,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": s_(C.open),
                        "data-radix-menu-content": "",
                        dir: M.dir,
                        ...E,
                        ..._,
                        ref: I,
                        style: { outline: "none", ..._.style },
                        onKeyDown: Me(_.onKeyDown, (Q) => {
                          const q = Q.target.closest("[data-radix-menu-content]") === Q.currentTarget, re = Q.ctrlKey || Q.altKey || Q.metaKey, ae = Q.key.length === 1;
                          q && (Q.key === "Tab" && Q.preventDefault(), !re && ae && oe(Q.key));
                          const me = O.current;
                          if (Q.target !== me || !YD.includes(Q.key)) return;
                          Q.preventDefault();
                          const ce = D().filter((fe) => !fe.disabled).map((fe) => fe.ref.current);
                          e_.includes(Q.key) && ce.reverse(), l_(ce);
                        }),
                        onBlur: Me(t.onBlur, (Q) => {
                          Q.currentTarget.contains(Q.target) || (window.clearTimeout(W.current), L.current = "");
                        }),
                        onPointerMove: Me(
                          t.onPointerMove,
                          iu((Q) => {
                            const se = Q.target, q = A.current !== Q.clientX;
                            if (Q.currentTarget.contains(se) && q) {
                              const re = Q.clientX > A.current ? "right" : "left";
                              F.current = re, A.current = Q.clientX;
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
), ih = "MenuItem", rx = "menu.itemSelect", az = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, c = x.useRef(null), u = dm(ih, t.__scopeMenu), p = o_(ih, t.__scopeMenu), f = Fe(r, c), m = x.useRef(!1), h = /* @__PURE__ */ et(() => {
      const g = c.current;
      if (!i && g) {
        const w = new CustomEvent(rx, { bubbles: !0, cancelable: !0 });
        g.addEventListener(rx, (k) => s == null ? void 0 : s(k), { once: !0 }), Xh(g, w), w.defaultPrevented ? m.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ v.jsx(
      lz,
      {
        ...a,
        ref: f,
        disabled: i,
        onClick: Me(t.onClick, h),
        onPointerDown: (g) => {
          var w;
          (w = t.onPointerDown) == null || w.call(t, g), m.current = !0;
        },
        onPointerUp: Me(t.onPointerUp, (g) => {
          var w;
          m.current || (w = g.currentTarget) == null || w.click();
        }),
        onKeyDown: Me(t.onKeyDown, (g) => {
          i || g.target !== g.currentTarget || p.searchRef.current !== "" && g.key === " " || WD.includes(g.key) && (g.currentTarget.click(), g.preventDefault());
        })
      }
    );
  }, "MenuItem")
), lz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...c } = t, u = o_(ih, i), p = n_(i), f = x.useRef(null), m = Fe(r, f), [h, g] = x.useState(!1), [w, k] = x.useState("");
    return x.useEffect(() => {
      const S = f.current;
      S && k((S.textContent ?? "").trim());
    }, [c.children]), /* @__PURE__ */ v.jsx(
      oh.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? w,
        children: /* @__PURE__ */ v.jsx(HD, { asChild: !0, ...p, focusable: !s, children: /* @__PURE__ */ v.jsx(
          He.div,
          {
            role: "menuitem",
            "data-highlighted": h ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...c,
            ref: m,
            onPointerMove: Me(
              t.onPointerMove,
              iu((S) => {
                s ? u.onItemLeave(S) : (u.onItemEnter(S), S.defaultPrevented || S.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: Me(
              t.onPointerLeave,
              iu((S) => u.onItemLeave(S))
            ),
            onFocus: Me(t.onFocus, () => g(!0)),
            onBlur: Me(t.onBlur, () => g(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), cz = "MenuRadioGroup", [l8, c8] = Zo(
  cz,
  { value: void 0, onValueChange: /* @__PURE__ */ et(() => {
  }, "onValueChange") }
), uz = "MenuItemIndicator", [u8, d8] = Zo(
  uz,
  { checked: !1 }
), dz = "MenuSub", [f8, p8] = Zo(dz);
function s_(e) {
  return e ? "open" : "closed";
}
et(s_, "getOpenState");
function a_(e) {
  return e === "indeterminate";
}
et(a_, "isIndeterminate");
function fz(e) {
  return a_(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
et(fz, "getCheckedState");
function l_(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
et(l_, "focusFirst");
function c_(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
et(c_, "wrapArray");
function u_(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = c_(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
et(u_, "getNextMatch");
function d_(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, m = u.y, h = p.x, g = p.y;
    m > i != g > i && r < (h - f) * (i - m) / (g - m) + f && (s = !s);
  }
  return s;
}
et(d_, "isPointInPolygon");
function f_(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return d_(r, t);
}
et(f_, "isPointerInGraceArea");
function iu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
et(iu, "whenMouse");
var pz = Object.defineProperty, Fa = (e, t) => pz(e, "name", { value: t, configurable: !0 }), fm = "DropdownMenu", [hz, h8] = /* @__PURE__ */ yn(
  fm,
  [t_]
), Ha = t_(), [mz, p_] = hz(fm), gz = /* @__PURE__ */ Fa((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: c,
    modal: u = !0
  } = e, p = Ha(t), f = x.useRef(null), [m, h] = vr({
    prop: s,
    defaultProp: a ?? !1,
    onChange: c,
    caller: fm
  });
  return /* @__PURE__ */ v.jsx(
    mz,
    {
      scope: t,
      triggerId: kt(),
      triggerRef: f,
      contentId: kt(),
      open: m,
      onOpenChange: h,
      onOpenToggle: x.useCallback(() => h((g) => !g), [h]),
      modal: u,
      children: /* @__PURE__ */ v.jsx(QD, { ...p, open: m, onOpenChange: h, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), yz = "DropdownMenuTrigger", vz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Fa(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, c = p_(yz, i), u = Ha(i), p = Fe(r, c.triggerRef);
    return /* @__PURE__ */ v.jsx(ZD, { asChild: !0, ...u, children: /* @__PURE__ */ v.jsx(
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
        ref: p,
        onPointerDown: Me(t.onPointerDown, (f) => {
          !s && f.button === 0 && f.ctrlKey === !1 && (c.onOpenToggle(), c.open || f.preventDefault());
        }),
        onKeyDown: Me(t.onKeyDown, (f) => {
          s || (["Enter", " "].includes(f.key) && c.onOpenToggle(), f.key === "ArrowDown" && c.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(f.key) && f.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), xz = /* @__PURE__ */ Fa((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = Ha(t);
  return /* @__PURE__ */ v.jsx(tz, { ...i, ...r });
}, "DropdownMenuPortal"), wz = "DropdownMenuContent", bz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Fa(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = p_(wz, i), c = Ha(i), u = x.useRef(!1);
    return /* @__PURE__ */ v.jsx(
      rz,
      {
        id: a.contentId,
        "aria-labelledby": a.triggerId,
        ...c,
        ...s,
        ref: r,
        onCloseAutoFocus: Me(t.onCloseAutoFocus, (p) => {
          var f;
          u.current || (f = a.triggerRef.current) == null || f.focus(), u.current = !1, p.preventDefault();
        }),
        onInteractOutside: Me(t.onInteractOutside, (p) => {
          const f = p.detail.originalEvent, m = f.button === 0 && f.ctrlKey === !0, h = f.button === 2 || m;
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
), kz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Fa(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = Ha(i);
    return /* @__PURE__ */ v.jsx(az, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), _z = Object.defineProperty, Sr = (e, t) => _z(e, "name", { value: t, configurable: !0 }), pm = "Popover", [h_, m8] = /* @__PURE__ */ yn(pm, [
  so
]), hm = so(), [Sz, ls] = h_(pm), Cz = /* @__PURE__ */ Sr((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !1
  } = e, u = hm(t), p = x.useRef(null), [f, m] = x.useState(!1), [h, g] = x.useState(0), [w, k] = x.useState(0), [S, _] = vr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: pm
  });
  return /* @__PURE__ */ v.jsx(Au, { ...u, children: /* @__PURE__ */ v.jsx(
    Sz,
    {
      scope: t,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: h > 0,
      descriptionPresent: w > 0,
      setTitleCount: g,
      setDescriptionCount: k,
      triggerRef: p,
      open: S,
      onOpenChange: _,
      onOpenToggle: x.useCallback(() => _((C) => !C), [_]),
      hasCustomAnchor: f,
      onCustomAnchorAdd: x.useCallback(() => m(!0), []),
      onCustomAnchorRemove: x.useCallback(() => m(!1), []),
      modal: c,
      children: r
    }
  ) });
}, "Popover"), Ez = "PopoverTrigger", Nz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Sr(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = ls(Ez, i), c = hm(i), u = Fe(r, a.triggerRef), p = /* @__PURE__ */ v.jsx(
      He.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": mm(a.open),
        ...s,
        ref: u,
        onClick: Me(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? p : /* @__PURE__ */ v.jsx(Du, { asChild: !0, ...c, children: p });
  }, "PopoverTrigger")
), m_ = "PopoverPortal", [Mz, Pz] = h_(m_, {
  forceMount: void 0
}), Rz = /* @__PURE__ */ Sr((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = ls(m_, t);
  return /* @__PURE__ */ v.jsx(Mz, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(qn, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Oa, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), Sa = "PopoverContent", Iz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sr(function(t, r) {
    const i = Pz(Sa, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, c = ls(Sa, t.__scopePopover);
    return /* @__PURE__ */ v.jsx(qn, { present: s || c.open, children: c.modal ? /* @__PURE__ */ v.jsx(jz, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(Az, { ...a, ref: r }) });
  }, "PopoverContent")
), Tz = /* @__PURE__ */ Tn("PopoverContent.RemoveScroll"), jz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sr(function(t, r) {
    const i = ls(Sa, t.__scopePopover), s = x.useRef(null), a = Fe(r, s), c = x.useRef(!1), { nodes: u, registry: p } = _u();
    return x.useEffect(() => {
      const f = s.current;
      if (f) return Eu(f);
    }, []), /* @__PURE__ */ v.jsx(
      La,
      {
        as: Tz,
        allowPinchZoom: !0,
        shards: x.useMemo(
          () => [s, ...u.map((f) => ({ current: f }))],
          [s, u]
        ),
        children: /* @__PURE__ */ v.jsx(
          g_,
          {
            ...t,
            ref: a,
            branchNodes: u,
            branchRegistry: p,
            trapFocus: i.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Me(t.onCloseAutoFocus, (f) => {
              var m;
              f.preventDefault(), c.current || (m = i.triggerRef.current) == null || m.focus();
            }),
            onPointerDownOutside: Me(
              t.onPointerDownOutside,
              (f) => {
                const m = f.detail.originalEvent, h = m.button === 0 && m.ctrlKey === !0, g = m.button === 2 || h;
                c.current = g;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: Me(
              t.onFocusOutside,
              (f) => f.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), Az = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sr(function(t, r) {
    const i = ls(Sa, t.__scopePopover), s = x.useRef(!1), a = x.useRef(!1);
    return /* @__PURE__ */ v.jsx(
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
          var f, m;
          (f = t.onInteractOutside) == null || f.call(t, c), c.defaultPrevented || (s.current = !0, c.detail.originalEvent.type === "pointerdown" && (a.current = !0));
          const u = c.target;
          ((m = i.triggerRef.current) == null ? void 0 : m.contains(u)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && a.current && c.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), g_ = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sr(function(t, r) {
    const {
      __scopePopover: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: c,
      disableOutsidePointerEvents: u,
      onEscapeKeyDown: p,
      onPointerDownOutside: f,
      onFocusOutside: m,
      onInteractOutside: h,
      "aria-describedby": g,
      branchNodes: w,
      branchRegistry: k,
      ...S
    } = t, _ = ls(Sa, i), C = hm(i), [M, E] = x.useState(null), N = Fe(r, E);
    return Su(M), is(), /* @__PURE__ */ v.jsx(ku, { registry: k, children: /* @__PURE__ */ v.jsx(
      bu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: w,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ v.jsx(
          za,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: h,
            onEscapeKeyDown: p,
            onPointerDownOutside: f,
            onFocusOutside: m,
            onDismiss: () => _.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ v.jsx(
              zu,
              {
                "data-state": mm(_.open),
                role: "dialog",
                id: _.contentId,
                "aria-labelledby": _.titlePresent ? _.titleId : void 0,
                "aria-describedby": _.descriptionPresent ? y_(g, _.descriptionId) : g,
                ...C,
                ...S,
                ref: N,
                style: {
                  ...S.style,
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
function mm(e) {
  return e ? "open" : "closed";
}
Sr(mm, "getState");
function y_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Sr(y_, "concatAriaDescribedby");
var Dz = Object.defineProperty, zz = (e, t) => Dz(e, "name", { value: t, configurable: !0 });
function sh(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
zz(sh, "clamp");
var Oz = Object.defineProperty, Lz = (e, t) => Oz(e, "name", { value: t, configurable: !0 }), v_ = Object.freeze({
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
}), $z = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Lz(function(t, r) {
    return /* @__PURE__ */ v.jsx(
      He.span,
      {
        ...t,
        ref: r,
        style: { ...v_, ...t.style }
      }
    );
  }, "VisuallyHidden")
), Fz = Object.defineProperty, Xe = (e, t) => Fz(e, "name", { value: t, configurable: !0 }), ox = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, Hz = {
  RTL: "rtl"
}, Vz = [" ", "Enter", "ArrowUp", "ArrowDown"], Bz = [" ", "Enter"], ts = "Select", [Fu, gm, Wz] = /* @__PURE__ */ Nu(ts), [Jo, g8] = /* @__PURE__ */ yn(ts, [
  Wz,
  so
]), ym = so(), [Uz, ao] = Jo(ts), [Yz, Gz] = Jo(ts);
function x_(e) {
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
    name: m,
    autoComplete: h,
    disabled: g,
    required: w,
    form: k,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: S
  } = e, _ = ym(t), [C, M] = x.useState(null), [E, N] = x.useState(null), [D, R] = x.useState(!1), j = Mu(f), [O, B] = vr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: ts
  }), [Z, X] = vr({
    prop: c,
    defaultProp: u,
    onChange: p,
    caller: ts
  }), U = x.useRef(null), Y = x.useRef(!1), [I, W] = x.useState(null), L = /* @__PURE__ */ Xe((Q) => {
    W({
      value: Q,
      hasConsumerStoppedPropagation: Y.current
    }), X(Q);
  }, "handleUserSelect"), H = x.useRef(Z);
  x.useEffect(() => {
    const Q = k ? C == null ? void 0 : C.ownerDocument.getElementById(k) : C == null ? void 0 : C.form;
    if (Q instanceof HTMLFormElement) {
      const se = /* @__PURE__ */ Xe(() => X(H.current), "reset");
      return Q.addEventListener("reset", se), () => Q.removeEventListener("reset", se);
    }
  }, [k, C, X]);
  const $ = C ? !!k || !!C.closest("form") : !0, [F, A] = x.useState(/* @__PURE__ */ new Set()), T = kt(), z = Array.from(F).map((Q) => Q.props.value).join(";"), ee = x.useCallback((Q) => {
    A((se) => new Set(se).add(Q));
  }, []), oe = x.useCallback((Q) => {
    A((se) => {
      const q = new Set(se);
      return q.delete(Q), q;
    });
  }, []), J = {
    required: w,
    trigger: C,
    onTriggerChange: M,
    valueNode: E,
    onValueNodeChange: N,
    valueNodeHasChildren: D,
    onValueNodeHasChildrenChange: R,
    contentId: T,
    value: Z,
    onValueChange: X,
    hasConsumerStoppedPropagationRef: Y,
    userSelection: I,
    onUserSelect: L,
    open: O,
    onOpenChange: B,
    dir: j,
    triggerPointerDownPosRef: U,
    disabled: g,
    name: m,
    autoComplete: h,
    form: k,
    nativeOptions: F,
    nativeSelectKey: z,
    isFormControl: $
  };
  return /* @__PURE__ */ v.jsx(Au, { ..._, children: /* @__PURE__ */ v.jsx(Uz, { scope: t, ...J, children: /* @__PURE__ */ v.jsx(Fu.Provider, { scope: t, children: /* @__PURE__ */ v.jsx(
    Yz,
    {
      scope: t,
      onNativeOptionAdd: ee,
      onNativeOptionRemove: oe,
      children: k_(S) ? S(J) : r
    }
  ) }) }) });
}
Xe(x_, "SelectProvider");
var Xz = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ v.jsx(
    x_,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ v.jsx(
          vO,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), Kz = "SelectTrigger", qz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, c = ym(i), u = ao(Kz, i), p = u.disabled || s, f = Fe(r, u.onTriggerChange), m = gm(i), h = x.useRef("touch"), [g, w, k] = vm((_) => {
      const C = m().filter((N) => !N.disabled), M = C.find((N) => N.value === u.value), E = xm(C, _, M);
      E !== void 0 && u.onUserSelect(E.value);
    }), S = /* @__PURE__ */ Xe((_) => {
      p || (u.onOpenChange(!0), k()), _ && (u.triggerPointerDownPosRef.current = {
        x: Math.round(_.pageX),
        y: Math.round(_.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ v.jsx(Du, { asChild: !0, ...c, children: /* @__PURE__ */ v.jsx(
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
        disabled: p,
        "data-disabled": p ? "" : void 0,
        "data-placeholder": Va(u.value) ? "" : void 0,
        ...a,
        ref: f,
        onClick: Me(a.onClick, (_) => {
          _.currentTarget.focus(), h.current !== "mouse" && S(_);
        }),
        onPointerDown: Me(a.onPointerDown, (_) => {
          h.current = _.pointerType;
          const C = _.target;
          C.hasPointerCapture(_.pointerId) && C.releasePointerCapture(_.pointerId), _.button === 0 && _.ctrlKey === !1 && _.pointerType === "mouse" && (S(_), _.preventDefault());
        }),
        onKeyDown: Me(a.onKeyDown, (_) => {
          const C = g.current !== "";
          !(_.ctrlKey || _.altKey || _.metaKey) && _.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = _.isPropagationStopped(), w(_.key)), !(C && _.key === " ") && Vz.includes(_.key) && (S(), _.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), Qz = "SelectValue", Zz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: c, placeholder: u = "", ...p } = t, f = ao(Qz, i), { onValueNodeHasChildrenChange: m } = f, h = c !== void 0, g = Fe(r, f.onValueNodeChange);
    dt(() => {
      m(h);
    }, [m, h]);
    const w = Va(f.value);
    return /* @__PURE__ */ v.jsx(
      He.span,
      {
        ...p,
        asChild: w ? !1 : p.asChild,
        ref: g,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ v.jsx(x.Fragment, { children: w ? u : c }, w ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), Jz = "SelectPortal", [eO, tO] = Jo(Jz, {
  forceMount: void 0
}), nO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ v.jsx(eO, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ v.jsx(Oa, { asChild: !0, ...i }) });
}, "SelectPortal"), Yo = "SelectContent", rO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const i = tO(Yo, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, c = ao(Yo, t.__scopeSelect), [u, p] = x.useState();
    return dt(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ v.jsx(qn, { present: s || c.open, children: ({ present: f }) => f ? /* @__PURE__ */ v.jsx(sO, { ...a, ref: r }) : /* @__PURE__ */ v.jsx(oO, { ...a, fragment: u }) });
  }, "SelectContent")
), oO = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? Aa.createPortal(
    /* @__PURE__ */ v.jsx(w_, { scope: i, children: /* @__PURE__ */ v.jsx(Fu.Slot, { scope: i, children: /* @__PURE__ */ v.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), Cn = 10, [w_, Hu] = Jo(Yo), iO = /* @__PURE__ */ Tn("SelectContent.RemoveScroll"), sO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = ox.ItemAligned,
      onCloseAutoFocus: a,
      onEscapeKeyDown: c,
      onPointerDownOutside: u,
      //
      // PopperContent props
      side: p,
      sideOffset: f,
      align: m,
      alignOffset: h,
      arrowPadding: g,
      collisionBoundary: w,
      collisionPadding: k,
      sticky: S,
      hideWhenDetached: _,
      avoidCollisions: C,
      //
      ...M
    } = t, E = ao(Yo, i), [N, D] = x.useState(null), [R, j] = x.useState(null), O = Fe(r, D), [B, Z] = x.useState(null), [X, U] = x.useState(
      null
    ), Y = gm(i), [I, W] = x.useState(!1), L = x.useRef(!1), H = x.useRef(!1), $ = x.useRef(!1);
    x.useEffect(() => {
      if (N) return Eu(N);
    }, [N]), is();
    const F = x.useCallback(
      (ae) => {
        const [me, ...ge] = Y().map((xe) => xe.ref.current), [ce] = ge.slice(-1), fe = document.activeElement;
        for (const xe of ae)
          if (xe === fe || (xe == null || xe.scrollIntoView({ block: "nearest" }), xe === me && R && (R.scrollTop = 0), xe === ce && R && (R.scrollTop = R.scrollHeight), xe == null || xe.focus(), document.activeElement !== fe)) return;
      },
      [Y, R]
    ), A = x.useCallback(
      () => F([B, N]),
      [F, B, N]
    );
    x.useEffect(() => {
      I && A();
    }, [I, A]);
    const { onOpenChange: T, triggerPointerDownPosRef: z } = E;
    x.useEffect(() => {
      if (N) {
        let ae = { x: 0, y: 0 };
        const me = /* @__PURE__ */ Xe((ce) => {
          var fe, xe;
          ae = {
            x: Math.abs(Math.round(ce.pageX) - (((fe = z.current) == null ? void 0 : fe.x) ?? 0)),
            y: Math.abs(Math.round(ce.pageY) - (((xe = z.current) == null ? void 0 : xe.y) ?? 0))
          };
        }, "handlePointerMove"), ge = /* @__PURE__ */ Xe((ce) => {
          ae.x <= 10 && ae.y <= 10 ? ce.preventDefault() : ce.composedPath().includes(N) || T(!1), document.removeEventListener("pointermove", me), z.current = null;
        }, "handlePointerUp");
        return z.current !== null && (document.addEventListener("pointermove", me), document.addEventListener("pointerup", ge, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", me), document.removeEventListener("pointerup", ge, { capture: !0 });
        };
      }
    }, [N, T, z]), x.useEffect(() => {
      const ae = /* @__PURE__ */ Xe(() => T(!1), "close");
      return window.addEventListener("blur", ae), window.addEventListener("resize", ae), () => {
        window.removeEventListener("blur", ae), window.removeEventListener("resize", ae);
      };
    }, [T]);
    const [ee, oe] = vm((ae) => {
      const me = Y().filter((fe) => !fe.disabled), ge = me.find((fe) => fe.ref.current === document.activeElement), ce = xm(me, ae, ge);
      ce && setTimeout(() => {
        var fe;
        return (fe = ce.ref.current) == null ? void 0 : fe.focus();
      });
    }), J = x.useCallback(
      (ae, me, ge) => {
        const ce = !H.current;
        ce && (H.current = !0);
        const fe = !L.current && !ge;
        E.value !== void 0 && E.value === me || fe ? (Z(ae), fe && (L.current = !0)) : ce && Z(ae);
      },
      [E.value]
    ), Q = x.useCallback(() => N == null ? void 0 : N.focus(), [N]), se = x.useCallback(
      (ae, me, ge) => {
        if (!ae) return;
        const ce = !$.current;
        ce && ($.current = !0);
        const fe = !L.current && !ge;
        (E.value !== void 0 && E.value === me || fe || ce) && U(ae);
      },
      [E.value]
    ), q = s === ox.Popper ? ix : aO, re = q === ix ? {
      side: p,
      sideOffset: f,
      align: m,
      alignOffset: h,
      arrowPadding: g,
      collisionBoundary: w,
      collisionPadding: k,
      sticky: S,
      hideWhenDetached: _,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ v.jsx(
      w_,
      {
        scope: i,
        content: N,
        viewport: R,
        onViewportChange: j,
        itemRefCallback: J,
        selectedItem: B,
        onItemLeave: Q,
        itemTextRefCallback: se,
        focusSelectedItem: A,
        selectedItemText: X,
        position: s,
        isPositioned: I,
        searchRef: ee,
        children: /* @__PURE__ */ v.jsx(La, { as: iO, allowPinchZoom: !0, children: /* @__PURE__ */ v.jsx(
          bu,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (ae) => {
              ae.preventDefault();
            },
            onUnmountAutoFocus: Me(a, (ae) => {
              var me;
              (me = E.trigger) == null || me.focus({ preventScroll: !0 }), ae.preventDefault();
            }),
            children: /* @__PURE__ */ v.jsx(
              za,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: c,
                onPointerDownOutside: u,
                onFocusOutside: (ae) => ae.preventDefault(),
                onDismiss: () => E.onOpenChange(!1),
                children: /* @__PURE__ */ v.jsx(
                  q,
                  {
                    role: "listbox",
                    id: E.contentId,
                    "data-state": E.open ? "open" : "closed",
                    dir: E.dir,
                    onContextMenu: (ae) => ae.preventDefault(),
                    ...M,
                    ...re,
                    onPlaced: () => W(!0),
                    ref: O,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...M.style
                    },
                    onKeyDown: Me(M.onKeyDown, (ae) => {
                      const me = ae.ctrlKey || ae.altKey || ae.metaKey;
                      if (ae.key === "Tab" && ae.preventDefault(), !me && ae.key.length === 1 && oe(ae.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ae.key)) {
                        let ce = Y().filter((fe) => !fe.disabled).map((fe) => fe.ref.current);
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
), aO = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, c = ao(Yo, i), u = Hu(Yo, i), [p, f] = x.useState(null), [m, h] = x.useState(null), g = Fe(r, h), w = gm(i), k = x.useRef(!1), S = x.useRef(!0), { viewport: _, selectedItem: C, selectedItemText: M, focusSelectedItem: E } = u, N = x.useCallback(() => {
    if (c.trigger && c.valueNode && p && m && _ && C && M) {
      const O = c.trigger.getBoundingClientRect(), B = m.getBoundingClientRect(), Z = c.valueNode.getBoundingClientRect(), X = M.getBoundingClientRect();
      if (c.dir !== Hz.RTL) {
        const ge = X.left - B.left, ce = Z.left - ge, fe = O.left - ce, xe = O.width + fe, je = Math.max(xe, B.width), Re = window.innerWidth - Cn, Ke = sh(ce, [
          Cn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Cn, Re - je)
        ]);
        p.style.minWidth = xe + "px", p.style.left = Ke + "px";
      } else {
        const ge = B.right - X.right, ce = window.innerWidth - Z.right - ge, fe = window.innerWidth - O.right - ce, xe = O.width + fe, je = Math.max(xe, B.width), Re = window.innerWidth - Cn, Ke = sh(ce, [
          Cn,
          Math.max(Cn, Re - je)
        ]);
        p.style.minWidth = xe + "px", p.style.right = Ke + "px";
      }
      const U = w(), Y = window.innerHeight - Cn * 2, I = _.scrollHeight, W = window.getComputedStyle(m), L = parseInt(W.borderTopWidth, 10), H = parseInt(W.paddingTop, 10), $ = parseInt(W.borderBottomWidth, 10), F = parseInt(W.paddingBottom, 10), A = L + H + I + F + $, T = Math.min(C.offsetHeight * 5, A), z = window.getComputedStyle(_), ee = parseInt(z.paddingTop, 10), oe = parseInt(z.paddingBottom, 10), J = O.top + O.height / 2 - Cn, Q = Y - J, se = C.offsetHeight / 2, q = C.offsetTop + se, re = L + H + q, ae = A - re;
      if (re <= J) {
        const ge = U.length > 0 && C === U[U.length - 1].ref.current;
        p.style.bottom = "0px";
        const ce = m.clientHeight - _.offsetTop - _.offsetHeight, fe = Math.max(
          Q,
          se + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ge ? oe : 0) + ce + $
        ), xe = re + fe;
        p.style.height = xe + "px";
      } else {
        const ge = U.length > 0 && C === U[0].ref.current;
        p.style.top = "0px";
        const fe = Math.max(
          J,
          L + _.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ge ? ee : 0) + se
        ) + ae;
        p.style.height = fe + "px", _.scrollTop = re - J + _.offsetTop;
      }
      p.style.margin = `${Cn}px 0`, p.style.minHeight = T + "px", p.style.maxHeight = Y + "px", s == null || s(), requestAnimationFrame(() => k.current = !0);
    }
  }, [
    w,
    c.trigger,
    c.valueNode,
    p,
    m,
    _,
    C,
    M,
    c.dir,
    s
  ]);
  dt(() => N(), [N]);
  const [D, R] = x.useState();
  dt(() => {
    m && R(window.getComputedStyle(m).zIndex);
  }, [m]);
  const j = x.useCallback(
    (O) => {
      O && S.current === !0 && (N(), E == null || E(), S.current = !1);
    },
    [N, E]
  );
  return /* @__PURE__ */ v.jsx(
    lO,
    {
      scope: i,
      contentWrapper: p,
      shouldExpandOnScrollRef: k,
      onScrollButtonChange: j,
      children: /* @__PURE__ */ v.jsx(
        "div",
        {
          ref: f,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: D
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
}, "SelectItemAlignedPosition")), ix = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = Cn,
    ...c
  } = t, u = ym(i);
  return /* @__PURE__ */ v.jsx(
    zu,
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
}, "SelectPopperPosition")), [lO, cO] = Jo(Yo, {}), sx = "SelectViewport", uO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, c = Hu(sx, i), u = cO(sx, i), p = Fe(r, c.onViewportChange), f = x.useRef(0);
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
      /* @__PURE__ */ v.jsx(Fu.Slot, { scope: i, children: /* @__PURE__ */ v.jsx(
        He.div,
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
          onScroll: Me(a.onScroll, (m) => {
            const h = m.currentTarget, { contentWrapper: g, shouldExpandOnScrollRef: w } = u;
            if (w != null && w.current && g) {
              const k = Math.abs(f.current - h.scrollTop);
              if (k > 0) {
                const S = window.innerHeight - Cn * 2, _ = parseFloat(g.style.minHeight), C = parseFloat(g.style.height), M = Math.max(_, C);
                if (M < S) {
                  const E = M + k, N = Math.min(S, E), D = E - N;
                  g.style.height = N + "px", g.style.bottom === "0px" && (h.scrollTop = D > 0 ? D : 0, g.style.justifyContent = "flex-end");
                }
              }
            }
            f.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), dO = "SelectGroup", [y8, v8] = Jo(dO), ah = "SelectItem", [fO, b_] = Jo(ah), pO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: c,
      ...u
    } = t, p = ao(ah, i), f = Hu(ah, i), m = p.value === s, [h, g] = x.useState(c ?? ""), [w, k] = x.useState(!1), S = gn(
      (N) => {
        var D;
        return (D = f.itemRefCallback) == null ? void 0 : D.call(f, N, s, a);
      }
    ), _ = Fe(r, S), C = kt(), M = x.useRef("touch");
    function E(N) {
      p.hasConsumerStoppedPropagationRef.current = N.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return Xe(E, "handleSelect"), /* @__PURE__ */ v.jsx(
      fO,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: m,
        onItemTextChange: x.useCallback((N) => {
          g((D) => D || ((N == null ? void 0 : N.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ v.jsx(
          Fu.ItemSlot,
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
                "data-highlighted": w ? "" : void 0,
                "aria-selected": m && w,
                "data-state": m ? "checked" : "unchecked",
                "aria-disabled": a || void 0,
                "data-disabled": a ? "" : void 0,
                tabIndex: a ? void 0 : -1,
                ...u,
                ref: _,
                onFocus: Me(u.onFocus, () => k(!0)),
                onBlur: Me(u.onBlur, () => k(!1)),
                onClick: Me(u.onClick, (N) => {
                  a || M.current !== "mouse" && E(N);
                }),
                onPointerUp: Me(u.onPointerUp, (N) => {
                  a || M.current === "mouse" && E(N);
                }),
                onPointerDown: Me(u.onPointerDown, (N) => {
                  M.current = N.pointerType;
                }),
                onPointerMove: Me(u.onPointerMove, (N) => {
                  var D;
                  M.current = N.pointerType, a ? (D = f.onItemLeave) == null || D.call(f) : M.current === "mouse" && N.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Me(u.onPointerLeave, (N) => {
                  var D;
                  N.currentTarget === document.activeElement && ((D = f.onItemLeave) == null || D.call(f));
                }),
                onKeyDown: Me(u.onKeyDown, (N) => {
                  var R;
                  a || N.target !== N.currentTarget || ((R = f.searchRef) == null ? void 0 : R.current) !== "" && N.key === " " || (Bz.includes(N.key) && E(N), N.key === " " && N.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Ec = "SelectItemText", hO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...c } = t, u = ao(Ec, i), p = Hu(Ec, i), f = b_(Ec, i), m = Gz(Ec, i), [h, g] = x.useState(null), w = gn(
      (E) => {
        var N;
        return (N = p.itemTextRefCallback) == null ? void 0 : N.call(p, E, f.value, f.disabled);
      }
    ), k = Fe(
      r,
      g,
      f.onItemTextChange,
      w
    ), S = h == null ? void 0 : h.textContent, _ = x.useMemo(
      () => /* @__PURE__ */ v.jsx("option", { value: f.value, disabled: f.disabled, children: S }, f.value),
      [f.disabled, f.value, S]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: M } = m;
    return dt(() => (C(_), () => M(_)), [C, M, _]), /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
      /* @__PURE__ */ v.jsx(He.span, { id: f.textId, ...c, ref: k }),
      f.isSelected && u.valueNode && !u.valueNodeHasChildren && !Va(u.value) ? Aa.createPortal(c.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), mO = "SelectItemIndicator", gO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return b_(mO, i).isSelected ? /* @__PURE__ */ v.jsx(He.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), yO = "SelectBubbleInput", vO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function({ __scopeSelect: t, ...r }, i) {
    const s = ao(yO, t), { value: a, onValueChange: c, required: u, disabled: p, name: f, autoComplete: m, form: h, userSelection: g } = s, { nativeOptions: w, nativeSelectKey: k } = s, S = x.useRef(null), _ = Fe(i, S), C = a ?? "", M = x.useRef(C), E = x.useRef(g), N = x.useRef(!1), D = Array.from(w).some(
      (R) => (R.props.value ?? "") === ""
    );
    return x.useEffect(() => {
      const R = S.current;
      if (!R) return;
      const j = window.HTMLSelectElement.prototype, B = Object.getOwnPropertyDescriptor(
        j,
        "value"
      ).set, Z = g !== null && g !== E.current;
      E.current = g;
      const X = M.current !== C;
      M.current = C;
      const U = Z && X;
      if (Z && !X && g.value !== C && !g.hasConsumerStoppedPropagation && B) {
        N.current = !0;
        try {
          B.call(R, g.value), R.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          N.current = !1, B.call(R, C);
        }
        return;
      }
      const Y = U && !g.hasConsumerStoppedPropagation;
      if (X && B) {
        const I = new Event("change", { bubbles: Y });
        B.call(R, C), R.dispatchEvent(I);
      }
    }, [C, g]), /* @__PURE__ */ v.jsxs(
      He.select,
      {
        "aria-hidden": !0,
        required: u,
        tabIndex: -1,
        name: f,
        autoComplete: m,
        disabled: p,
        form: h,
        onChange: (R) => {
          N.current || c(R.target.value);
        },
        ...r,
        style: { ...v_, ...r.style },
        ref: _,
        defaultValue: C,
        children: [
          Va(a) && !D ? /* @__PURE__ */ v.jsx("option", { value: "" }) : null,
          Array.from(w)
        ]
      },
      k
    );
  }, "SelectBubbleInput")
);
function k_(e) {
  return typeof e == "function";
}
Xe(k_, "isFunction");
function Va(e) {
  return e === "" || e === void 0;
}
Xe(Va, "shouldShowPlaceholder");
function vm(e) {
  const t = gn(e), r = x.useRef(""), i = x.useRef(0), s = x.useCallback(
    (c) => {
      const u = r.current + c;
      t(u);
      function p(f) {
        r.current = f, window.clearTimeout(i.current), f !== "" && (i.current = window.setTimeout(() => p(""), 1e3));
      }
      Xe(p, "updateSearch"), p(u);
    },
    [t]
  ), a = x.useCallback(() => {
    r.current = "", window.clearTimeout(i.current);
  }, []);
  return x.useEffect(() => () => window.clearTimeout(i.current), []), [r, s, a];
}
Xe(vm, "useTypeaheadSearch");
function xm(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = __(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
Xe(xm, "findNextItem");
function __(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Xe(__, "wrapArray");
var xO = Object.defineProperty, to = (e, t) => xO(e, "name", { value: t, configurable: !0 }), wm = "Switch", [wO, x8] = /* @__PURE__ */ yn(wm), [bO, bm] = wO(wm);
function S_(e) {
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
    value: m = "on",
    // @ts-expect-error
    internal_do_not_use_render: h
  } = e, [g, w] = vr({
    prop: r,
    defaultProp: s ?? !1,
    onChange: p,
    caller: wm
  }), [k, S] = x.useState(null), [_, C] = x.useState(null), [M, E] = x.useState(null), N = k ? !!c || !!k.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), D = {
    checked: g,
    setChecked: w,
    disabled: a,
    control: k,
    setControl: S,
    name: u,
    form: c,
    value: m,
    userClick: M,
    onUserClick: E,
    required: f,
    defaultChecked: s,
    isFormControl: N,
    bubbleInput: _,
    setBubbleInput: C
  };
  return /* @__PURE__ */ v.jsx(bO, { scope: t, ...D, children: C_(h) ? h(D) : i });
}
to(S_, "SwitchProvider");
var kO = "SwitchTrigger", _O = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ to(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      form: c,
      value: u,
      disabled: p,
      checked: f,
      required: m,
      setControl: h,
      setChecked: g,
      onUserClick: w,
      isFormControl: k,
      bubbleInput: S
    } = bm(kO, t), _ = Fe(s, h), C = x.useRef(f);
    return x.useEffect(() => {
      const M = c ? a == null ? void 0 : a.ownerDocument.getElementById(c) : a == null ? void 0 : a.form;
      if (M instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ to(() => g(C.current), "reset");
        return M.addEventListener("reset", E), () => M.removeEventListener("reset", E);
      }
    }, [a, c, g]), /* @__PURE__ */ v.jsx(
      He.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": f,
        "aria-required": m,
        "data-state": km(f),
        "data-disabled": p ? "" : void 0,
        disabled: p,
        value: u,
        ...i,
        ref: _,
        onClick: Me(r, (M) => {
          const E = M.isPropagationStopped();
          w({ requestedChecked: !f, hasConsumerStoppedPropagation: E }), g((N) => !N), S && k && (E || M.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), SO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ to(function(t, r) {
    const {
      __scopeSwitch: i,
      name: s,
      checked: a,
      defaultChecked: c,
      required: u,
      disabled: p,
      value: f,
      onCheckedChange: m,
      form: h,
      ...g
    } = t;
    return /* @__PURE__ */ v.jsx(
      S_,
      {
        __scopeSwitch: i,
        checked: a,
        defaultChecked: c,
        disabled: p,
        required: u,
        onCheckedChange: m,
        name: s,
        form: h,
        value: f,
        internal_do_not_use_render: ({ isFormControl: w }) => /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx(
            _O,
            {
              ...g,
              ref: r,
              __scopeSwitch: i
            }
          ),
          w && /* @__PURE__ */ v.jsx(
            MO,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), CO = "SwitchThumb", EO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ to(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = bm(CO, i);
    return /* @__PURE__ */ v.jsx(
      He.span,
      {
        "data-state": km(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), NO = "SwitchBubbleInput", MO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ to(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      userClick: c,
      checked: u,
      defaultChecked: p,
      required: f,
      disabled: m,
      name: h,
      value: g,
      form: w,
      bubbleInput: k,
      setBubbleInput: S
    } = bm(NO, t), _ = Fe(s, S), C = am(a), M = x.useRef(!1), E = x.useRef(u), N = x.useRef(c), D = x.useRef(null);
    x.useEffect(() => {
      const j = k;
      if (!j) return;
      const O = window.HTMLInputElement.prototype, Z = Object.getOwnPropertyDescriptor(
        O,
        "checked"
      ).set;
      if (!Z)
        return;
      const X = E.current !== u;
      E.current = u;
      const U = c !== null && c !== N.current;
      if (N.current = c, U)
        D.current = X ? null : c, X && Z.call(j, u), j.dispatchEvent(
          new Event("click", { bubbles: !c.hasConsumerStoppedPropagation })
        );
      else if (X) {
        const Y = D.current;
        D.current = null;
        const I = (Y == null ? void 0 : Y.requestedChecked) === u;
        M.current = !0, Z.call(j, u), j.dispatchEvent(
          new Event("click", {
            bubbles: !(I && Y.hasConsumerStoppedPropagation)
          })
        ), M.current = !1;
      }
    }, [k, u, c]);
    const R = x.useRef(u);
    return /* @__PURE__ */ v.jsx(
      He.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: p ?? R.current,
        required: f,
        disabled: m,
        name: h,
        value: g,
        form: w,
        ...i,
        tabIndex: -1,
        ref: _,
        onClick: Me(r, (j) => {
          M.current && j.stopPropagation();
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
function C_(e) {
  return typeof e == "function";
}
to(C_, "isFunction");
function km(e) {
  return e ? "checked" : "unchecked";
}
to(km, "getState");
var PO = Object.defineProperty, bt = (e, t) => PO(e, "name", { value: t, configurable: !0 }), [_m, w8] = /* @__PURE__ */ yn("Tooltip", [
  so
]), Sm = so(), RO = "TooltipProvider", IO = 700, lh = "tooltip.open", [TO, Cm] = _m(RO), jO = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = IO,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, c = x.useRef(!0), u = x.useRef(!1), p = x.useRef(0);
  return x.useEffect(() => {
    const f = p.current;
    return () => window.clearTimeout(f);
  }, []), /* @__PURE__ */ v.jsx(
    TO,
    {
      scope: t,
      isOpenDelayedRef: c,
      delayDuration: r,
      onOpen: x.useCallback(() => {
        i <= 0 || (window.clearTimeout(p.current), c.current = !1);
      }, [i]),
      onClose: x.useCallback(() => {
        i <= 0 || (window.clearTimeout(p.current), p.current = window.setTimeout(
          () => c.current = !0,
          i
        ));
      }, [i]),
      isPointerInTransitRef: u,
      onPointerInTransitChange: x.useCallback((f) => {
        u.current = f;
      }, []),
      disableHoverableContent: s,
      children: a
    }
  );
}, "TooltipProvider"), ch = "Tooltip", [AO, Ba] = _m(ch), DO = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: c,
    delayDuration: u
  } = e, p = Cm(ch, e.__scopeTooltip), f = Sm(t), [m, h] = x.useState(null), [g, w] = x.useState(void 0), k = kt(), S = x.useRef(0), _ = c ?? p.disableHoverableContent, C = u ?? p.delayDuration, M = x.useRef(!1), [E, N] = vr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ bt((Z) => {
      Z ? (p.onOpen(), document.dispatchEvent(new CustomEvent(lh))) : p.onClose(), a == null || a(Z);
    }, "onChange"),
    caller: ch
  }), D = x.useMemo(() => E ? M.current ? "delayed-open" : "instant-open" : "closed", [E]), R = x.useCallback(() => {
    window.clearTimeout(S.current), S.current = 0, M.current = !1, N(!0);
  }, [N]), j = x.useCallback(() => {
    window.clearTimeout(S.current), S.current = 0, N(!1);
  }, [N]), O = x.useCallback(() => {
    window.clearTimeout(S.current), S.current = window.setTimeout(() => {
      M.current = !0, N(!0), S.current = 0;
    }, C);
  }, [C, N]);
  x.useEffect(() => () => {
    S.current && (window.clearTimeout(S.current), S.current = 0);
  }, []);
  const B = g ?? k;
  return /* @__PURE__ */ v.jsx(Au, { ...f, children: /* @__PURE__ */ v.jsx(
    AO,
    {
      scope: t,
      contentId: B,
      setContentId: w,
      open: E,
      stateAttribute: D,
      trigger: m,
      onTriggerChange: h,
      onTriggerEnter: x.useCallback(() => {
        p.isOpenDelayedRef.current ? O() : R();
      }, [p.isOpenDelayedRef, O, R]),
      onTriggerLeave: x.useCallback(() => {
        _ ? j() : (window.clearTimeout(S.current), S.current = 0);
      }, [j, _]),
      onOpen: R,
      onClose: j,
      disableHoverableContent: _,
      children: r
    }
  ) });
}, "Tooltip"), ax = "TooltipTrigger", zO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, c = Ba(ax, i), u = Cm(ax, i), p = Sm(i), f = x.useRef(null), m = Fe(r, f, c.onTriggerChange), h = x.useRef(!1), g = x.useRef(!1), w = x.useCallback(() => h.current = !1, []);
    return x.useEffect(() => () => document.removeEventListener("pointerup", w), [w]), /* @__PURE__ */ v.jsx(Du, { asChild: !0, ...p, children: /* @__PURE__ */ v.jsx(
      He.button,
      {
        "aria-describedby": c.open ? A_(s, c.contentId) : s,
        "data-state": c.stateAttribute,
        ...a,
        ref: m,
        onPointerMove: Me(t.onPointerMove, (k) => {
          k.pointerType !== "touch" && !g.current && !u.isPointerInTransitRef.current && (c.onTriggerEnter(), g.current = !0);
        }),
        onPointerLeave: Me(t.onPointerLeave, () => {
          c.onTriggerLeave(), g.current = !1;
        }),
        onPointerDown: Me(t.onPointerDown, () => {
          c.open && c.onClose(), h.current = !0, document.addEventListener("pointerup", w, { once: !0 });
        }),
        onFocus: Me(t.onFocus, () => {
          h.current || c.onOpen();
        }),
        onBlur: Me(t.onBlur, c.onClose),
        onClick: Me(t.onClick, c.onClose)
      }
    ) });
  }, "TooltipTrigger")
), E_ = "TooltipPortal", [OO, LO] = _m(E_, {
  forceMount: void 0
}), $O = /* @__PURE__ */ bt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = Ba(E_, t);
  return /* @__PURE__ */ v.jsx(OO, { scope: t, forceMount: r, children: /* @__PURE__ */ v.jsx(qn, { present: r || a.open, children: /* @__PURE__ */ v.jsx(Oa, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), Ca = "TooltipContent", FO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const i = LO(Ca, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...c } = t, u = Ba(Ca, t.__scopeTooltip);
    return /* @__PURE__ */ v.jsx(qn, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ v.jsx(N_, { side: a, ...c, ref: r }) : /* @__PURE__ */ v.jsx(HO, { side: a, ...c, ref: r }) });
  }, "TooltipContent")
), HO = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ bt(function(t, r) {
  const i = Ba(Ca, t.__scopeTooltip), s = Cm(Ca, t.__scopeTooltip), a = x.useRef(null), c = Fe(r, a), [u, p] = x.useState(null), { trigger: f, onClose: m } = i, h = a.current, { onPointerInTransitChange: g } = s, w = x.useCallback(() => {
    p(null), g(!1);
  }, [g]), k = x.useCallback(
    (S, _) => {
      const C = S.currentTarget, M = { x: S.clientX, y: S.clientY }, E = M_(M, C.getBoundingClientRect()), N = P_(M, E), D = R_(_.getBoundingClientRect()), R = T_([...N, ...D]);
      p(R), g(!0);
    },
    [g]
  );
  return x.useEffect(() => () => w(), [w]), x.useEffect(() => {
    if (f && h) {
      const S = /* @__PURE__ */ bt((C) => k(C, h), "handleTriggerLeave"), _ = /* @__PURE__ */ bt((C) => k(C, f), "handleContentLeave");
      return f.addEventListener("pointerleave", S), h.addEventListener("pointerleave", _), () => {
        f.removeEventListener("pointerleave", S), h.removeEventListener("pointerleave", _);
      };
    }
  }, [f, h, k, w]), x.useEffect(() => {
    if (u) {
      const S = /* @__PURE__ */ bt((_) => {
        const C = _.target, M = { x: _.clientX, y: _.clientY }, E = (f == null ? void 0 : f.contains(C)) || (h == null ? void 0 : h.contains(C)), N = !I_(M, u);
        E ? w() : N && (w(), m());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", S), () => document.removeEventListener("pointermove", S);
    }
  }, [f, h, u, m, w]), /* @__PURE__ */ v.jsx(N_, { ...t, ref: c });
}, "TooltipContentHoverable")), VO = /* @__PURE__ */ $k("TooltipContent"), N_ = /* @__PURE__ */ x.forwardRef(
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
    } = t, m = Ba(Ca, i), h = Sm(i), { onClose: g } = m, [w, k] = x.useState(null), S = Fe(r, k);
    Su(w), x.useEffect(() => (document.addEventListener(lh, g), () => document.removeEventListener(lh, g)), [g]), x.useEffect(() => {
      if (m.trigger) {
        const C = /* @__PURE__ */ bt((M) => {
          M.target instanceof Node && M.target.contains(m.trigger) && g();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [m.trigger, g]);
    const { setContentId: _ } = m;
    return dt(() => (_(c), () => {
      _(void 0);
    }), [c, _]), /* @__PURE__ */ v.jsx(
      za,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: p,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: g,
        children: /* @__PURE__ */ v.jsxs(
          zu,
          {
            "data-state": m.stateAttribute,
            role: a ? void 0 : "tooltip",
            id: a ? void 0 : m.contentId,
            ...h,
            ...f,
            ref: S,
            style: {
              ...f.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ v.jsx(VO, { children: s }),
              a ? /* @__PURE__ */ v.jsx($z, { id: m.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function M_(e, t) {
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
bt(M_, "getExitSideFromRect");
function P_(e, t, r = 5) {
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
bt(P_, "getPaddedExitPoints");
function R_(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
bt(R_, "getPointsFromRect");
function I_(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, m = u.y, h = p.x, g = p.y;
    m > i != g > i && r < (h - f) * (i - m) / (g - m) + f && (s = !s);
  }
  return s;
}
bt(I_, "isPointInPolygon");
function T_(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), j_(t);
}
bt(T_, "getHull");
function j_(e) {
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
bt(j_, "getHullPresorted");
function A_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
bt(A_, "concatAriaDescribedby");
const lx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, cx = fk, BO = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return cx(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, c = Object.keys(s).map((f) => {
    const m = r == null ? void 0 : r[f], h = a == null ? void 0 : a[f];
    if (m === null) return null;
    const g = lx(m) || lx(h);
    return s[f][g];
  }), u = r && Object.entries(r).reduce((f, m) => {
    let [h, g] = m;
    return g === void 0 || (f[h] = g), f;
  }, {}), p = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((f, m) => {
    let { class: h, className: g, ...w } = m;
    return Object.entries(w).every((k) => {
      let [S, _] = k;
      return Array.isArray(_) ? _.includes({
        ...a,
        ...u
      }[S]) : {
        ...a,
        ...u
      }[S] === _;
    }) ? [
      ...f,
      h,
      g
    ] : f;
  }, []);
  return cx(e, c, p, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var ux = 1, WO = 0.9, UO = 0.8, YO = 0.17, xp = 0.1, wp = 0.999, GO = 0.9999, XO = 0.99, KO = /[\\\/_+.#"@\[\(\{&]/, qO = /[\\\/_+.#"@\[\(\{&]/g, QO = /[\s-]/, D_ = /[\s-]/g;
function uh(e, t, r, i, s, a, c) {
  if (a === t.length) return s === e.length ? ux : XO;
  var u = `${s},${a}`;
  if (c[u] !== void 0) return c[u];
  for (var p = i.charAt(a), f = r.indexOf(p, s), m = 0, h, g, w, k; f >= 0; ) h = uh(e, t, r, i, f + 1, a + 1, c), h > m && (f === s ? h *= ux : KO.test(e.charAt(f - 1)) ? (h *= UO, w = e.slice(s, f - 1).match(qO), w && s > 0 && (h *= Math.pow(wp, w.length))) : QO.test(e.charAt(f - 1)) ? (h *= WO, k = e.slice(s, f - 1).match(D_), k && s > 0 && (h *= Math.pow(wp, k.length))) : (h *= YO, s > 0 && (h *= Math.pow(wp, f - s))), e.charAt(f) !== t.charAt(a) && (h *= GO)), (h < xp && r.charAt(f - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(f - 1) !== i.charAt(a)) && (g = uh(e, t, r, i, f + 1, a + 2, c), g * xp > h && (h = g * xp)), h > m && (m = h), f = r.indexOf(p, f + 1);
  return c[u] = m, m;
}
function dx(e) {
  return e.toLowerCase().replace(D_, " ");
}
function ZO(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, uh(e, t, dx(e), dx(t), 0, 0, {});
}
var ta = '[cmdk-group=""]', bp = '[cmdk-group-items=""]', JO = '[cmdk-group-heading=""]', z_ = '[cmdk-item=""]', fx = `${z_}:not([aria-disabled="true"])`, dh = "cmdk-item-select", Li = "data-value", eL = (e, t, r) => ZO(e, t, r), O_ = x.createContext(void 0), Wa = () => x.useContext(O_), L_ = x.createContext(void 0), Em = () => x.useContext(L_), $_ = x.createContext(void 0), F_ = x.forwardRef((e, t) => {
  let r = $i(() => {
    var z, ee;
    return { search: "", value: (ee = (z = e.value) != null ? z : e.defaultValue) != null ? ee : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = $i(() => /* @__PURE__ */ new Set()), s = $i(() => /* @__PURE__ */ new Map()), a = $i(() => /* @__PURE__ */ new Map()), c = $i(() => /* @__PURE__ */ new Set()), u = H_(e), { label: p, children: f, value: m, onValueChange: h, filter: g, shouldFilter: w, loop: k, disablePointerSelection: S = !1, vimBindings: _ = !0, ...C } = e, M = kt(), E = kt(), N = kt(), D = x.useRef(null), R = dL();
  Go(() => {
    if (m !== void 0) {
      let z = m.trim();
      r.current.value = z, j.emit();
    }
  }, [m]), Go(() => {
    R(6, Y);
  }, []);
  let j = x.useMemo(() => ({ subscribe: (z) => (c.current.add(z), () => c.current.delete(z)), snapshot: () => r.current, setState: (z, ee, oe) => {
    var J, Q, se, q;
    if (!Object.is(r.current[z], ee)) {
      if (r.current[z] = ee, z === "search") U(), Z(), R(1, X);
      else if (z === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let re = document.getElementById(N);
          re ? re.focus() : (J = document.getElementById(M)) == null || J.focus();
        }
        if (R(7, () => {
          var re;
          r.current.selectedItemId = (re = I()) == null ? void 0 : re.id, j.emit();
        }), oe || R(5, Y), ((Q = u.current) == null ? void 0 : Q.value) !== void 0) {
          let re = ee ?? "";
          (q = (se = u.current).onValueChange) == null || q.call(se, re);
          return;
        }
      }
      j.emit();
    }
  }, emit: () => {
    c.current.forEach((z) => z());
  } }), []), O = x.useMemo(() => ({ value: (z, ee, oe) => {
    var J;
    ee !== ((J = a.current.get(z)) == null ? void 0 : J.value) && (a.current.set(z, { value: ee, keywords: oe }), r.current.filtered.items.set(z, B(ee, oe)), R(2, () => {
      Z(), j.emit();
    }));
  }, item: (z, ee) => (i.current.add(z), ee && (s.current.has(ee) ? s.current.get(ee).add(z) : s.current.set(ee, /* @__PURE__ */ new Set([z]))), R(3, () => {
    U(), Z(), r.current.value || X(), j.emit();
  }), () => {
    a.current.delete(z), i.current.delete(z), r.current.filtered.items.delete(z);
    let oe = I();
    R(4, () => {
      U(), (oe == null ? void 0 : oe.getAttribute("id")) === z && X(), j.emit();
    });
  }), group: (z) => (s.current.has(z) || s.current.set(z, /* @__PURE__ */ new Set()), () => {
    a.current.delete(z), s.current.delete(z);
  }), filter: () => u.current.shouldFilter, label: p || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: M, inputId: N, labelId: E, listInnerRef: D }), []);
  function B(z, ee) {
    var oe, J;
    let Q = (J = (oe = u.current) == null ? void 0 : oe.filter) != null ? J : eL;
    return z ? Q(z, r.current.search, ee) : 0;
  }
  function Z() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let z = r.current.filtered.items, ee = [];
    r.current.filtered.groups.forEach((J) => {
      let Q = s.current.get(J), se = 0;
      Q.forEach((q) => {
        let re = z.get(q);
        se = Math.max(re, se);
      }), ee.push([J, se]);
    });
    let oe = D.current;
    W().sort((J, Q) => {
      var se, q;
      let re = J.getAttribute("id"), ae = Q.getAttribute("id");
      return ((se = z.get(ae)) != null ? se : 0) - ((q = z.get(re)) != null ? q : 0);
    }).forEach((J) => {
      let Q = J.closest(bp);
      Q ? Q.appendChild(J.parentElement === Q ? J : J.closest(`${bp} > *`)) : oe.appendChild(J.parentElement === oe ? J : J.closest(`${bp} > *`));
    }), ee.sort((J, Q) => Q[1] - J[1]).forEach((J) => {
      var Q;
      let se = (Q = D.current) == null ? void 0 : Q.querySelector(`${ta}[${Li}="${encodeURIComponent(J[0])}"]`);
      se == null || se.parentElement.appendChild(se);
    });
  }
  function X() {
    let z = W().find((oe) => oe.getAttribute("aria-disabled") !== "true"), ee = z == null ? void 0 : z.getAttribute(Li);
    j.setState("value", ee || void 0);
  }
  function U() {
    var z, ee, oe, J;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let Q = 0;
    for (let se of i.current) {
      let q = (ee = (z = a.current.get(se)) == null ? void 0 : z.value) != null ? ee : "", re = (J = (oe = a.current.get(se)) == null ? void 0 : oe.keywords) != null ? J : [], ae = B(q, re);
      r.current.filtered.items.set(se, ae), ae > 0 && Q++;
    }
    for (let [se, q] of s.current) for (let re of q) if (r.current.filtered.items.get(re) > 0) {
      r.current.filtered.groups.add(se);
      break;
    }
    r.current.filtered.count = Q;
  }
  function Y() {
    var z, ee, oe;
    let J = I();
    J && (((z = J.parentElement) == null ? void 0 : z.firstChild) === J && ((oe = (ee = J.closest(ta)) == null ? void 0 : ee.querySelector(JO)) == null || oe.scrollIntoView({ block: "nearest" })), J.scrollIntoView({ block: "nearest" }));
  }
  function I() {
    var z;
    return (z = D.current) == null ? void 0 : z.querySelector(`${z_}[aria-selected="true"]`);
  }
  function W() {
    var z;
    return Array.from(((z = D.current) == null ? void 0 : z.querySelectorAll(fx)) || []);
  }
  function L(z) {
    let ee = W()[z];
    ee && j.setState("value", ee.getAttribute(Li));
  }
  function H(z) {
    var ee;
    let oe = I(), J = W(), Q = J.findIndex((q) => q === oe), se = J[Q + z];
    (ee = u.current) != null && ee.loop && (se = Q + z < 0 ? J[J.length - 1] : Q + z === J.length ? J[0] : J[Q + z]), se && j.setState("value", se.getAttribute(Li));
  }
  function $(z) {
    let ee = I(), oe = ee == null ? void 0 : ee.closest(ta), J;
    for (; oe && !J; ) oe = z > 0 ? cL(oe, ta) : uL(oe, ta), J = oe == null ? void 0 : oe.querySelector(fx);
    J ? j.setState("value", J.getAttribute(Li)) : H(z);
  }
  let F = () => L(W().length - 1), A = (z) => {
    z.preventDefault(), z.metaKey ? F() : z.altKey ? $(1) : H(1);
  }, T = (z) => {
    z.preventDefault(), z.metaKey ? L(0) : z.altKey ? $(-1) : H(-1);
  };
  return x.createElement(He.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (z) => {
    var ee;
    (ee = C.onKeyDown) == null || ee.call(C, z);
    let oe = z.nativeEvent.isComposing || z.keyCode === 229;
    if (!(z.defaultPrevented || oe)) switch (z.key) {
      case "n":
      case "j": {
        _ && z.ctrlKey && A(z);
        break;
      }
      case "ArrowDown": {
        A(z);
        break;
      }
      case "p":
      case "k": {
        _ && z.ctrlKey && T(z);
        break;
      }
      case "ArrowUp": {
        T(z);
        break;
      }
      case "Home": {
        z.preventDefault(), L(0);
        break;
      }
      case "End": {
        z.preventDefault(), F();
        break;
      }
      case "Enter": {
        z.preventDefault();
        let J = I();
        if (J) {
          let Q = new Event(dh);
          J.dispatchEvent(Q);
        }
      }
    }
  } }, x.createElement("label", { "cmdk-label": "", htmlFor: O.inputId, id: O.labelId, style: pL }, p), Vu(e, (z) => x.createElement(L_.Provider, { value: j }, x.createElement(O_.Provider, { value: O }, z))));
}), tL = x.forwardRef((e, t) => {
  var r, i;
  let s = kt(), a = x.useRef(null), c = x.useContext($_), u = Wa(), p = H_(e), f = (i = (r = p.current) == null ? void 0 : r.forceMount) != null ? i : c == null ? void 0 : c.forceMount;
  Go(() => {
    if (!f) return u.item(s, c == null ? void 0 : c.id);
  }, [f]);
  let m = V_(s, a, [e.value, e.children, a], e.keywords), h = Em(), g = no((R) => R.value && R.value === m.current), w = no((R) => f || u.filter() === !1 ? !0 : R.search ? R.filtered.items.get(s) > 0 : !0);
  x.useEffect(() => {
    let R = a.current;
    if (!(!R || e.disabled)) return R.addEventListener(dh, k), () => R.removeEventListener(dh, k);
  }, [w, e.onSelect, e.disabled]);
  function k() {
    var R, j;
    S(), (j = (R = p.current).onSelect) == null || j.call(R, m.current);
  }
  function S() {
    h.setState("value", m.current, !0);
  }
  if (!w) return null;
  let { disabled: _, value: C, onSelect: M, forceMount: E, keywords: N, ...D } = e;
  return x.createElement(He.div, { ref: Bo(a, t), ...D, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!_, "aria-selected": !!g, "data-disabled": !!_, "data-selected": !!g, onPointerMove: _ || u.getDisablePointerSelection() ? void 0 : S, onClick: _ ? void 0 : k }, e.children);
}), nL = x.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, c = kt(), u = x.useRef(null), p = x.useRef(null), f = kt(), m = Wa(), h = no((w) => s || m.filter() === !1 ? !0 : w.search ? w.filtered.groups.has(c) : !0);
  Go(() => m.group(c), []), V_(c, u, [e.value, e.heading, p]);
  let g = x.useMemo(() => ({ id: c, forceMount: s }), [s]);
  return x.createElement(He.div, { ref: Bo(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: h ? void 0 : !0 }, r && x.createElement("div", { ref: p, "cmdk-group-heading": "", "aria-hidden": !0, id: f }, r), Vu(e, (w) => x.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? f : void 0 }, x.createElement($_.Provider, { value: g }, w))));
}), rL = x.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = x.useRef(null), a = no((c) => !c.search);
  return !r && !a ? null : x.createElement(He.div, { ref: Bo(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), oL = x.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = Em(), c = no((f) => f.search), u = no((f) => f.selectedItemId), p = Wa();
  return x.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), x.createElement(He.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": p.listId, "aria-labelledby": p.labelId, "aria-activedescendant": u, id: p.inputId, type: "text", value: s ? e.value : c, onChange: (f) => {
    s || a.setState("search", f.target.value), r == null || r(f.target.value);
  } });
}), iL = x.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = x.useRef(null), c = x.useRef(null), u = no((f) => f.selectedItemId), p = Wa();
  return x.useEffect(() => {
    if (c.current && a.current) {
      let f = c.current, m = a.current, h, g = new ResizeObserver(() => {
        h = requestAnimationFrame(() => {
          let w = f.offsetHeight;
          m.style.setProperty("--cmdk-list-height", w.toFixed(1) + "px");
        });
      });
      return g.observe(f), () => {
        cancelAnimationFrame(h), g.unobserve(f);
      };
    }
  }, []), x.createElement(He.div, { ref: Bo(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: p.listId }, Vu(e, (f) => x.createElement("div", { ref: Bo(c, p.listInnerRef), "cmdk-list-sizer": "" }, f)));
}), sL = x.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: c, ...u } = e;
  return x.createElement(g2, { open: r, onOpenChange: i }, x.createElement(x2, { container: c }, x.createElement(w2, { "cmdk-overlay": "", className: s }), x.createElement(b2, { "aria-label": e.label, "cmdk-dialog": "", className: a }, x.createElement(F_, { ref: t, ...u }))));
}), aL = x.forwardRef((e, t) => no((r) => r.filtered.count === 0) ? x.createElement(He.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), lL = x.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return x.createElement(He.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, Vu(e, (c) => x.createElement("div", { "aria-hidden": !0 }, c)));
}), cs = Object.assign(F_, { List: iL, Item: tL, Input: oL, Group: nL, Separator: rL, Dialog: sL, Empty: aL, Loading: lL });
function cL(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function uL(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function H_(e) {
  let t = x.useRef(e);
  return Go(() => {
    t.current = e;
  }), t;
}
var Go = typeof window > "u" ? x.useEffect : x.useLayoutEffect;
function $i(e) {
  let t = x.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function no(e) {
  let t = Em(), r = () => e(t.snapshot());
  return x.useSyncExternalStore(t.subscribe, r, r);
}
function V_(e, t, r, i = []) {
  let s = x.useRef(), a = Wa();
  return Go(() => {
    var c;
    let u = (() => {
      var f;
      for (let m of r) {
        if (typeof m == "string") return m.trim();
        if (typeof m == "object" && "current" in m) return m.current ? (f = m.current.textContent) == null ? void 0 : f.trim() : s.current;
      }
    })(), p = i.map((f) => f.trim());
    a.value(e, u, p), (c = t.current) == null || c.setAttribute(Li, u), s.current = u;
  }), s;
}
var dL = () => {
  let [e, t] = x.useState(), r = $i(() => /* @__PURE__ */ new Map());
  return Go(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function fL(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function Vu({ asChild: e, children: t }, r) {
  return e && x.isValidElement(t) ? x.cloneElement(fL(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var pL = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const hL = BO(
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
), Ge = x.forwardRef(({ className: e, variant: t, size: r, asChild: i, ...s }, a) => {
  const c = i ? K3 : "button";
  return /* @__PURE__ */ v.jsx(c, { ref: a, type: "button", className: Ue(hL({ variant: t, size: r }), e), ...s });
}), Nm = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", Ht = x.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ v.jsx("input", { ref: r, className: Ue(Nm, "h-9", e), ...t })
), B_ = x.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ v.jsx("textarea", { ref: r, className: Ue(Nm, "min-h-16 py-2", e), ...t })
);
function ur({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = x.useState(null);
  return /* @__PURE__ */ v.jsx(
    Ht,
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
function Ft({ label: e, help: t, children: r }) {
  return /* @__PURE__ */ v.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ v.jsx("span", { className: "text-xs font-medium", children: e }),
    r,
    t && /* @__PURE__ */ v.jsx("span", { className: "text-xs text-muted-foreground", children: t })
  ] });
}
function fh({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(
    "span",
    {
      className: Ue(
        "inline-flex items-center gap-1 rounded-sm border bg-secondary px-1.5 py-0.5 text-xs font-medium text-secondary-foreground",
        e
      ),
      ...t
    }
  );
}
function mL(e) {
  return /* @__PURE__ */ v.jsx(
    SO,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ v.jsx(EO, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Mm = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Nc = "__none__";
function la({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ v.jsxs(Xz, { value: e || Nc, onValueChange: (a) => t(a === Nc ? "" : a), children: [
    /* @__PURE__ */ v.jsxs(
      qz,
      {
        className: Ue(Nm, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ v.jsx(Zz, { placeholder: s }),
          /* @__PURE__ */ v.jsx(bE, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ v.jsx(nO, { children: /* @__PURE__ */ v.jsx(
      rO,
      {
        position: "popper",
        sideOffset: 4,
        className: Ue(Mm, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ v.jsx(uO, { className: "p-1", children: r.map((a) => /* @__PURE__ */ v.jsxs(
          pO,
          {
            value: a.value || Nc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ v.jsx(hO, { children: a.label }),
              /* @__PURE__ */ v.jsx(gO, { className: "absolute right-2", children: /* @__PURE__ */ v.jsx(Hx, { className: "size-4" }) })
            ]
          },
          a.value || Nc
        )) })
      }
    ) })
  ] });
}
const gL = Cz, yL = Nz;
function vL({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(Rz, { children: /* @__PURE__ */ v.jsx(
    Iz,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Ue(Mm, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function W_({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(cs, { className: Ue("flex flex-col overflow-hidden", e), ...t });
}
function U_(e) {
  return /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ v.jsx(vh, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ v.jsx(
      cs.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function Y_({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(cs.List, { className: Ue("max-h-72 overflow-y-auto p-1", e), ...t });
}
function G_(e) {
  return /* @__PURE__ */ v.jsx(cs.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function xL(e) {
  return /* @__PURE__ */ v.jsx(
    cs.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function ph({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(
    cs.Item,
    {
      className: Ue(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm data-[selected=true]:bg-accent [&_svg]:size-4 [&_svg]:shrink-0",
        e
      ),
      ...t
    }
  );
}
function Bu({
  open: e,
  onOpenChange: t,
  title: r,
  description: i,
  children: s,
  side: a,
  className: c
}) {
  return /* @__PURE__ */ v.jsx(g2, { open: e, onOpenChange: t, children: /* @__PURE__ */ v.jsxs(x2, { children: [
    /* @__PURE__ */ v.jsx(w2, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ v.jsxs(
      b2,
      {
        "aria-describedby": void 0,
        className: Ue(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          c
        ),
        children: [
          /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ v.jsx(aA, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ v.jsx(lA, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ v.jsxs(uA, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ v.jsx(qo, { className: "size-4" }),
            /* @__PURE__ */ v.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const wL = gz, bL = vz;
function kL(e) {
  return /* @__PURE__ */ v.jsx(xz, { children: /* @__PURE__ */ v.jsx(bz, { sideOffset: 4, align: "end", className: Ue(Mm, "min-w-48 p-1"), ...e }) });
}
function na({ className: e, ...t }) {
  return /* @__PURE__ */ v.jsx(
    kz,
    {
      className: Ue(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const _L = jO;
function Ea({ label: e, children: t }) {
  return /* @__PURE__ */ v.jsxs(DO, { children: [
    /* @__PURE__ */ v.jsx(zO, { asChild: !0, children: t }),
    /* @__PURE__ */ v.jsx($O, { children: /* @__PURE__ */ v.jsx(
      FO,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const SL = {
  entity: mh,
  entities: fE,
  entity_info: AE,
  number_constant: $c,
  text_constant: ca,
  bool_constant: fN,
  clock: SE,
  current_value: KE,
  add: Ko,
  multiply: qo,
  subtract: FE,
  divide: NE,
  modulo: XE,
  power: oN,
  percentage: VE,
  function: rN,
  round: aN,
  clamp: aE,
  map_range: ZE,
  agg_sum: Ow,
  agg_mean: vE,
  agg_median: yh,
  agg_min: rE,
  agg_max: iE,
  agg_spread: sE,
  agg_stdev: wE,
  count_true: OE,
  count_available: LE,
  integral: yE,
  window: xE,
  derivative: hN,
  low_pass: xN,
  delta: gN,
  counter: sN,
  on_time: dN,
  on_delay: tE,
  off_delay: uN,
  hysteresis: oE,
  latch: BE,
  sample_hold: mE,
  compare: kE,
  between: uE,
  and: nE,
  or: TE,
  xor: EE,
  not: lE,
  if: nN,
  lookup: iN,
  default: DE,
  is_available: _E,
  to_number: dE,
  to_bool: Fc,
  format: pE,
  text_transform: gE,
  text_contains: lN,
  jinja: CE,
  trigger_on: YE,
  trigger_off: UE,
  trigger_press: xw,
  trigger_set: tN,
  call_service: Mp,
  branch: IE,
  wait: jE,
  output: hw
}, CL = {
  input: mh,
  math: hE,
  stats: Ow,
  time: su,
  logic: eN,
  text: ca,
  event: Mp,
  action: Mp,
  output: hw
};
function Pm({ type: e, category: t, className: r }) {
  const i = SL[e] ?? CL[t] ?? mh, s = Uh[t];
  return /* @__PURE__ */ v.jsx(
    "span",
    {
      className: Ue("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ v.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const EL = {
  light: zE,
  switch: Fc,
  input_boolean: Fc,
  binary_sensor: yh,
  sensor: su,
  number: $c,
  input_number: $c,
  climate: cN,
  fan: RE,
  lock: $E,
  person: py,
  device_tracker: py,
  select: Np,
  input_select: Np,
  text: ca,
  input_text: ca,
  notify: cE
}, kp = 80, px = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function NL(e, t, r) {
  const i = px(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = px(r(s));
    return i.every((c) => a.includes(c));
  }) : e;
}
const Wu = (e) => String(e.attributes.friendly_name ?? e.entity_id), X_ = (e) => `${e.state}${e.attributes.unit_of_measurement ? ` ${e.attributes.unit_of_measurement}` : ""}`;
function Rm({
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
  const [f, m] = x.useState(!1), [h, g] = x.useState(""), w = x.useMemo(() => f ? r() : [], [f]), k = x.useMemo(() => NL(w, h, c), [w, h]), S = p && h.trim() && !w.includes(h.trim()) ? h.trim() : null, _ = (C) => {
    i(C), u || m(!1);
  };
  return /* @__PURE__ */ v.jsxs(
    gL,
    {
      open: f,
      onOpenChange: (C) => {
        m(C), g("");
      },
      children: [
        /* @__PURE__ */ v.jsx(yL, { asChild: !0, children: e }),
        /* @__PURE__ */ v.jsx(vL, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ v.jsxs(W_, { shouldFilter: !1, children: [
          /* @__PURE__ */ v.jsx(U_, { value: h, onValueChange: g, placeholder: t }),
          /* @__PURE__ */ v.jsxs(Y_, { className: "nowheel", children: [
            /* @__PURE__ */ v.jsx(G_, { children: "Aucun résultat" }),
            S && /* @__PURE__ */ v.jsxs(ph, { value: `custom:${S}`, onSelect: () => _(S), children: [
              "Utiliser « ",
              S,
              " »"
            ] }),
            k.slice(0, kp).map((C) => /* @__PURE__ */ v.jsxs(ph, { value: C, onSelect: () => _(C), children: [
              a(C),
              /* @__PURE__ */ v.jsx(Hx, { className: Ue("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            k.length > kp && /* @__PURE__ */ v.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              k.length - kp,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function K_({ entityId: e }) {
  const t = In((i) => i.states[e]), r = EL[e.split(".")[0]] ?? su;
  return /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
    /* @__PURE__ */ v.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ v.jsx("span", { className: "truncate", children: t ? Wu(t) : e }),
      /* @__PURE__ */ v.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ v.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: X_(t) })
  ] });
}
function q_() {
  const e = In((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? Wu(e.states[t]) : ""}`
  };
}
const Im = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function ML({ value: e, onChange: t }) {
  const r = In((s) => s.states[e]), i = q_();
  return /* @__PURE__ */ v.jsx(
    Rm,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ v.jsx(K_, { entityId: s }),
      trigger: /* @__PURE__ */ v.jsxs(Ge, { variant: "outline", className: Im, children: [
        e ? /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ v.jsx("span", { className: "max-w-full truncate", children: r ? Wu(r) : e }),
          /* @__PURE__ */ v.jsx("span", { className: Ue("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${X_(r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ v.jsx(gh, { className: "opacity-50" })
      ] })
    }
  );
}
function PL({ value: e, onChange: t }) {
  const r = q_(), i = In((a) => a.states), s = (a) => t(e.includes(a) ? e.filter((c) => c !== a) : [...e, a]);
  return /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((a) => {
      var c;
      return /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
        /* @__PURE__ */ v.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: a, children: i[a] ? Wu(i[a]) : a }),
        /* @__PURE__ */ v.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: ((c = i[a]) == null ? void 0 : c.state) ?? "?" }),
        /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => s(a), children: /* @__PURE__ */ v.jsx(qo, {}) })
      ] }, a);
    }),
    /* @__PURE__ */ v.jsx(
      Rm,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: s,
        isSelected: (a) => e.includes(a),
        render: (a) => /* @__PURE__ */ v.jsx(K_, { entityId: a }),
        trigger: /* @__PURE__ */ v.jsxs(Ge, { variant: "outline", className: Im, children: [
          /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ v.jsx(gh, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function RL({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = In((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ v.jsx(
    la,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function IL({ value: e, onChange: t }) {
  const r = In((s) => s.services), i = (s) => {
    var u, p;
    const [a, c] = s.split(".");
    return ((p = (u = r[a]) == null ? void 0 : u[c]) == null ? void 0 : p.name) ?? "";
  };
  return /* @__PURE__ */ v.jsx(
    Rm,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((c) => `${s}.${c}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ v.jsx(WE, { className: "text-muted-foreground" }),
        /* @__PURE__ */ v.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ v.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ v.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ v.jsxs(Ge, { variant: "outline", className: Im, children: [
        /* @__PURE__ */ v.jsx("span", { className: Ue("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ v.jsx(gh, { className: "opacity-50" })
      ] })
    }
  );
}
const Q_ = x.createContext({ defs: {}, preview: null, duplicate: () => {
} }), Z_ = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function Uu({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ v.jsx(
    xa,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? Pe.Left : Pe.Right,
      className: Ue(t === "exec" && "exec"),
      style: { background: Pk[t] }
    }
  );
}
const br = "nodrag h-7 px-2 text-xs";
function _p({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s
}) {
  const a = !t && e.default !== null && e.default !== void 0 && i;
  return /* @__PURE__ */ v.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ v.jsx(Uu, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ v.jsx("span", { className: Ue("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    a && (e.type === "number" ? /* @__PURE__ */ v.jsx(ur, { className: Ue(br, "ml-auto w-24 text-right"), value: r, onChange: i }) : /* @__PURE__ */ v.jsx(
      Ht,
      {
        className: Ue(br, "ml-auto w-28"),
        value: r ?? "",
        onChange: (c) => i(c.target.value)
      }
    ))
  ] });
}
function TL({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ v.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ v.jsx(
      "span",
      {
        className: Ue(
          "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          t == null && "italic text-muted-foreground"
        ),
        title: wa(t),
        children: wa(t)
      }
    ),
    /* @__PURE__ */ v.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ v.jsx(Uu, { id: e.id, type: e.type, side: "out" })
  ] });
}
function J_(e) {
  const { setEdges: t } = rs();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function jL({ value: e, onCommit: t }) {
  const [r, i] = x.useState(e);
  return x.useEffect(() => i(e), [e]), /* @__PURE__ */ v.jsx(
    Ht,
    {
      className: br,
      value: r,
      onChange: (s) => i(s.target.value),
      onBlur: () => t(r.trim()),
      onKeyDown: (s) => s.key === "Enter" && s.currentTarget.blur()
    }
  );
}
function AL({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = J_(e);
  return /* @__PURE__ */ v.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((c, u) => /* @__PURE__ */ v.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ v.jsx(Uu, { id: `attr:${c}`, type: "any", side: "in" }),
      /* @__PURE__ */ v.jsx(
        jL,
        {
          value: c,
          onCommit: (p) => {
            !p || p === c || s.includes(p) || (a(`attr:${c}`, `attr:${p}`), r("attributes", s.map((f, m) => m === u ? p : f)));
          }
        }
      ),
      i.has(`attr:${c}`) && /* @__PURE__ */ v.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ v.jsx(
        Ge,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            a(`attr:${c}`, null), r("attributes", s.filter((p, f) => f !== u));
          },
          children: /* @__PURE__ */ v.jsx(qo, {})
        }
      )
    ] }, `${u}-${c}`)),
    /* @__PURE__ */ v.jsxs(
      Ge,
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
          /* @__PURE__ */ v.jsx(Ko, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function DL({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, c) => t(r.id, i.map((u, p) => p === a ? { ...u, ...c } : u));
  return /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, c) => /* @__PURE__ */ v.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ v.jsx(Ht, { className: br, placeholder: "Si égal à", value: a.key, onChange: (u) => s(c, { key: u.target.value }) }),
      /* @__PURE__ */ v.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ v.jsx(Ht, { className: br, placeholder: "Alors", value: a.value, onChange: (u) => s(c, { value: u.target.value }) }),
      /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, p) => p !== c)), children: /* @__PURE__ */ v.jsx(qo, {}) })
    ] }, c)),
    /* @__PURE__ */ v.jsxs(Ge, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ v.jsx(Ko, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function zL({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", c = In((m) => {
    var w, k;
    const [h, g] = a.split(".");
    return (k = (w = m.services[h]) == null ? void 0 : w[g]) == null ? void 0 : k.fields;
  }), u = J_(e), p = `fields-${e}`, f = (m, h) => r("data", s.map((g, w) => w === m ? { ...g, ...h } : g));
  return /* @__PURE__ */ v.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ v.jsx("datalist", { id: p, children: Object.keys(c ?? {}).map((m) => /* @__PURE__ */ v.jsx("option", { value: m }, m)) }),
    s.map((m, h) => /* @__PURE__ */ v.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      m.key && /* @__PURE__ */ v.jsx(Uu, { id: `data:${m.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ v.jsx(
        Ht,
        {
          className: br,
          list: p,
          placeholder: "champ",
          value: m.key,
          onChange: (g) => {
            const w = g.target.value;
            m.key && u(`data:${m.key}`, w ? `data:${w}` : null), f(h, { key: w });
          }
        }
      ),
      i.has(`data:${m.key}`) ? /* @__PURE__ */ v.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ v.jsx(Ht, { className: br, placeholder: "valeur", value: m.value, onChange: (g) => f(h, { value: g.target.value }) }),
      /* @__PURE__ */ v.jsx(
        Ge,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${m.key}`, null), r("data", s.filter((g, w) => w !== h));
          },
          children: /* @__PURE__ */ v.jsx(qo, {})
        }
      )
    ] }, h)),
    /* @__PURE__ */ v.jsxs(Ge, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ v.jsx(Ko, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function OL(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (c) => i(t.id, c);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ v.jsx(
        ML,
        {
          value: s ?? "",
          onChange: (c) => {
            a(c), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ v.jsx(PL, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ v.jsx(RL, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ v.jsx(IL, { value: s ?? "", onChange: a });
    case "select":
      return /* @__PURE__ */ v.jsx(la, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ v.jsx(ur, { className: br, value: s, onChange: a });
    case "boolean":
      return /* @__PURE__ */ v.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ v.jsx(mL, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ v.jsx(
        B_,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (c) => a(c.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ v.jsx(DL, { ...e });
    case "ports":
      return /* @__PURE__ */ v.jsx(AL, { ...e });
    case "service_data":
      return /* @__PURE__ */ v.jsx(zL, { ...e });
    default:
      return /* @__PURE__ */ v.jsx(Ht, { className: br, value: s ?? "", onChange: (c) => a(c.target.value) });
  }
}
const LL = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function $L({ id: e, data: t, selected: r }) {
  var O, B, Z, X;
  const { defs: i, preview: s, duplicate: a } = x.useContext(Q_), { updateNodeData: c, deleteElements: u } = rs(), p = rT(), f = Ve(
    (U) => U.edges.filter((Y) => Y.target === e).map((Y) => Y.targetHandle).sort().join(`
`)
  ), m = new Set(f ? f.split(`
`) : []), h = i[t.type], g = h ? { ...Z_(h), ...t.config } : t.config, w = [...m].map((U) => {
    var Y;
    return (Y = /^in(\d+)$/.exec(U)) == null ? void 0 : Y[1];
  }).filter(Boolean).map(Number), k = h != null && h.variadic ? Math.max(2, (w.length ? Math.max(...w) + 1 : 0) + 1) : 0, S = `${k}|${JSON.stringify(g.attributes)}|${JSON.stringify((B = (O = g.data) == null ? void 0 : O.map) == null ? void 0 : B.call(O, (U) => U.key))}`, _ = x.useRef(S);
  if (x.useEffect(() => {
    _.current !== S && (_.current = S, p(e));
  }, [S]), !h)
    return /* @__PURE__ */ v.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const C = (U, Y) => c(e, (I) => ({ config: { ...I.data.config, [U]: Y } })), M = Uh[h.category], E = (s == null ? void 0 : s.errors[e]) ?? ((Z = s == null ? void 0 : s.runtime_errors) == null ? void 0 : Z[e]), N = s == null ? void 0 : s.outputs[e], D = h.inputs.filter((U) => U.kind === "exec"), R = h.inputs.filter((U) => U.kind === "value"), j = t.type === "output" && ((X = s == null ? void 0 : s.result) != null && X.has_value) ? s.result : null;
  return /* @__PURE__ */ v.jsxs(
    "div",
    {
      className: Ue(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        E && "border-destructive",
        t.type === "output" && "w-72"
      ),
      children: [
        /* @__PURE__ */ v.jsxs("div", { className: "group flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${M}14` }, children: [
          /* @__PURE__ */ v.jsx(Pm, { type: h.type, category: h.category }),
          /* @__PURE__ */ v.jsx(Ea, { label: h.description, children: /* @__PURE__ */ v.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: h.label }) }),
          E && /* @__PURE__ */ v.jsx(Ea, { label: E, children: /* @__PURE__ */ v.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ v.jsx(mN, { className: "size-4" }) }) }),
          /* @__PURE__ */ v.jsxs("span", { className: Ue("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            t.type !== "output" && /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ v.jsx(qx, {}) }),
            /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => u({ nodes: [{ id: e }] }), children: /* @__PURE__ */ v.jsx(qo, {}) })
          ] })
        ] }),
        /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          D.map((U) => /* @__PURE__ */ v.jsx(_p, { port: U, connected: !0, label: U.label || "Exécuter", value: null }, U.id)),
          R.map((U) => /* @__PURE__ */ v.jsx(
            _p,
            {
              port: U,
              connected: m.has(U.id),
              label: U.label,
              value: g[U.id],
              onChange: (Y) => C(U.id, Y)
            },
            U.id
          )),
          Array.from({ length: k }, (U, Y) => /* @__PURE__ */ v.jsx(
            _p,
            {
              port: { id: `in${Y}`, type: h.variadic, default: null, optional: !m.has(`in${Y}`) },
              connected: m.has(`in${Y}`),
              label: LL(Y),
              value: null
            },
            `in${Y}`
          )),
          h.params.length > 0 && /* @__PURE__ */ v.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: h.params.map((U) => /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ v.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: U.label }),
            /* @__PURE__ */ v.jsx(OL, { nodeId: e, param: U, config: g, set: C, connected: m }),
            U.help && /* @__PURE__ */ v.jsx("span", { className: "text-[11px] text-muted-foreground", children: U.help })
          ] }, U.id)) }),
          h.outputs.length > 0 && t.type !== "output" && /* @__PURE__ */ v.jsx("div", { className: Ue("flex flex-col gap-1", (h.params.length > 0 || R.length > 0 || k > 0) && "mt-1 border-t pt-2"), children: h.outputs.map((U) => /* @__PURE__ */ v.jsx(TL, { port: U, value: N == null ? void 0 : N[U.id], hasPreview: !!N }, U.id)) }),
          j && /* @__PURE__ */ v.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ v.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ v.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: wa(j.value), children: j.available === !1 ? "indisponible" : wa(j.value) })
          ] }),
          E && /* @__PURE__ */ v.jsx("div", { className: "px-3 text-xs text-destructive", children: E })
        ] })
      ]
    }
  );
}
const FL = x.memo($L), eS = "application/hanode-node", HL = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function VL({
  info: e,
  nodes: t,
  onAdd: r,
  className: i
}) {
  const [s, a] = x.useState("");
  return /* @__PURE__ */ v.jsxs("aside", { className: Ue("flex w-52 shrink-0 flex-col border-r bg-background", i), children: [
    /* @__PURE__ */ v.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ v.jsx(vh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ v.jsx(Ht, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: s, onChange: (c) => a(c.target.value) })
    ] }),
    /* @__PURE__ */ v.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((c) => {
      const u = t.filter((p) => p.category === c.id && HL(p, s));
      return u.length ? /* @__PURE__ */ v.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ v.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: c.label }),
        u.map((p) => /* @__PURE__ */ v.jsx(Ea, { label: p.description, children: /* @__PURE__ */ v.jsxs(
          "button",
          {
            type: "button",
            draggable: !0,
            onDragStart: (f) => {
              f.dataTransfer.setData(eS, p.type), f.dataTransfer.effectAllowed = "copy";
            },
            onClick: () => r(p.type),
            className: "flex w-full cursor-grab items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] hover:bg-accent",
            children: [
              /* @__PURE__ */ v.jsx(Pm, { type: p.type, category: p.category }),
              /* @__PURE__ */ v.jsx("span", { className: "truncate", children: p.label })
            ]
          }
        ) }, p.type))
      ] }, c.id) : null;
    }) })
  ] });
}
function BL({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ v.jsx(Bu, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ v.jsxs(
    W_,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, c, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(c.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ v.jsx(U_, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ v.jsxs(Y_, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ v.jsx(G_, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const c = i.filter((u) => u.category === a.id);
            return c.length ? /* @__PURE__ */ v.jsx(xL, { heading: a.label, children: c.map((u) => /* @__PURE__ */ v.jsxs(
              ph,
              {
                value: u.type,
                keywords: [u.label, u.description, a.label],
                onSelect: () => s(u.type),
                children: [
                  /* @__PURE__ */ v.jsx(Pm, { type: u.type, category: u.category }),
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
const WL = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "s", "min", "h"];
function UL({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: c } = r, u = (h) => s({ options: { ...c, ...h } }), p = i.device_classes[a], f = (h) => [{ value: "", label: "Aucune" }, ...h.map((g) => ({ value: g, label: g }))], m = a === "sensor" || a === "number";
  return /* @__PURE__ */ v.jsxs(
    Bu,
    {
      side: !0,
      open: e,
      onOpenChange: (h) => !h && t(),
      title: "Réglages de l'entité",
      description: `${Vo[a].label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ v.jsx(Ft, { label: "Nom", children: /* @__PURE__ */ v.jsx(Ht, { value: r.name, onChange: (h) => s({ name: h.target.value }) }) }),
        /* @__PURE__ */ v.jsx(Ft, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ v.jsx(Ht, { value: c.icon ?? "", placeholder: "mdi:…", onChange: (h) => u({ icon: h.target.value }) }) }),
        p && /* @__PURE__ */ v.jsx(Ft, { label: "Classe d'appareil", children: /* @__PURE__ */ v.jsx(la, { value: c.device_class ?? "", onChange: (h) => u({ device_class: h || null }), options: f(p) }) }),
        m && /* @__PURE__ */ v.jsxs(Ft, { label: "Unité", children: [
          /* @__PURE__ */ v.jsx(Ht, { list: "hanode-units", value: c.unit_of_measurement ?? "", onChange: (h) => u({ unit_of_measurement: h.target.value }) }),
          /* @__PURE__ */ v.jsx("datalist", { id: "hanode-units", children: WL.map((h) => /* @__PURE__ */ v.jsx("option", { value: h }, h)) })
        ] }),
        a === "sensor" && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx(Ft, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ v.jsx(la, { value: c.state_class ?? "", onChange: (h) => u({ state_class: h || null }), options: f(i.state_classes) }) }),
          /* @__PURE__ */ v.jsx(Ft, { label: "Décimales affichées", children: /* @__PURE__ */ v.jsx(ur, { value: c.precision, onChange: (h) => u({ precision: h === null ? null : Math.max(0, Math.min(10, Math.round(h))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ v.jsx(Ft, { label: "Minimum", children: /* @__PURE__ */ v.jsx(ur, { value: c.min, placeholder: "0", onChange: (h) => u({ min: h }) }) }),
            /* @__PURE__ */ v.jsx(Ft, { label: "Maximum", children: /* @__PURE__ */ v.jsx(ur, { value: c.max, placeholder: "100", onChange: (h) => u({ max: h }) }) }),
            /* @__PURE__ */ v.jsx(Ft, { label: "Pas", children: /* @__PURE__ */ v.jsx(ur, { value: c.step, placeholder: "1", onChange: (h) => u({ step: h }) }) })
          ] }),
          /* @__PURE__ */ v.jsx(Ft, { label: "Affichage", children: /* @__PURE__ */ v.jsx(
            la,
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
        a === "select" && /* @__PURE__ */ v.jsx(Ft, { label: "Options", help: "Une option par ligne.", children: /* @__PURE__ */ v.jsx(
          B_,
          {
            className: "min-h-32",
            value: (c.options ?? []).join(`
`),
            onChange: (h) => u({ options: h.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ v.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ v.jsx(Ft, { label: "Longueur min.", children: /* @__PURE__ */ v.jsx(ur, { value: c.min_length, placeholder: "0", onChange: (h) => u({ min_length: h }) }) }),
          /* @__PURE__ */ v.jsx(Ft, { label: "Longueur max.", children: /* @__PURE__ */ v.jsx(ur, { value: c.max_length, placeholder: "255", onChange: (h) => u({ max_length: h }) }) })
        ] }),
        /* @__PURE__ */ v.jsx(Ft, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ v.jsx(ur, { value: c.update_interval, placeholder: "10", onChange: (h) => u({ update_interval: h }) }) }),
        /* @__PURE__ */ v.jsx(Ge, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const YL = { hanode: FL }, Sp = (e) => e.nodes.map((t) => ({
  id: t.id,
  type: "hanode",
  position: t.position,
  data: { type: t.type, config: t.config }
})), GL = (e, t) => ({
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
}), Tm = (e) => JSON.stringify([e.name, e.options, e.graph]);
let Cp = null;
function XL(e, t, r, i) {
  var a, c;
  const s = t.find((u) => u.id === r);
  return ((c = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : c.type) ?? "any";
}
function KL(e) {
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: c, narrow: u } = e, p = x.useMemo(() => Object.fromEntries(t.catalog.nodes.map((le) => [le.type, le])), [t]), f = x.useMemo(
    () => t.catalog.nodes.filter((le) => !le.platforms || le.platforms.includes(r.platform)),
    [t, r.platform]
  ), [m, h, g] = oT(Sp(r.graph)), [w, k, S] = iT(r.graph.edges), { screenToFlowPosition: _ } = rs(), C = x.useRef(null), [M, E] = x.useState(!1), [N, D] = x.useState(!1), [R, j] = x.useState(null), [O, B] = x.useState(null), [Z, X] = x.useState(null), U = x.useMemo(() => GL(m, w), [m, w]), Y = JSON.stringify(U);
  x.useEffect(() => {
    Y !== JSON.stringify(r.graph) && a({ ...r, graph: U });
  }, [Y]);
  const I = x.useRef(r);
  I.current = { ...r, graph: U };
  const W = x.useCallback(async () => {
    const { id: le, platform: ve, options: Ne, graph: De } = I.current;
    try {
      B(await Di({ type: "hanode/preview", flow: { id: le ?? null, platform: ve, options: Ne, graph: De } })), X(null);
    } catch (ze) {
      B(null), X(zi(ze));
    }
  }, []), L = JSON.stringify([U.nodes.map((le) => [le.id, le.type, le.config]), U.edges, r.options]);
  x.useEffect(() => {
    const le = setTimeout(W, 200);
    return () => clearTimeout(le);
  }, [L]), x.useEffect(() => {
    const le = setInterval(() => document.visibilityState === "visible" && W(), 2e3);
    return () => clearInterval(le);
  }, []);
  const H = x.useRef({ past: [], future: [], current: Y }), [, $] = x.useState(0);
  x.useEffect(() => {
    const le = setTimeout(() => {
      const ve = H.current;
      ve.current !== Y && (ve.past = [...ve.past.slice(-99), ve.current], ve.future = [], ve.current = Y, $((Ne) => Ne + 1));
    }, 350);
    return () => clearTimeout(le);
  }, [Y]);
  const F = x.useCallback((le) => {
    const ve = H.current, De = (le === "undo" ? ve.past : ve.future).pop();
    if (De === void 0) return;
    (le === "undo" ? ve.future : ve.past).push(ve.current), ve.current = De;
    const ze = JSON.parse(De);
    h(Sp(ze)), k(ze.edges), $((Le) => Le + 1);
  }, []), A = () => {
    const le = C.current.getBoundingClientRect();
    return _({ x: le.x + le.width / 2, y: le.y + le.height / 2 });
  }, T = (le, ve, Ne) => {
    var qt, zt, vn, lo;
    const De = p[le];
    if (le === "output" && m.some((Ot) => Ot.data.type === "output")) return;
    const ze = ve ?? A(), Le = ve ? 0 : m.length % 6 * 24, gt = {
      id: pr(),
      type: "hanode",
      position: { x: ze.x - (ve ? 0 : 128) + Le, y: ze.y - (ve ? 20 : 80) + Le },
      data: { type: le, config: Z_(De) },
      selected: !0
    };
    if (h((Ot) => [...Ot.map((co) => ({ ...co, selected: !1 })), gt]), !Ne) return;
    const ft = m.find((Ot) => Ot.id === Ne.node), Vt = Ne.handle === "exec" || ((zt = (qt = p[(ft == null ? void 0 : ft.data.type) ?? ""]) == null ? void 0 : qt.outputs.find((Ot) => Ot.id === Ne.handle)) == null ? void 0 : zt.kind) === "exec", It = Ne.side === "source" ? ((vn = De.inputs.find((Ot) => Ot.kind === "exec" === Vt)) == null ? void 0 : vn.id) ?? (!Vt && De.variadic ? "in0" : void 0) : (lo = De.outputs.find((Ot) => Ot.kind === "exec" === Vt)) == null ? void 0 : lo.id;
    It && ee(
      Ne.side === "source" ? { source: Ne.node, sourceHandle: Ne.handle, target: gt.id, targetHandle: It } : { source: gt.id, sourceHandle: It, target: Ne.node, targetHandle: Ne.handle },
      Vt
    );
  }, z = (le, ve) => {
    var Ne, De, ze;
    return ((ze = (De = p[((Ne = m.find((Le) => Le.id === le)) == null ? void 0 : Ne.data.type) ?? ""]) == null ? void 0 : De.outputs.find((Le) => Le.id === ve)) == null ? void 0 : ze.kind) === "exec";
  }, ee = (le, ve = z(le.source, le.sourceHandle)) => k(
    (Ne) => Ab(
      { ...le, id: pr() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      ve ? Ne : Ne.filter((De) => !(De.target === le.target && De.targetHandle === le.targetHandle))
    )
  ), oe = (le) => {
    var It, qt;
    const { source: ve, target: Ne, sourceHandle: De, targetHandle: ze } = le;
    if (!ve || !Ne || !De || !ze || ve === Ne) return !1;
    const Le = p[((It = m.find((zt) => zt.id === Ne)) == null ? void 0 : It.data.type) ?? ""], gt = ((qt = Le == null ? void 0 : Le.inputs.find((zt) => zt.id === ze)) == null ? void 0 : qt.kind) === "exec";
    if (!!z(ve, De) !== gt) return !1;
    const ft = [Ne], Vt = /* @__PURE__ */ new Set();
    for (; ft.length; ) {
      const zt = ft.pop();
      if (zt === ve) return !1;
      Vt.has(zt) || (Vt.add(zt), w.filter((vn) => vn.source === zt).forEach((vn) => ft.push(vn.target)));
    }
    return !0;
  }, J = (le, ve) => {
    if (ve.isValid || ve.toNode || !ve.fromNode || !ve.fromHandle) return;
    const Ne = "changedTouches" in le ? le.changedTouches[0] : le;
    j({
      position: _({ x: Ne.clientX, y: Ne.clientY }),
      from: { node: ve.fromNode.id, handle: ve.fromHandle.id, side: ve.fromHandle.type }
    });
  }, Q = (le) => {
    const ve = U.nodes.filter((De) => le.includes(De.id) && De.type !== "output"), Ne = new Set(ve.map((De) => De.id));
    return structuredClone({ nodes: ve, edges: U.edges.filter((De) => Ne.has(De.source) && Ne.has(De.target)) });
  }, se = (le) => {
    const ve = le.nodes.filter((ze) => f.some((Le) => Le.type === ze.type)), Ne = new Map(ve.map((ze) => [ze.id, pr()])), De = ve.map((ze) => ({
      ...structuredClone(ze),
      id: Ne.get(ze.id),
      position: { x: ze.position.x + 32, y: ze.position.y + 32 }
    }));
    h((ze) => [
      ...ze.map((Le) => ({ ...Le, selected: !1 })),
      ...Sp({ nodes: De }).map((Le) => ({ ...Le, selected: !0 }))
    ]), k((ze) => [
      ...ze,
      ...le.edges.filter((Le) => Ne.has(Le.source) && Ne.has(Le.target)).map((Le) => ({ ...Le, id: pr(), source: Ne.get(Le.source), target: Ne.get(Le.target) }))
    ]);
  }, q = () => m.filter((le) => le.selected).map((le) => le.id), re = x.useRef(() => {
  });
  re.current = (le) => {
    const ve = le.ctrlKey || le.metaKey, Ne = le.key.toLowerCase();
    if (ve && Ne === "s") {
      le.preventDefault(), i && c();
      return;
    }
    const De = le.target;
    if (!De.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (ve && Ne === "z") F(le.shiftKey ? "redo" : "undo");
      else if (ve && Ne === "y") F("redo");
      else if (ve && Ne === "c") Cp = Q(q());
      else if (ve && Ne === "v" && Cp) se(Cp);
      else if (ve && Ne === "d") se(Q(q()));
      else if (le.key === "Tab" && De === document.body) j({});
      else return;
      le.preventDefault();
    }
  }, x.useEffect(() => {
    const le = (ve) => re.current(ve);
    return window.addEventListener("keydown", le), () => window.removeEventListener("keydown", le);
  }, []);
  const ae = (le) => {
    const ve = le.dataTransfer.getData(eS);
    ve && (le.preventDefault(), T(ve, _({ x: le.clientX, y: le.clientY })));
  }, me = x.useCallback((le) => se(Q([le])), [Y]), ge = x.useMemo(() => ({ defs: p, preview: O, duplicate: me }), [p, O, me]), ce = x.useMemo(
    () => w.map((le) => {
      const ve = XL(p, m, le.source, le.sourceHandle);
      return { ...le, animated: ve === "exec", style: { stroke: Pk[ve] } };
    }),
    [w, p, m.map((le) => le.id).join()]
  ), fe = In((le) => {
    var ve;
    return !!((ve = le.themes) != null && ve.darkMode);
  }), xe = In((le) => r.entity_id ? le.states[r.entity_id] : void 0), je = Vo[r.platform].icon, Re = x.useRef(null), [Ke, st] = x.useState(null), lt = Z ?? (O == null ? void 0 : O.action_error);
  return /* @__PURE__ */ v.jsxs(Q_.Provider, { value: ge, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ v.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ v.jsx(gw, {}) }),
        /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: "Liste des entités", children: /* @__PURE__ */ v.jsx(HE, {}) }),
        /* @__PURE__ */ v.jsx(je, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ v.jsx(
          Ht,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (le) => a({ ...r, name: le.target.value })
          }
        ),
        /* @__PURE__ */ v.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: r.entity_id ? /* @__PURE__ */ v.jsxs(v.Fragment, { children: [
          /* @__PURE__ */ v.jsx(fh, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ v.jsx("span", { className: "truncate text-sm text-muted-foreground", children: xe ? Rk(xe.state, xe.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ v.jsx(fh, { children: "brouillon" }) }),
        /* @__PURE__ */ v.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ v.jsx(Ea, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !H.current.past.length, onClick: () => F("undo"), children: /* @__PURE__ */ v.jsx(yN, {}) }) }),
          /* @__PURE__ */ v.jsx(Ea, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !H.current.future.length, onClick: () => F("redo"), children: /* @__PURE__ */ v.jsx(GE, {}) }) }),
          /* @__PURE__ */ v.jsxs(Ge, { variant: "outline", size: "sm", onClick: () => E(!0), children: [
            /* @__PURE__ */ v.jsx(JE, {}),
            /* @__PURE__ */ v.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ v.jsxs(wL, { children: [
            /* @__PURE__ */ v.jsx(bL, { asChild: !0, children: /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon", children: /* @__PURE__ */ v.jsx(PE, {}) }) }),
            /* @__PURE__ */ v.jsxs(kL, { children: [
              /* @__PURE__ */ v.jsxs(na, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ v.jsx(qx, {}),
                " Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ v.jsxs(na, { onSelect: () => j3(r.name, { name: r.name, platform: r.platform, options: r.options, graph: U }), children: [
                /* @__PURE__ */ v.jsx(ME, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ v.jsxs(na, { onSelect: () => {
                var le;
                return (le = Re.current) == null ? void 0 : le.click();
              }, children: [
                /* @__PURE__ */ v.jsx(vN, {}),
                " Importer un JSON"
              ] }),
              /* @__PURE__ */ v.jsxs(na, { disabled: !r.id, onSelect: () => st("reset"), children: [
                /* @__PURE__ */ v.jsx(qE, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ v.jsxs(na, { className: "text-destructive", onSelect: () => st("delete"), children: [
                /* @__PURE__ */ v.jsx(pN, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ v.jsxs(Ge, { size: "sm", disabled: !i || s, onClick: c, title: "Ctrl+S", children: [
            /* @__PURE__ */ v.jsx(QE, {}),
            /* @__PURE__ */ v.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ v.jsx(
          "input",
          {
            ref: Re,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            onChange: async (le) => {
              var Ne;
              const ve = (Ne = le.target.files) == null ? void 0 : Ne[0];
              le.target.value = "", ve && e.onImport(await ve.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ v.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ v.jsx(VL, { info: t, nodes: f, onAdd: (le) => T(le), className: Ue("hidden md:flex", N && "flex") }),
        /* @__PURE__ */ v.jsxs("div", { ref: C, className: "relative min-w-0 flex-1", onDrop: ae, onDragOver: (le) => le.preventDefault(), children: [
          /* @__PURE__ */ v.jsxs(
            nT,
            {
              nodes: m,
              edges: ce,
              nodeTypes: YL,
              onNodesChange: g,
              onEdgesChange: S,
              onConnect: (le) => ee(le),
              onConnectEnd: J,
              isValidConnection: oe,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: fe ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ v.jsx(uT, { variant: hr.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ v.jsx(yT, { showInteractive: !1 }),
                !u && /* @__PURE__ */ v.jsx(IT, { pannable: !0, zoomable: !0, nodeColor: (le) => {
                  var ve;
                  return Uh[(ve = p[le.data.type]) == null ? void 0 : ve.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ v.jsxs("div", { className: "absolute left-3 top-3 flex gap-2", children: [
            /* @__PURE__ */ v.jsxs(Ge, { variant: "outline", size: "sm", onClick: () => j({}), children: [
              /* @__PURE__ */ v.jsx(Ko, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ v.jsx(Ge, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => D((le) => !le), children: "Palette" })
          ] }),
          lt && /* @__PURE__ */ v.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: lt })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ v.jsx(
      BL,
      {
        open: R !== null,
        onClose: () => j(null),
        info: t,
        nodes: f,
        onAdd: (le) => {
          T(le, R == null ? void 0 : R.position, R == null ? void 0 : R.from), j(null);
        }
      }
    ),
    /* @__PURE__ */ v.jsx(UL, { open: M, onClose: () => E(!1), flow: r, info: t, onChange: (le) => a({ ...r, graph: U, ...le }) }),
    /* @__PURE__ */ v.jsx(
      Bu,
      {
        open: Ke !== null,
        onOpenChange: (le) => !le && st(null),
        title: Ke === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: Ke === "delete" ? "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ v.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ v.jsx(Ge, { variant: "outline", onClick: () => st(null), children: "Annuler" }),
          /* @__PURE__ */ v.jsx(
            Ge,
            {
              variant: "destructive",
              onClick: () => {
                (Ke === "delete" ? e.onDelete : e.onReset)(), st(null);
              },
              children: Ke === "delete" ? "Supprimer" : "Vider"
            }
          )
        ] })
      }
    )
  ] });
}
function qL(e) {
  return /* @__PURE__ */ v.jsx(ak, { children: /* @__PURE__ */ v.jsx(KL, { ...e }) });
}
const Mc = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), hx = (e, t, r, i) => ({
  id: pr(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function QL(e) {
  const t = Mc("output", "output", 420, 80), r = (a, c) => {
    const u = Mc(pr(), a, 40, c), p = Mc(pr(), "call_service", 420, c);
    return { nodes: [u, p], edges: [hx(u.id, "exec", p.id, "exec")] };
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
      const a = Mc(pr(), "entity", 40, 80);
      return { nodes: [a, t], edges: [hx(a.id, "value", "output", "value")] };
    }
  }
}
const ZL = (e) => ({ key: e.id, flow: e, saved: Tm(e) }), hh = (e) => e.saved !== Tm(e.flow);
function JL({
  open: e,
  onClose: t,
  onCreate: r
}) {
  return /* @__PURE__ */ v.jsx(Bu, { open: e, onOpenChange: (i) => !i && t(), title: "Nouvelle entité", description: "Chaque entité possède son propre graphe.", children: /* @__PURE__ */ v.jsx(e8, { onCreate: r }) });
}
function e8({ onCreate: e }) {
  const [t, r] = x.useState(""), [i, s] = x.useState("sensor");
  return /* @__PURE__ */ v.jsxs(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (a) => {
        a.preventDefault(), t.trim() && e(t.trim(), i);
      },
      children: [
        /* @__PURE__ */ v.jsx(Ft, { label: "Nom", children: /* @__PURE__ */ v.jsx(Ht, { autoFocus: !0, value: t, onChange: (a) => r(a.target.value), placeholder: "Puissance totale" }) }),
        /* @__PURE__ */ v.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(Vo).map((a) => {
          const { label: c, description: u, icon: p } = Vo[a];
          return /* @__PURE__ */ v.jsxs(
            "button",
            {
              type: "button",
              onClick: () => s(a),
              className: Ue(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent",
                i === a && "border-primary ring-1 ring-primary"
              ),
              children: [
                /* @__PURE__ */ v.jsx(p, { className: "mt-0.5 size-4 shrink-0" }),
                /* @__PURE__ */ v.jsxs("span", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ v.jsx("span", { className: "text-sm font-medium", children: c }),
                  /* @__PURE__ */ v.jsx("span", { className: "text-xs text-muted-foreground", children: u })
                ] })
              ]
            },
            a
          );
        }) }),
        /* @__PURE__ */ v.jsx(Ge, { type: "submit", disabled: !t.trim(), children: "Continuer" })
      ]
    }
  );
}
function t8({
  drafts: e,
  selected: t,
  onSelect: r,
  onCreate: i,
  className: s,
  narrow: a,
  onMenu: c
}) {
  const [u, p] = x.useState(""), f = In((h) => h.states), m = e.filter((h) => `${h.flow.name} ${h.flow.entity_id ?? ""}`.toLowerCase().includes(u.toLowerCase())).sort((h, g) => h.flow.name.localeCompare(g.flow.name));
  return /* @__PURE__ */ v.jsxs("nav", { className: Ue("flex w-64 shrink-0 flex-col border-r bg-card", s), children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      a && /* @__PURE__ */ v.jsx(Ge, { variant: "ghost", size: "icon", onClick: c, title: "Menu Home Assistant", children: /* @__PURE__ */ v.jsx(gw, {}) }),
      /* @__PURE__ */ v.jsx(a1, { className: "size-5" }),
      /* @__PURE__ */ v.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ v.jsxs(Ge, { size: "sm", className: "ml-auto", onClick: i, children: [
        /* @__PURE__ */ v.jsx(Ko, {}),
        " Entité"
      ] })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ v.jsx(vh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ v.jsx(Ht, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: u, onChange: (h) => p(h.target.value) })
    ] }),
    /* @__PURE__ */ v.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      Object.keys(Vo).map((h) => {
        const g = m.filter((S) => S.flow.platform === h);
        if (!g.length) return null;
        const { label: w, icon: k } = Vo[h];
        return /* @__PURE__ */ v.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ v.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: w }),
          g.map((S) => {
            const _ = S.flow.entity_id ? f[S.flow.entity_id] : void 0;
            return /* @__PURE__ */ v.jsxs(
              "button",
              {
                type: "button",
                onClick: () => r(S.key),
                className: Ue(
                  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
                  S.key === t && "bg-accent font-medium"
                ),
                children: [
                  /* @__PURE__ */ v.jsx(k, { className: "size-4 shrink-0 text-muted-foreground" }),
                  /* @__PURE__ */ v.jsx("span", { className: "min-w-0 flex-1 truncate", children: S.flow.name }),
                  S.flow.id ? hh(S) ? /* @__PURE__ */ v.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : h !== "button" && /* @__PURE__ */ v.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: _ ? Rk(_.state, _.attributes.unit_of_measurement) : "" }) : /* @__PURE__ */ v.jsx(fh, { children: "brouillon" })
                ]
              },
              S.key
            );
          })
        ] }, h);
      }),
      !e.length && /* @__PURE__ */ v.jsx("p", { className: "px-2 py-4 text-center text-xs text-muted-foreground", children: "Aucune entité pour l'instant." })
    ] })
  ] });
}
function n8({ narrow: e, onMenu: t }) {
  const [r, i] = x.useState(null), [s, a] = x.useState([]), [c, u] = x.useState(null), [p, f] = x.useState(!1), [m, h] = x.useState(!1), [g, w] = x.useState(!0), [k, S] = x.useState(null), [_, C] = x.useState(null), [M, E] = x.useState(0), N = x.useRef(), D = In((L) => {
    var H;
    return !!((H = L.themes) != null && H.darkMode);
  }), R = (L, H = !1) => {
    C({ text: L, error: H }), clearTimeout(N.current), N.current = setTimeout(() => C(null), H ? 7e3 : 3e3);
  };
  x.useEffect(() => {
    document.documentElement.classList.toggle("dark", D);
  }, [D]), x.useEffect(() => {
    (async () => {
      var L;
      try {
        const [H, $] = await Promise.all([
          Di({ type: "hanode/info" }),
          Di({ type: "hanode/flows/list" })
        ]);
        i(H), a($.map(ZL)), u(((L = $[0]) == null ? void 0 : L.id) ?? null);
      } catch (H) {
        S(zi(H));
      }
    })();
  }, []);
  const j = s.some(hh);
  x.useEffect(() => {
    if (!j) return;
    const L = (H) => H.preventDefault();
    return window.addEventListener("beforeunload", L), () => window.removeEventListener("beforeunload", L);
  }, [j]);
  const O = s.find((L) => L.key === c) ?? null, B = (L) => {
    const H = `draft-${pr()}`;
    a(($) => [...$, { key: H, flow: L, saved: null }]), u(H), e && w(!1);
  }, Z = (L, H) => {
    B({ name: L, platform: H, options: H === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: QL(H) }), f(!1);
  }, X = (L, H) => a(($) => $.map((F) => F.key === L ? { ...F, flow: H } : F)), U = async (L) => {
    h(!0);
    const { id: H, name: $, platform: F, options: A, graph: T } = L.flow, z = A.options ? { ...A, options: A.options.map((ee) => ee.trim()).filter(Boolean) } : A;
    try {
      const ee = await Di({
        type: "hanode/flows/save",
        flow: { id: H ?? null, name: $, platform: F, options: z, graph: T }
      });
      a(
        (oe) => oe.map((J) => {
          if (J.key !== L.key) return J;
          const Q = { ...J.flow, id: ee.id, entity_id: ee.entity_id, name: J.flow.name.trim() };
          return { key: J.key, flow: Q, saved: Tm({ ...L.flow, name: L.flow.name.trim() }) };
        })
      ), R(H ? "Entité mise à jour" : `Entité créée : ${ee.entity_id ?? ee.name}`);
    } catch (ee) {
      R(zi(ee), !0);
    } finally {
      h(!1);
    }
  }, Y = async (L) => {
    var H;
    try {
      L.flow.id && await Di({ type: "hanode/flows/delete", flow_id: L.flow.id });
      const $ = s.filter((F) => F.key !== L.key);
      a($), u(((H = $[0]) == null ? void 0 : H.key) ?? null), R("Entité supprimée");
    } catch ($) {
      R(zi($), !0);
    }
  }, I = (L, H) => {
    var $, F;
    try {
      const A = JSON.parse(String(H));
      if (!Array.isArray(($ = A == null ? void 0 : A.graph) == null ? void 0 : $.nodes) || !Array.isArray((F = A == null ? void 0 : A.graph) == null ? void 0 : F.edges)) throw new Error("graphe manquant");
      A.platform !== L.flow.platform ? B({
        name: A.name ?? "Import",
        platform: A.platform in Vo ? A.platform : "sensor",
        options: A.options ?? {},
        graph: A.graph
      }) : (X(L.key, { ...L.flow, options: A.options ?? {}, graph: A.graph }), E((T) => T + 1)), R("Graphe importé : vérifiez puis enregistrez");
    } catch (A) {
      R(`Fichier invalide : ${zi(A)}`, !0);
    }
  };
  if (k) return /* @__PURE__ */ v.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    k
  ] });
  if (!r) return /* @__PURE__ */ v.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const W = g || !O;
  return /* @__PURE__ */ v.jsxs(_L, { delayDuration: 400, children: [
    /* @__PURE__ */ v.jsxs("div", { className: "flex h-full", children: [
      W && /* @__PURE__ */ v.jsx(
        t8,
        {
          className: Ue(e && "w-full"),
          drafts: s,
          selected: c,
          narrow: e,
          onMenu: t,
          onSelect: (L) => {
            u(L), e && w(!1);
          },
          onCreate: () => f(!0)
        }
      ),
      e && W ? null : O ? /* @__PURE__ */ v.jsx(
        qL,
        {
          info: r,
          flow: O.flow,
          dirty: hh(O),
          saving: m,
          narrow: e,
          onMenu: t,
          onToggleList: () => w((L) => !L),
          onChange: (L) => X(O.key, L),
          onSave: () => U(O),
          onDelete: () => Y(O),
          onDuplicate: () => {
            const { name: L, platform: H, options: $, graph: F } = O.flow;
            B(structuredClone({ name: `${L} (copie)`, platform: H, options: $, graph: F }));
          },
          onImport: (L) => I(O, L),
          onReset: async () => {
            try {
              await Di({ type: "hanode/flows/reset", flow_id: O.flow.id }), R("Mémoire vidée");
            } catch (L) {
              R(zi(L), !0);
            }
          }
        },
        `${O.key}-${M}`
      ) : /* @__PURE__ */ v.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ v.jsx(a1, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ v.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ v.jsx("h1", { className: "text-lg font-semibold", children: "Créez votre première entité" }),
          /* @__PURE__ */ v.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ v.jsxs(Ge, { onClick: () => f(!0), children: [
          /* @__PURE__ */ v.jsx(Ko, {}),
          " Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ v.jsx(JL, { open: p, onClose: () => f(!1), onCreate: Z }),
    _ && /* @__PURE__ */ v.jsx(
      "div",
      {
        role: "status",
        className: Ue(
          "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border bg-popover px-4 py-3 text-sm shadow-lg",
          _.error && "border-destructive text-destructive"
        ),
        children: _.text
      }
    )
  ] });
}
const r8 = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-4{right:16px}.top-1\\/2{top:50%}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-auto{margin-left:auto}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize{resize:both}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-6{padding:24px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class o8 extends HTMLElement {
  constructor() {
    super(...arguments);
    sc(this, "root", null);
    sc(this, "ready", !1);
    sc(this, "isNarrow", !1);
  }
  set hass(r) {
    I3(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = $C + r8, document.head.appendChild(r);
    }
    this.root ?? (this.root = WC.createRoot(this)), this.render();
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
        n8,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", o8);
