var SC = Object.defineProperty;
var Qv = (e) => {
  throw TypeError(e);
};
var _C = (e, t, r) => t in e ? SC(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var ic = (e, t, r) => _C(e, typeof t != "symbol" ? t + "" : t, r), Zv = (e, t, r) => t.has(e) || Qv("Cannot " + r);
var Rt = (e, t, r) => (Zv(e, t, "read from private field"), r ? r.call(e) : t.get(e)), Jv = (e, t, r) => t.has(e) ? Qv("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), jf = (e, t, r, i) => (Zv(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function CC(e, t) {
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
function dx(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Af = { exports: {} }, Zs = {}, Df = { exports: {} }, Le = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ey;
function EC() {
  if (ey) return Le;
  ey = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), c = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), f = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), h = Symbol.iterator;
  function g(T) {
    return T === null || typeof T != "object" ? null : (T = h && T[h] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var w = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, k = Object.assign, _ = {};
  function S(T, O, ee) {
    this.props = T, this.context = O, this.refs = _, this.updater = ee || w;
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
  function P(T, O, ee) {
    this.props = T, this.context = O, this.refs = _, this.updater = ee || w;
  }
  var E = P.prototype = new C();
  E.constructor = P, k(E, S.prototype), E.isPureReactComponent = !0;
  var N = Array.isArray, D = Object.prototype.hasOwnProperty, R = { current: null }, j = { key: !0, ref: !0, __self: !0, __source: !0 };
  function z(T, O, ee) {
    var oe, J = {}, Q = null, se = null;
    if (O != null) for (oe in O.ref !== void 0 && (se = O.ref), O.key !== void 0 && (Q = "" + O.key), O) D.call(O, oe) && !j.hasOwnProperty(oe) && (J[oe] = O[oe]);
    var q = arguments.length - 2;
    if (q === 1) J.children = ee;
    else if (1 < q) {
      for (var re = Array(q), ae = 0; ae < q; ae++) re[ae] = arguments[ae + 2];
      J.children = re;
    }
    if (T && T.defaultProps) for (oe in q = T.defaultProps, q) J[oe] === void 0 && (J[oe] = q[oe]);
    return { $$typeof: e, type: T, key: Q, ref: se, props: J, _owner: R.current };
  }
  function B(T, O) {
    return { $$typeof: e, type: T.type, key: O, ref: T.ref, props: T.props, _owner: T._owner };
  }
  function Z(T) {
    return typeof T == "object" && T !== null && T.$$typeof === e;
  }
  function X(T) {
    var O = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ee) {
      return O[ee];
    });
  }
  var U = /\/+/g;
  function Y(T, O) {
    return typeof T == "object" && T !== null && T.key != null ? X("" + T.key) : O.toString(36);
  }
  function I(T, O, ee, oe, J) {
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
    if (se) return se = T, J = J(se), T = oe === "" ? "." + Y(se, 0) : oe, N(J) ? (ee = "", T != null && (ee = T.replace(U, "$&/") + "/"), I(J, O, ee, "", function(ae) {
      return ae;
    })) : J != null && (Z(J) && (J = B(J, ee + (!J.key || se && se.key === J.key ? "" : ("" + J.key).replace(U, "$&/") + "/") + T)), O.push(J)), 1;
    if (se = 0, oe = oe === "" ? "." : oe + ":", N(T)) for (var q = 0; q < T.length; q++) {
      Q = T[q];
      var re = oe + Y(Q, q);
      se += I(Q, O, ee, re, J);
    }
    else if (re = g(T), typeof re == "function") for (T = re.call(T), q = 0; !(Q = T.next()).done; ) Q = Q.value, re = oe + Y(Q, q++), se += I(Q, O, ee, re, J);
    else if (Q === "object") throw O = String(T), Error("Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead.");
    return se;
  }
  function W(T, O, ee) {
    if (T == null) return T;
    var oe = [], J = 0;
    return I(T, oe, "", "", function(Q) {
      return O.call(ee, Q, J++);
    }), oe;
  }
  function L(T) {
    if (T._status === -1) {
      var O = T._result;
      O = O(), O.then(function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ee);
      }, function(ee) {
        (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ee);
      }), T._status === -1 && (T._status = 0, T._result = O);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var H = { current: null }, $ = { transition: null }, F = { ReactCurrentDispatcher: H, ReactCurrentBatchConfig: $, ReactCurrentOwner: R };
  function A() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Le.Children = { map: W, forEach: function(T, O, ee) {
    W(T, function() {
      O.apply(this, arguments);
    }, ee);
  }, count: function(T) {
    var O = 0;
    return W(T, function() {
      O++;
    }), O;
  }, toArray: function(T) {
    return W(T, function(O) {
      return O;
    }) || [];
  }, only: function(T) {
    if (!Z(T)) throw Error("React.Children.only expected to receive a single React element child.");
    return T;
  } }, Le.Component = S, Le.Fragment = r, Le.Profiler = s, Le.PureComponent = P, Le.StrictMode = i, Le.Suspense = p, Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = F, Le.act = A, Le.cloneElement = function(T, O, ee) {
    if (T == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + T + ".");
    var oe = k({}, T.props), J = T.key, Q = T.ref, se = T._owner;
    if (O != null) {
      if (O.ref !== void 0 && (Q = O.ref, se = R.current), O.key !== void 0 && (J = "" + O.key), T.type && T.type.defaultProps) var q = T.type.defaultProps;
      for (re in O) D.call(O, re) && !j.hasOwnProperty(re) && (oe[re] = O[re] === void 0 && q !== void 0 ? q[re] : O[re]);
    }
    var re = arguments.length - 2;
    if (re === 1) oe.children = ee;
    else if (1 < re) {
      q = Array(re);
      for (var ae = 0; ae < re; ae++) q[ae] = arguments[ae + 2];
      oe.children = q;
    }
    return { $$typeof: e, type: T.type, key: J, ref: Q, props: oe, _owner: se };
  }, Le.createContext = function(T) {
    return T = { $$typeof: c, _currentValue: T, _currentValue2: T, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, T.Provider = { $$typeof: a, _context: T }, T.Consumer = T;
  }, Le.createElement = z, Le.createFactory = function(T) {
    var O = z.bind(null, T);
    return O.type = T, O;
  }, Le.createRef = function() {
    return { current: null };
  }, Le.forwardRef = function(T) {
    return { $$typeof: u, render: T };
  }, Le.isValidElement = Z, Le.lazy = function(T) {
    return { $$typeof: m, _payload: { _status: -1, _result: T }, _init: L };
  }, Le.memo = function(T, O) {
    return { $$typeof: f, type: T, compare: O === void 0 ? null : O };
  }, Le.startTransition = function(T) {
    var O = $.transition;
    $.transition = {};
    try {
      T();
    } finally {
      $.transition = O;
    }
  }, Le.unstable_act = A, Le.useCallback = function(T, O) {
    return H.current.useCallback(T, O);
  }, Le.useContext = function(T) {
    return H.current.useContext(T);
  }, Le.useDebugValue = function() {
  }, Le.useDeferredValue = function(T) {
    return H.current.useDeferredValue(T);
  }, Le.useEffect = function(T, O) {
    return H.current.useEffect(T, O);
  }, Le.useId = function() {
    return H.current.useId();
  }, Le.useImperativeHandle = function(T, O, ee) {
    return H.current.useImperativeHandle(T, O, ee);
  }, Le.useInsertionEffect = function(T, O) {
    return H.current.useInsertionEffect(T, O);
  }, Le.useLayoutEffect = function(T, O) {
    return H.current.useLayoutEffect(T, O);
  }, Le.useMemo = function(T, O) {
    return H.current.useMemo(T, O);
  }, Le.useReducer = function(T, O, ee) {
    return H.current.useReducer(T, O, ee);
  }, Le.useRef = function(T) {
    return H.current.useRef(T);
  }, Le.useState = function(T) {
    return H.current.useState(T);
  }, Le.useSyncExternalStore = function(T, O, ee) {
    return H.current.useSyncExternalStore(T, O, ee);
  }, Le.useTransition = function() {
    return H.current.useTransition();
  }, Le.version = "18.3.1", Le;
}
var ty;
function Ea() {
  return ty || (ty = 1, Df.exports = EC()), Df.exports;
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
var ny;
function NC() {
  if (ny) return Zs;
  ny = 1;
  var e = Ea(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(u, p, f) {
    var m, h = {}, g = null, w = null;
    f !== void 0 && (g = "" + f), p.key !== void 0 && (g = "" + p.key), p.ref !== void 0 && (w = p.ref);
    for (m in p) i.call(p, m) && !a.hasOwnProperty(m) && (h[m] = p[m]);
    if (u && u.defaultProps) for (m in p = u.defaultProps, p) h[m] === void 0 && (h[m] = p[m]);
    return { $$typeof: t, type: u, key: g, ref: w, props: h, _owner: s.current };
  }
  return Zs.Fragment = r, Zs.jsx = c, Zs.jsxs = c, Zs;
}
var ry;
function PC() {
  return ry || (ry = 1, Af.exports = NC()), Af.exports;
}
var y = PC();
const MC = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var sc = {}, Of = { exports: {} }, Xt = {}, zf = { exports: {} }, Lf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var oy;
function RC() {
  return oy || (oy = 1, (function(e) {
    function t($, F) {
      var A = $.length;
      $.push(F);
      e: for (; 0 < A; ) {
        var T = A - 1 >>> 1, O = $[T];
        if (0 < s(O, F)) $[T] = F, $[A] = O, A = T;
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
        e: for (var T = 0, O = $.length, ee = O >>> 1; T < ee; ) {
          var oe = 2 * (T + 1) - 1, J = $[oe], Q = oe + 1, se = $[Q];
          if (0 > s(J, A)) Q < O && 0 > s(se, J) ? ($[T] = se, $[Q] = A, T = Q) : ($[T] = J, $[oe] = A, T = oe);
          else if (Q < O && 0 > s(se, A)) $[T] = se, $[Q] = A, T = Q;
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
    var p = [], f = [], m = 1, h = null, g = 3, w = !1, k = !1, _ = !1, S = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, P = typeof setImmediate < "u" ? setImmediate : null;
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
      if (_ = !1, E($), !k) if (r(p) !== null) k = !0, L(D);
      else {
        var F = r(f);
        F !== null && H(N, F.startTime - $);
      }
    }
    function D($, F) {
      k = !1, _ && (_ = !1, C(z), z = -1), w = !0;
      var A = g;
      try {
        for (E(F), h = r(p); h !== null && (!(h.expirationTime > F) || $ && !X()); ) {
          var T = h.callback;
          if (typeof T == "function") {
            h.callback = null, g = h.priorityLevel;
            var O = T(h.expirationTime <= F);
            F = e.unstable_now(), typeof O == "function" ? h.callback = O : h === r(p) && i(p), E(F);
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
    var R = !1, j = null, z = -1, B = 5, Z = -1;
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
    if (typeof P == "function") Y = function() {
      P(U);
    };
    else if (typeof MessageChannel < "u") {
      var I = new MessageChannel(), W = I.port2;
      I.port1.onmessage = U, Y = function() {
        W.postMessage(null);
      };
    } else Y = function() {
      S(U, 0);
    };
    function L($) {
      j = $, R || (R = !0, Y());
    }
    function H($, F) {
      z = S(function() {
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
      return O = A + O, $ = { id: m++, callback: F, priorityLevel: $, startTime: A, expirationTime: O, sortIndex: -1 }, A > T ? ($.sortIndex = A, t(f, $), r(p) === null && $ === r(f) && (_ ? (C(z), z = -1) : _ = !0, H(N, A - T))) : ($.sortIndex = O, t(p, $), k || w || (k = !0, L(D))), $;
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
  })(Lf)), Lf;
}
var iy;
function IC() {
  return iy || (iy = 1, zf.exports = RC()), zf.exports;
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
var sy;
function TC() {
  if (sy) return Xt;
  sy = 1;
  var e = Ea(), t = IC();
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
  function _(n, o, l, d, v, b, M) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = v, this.mustUseProperty = l, this.propertyName = n, this.type = o, this.sanitizeURL = b, this.removeEmptyString = M;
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
  function P(n) {
    return n[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n) {
    var o = n.replace(
      C,
      P
    );
    S[o] = new _(o, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var o = n.replace(C, P);
    S[o] = new _(o, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var o = n.replace(C, P);
    S[o] = new _(o, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    S[n] = new _(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), S.xlinkHref = new _("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    S[n] = new _(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function E(n, o, l, d) {
    var v = S.hasOwnProperty(o) ? S[o] : null;
    (v !== null ? v.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (k(o, l, v, d) && (l = null), d || v === null ? g(o) && (l === null ? n.removeAttribute(o) : n.setAttribute(o, "" + l)) : v.mustUseProperty ? n[v.propertyName] = l === null ? v.type === 3 ? !1 : "" : l : (o = v.attributeName, d = v.attributeNamespace, l === null ? n.removeAttribute(o) : (v = v.type, l = v === 3 || v === 4 && l === !0 ? "" : "" + l, d ? n.setAttributeNS(d, o, l) : n.setAttribute(o, l))));
  }
  var N = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, D = Symbol.for("react.element"), R = Symbol.for("react.portal"), j = Symbol.for("react.fragment"), z = Symbol.for("react.strict_mode"), B = Symbol.for("react.profiler"), Z = Symbol.for("react.provider"), X = Symbol.for("react.context"), U = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), I = Symbol.for("react.suspense_list"), W = Symbol.for("react.memo"), L = Symbol.for("react.lazy"), H = Symbol.for("react.offscreen"), $ = Symbol.iterator;
  function F(n) {
    return n === null || typeof n != "object" ? null : (n = $ && n[$] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var A = Object.assign, T;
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
        for (var v = ie.stack.split(`
`), b = d.stack.split(`
`), M = v.length - 1, V = b.length - 1; 1 <= M && 0 <= V && v[M] !== b[V]; ) V--;
        for (; 1 <= M && 0 <= V; M--, V--) if (v[M] !== b[V]) {
          if (M !== 1 || V !== 1)
            do
              if (M--, V--, 0 > V || v[M] !== b[V]) {
                var G = `
` + v[M].replace(" at new ", " at ");
                return n.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", n.displayName)), G;
              }
            while (1 <= M && 0 <= V);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = l;
    }
    return (n = n ? n.displayName || n.name : "") ? O(n) : "";
  }
  function J(n) {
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
      case z:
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
        return o === z ? "StrictMode" : "Mode";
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
      var v = l.get, b = l.set;
      return Object.defineProperty(n, o, { configurable: !0, get: function() {
        return v.call(this);
      }, set: function(M) {
        d = "" + M, b.call(this, M);
      } }), Object.defineProperty(n, o, { enumerable: l.enumerable }), { getValue: function() {
        return d;
      }, setValue: function(M) {
        d = "" + M;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[o];
      } };
    }
  }
  function he(n) {
    n._valueTracker || (n._valueTracker = ae(n));
  }
  function me(n) {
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
  function ye(n, o) {
    var l = o.defaultValue == null ? "" : o.defaultValue, d = o.checked != null ? o.checked : o.defaultChecked;
    l = q(o.value != null ? o.value : l), n._wrapperState = { initialChecked: d, initialValue: l, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function Te(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function Me(n, o) {
    Te(n, o);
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
      for (var v = 0; v < l.length; v++) o["$" + l[v]] = !0;
      for (l = 0; l < n.length; l++) v = o.hasOwnProperty("$" + n[l].value), n[l].selected !== v && (n[l].selected = v), v && d && (n[l].defaultSelected = !0);
    } else {
      for (l = "" + q(l), o = null, v = 0; v < n.length; v++) {
        if (n[v].value === l) {
          n[v].selected = !0, d && (n[v].defaultSelected = !0);
          return;
        }
        o !== null || n[v].disabled || (o = n[v]);
      }
      o !== null && (o.selected = !0);
    }
  }
  function ve(n, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return A({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function Ee(n, o) {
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
  function Ae(n, o) {
    var l = q(o.value), d = q(o.defaultValue);
    l != null && (l = "" + l, l !== n.value && (n.value = l), o.defaultValue == null && n.defaultValue !== l && (n.defaultValue = l)), d != null && (n.defaultValue = "" + d);
  }
  function De(n) {
    var o = n.textContent;
    o === n._wrapperState.initialValue && o !== "" && o !== null && (n.value = o);
  }
  function ze(n) {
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
    return n == null || n === "http://www.w3.org/1999/xhtml" ? ze(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var ft, Vt = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, l, d, v) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(o, l, d, v);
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
  }, Ot = ["Webkit", "ms", "Moz", "O"];
  Object.keys(qt).forEach(function(n) {
    Ot.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), qt[o] = qt[n];
    });
  });
  function yn(n, o, l) {
    return o == null || typeof o == "boolean" || o === "" ? "" : l || typeof o != "number" || o === 0 || qt.hasOwnProperty(n) && qt[n] ? ("" + o).trim() : o + "px";
  }
  function lo(n, o) {
    n = n.style;
    for (var l in o) if (o.hasOwnProperty(l)) {
      var d = l.indexOf("--") === 0, v = yn(l, o[l], d);
      l === "float" && (l = "cssFloat"), d ? n.setProperty(l, v) : n[l] = v;
    }
  }
  var zt = A({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function co(n, o) {
    if (o) {
      if (zt[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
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
  function Wa(n) {
    if (n = zs(n)) {
      if (typeof ps != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = wl(o), ps(n.stateNode, n.type, o));
    }
  }
  function Ua(n) {
    Cr ? Er ? Er.push(n) : Er = [n] : Cr = n;
  }
  function Ya() {
    if (Cr) {
      var n = Cr, o = Er;
      if (Er = Cr = null, Wa(n), o) for (n = 0; n < o.length; n++) Wa(o[n]);
    }
  }
  function Ga(n, o) {
    return n(o);
  }
  function Xa() {
  }
  var hs = !1;
  function Ka(n, o, l) {
    if (hs) return n(o, l);
    hs = !0;
    try {
      return Ga(n, o, l);
    } finally {
      hs = !1, (Cr !== null || Er !== null) && (Xa(), Ya());
    }
  }
  function uo(n, o) {
    var l = n.stateNode;
    if (l === null) return null;
    var d = wl(l);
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
  function Vu(n, o, l, d, v, b, M, V, G) {
    var ie = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(l, ie);
    } catch (de) {
      this.onError(de);
    }
  }
  var po = !1, Zo = null, Jo = !1, gs = null, Bu = { onError: function(n) {
    po = !0, Zo = n;
  } };
  function Wu(n, o, l, d, v, b, M, V, G) {
    po = !1, Zo = null, Vu.apply(Bu, arguments);
  }
  function Uu(n, o, l, d, v, b, M, V, G) {
    if (Wu.apply(this, arguments), po) {
      if (po) {
        var ie = Zo;
        po = !1, Zo = null;
      } else throw Error(r(198));
      Jo || (Jo = !0, gs = ie);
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
  function vs(n) {
    if (n.tag === 13) {
      var o = n.memoizedState;
      if (o === null && (n = n.alternate, n !== null && (o = n.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function ys(n) {
    if (Dn(n) !== n) throw Error(r(188));
  }
  function Yu(n) {
    var o = n.alternate;
    if (!o) {
      if (o = Dn(n), o === null) throw Error(r(188));
      return o !== n ? null : n;
    }
    for (var l = n, d = o; ; ) {
      var v = l.return;
      if (v === null) break;
      var b = v.alternate;
      if (b === null) {
        if (d = v.return, d !== null) {
          l = d;
          continue;
        }
        break;
      }
      if (v.child === b.child) {
        for (b = v.child; b; ) {
          if (b === l) return ys(v), n;
          if (b === d) return ys(v), o;
          b = b.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== d.return) l = v, d = b;
      else {
        for (var M = !1, V = v.child; V; ) {
          if (V === l) {
            M = !0, l = v, d = b;
            break;
          }
          if (V === d) {
            M = !0, d = v, l = b;
            break;
          }
          V = V.sibling;
        }
        if (!M) {
          for (V = b.child; V; ) {
            if (V === l) {
              M = !0, l = b, d = v;
              break;
            }
            if (V === d) {
              M = !0, d = b, l = v;
              break;
            }
            V = V.sibling;
          }
          if (!M) throw Error(r(189));
        }
      }
      if (l.alternate !== d) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? n : o;
  }
  function qa(n) {
    return n = Yu(n), n !== null ? Qa(n) : null;
  }
  function Qa(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var o = Qa(n);
      if (o !== null) return o;
      n = n.sibling;
    }
    return null;
  }
  var Za = t.unstable_scheduleCallback, Ja = t.unstable_cancelCallback, Gu = t.unstable_shouldYield, el = t.unstable_requestPaint, nt = t.unstable_now, Xu = t.unstable_getCurrentPriorityLevel, xs = t.unstable_ImmediatePriority, tl = t.unstable_UserBlockingPriority, ei = t.unstable_NormalPriority, Ku = t.unstable_LowPriority, nl = t.unstable_IdlePriority, ti = null, Qt = null;
  function qu(n) {
    if (Qt && typeof Qt.onCommitFiberRoot == "function") try {
      Qt.onCommitFiberRoot(ti, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var Zt = Math.clz32 ? Math.clz32 : Ju, Qu = Math.log, Zu = Math.LN2;
  function Ju(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (Qu(n) / Zu | 0) | 0;
  }
  var ni = 64, ri = 4194304;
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
    var d = 0, v = n.suspendedLanes, b = n.pingedLanes, M = l & 268435455;
    if (M !== 0) {
      var V = M & ~v;
      V !== 0 ? d = ho(V) : (b &= M, b !== 0 && (d = ho(b)));
    } else M = l & ~v, M !== 0 ? d = ho(M) : b !== 0 && (d = ho(b));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & v) === 0 && (v = d & -d, b = o & -o, v >= b || v === 16 && (b & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= l & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) l = 31 - Zt(o), v = 1 << l, d |= n[l], o &= ~v;
    return d;
  }
  function ed(n, o) {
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
  function rl(n, o) {
    for (var l = n.suspendedLanes, d = n.pingedLanes, v = n.expirationTimes, b = n.pendingLanes; 0 < b; ) {
      var M = 31 - Zt(b), V = 1 << M, G = v[M];
      G === -1 ? ((V & l) === 0 || (V & d) !== 0) && (v[M] = ed(V, o)) : G <= o && (n.expiredLanes |= V), b &= ~V;
    }
  }
  function ws(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function ol() {
    var n = ni;
    return ni <<= 1, (ni & 4194240) === 0 && (ni = 64), n;
  }
  function mo(n) {
    for (var o = [], l = 0; 31 > l; l++) o.push(n);
    return o;
  }
  function go(n, o, l) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - Zt(o), n[o] = l;
  }
  function td(n, o) {
    var l = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < l; ) {
      var v = 31 - Zt(l), b = 1 << v;
      o[v] = 0, d[v] = -1, n[v] = -1, l &= ~b;
    }
  }
  function oi(n, o) {
    var l = n.entangledLanes |= o;
    for (n = n.entanglements; l; ) {
      var d = 31 - Zt(l), v = 1 << d;
      v & o | n[d] & o && (n[d] |= o), l &= ~v;
    }
  }
  var Ye = 0;
  function Mm(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var Rm, nd, Im, Tm, jm, rd = !1, il = [], Nr = null, Pr = null, Mr = null, bs = /* @__PURE__ */ new Map(), ks = /* @__PURE__ */ new Map(), Rr = [], US = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Am(n, o) {
    switch (n) {
      case "focusin":
      case "focusout":
        Nr = null;
        break;
      case "dragenter":
      case "dragleave":
        Pr = null;
        break;
      case "mouseover":
      case "mouseout":
        Mr = null;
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
  function Ss(n, o, l, d, v, b) {
    return n === null || n.nativeEvent !== b ? (n = { blockedOn: o, domEventName: l, eventSystemFlags: d, nativeEvent: b, targetContainers: [v] }, o !== null && (o = zs(o), o !== null && nd(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, v !== null && o.indexOf(v) === -1 && o.push(v), n);
  }
  function YS(n, o, l, d, v) {
    switch (o) {
      case "focusin":
        return Nr = Ss(Nr, n, o, l, d, v), !0;
      case "dragenter":
        return Pr = Ss(Pr, n, o, l, d, v), !0;
      case "mouseover":
        return Mr = Ss(Mr, n, o, l, d, v), !0;
      case "pointerover":
        var b = v.pointerId;
        return bs.set(b, Ss(bs.get(b) || null, n, o, l, d, v)), !0;
      case "gotpointercapture":
        return b = v.pointerId, ks.set(b, Ss(ks.get(b) || null, n, o, l, d, v)), !0;
    }
    return !1;
  }
  function Dm(n) {
    var o = vo(n.target);
    if (o !== null) {
      var l = Dn(o);
      if (l !== null) {
        if (o = l.tag, o === 13) {
          if (o = vs(l), o !== null) {
            n.blockedOn = o, jm(n.priority, function() {
              Im(l);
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
  function sl(n) {
    if (n.blockedOn !== null) return !1;
    for (var o = n.targetContainers; 0 < o.length; ) {
      var l = id(n.domEventName, n.eventSystemFlags, o[0], n.nativeEvent);
      if (l === null) {
        l = n.nativeEvent;
        var d = new l.constructor(l.type, l);
        ds = d, l.target.dispatchEvent(d), ds = null;
      } else return o = zs(l), o !== null && nd(o), n.blockedOn = l, !1;
      o.shift();
    }
    return !0;
  }
  function Om(n, o, l) {
    sl(n) && l.delete(o);
  }
  function GS() {
    rd = !1, Nr !== null && sl(Nr) && (Nr = null), Pr !== null && sl(Pr) && (Pr = null), Mr !== null && sl(Mr) && (Mr = null), bs.forEach(Om), ks.forEach(Om);
  }
  function _s(n, o) {
    n.blockedOn === o && (n.blockedOn = null, rd || (rd = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, GS)));
  }
  function Cs(n) {
    function o(v) {
      return _s(v, n);
    }
    if (0 < il.length) {
      _s(il[0], n);
      for (var l = 1; l < il.length; l++) {
        var d = il[l];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (Nr !== null && _s(Nr, n), Pr !== null && _s(Pr, n), Mr !== null && _s(Mr, n), bs.forEach(o), ks.forEach(o), l = 0; l < Rr.length; l++) d = Rr[l], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < Rr.length && (l = Rr[0], l.blockedOn === null); ) Dm(l), l.blockedOn === null && Rr.shift();
  }
  var ii = N.ReactCurrentBatchConfig, al = !0;
  function XS(n, o, l, d) {
    var v = Ye, b = ii.transition;
    ii.transition = null;
    try {
      Ye = 1, od(n, o, l, d);
    } finally {
      Ye = v, ii.transition = b;
    }
  }
  function KS(n, o, l, d) {
    var v = Ye, b = ii.transition;
    ii.transition = null;
    try {
      Ye = 4, od(n, o, l, d);
    } finally {
      Ye = v, ii.transition = b;
    }
  }
  function od(n, o, l, d) {
    if (al) {
      var v = id(n, o, l, d);
      if (v === null) kd(n, o, d, ll, l), Am(n, d);
      else if (YS(v, n, o, l, d)) d.stopPropagation();
      else if (Am(n, d), o & 4 && -1 < US.indexOf(n)) {
        for (; v !== null; ) {
          var b = zs(v);
          if (b !== null && Rm(b), b = id(n, o, l, d), b === null && kd(n, o, d, ll, l), b === v) break;
          v = b;
        }
        v !== null && d.stopPropagation();
      } else kd(n, o, d, null, l);
    }
  }
  var ll = null;
  function id(n, o, l, d) {
    if (ll = null, n = fs(d), n = vo(n), n !== null) if (o = Dn(n), o === null) n = null;
    else if (l = o.tag, l === 13) {
      if (n = vs(o), n !== null) return n;
      n = null;
    } else if (l === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return ll = n, null;
  }
  function zm(n) {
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
        switch (Xu()) {
          case xs:
            return 1;
          case tl:
            return 4;
          case ei:
          case Ku:
            return 16;
          case nl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Ir = null, sd = null, cl = null;
  function Lm() {
    if (cl) return cl;
    var n, o = sd, l = o.length, d, v = "value" in Ir ? Ir.value : Ir.textContent, b = v.length;
    for (n = 0; n < l && o[n] === v[n]; n++) ;
    var M = l - n;
    for (d = 1; d <= M && o[l - d] === v[b - d]; d++) ;
    return cl = v.slice(n, 1 < d ? 1 - d : void 0);
  }
  function ul(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function dl() {
    return !0;
  }
  function $m() {
    return !1;
  }
  function Jt(n) {
    function o(l, d, v, b, M) {
      this._reactName = l, this._targetInst = v, this.type = d, this.nativeEvent = b, this.target = M, this.currentTarget = null;
      for (var V in n) n.hasOwnProperty(V) && (l = n[V], this[V] = l ? l(b) : b[V]);
      return this.isDefaultPrevented = (b.defaultPrevented != null ? b.defaultPrevented : b.returnValue === !1) ? dl : $m, this.isPropagationStopped = $m, this;
    }
    return A(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var l = this.nativeEvent;
      l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = dl);
    }, stopPropagation: function() {
      var l = this.nativeEvent;
      l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = dl);
    }, persist: function() {
    }, isPersistent: dl }), o;
  }
  var si = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ad = Jt(si), Es = A({}, si, { view: 0, detail: 0 }), qS = Jt(Es), ld, cd, Ns, fl = A({}, Es, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: dd, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== Ns && (Ns && n.type === "mousemove" ? (ld = n.screenX - Ns.screenX, cd = n.screenY - Ns.screenY) : cd = ld = 0, Ns = n), ld);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : cd;
  } }), Fm = Jt(fl), QS = A({}, fl, { dataTransfer: 0 }), ZS = Jt(QS), JS = A({}, Es, { relatedTarget: 0 }), ud = Jt(JS), e_ = A({}, si, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), t_ = Jt(e_), n_ = A({}, si, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), r_ = Jt(n_), o_ = A({}, si, { data: 0 }), Hm = Jt(o_), i_ = {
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
  }, s_ = {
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
  }, a_ = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function l_(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = a_[n]) ? !!o[n] : !1;
  }
  function dd() {
    return l_;
  }
  var c_ = A({}, Es, { key: function(n) {
    if (n.key) {
      var o = i_[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = ul(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? s_[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: dd, charCode: function(n) {
    return n.type === "keypress" ? ul(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? ul(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), u_ = Jt(c_), d_ = A({}, fl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Vm = Jt(d_), f_ = A({}, Es, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: dd }), p_ = Jt(f_), h_ = A({}, si, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), m_ = Jt(h_), g_ = A({}, fl, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), v_ = Jt(g_), y_ = [9, 13, 27, 32], fd = u && "CompositionEvent" in window, Ps = null;
  u && "documentMode" in document && (Ps = document.documentMode);
  var x_ = u && "TextEvent" in window && !Ps, Bm = u && (!fd || Ps && 8 < Ps && 11 >= Ps), Wm = " ", Um = !1;
  function Ym(n, o) {
    switch (n) {
      case "keyup":
        return y_.indexOf(o.keyCode) !== -1;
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
  function Gm(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var ai = !1;
  function w_(n, o) {
    switch (n) {
      case "compositionend":
        return Gm(o);
      case "keypress":
        return o.which !== 32 ? null : (Um = !0, Wm);
      case "textInput":
        return n = o.data, n === Wm && Um ? null : n;
      default:
        return null;
    }
  }
  function b_(n, o) {
    if (ai) return n === "compositionend" || !fd && Ym(n, o) ? (n = Lm(), cl = sd = Ir = null, ai = !1, n) : null;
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
        return Bm && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var k_ = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Xm(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!k_[n.type] : o === "textarea";
  }
  function Km(n, o, l, d) {
    Ua(d), o = vl(o, "onChange"), 0 < o.length && (l = new ad("onChange", "change", null, l, d), n.push({ event: l, listeners: o }));
  }
  var Ms = null, Rs = null;
  function S_(n) {
    pg(n, 0);
  }
  function pl(n) {
    var o = fi(n);
    if (me(o)) return n;
  }
  function __(n, o) {
    if (n === "change") return o;
  }
  var qm = !1;
  if (u) {
    var pd;
    if (u) {
      var hd = "oninput" in document;
      if (!hd) {
        var Qm = document.createElement("div");
        Qm.setAttribute("oninput", "return;"), hd = typeof Qm.oninput == "function";
      }
      pd = hd;
    } else pd = !1;
    qm = pd && (!document.documentMode || 9 < document.documentMode);
  }
  function Zm() {
    Ms && (Ms.detachEvent("onpropertychange", Jm), Rs = Ms = null);
  }
  function Jm(n) {
    if (n.propertyName === "value" && pl(Rs)) {
      var o = [];
      Km(o, Rs, n, fs(n)), Ka(S_, o);
    }
  }
  function C_(n, o, l) {
    n === "focusin" ? (Zm(), Ms = o, Rs = l, Ms.attachEvent("onpropertychange", Jm)) : n === "focusout" && Zm();
  }
  function E_(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return pl(Rs);
  }
  function N_(n, o) {
    if (n === "click") return pl(o);
  }
  function P_(n, o) {
    if (n === "input" || n === "change") return pl(o);
  }
  function M_(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var xn = typeof Object.is == "function" ? Object.is : M_;
  function Is(n, o) {
    if (xn(n, o)) return !0;
    if (typeof n != "object" || n === null || typeof o != "object" || o === null) return !1;
    var l = Object.keys(n), d = Object.keys(o);
    if (l.length !== d.length) return !1;
    for (d = 0; d < l.length; d++) {
      var v = l[d];
      if (!p.call(o, v) || !xn(n[v], o[v])) return !1;
    }
    return !0;
  }
  function eg(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function tg(n, o) {
    var l = eg(n);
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
      l = eg(l);
    }
  }
  function ng(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? ng(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function rg() {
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
  function md(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o && (o === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || o === "textarea" || n.contentEditable === "true");
  }
  function R_(n) {
    var o = rg(), l = n.focusedElem, d = n.selectionRange;
    if (o !== l && l && l.ownerDocument && ng(l.ownerDocument.documentElement, l)) {
      if (d !== null && md(l)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in l) l.selectionStart = o, l.selectionEnd = Math.min(n, l.value.length);
        else if (n = (o = l.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var v = l.textContent.length, b = Math.min(d.start, v);
          d = d.end === void 0 ? b : Math.min(d.end, v), !n.extend && b > d && (v = d, d = b, b = v), v = tg(l, b);
          var M = tg(
            l,
            d
          );
          v && M && (n.rangeCount !== 1 || n.anchorNode !== v.node || n.anchorOffset !== v.offset || n.focusNode !== M.node || n.focusOffset !== M.offset) && (o = o.createRange(), o.setStart(v.node, v.offset), n.removeAllRanges(), b > d ? (n.addRange(o), n.extend(M.node, M.offset)) : (o.setEnd(M.node, M.offset), n.addRange(o)));
        }
      }
      for (o = [], n = l; n = n.parentNode; ) n.nodeType === 1 && o.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < o.length; l++) n = o[l], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var I_ = u && "documentMode" in document && 11 >= document.documentMode, li = null, gd = null, Ts = null, vd = !1;
  function og(n, o, l) {
    var d = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    vd || li == null || li !== ce(d) || (d = li, "selectionStart" in d && md(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Ts && Is(Ts, d) || (Ts = d, d = vl(gd, "onSelect"), 0 < d.length && (o = new ad("onSelect", "select", null, o, l), n.push({ event: o, listeners: d }), o.target = li)));
  }
  function hl(n, o) {
    var l = {};
    return l[n.toLowerCase()] = o.toLowerCase(), l["Webkit" + n] = "webkit" + o, l["Moz" + n] = "moz" + o, l;
  }
  var ci = { animationend: hl("Animation", "AnimationEnd"), animationiteration: hl("Animation", "AnimationIteration"), animationstart: hl("Animation", "AnimationStart"), transitionend: hl("Transition", "TransitionEnd") }, yd = {}, ig = {};
  u && (ig = document.createElement("div").style, "AnimationEvent" in window || (delete ci.animationend.animation, delete ci.animationiteration.animation, delete ci.animationstart.animation), "TransitionEvent" in window || delete ci.transitionend.transition);
  function ml(n) {
    if (yd[n]) return yd[n];
    if (!ci[n]) return n;
    var o = ci[n], l;
    for (l in o) if (o.hasOwnProperty(l) && l in ig) return yd[n] = o[l];
    return n;
  }
  var sg = ml("animationend"), ag = ml("animationiteration"), lg = ml("animationstart"), cg = ml("transitionend"), ug = /* @__PURE__ */ new Map(), dg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Tr(n, o) {
    ug.set(n, o), a(o, [n]);
  }
  for (var xd = 0; xd < dg.length; xd++) {
    var wd = dg[xd], T_ = wd.toLowerCase(), j_ = wd[0].toUpperCase() + wd.slice(1);
    Tr(T_, "on" + j_);
  }
  Tr(sg, "onAnimationEnd"), Tr(ag, "onAnimationIteration"), Tr(lg, "onAnimationStart"), Tr("dblclick", "onDoubleClick"), Tr("focusin", "onFocus"), Tr("focusout", "onBlur"), Tr(cg, "onTransitionEnd"), c("onMouseEnter", ["mouseout", "mouseover"]), c("onMouseLeave", ["mouseout", "mouseover"]), c("onPointerEnter", ["pointerout", "pointerover"]), c("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var js = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), A_ = new Set("cancel close invalid load scroll toggle".split(" ").concat(js));
  function fg(n, o, l) {
    var d = n.type || "unknown-event";
    n.currentTarget = l, Uu(d, o, void 0, n), n.currentTarget = null;
  }
  function pg(n, o) {
    o = (o & 4) !== 0;
    for (var l = 0; l < n.length; l++) {
      var d = n[l], v = d.event;
      d = d.listeners;
      e: {
        var b = void 0;
        if (o) for (var M = d.length - 1; 0 <= M; M--) {
          var V = d[M], G = V.instance, ie = V.currentTarget;
          if (V = V.listener, G !== b && v.isPropagationStopped()) break e;
          fg(v, V, ie), b = G;
        }
        else for (M = 0; M < d.length; M++) {
          if (V = d[M], G = V.instance, ie = V.currentTarget, V = V.listener, G !== b && v.isPropagationStopped()) break e;
          fg(v, V, ie), b = G;
        }
      }
    }
    if (Jo) throw n = gs, Jo = !1, gs = null, n;
  }
  function Ze(n, o) {
    var l = o[Pd];
    l === void 0 && (l = o[Pd] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    l.has(d) || (hg(o, n, 2, !1), l.add(d));
  }
  function bd(n, o, l) {
    var d = 0;
    o && (d |= 4), hg(l, n, d, o);
  }
  var gl = "_reactListening" + Math.random().toString(36).slice(2);
  function As(n) {
    if (!n[gl]) {
      n[gl] = !0, i.forEach(function(l) {
        l !== "selectionchange" && (A_.has(l) || bd(l, !1, n), bd(l, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[gl] || (o[gl] = !0, bd("selectionchange", !1, o));
    }
  }
  function hg(n, o, l, d) {
    switch (zm(o)) {
      case 1:
        var v = XS;
        break;
      case 4:
        v = KS;
        break;
      default:
        v = od;
    }
    l = v.bind(null, o, l, n), v = void 0, !ms || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (v = !0), d ? v !== void 0 ? n.addEventListener(o, l, { capture: !0, passive: v }) : n.addEventListener(o, l, !0) : v !== void 0 ? n.addEventListener(o, l, { passive: v }) : n.addEventListener(o, l, !1);
  }
  function kd(n, o, l, d, v) {
    var b = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null) e: for (; ; ) {
      if (d === null) return;
      var M = d.tag;
      if (M === 3 || M === 4) {
        var V = d.stateNode.containerInfo;
        if (V === v || V.nodeType === 8 && V.parentNode === v) break;
        if (M === 4) for (M = d.return; M !== null; ) {
          var G = M.tag;
          if ((G === 3 || G === 4) && (G = M.stateNode.containerInfo, G === v || G.nodeType === 8 && G.parentNode === v)) return;
          M = M.return;
        }
        for (; V !== null; ) {
          if (M = vo(V), M === null) return;
          if (G = M.tag, G === 5 || G === 6) {
            d = b = M;
            continue e;
          }
          V = V.parentNode;
        }
      }
      d = d.return;
    }
    Ka(function() {
      var ie = b, de = fs(l), pe = [];
      e: {
        var ue = ug.get(n);
        if (ue !== void 0) {
          var xe = ad, Se = n;
          switch (n) {
            case "keypress":
              if (ul(l) === 0) break e;
            case "keydown":
            case "keyup":
              xe = u_;
              break;
            case "focusin":
              Se = "focus", xe = ud;
              break;
            case "focusout":
              Se = "blur", xe = ud;
              break;
            case "beforeblur":
            case "afterblur":
              xe = ud;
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
              xe = Fm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              xe = ZS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              xe = p_;
              break;
            case sg:
            case ag:
            case lg:
              xe = t_;
              break;
            case cg:
              xe = m_;
              break;
            case "scroll":
              xe = qS;
              break;
            case "wheel":
              xe = v_;
              break;
            case "copy":
            case "cut":
            case "paste":
              xe = r_;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              xe = Vm;
          }
          var _e = (o & 4) !== 0, ct = !_e && n === "scroll", te = _e ? ue !== null ? ue + "Capture" : null : ue;
          _e = [];
          for (var K = ie, ne; K !== null; ) {
            ne = K;
            var ge = ne.stateNode;
            if (ne.tag === 5 && ge !== null && (ne = ge, te !== null && (ge = uo(K, te), ge != null && _e.push(Ds(K, ge, ne)))), ct) break;
            K = K.return;
          }
          0 < _e.length && (ue = new xe(ue, Se, null, l, de), pe.push({ event: ue, listeners: _e }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (ue = n === "mouseover" || n === "pointerover", xe = n === "mouseout" || n === "pointerout", ue && l !== ds && (Se = l.relatedTarget || l.fromElement) && (vo(Se) || Se[Jn])) break e;
          if ((xe || ue) && (ue = de.window === de ? de : (ue = de.ownerDocument) ? ue.defaultView || ue.parentWindow : window, xe ? (Se = l.relatedTarget || l.toElement, xe = ie, Se = Se ? vo(Se) : null, Se !== null && (ct = Dn(Se), Se !== ct || Se.tag !== 5 && Se.tag !== 6) && (Se = null)) : (xe = null, Se = ie), xe !== Se)) {
            if (_e = Fm, ge = "onMouseLeave", te = "onMouseEnter", K = "mouse", (n === "pointerout" || n === "pointerover") && (_e = Vm, ge = "onPointerLeave", te = "onPointerEnter", K = "pointer"), ct = xe == null ? ue : fi(xe), ne = Se == null ? ue : fi(Se), ue = new _e(ge, K + "leave", xe, l, de), ue.target = ct, ue.relatedTarget = ne, ge = null, vo(de) === ie && (_e = new _e(te, K + "enter", Se, l, de), _e.target = ne, _e.relatedTarget = ct, ge = _e), ct = ge, xe && Se) t: {
              for (_e = xe, te = Se, K = 0, ne = _e; ne; ne = ui(ne)) K++;
              for (ne = 0, ge = te; ge; ge = ui(ge)) ne++;
              for (; 0 < K - ne; ) _e = ui(_e), K--;
              for (; 0 < ne - K; ) te = ui(te), ne--;
              for (; K--; ) {
                if (_e === te || te !== null && _e === te.alternate) break t;
                _e = ui(_e), te = ui(te);
              }
              _e = null;
            }
            else _e = null;
            xe !== null && mg(pe, ue, xe, _e, !1), Se !== null && ct !== null && mg(pe, ct, Se, _e, !0);
          }
        }
        e: {
          if (ue = ie ? fi(ie) : window, xe = ue.nodeName && ue.nodeName.toLowerCase(), xe === "select" || xe === "input" && ue.type === "file") var Ce = __;
          else if (Xm(ue)) if (qm) Ce = P_;
          else {
            Ce = E_;
            var Re = C_;
          }
          else (xe = ue.nodeName) && xe.toLowerCase() === "input" && (ue.type === "checkbox" || ue.type === "radio") && (Ce = N_);
          if (Ce && (Ce = Ce(n, ie))) {
            Km(pe, Ce, l, de);
            break e;
          }
          Re && Re(n, ue, ie), n === "focusout" && (Re = ue._wrapperState) && Re.controlled && ue.type === "number" && st(ue, "number", ue.value);
        }
        switch (Re = ie ? fi(ie) : window, n) {
          case "focusin":
            (Xm(Re) || Re.contentEditable === "true") && (li = Re, gd = ie, Ts = null);
            break;
          case "focusout":
            Ts = gd = li = null;
            break;
          case "mousedown":
            vd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            vd = !1, og(pe, l, de);
            break;
          case "selectionchange":
            if (I_) break;
          case "keydown":
          case "keyup":
            og(pe, l, de);
        }
        var Ie;
        if (fd) e: {
          switch (n) {
            case "compositionstart":
              var je = "onCompositionStart";
              break e;
            case "compositionend":
              je = "onCompositionEnd";
              break e;
            case "compositionupdate":
              je = "onCompositionUpdate";
              break e;
          }
          je = void 0;
        }
        else ai ? Ym(n, l) && (je = "onCompositionEnd") : n === "keydown" && l.keyCode === 229 && (je = "onCompositionStart");
        je && (Bm && l.locale !== "ko" && (ai || je !== "onCompositionStart" ? je === "onCompositionEnd" && ai && (Ie = Lm()) : (Ir = de, sd = "value" in Ir ? Ir.value : Ir.textContent, ai = !0)), Re = vl(ie, je), 0 < Re.length && (je = new Hm(je, n, null, l, de), pe.push({ event: je, listeners: Re }), Ie ? je.data = Ie : (Ie = Gm(l), Ie !== null && (je.data = Ie)))), (Ie = x_ ? w_(n, l) : b_(n, l)) && (ie = vl(ie, "onBeforeInput"), 0 < ie.length && (de = new Hm("onBeforeInput", "beforeinput", null, l, de), pe.push({ event: de, listeners: ie }), de.data = Ie));
      }
      pg(pe, o);
    });
  }
  function Ds(n, o, l) {
    return { instance: n, listener: o, currentTarget: l };
  }
  function vl(n, o) {
    for (var l = o + "Capture", d = []; n !== null; ) {
      var v = n, b = v.stateNode;
      v.tag === 5 && b !== null && (v = b, b = uo(n, l), b != null && d.unshift(Ds(n, b, v)), b = uo(n, o), b != null && d.push(Ds(n, b, v))), n = n.return;
    }
    return d;
  }
  function ui(n) {
    if (n === null) return null;
    do
      n = n.return;
    while (n && n.tag !== 5);
    return n || null;
  }
  function mg(n, o, l, d, v) {
    for (var b = o._reactName, M = []; l !== null && l !== d; ) {
      var V = l, G = V.alternate, ie = V.stateNode;
      if (G !== null && G === d) break;
      V.tag === 5 && ie !== null && (V = ie, v ? (G = uo(l, b), G != null && M.unshift(Ds(l, G, V))) : v || (G = uo(l, b), G != null && M.push(Ds(l, G, V)))), l = l.return;
    }
    M.length !== 0 && n.push({ event: o, listeners: M });
  }
  var D_ = /\r\n?/g, O_ = /\u0000|\uFFFD/g;
  function gg(n) {
    return (typeof n == "string" ? n : "" + n).replace(D_, `
`).replace(O_, "");
  }
  function yl(n, o, l) {
    if (o = gg(o), gg(n) !== o && l) throw Error(r(425));
  }
  function xl() {
  }
  var Sd = null, _d = null;
  function Cd(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Ed = typeof setTimeout == "function" ? setTimeout : void 0, z_ = typeof clearTimeout == "function" ? clearTimeout : void 0, vg = typeof Promise == "function" ? Promise : void 0, L_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof vg < "u" ? function(n) {
    return vg.resolve(null).then(n).catch($_);
  } : Ed;
  function $_(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function Nd(n, o) {
    var l = o, d = 0;
    do {
      var v = l.nextSibling;
      if (n.removeChild(l), v && v.nodeType === 8) if (l = v.data, l === "/$") {
        if (d === 0) {
          n.removeChild(v), Cs(o);
          return;
        }
        d--;
      } else l !== "$" && l !== "$?" && l !== "$!" || d++;
      l = v;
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
  function yg(n) {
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
  var di = Math.random().toString(36).slice(2), On = "__reactFiber$" + di, Os = "__reactProps$" + di, Jn = "__reactContainer$" + di, Pd = "__reactEvents$" + di, F_ = "__reactListeners$" + di, H_ = "__reactHandles$" + di;
  function vo(n) {
    var o = n[On];
    if (o) return o;
    for (var l = n.parentNode; l; ) {
      if (o = l[Jn] || l[On]) {
        if (l = o.alternate, o.child !== null || l !== null && l.child !== null) for (n = yg(n); n !== null; ) {
          if (l = n[On]) return l;
          n = yg(n);
        }
        return o;
      }
      n = l, l = n.parentNode;
    }
    return null;
  }
  function zs(n) {
    return n = n[On] || n[Jn], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function fi(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function wl(n) {
    return n[Os] || null;
  }
  var Md = [], pi = -1;
  function Ar(n) {
    return { current: n };
  }
  function Je(n) {
    0 > pi || (n.current = Md[pi], Md[pi] = null, pi--);
  }
  function qe(n, o) {
    pi++, Md[pi] = n.current, n.current = o;
  }
  var Dr = {}, Tt = Ar(Dr), Bt = Ar(!1), yo = Dr;
  function hi(n, o) {
    var l = n.type.contextTypes;
    if (!l) return Dr;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var v = {}, b;
    for (b in l) v[b] = o[b];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = v), v;
  }
  function Wt(n) {
    return n = n.childContextTypes, n != null;
  }
  function bl() {
    Je(Bt), Je(Tt);
  }
  function xg(n, o, l) {
    if (Tt.current !== Dr) throw Error(r(168));
    qe(Tt, o), qe(Bt, l);
  }
  function wg(n, o, l) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return l;
    d = d.getChildContext();
    for (var v in d) if (!(v in o)) throw Error(r(108, se(n) || "Unknown", v));
    return A({}, l, d);
  }
  function kl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || Dr, yo = Tt.current, qe(Tt, n), qe(Bt, Bt.current), !0;
  }
  function bg(n, o, l) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    l ? (n = wg(n, o, yo), d.__reactInternalMemoizedMergedChildContext = n, Je(Bt), Je(Tt), qe(Tt, n)) : Je(Bt), qe(Bt, l);
  }
  var er = null, Sl = !1, Rd = !1;
  function kg(n) {
    er === null ? er = [n] : er.push(n);
  }
  function V_(n) {
    Sl = !0, kg(n);
  }
  function Or() {
    if (!Rd && er !== null) {
      Rd = !0;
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
      } catch (v) {
        throw er !== null && (er = er.slice(n + 1)), Za(xs, Or), v;
      } finally {
        Ye = o, Rd = !1;
      }
    }
    return null;
  }
  var mi = [], gi = 0, _l = null, Cl = 0, cn = [], un = 0, xo = null, tr = 1, nr = "";
  function wo(n, o) {
    mi[gi++] = Cl, mi[gi++] = _l, _l = n, Cl = o;
  }
  function Sg(n, o, l) {
    cn[un++] = tr, cn[un++] = nr, cn[un++] = xo, xo = n;
    var d = tr;
    n = nr;
    var v = 32 - Zt(d) - 1;
    d &= ~(1 << v), l += 1;
    var b = 32 - Zt(o) + v;
    if (30 < b) {
      var M = v - v % 5;
      b = (d & (1 << M) - 1).toString(32), d >>= M, v -= M, tr = 1 << 32 - Zt(o) + v | l << v | d, nr = b + n;
    } else tr = 1 << b | l << v | d, nr = n;
  }
  function Id(n) {
    n.return !== null && (wo(n, 1), Sg(n, 1, 0));
  }
  function Td(n) {
    for (; n === _l; ) _l = mi[--gi], mi[gi] = null, Cl = mi[--gi], mi[gi] = null;
    for (; n === xo; ) xo = cn[--un], cn[un] = null, nr = cn[--un], cn[un] = null, tr = cn[--un], cn[un] = null;
  }
  var en = null, tn = null, tt = !1, wn = null;
  function _g(n, o) {
    var l = hn(5, null, null, 0);
    l.elementType = "DELETED", l.stateNode = o, l.return = n, o = n.deletions, o === null ? (n.deletions = [l], n.flags |= 16) : o.push(l);
  }
  function Cg(n, o) {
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
  function jd(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function Ad(n) {
    if (tt) {
      var o = tn;
      if (o) {
        var l = o;
        if (!Cg(n, o)) {
          if (jd(n)) throw Error(r(418));
          o = jr(l.nextSibling);
          var d = en;
          o && Cg(n, o) ? _g(d, l) : (n.flags = n.flags & -4097 | 2, tt = !1, en = n);
        }
      } else {
        if (jd(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, tt = !1, en = n;
      }
    }
  }
  function Eg(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    en = n;
  }
  function El(n) {
    if (n !== en) return !1;
    if (!tt) return Eg(n), tt = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !Cd(n.type, n.memoizedProps)), o && (o = tn)) {
      if (jd(n)) throw Ng(), Error(r(418));
      for (; o; ) _g(n, o), o = jr(o.nextSibling);
    }
    if (Eg(n), n.tag === 13) {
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
  function Ng() {
    for (var n = tn; n; ) n = jr(n.nextSibling);
  }
  function vi() {
    tn = en = null, tt = !1;
  }
  function Dd(n) {
    wn === null ? wn = [n] : wn.push(n);
  }
  var B_ = N.ReactCurrentBatchConfig;
  function Ls(n, o, l) {
    if (n = l.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (l._owner) {
        if (l = l._owner, l) {
          if (l.tag !== 1) throw Error(r(309));
          var d = l.stateNode;
        }
        if (!d) throw Error(r(147, n));
        var v = d, b = "" + n;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === b ? o.ref : (o = function(M) {
          var V = v.refs;
          M === null ? delete V[b] : V[b] = M;
        }, o._stringRef = b, o);
      }
      if (typeof n != "string") throw Error(r(284));
      if (!l._owner) throw Error(r(290, n));
    }
    return n;
  }
  function Nl(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function Pg(n) {
    var o = n._init;
    return o(n._payload);
  }
  function Mg(n) {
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
    function v(te, K) {
      return te = Wr(te, K), te.index = 0, te.sibling = null, te;
    }
    function b(te, K, ne) {
      return te.index = ne, n ? (ne = te.alternate, ne !== null ? (ne = ne.index, ne < K ? (te.flags |= 2, K) : ne) : (te.flags |= 2, K)) : (te.flags |= 1048576, K);
    }
    function M(te) {
      return n && te.alternate === null && (te.flags |= 2), te;
    }
    function V(te, K, ne, ge) {
      return K === null || K.tag !== 6 ? (K = Nf(ne, te.mode, ge), K.return = te, K) : (K = v(K, ne), K.return = te, K);
    }
    function G(te, K, ne, ge) {
      var Ce = ne.type;
      return Ce === j ? de(te, K, ne.props.children, ge, ne.key) : K !== null && (K.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === L && Pg(Ce) === K.type) ? (ge = v(K, ne.props), ge.ref = Ls(te, K, ne), ge.return = te, ge) : (ge = Ql(ne.type, ne.key, ne.props, null, te.mode, ge), ge.ref = Ls(te, K, ne), ge.return = te, ge);
    }
    function ie(te, K, ne, ge) {
      return K === null || K.tag !== 4 || K.stateNode.containerInfo !== ne.containerInfo || K.stateNode.implementation !== ne.implementation ? (K = Pf(ne, te.mode, ge), K.return = te, K) : (K = v(K, ne.children || []), K.return = te, K);
    }
    function de(te, K, ne, ge, Ce) {
      return K === null || K.tag !== 7 ? (K = Po(ne, te.mode, ge, Ce), K.return = te, K) : (K = v(K, ne), K.return = te, K);
    }
    function pe(te, K, ne) {
      if (typeof K == "string" && K !== "" || typeof K == "number") return K = Nf("" + K, te.mode, ne), K.return = te, K;
      if (typeof K == "object" && K !== null) {
        switch (K.$$typeof) {
          case D:
            return ne = Ql(K.type, K.key, K.props, null, te.mode, ne), ne.ref = Ls(te, null, K), ne.return = te, ne;
          case R:
            return K = Pf(K, te.mode, ne), K.return = te, K;
          case L:
            var ge = K._init;
            return pe(te, ge(K._payload), ne);
        }
        if (lt(K) || F(K)) return K = Po(K, te.mode, ne, null), K.return = te, K;
        Nl(te, K);
      }
      return null;
    }
    function ue(te, K, ne, ge) {
      var Ce = K !== null ? K.key : null;
      if (typeof ne == "string" && ne !== "" || typeof ne == "number") return Ce !== null ? null : V(te, K, "" + ne, ge);
      if (typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case D:
            return ne.key === Ce ? G(te, K, ne, ge) : null;
          case R:
            return ne.key === Ce ? ie(te, K, ne, ge) : null;
          case L:
            return Ce = ne._init, ue(
              te,
              K,
              Ce(ne._payload),
              ge
            );
        }
        if (lt(ne) || F(ne)) return Ce !== null ? null : de(te, K, ne, ge, null);
        Nl(te, ne);
      }
      return null;
    }
    function xe(te, K, ne, ge, Ce) {
      if (typeof ge == "string" && ge !== "" || typeof ge == "number") return te = te.get(ne) || null, V(K, te, "" + ge, Ce);
      if (typeof ge == "object" && ge !== null) {
        switch (ge.$$typeof) {
          case D:
            return te = te.get(ge.key === null ? ne : ge.key) || null, G(K, te, ge, Ce);
          case R:
            return te = te.get(ge.key === null ? ne : ge.key) || null, ie(K, te, ge, Ce);
          case L:
            var Re = ge._init;
            return xe(te, K, ne, Re(ge._payload), Ce);
        }
        if (lt(ge) || F(ge)) return te = te.get(ne) || null, de(K, te, ge, Ce, null);
        Nl(K, ge);
      }
      return null;
    }
    function Se(te, K, ne, ge) {
      for (var Ce = null, Re = null, Ie = K, je = K = 0, Ct = null; Ie !== null && je < ne.length; je++) {
        Ie.index > je ? (Ct = Ie, Ie = null) : Ct = Ie.sibling;
        var We = ue(te, Ie, ne[je], ge);
        if (We === null) {
          Ie === null && (Ie = Ct);
          break;
        }
        n && Ie && We.alternate === null && o(te, Ie), K = b(We, K, je), Re === null ? Ce = We : Re.sibling = We, Re = We, Ie = Ct;
      }
      if (je === ne.length) return l(te, Ie), tt && wo(te, je), Ce;
      if (Ie === null) {
        for (; je < ne.length; je++) Ie = pe(te, ne[je], ge), Ie !== null && (K = b(Ie, K, je), Re === null ? Ce = Ie : Re.sibling = Ie, Re = Ie);
        return tt && wo(te, je), Ce;
      }
      for (Ie = d(te, Ie); je < ne.length; je++) Ct = xe(Ie, te, je, ne[je], ge), Ct !== null && (n && Ct.alternate !== null && Ie.delete(Ct.key === null ? je : Ct.key), K = b(Ct, K, je), Re === null ? Ce = Ct : Re.sibling = Ct, Re = Ct);
      return n && Ie.forEach(function(Ur) {
        return o(te, Ur);
      }), tt && wo(te, je), Ce;
    }
    function _e(te, K, ne, ge) {
      var Ce = F(ne);
      if (typeof Ce != "function") throw Error(r(150));
      if (ne = Ce.call(ne), ne == null) throw Error(r(151));
      for (var Re = Ce = null, Ie = K, je = K = 0, Ct = null, We = ne.next(); Ie !== null && !We.done; je++, We = ne.next()) {
        Ie.index > je ? (Ct = Ie, Ie = null) : Ct = Ie.sibling;
        var Ur = ue(te, Ie, We.value, ge);
        if (Ur === null) {
          Ie === null && (Ie = Ct);
          break;
        }
        n && Ie && Ur.alternate === null && o(te, Ie), K = b(Ur, K, je), Re === null ? Ce = Ur : Re.sibling = Ur, Re = Ur, Ie = Ct;
      }
      if (We.done) return l(
        te,
        Ie
      ), tt && wo(te, je), Ce;
      if (Ie === null) {
        for (; !We.done; je++, We = ne.next()) We = pe(te, We.value, ge), We !== null && (K = b(We, K, je), Re === null ? Ce = We : Re.sibling = We, Re = We);
        return tt && wo(te, je), Ce;
      }
      for (Ie = d(te, Ie); !We.done; je++, We = ne.next()) We = xe(Ie, te, je, We.value, ge), We !== null && (n && We.alternate !== null && Ie.delete(We.key === null ? je : We.key), K = b(We, K, je), Re === null ? Ce = We : Re.sibling = We, Re = We);
      return n && Ie.forEach(function(kC) {
        return o(te, kC);
      }), tt && wo(te, je), Ce;
    }
    function ct(te, K, ne, ge) {
      if (typeof ne == "object" && ne !== null && ne.type === j && ne.key === null && (ne = ne.props.children), typeof ne == "object" && ne !== null) {
        switch (ne.$$typeof) {
          case D:
            e: {
              for (var Ce = ne.key, Re = K; Re !== null; ) {
                if (Re.key === Ce) {
                  if (Ce = ne.type, Ce === j) {
                    if (Re.tag === 7) {
                      l(te, Re.sibling), K = v(Re, ne.props.children), K.return = te, te = K;
                      break e;
                    }
                  } else if (Re.elementType === Ce || typeof Ce == "object" && Ce !== null && Ce.$$typeof === L && Pg(Ce) === Re.type) {
                    l(te, Re.sibling), K = v(Re, ne.props), K.ref = Ls(te, Re, ne), K.return = te, te = K;
                    break e;
                  }
                  l(te, Re);
                  break;
                } else o(te, Re);
                Re = Re.sibling;
              }
              ne.type === j ? (K = Po(ne.props.children, te.mode, ge, ne.key), K.return = te, te = K) : (ge = Ql(ne.type, ne.key, ne.props, null, te.mode, ge), ge.ref = Ls(te, K, ne), ge.return = te, te = ge);
            }
            return M(te);
          case R:
            e: {
              for (Re = ne.key; K !== null; ) {
                if (K.key === Re) if (K.tag === 4 && K.stateNode.containerInfo === ne.containerInfo && K.stateNode.implementation === ne.implementation) {
                  l(te, K.sibling), K = v(K, ne.children || []), K.return = te, te = K;
                  break e;
                } else {
                  l(te, K);
                  break;
                }
                else o(te, K);
                K = K.sibling;
              }
              K = Pf(ne, te.mode, ge), K.return = te, te = K;
            }
            return M(te);
          case L:
            return Re = ne._init, ct(te, K, Re(ne._payload), ge);
        }
        if (lt(ne)) return Se(te, K, ne, ge);
        if (F(ne)) return _e(te, K, ne, ge);
        Nl(te, ne);
      }
      return typeof ne == "string" && ne !== "" || typeof ne == "number" ? (ne = "" + ne, K !== null && K.tag === 6 ? (l(te, K.sibling), K = v(K, ne), K.return = te, te = K) : (l(te, K), K = Nf(ne, te.mode, ge), K.return = te, te = K), M(te)) : l(te, K);
    }
    return ct;
  }
  var yi = Mg(!0), Rg = Mg(!1), Pl = Ar(null), Ml = null, xi = null, Od = null;
  function zd() {
    Od = xi = Ml = null;
  }
  function Ld(n) {
    var o = Pl.current;
    Je(Pl), n._currentValue = o;
  }
  function $d(n, o, l) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === l) break;
      n = n.return;
    }
  }
  function wi(n, o) {
    Ml = n, Od = xi = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (Ut = !0), n.firstContext = null);
  }
  function dn(n) {
    var o = n._currentValue;
    if (Od !== n) if (n = { context: n, memoizedValue: o, next: null }, xi === null) {
      if (Ml === null) throw Error(r(308));
      xi = n, Ml.dependencies = { lanes: 0, firstContext: n };
    } else xi = xi.next = n;
    return o;
  }
  var bo = null;
  function Fd(n) {
    bo === null ? bo = [n] : bo.push(n);
  }
  function Ig(n, o, l, d) {
    var v = o.interleaved;
    return v === null ? (l.next = l, Fd(o)) : (l.next = v.next, v.next = l), o.interleaved = l, rr(n, d);
  }
  function rr(n, o) {
    n.lanes |= o;
    var l = n.alternate;
    for (l !== null && (l.lanes |= o), l = n, n = n.return; n !== null; ) n.childLanes |= o, l = n.alternate, l !== null && (l.childLanes |= o), l = n, n = n.return;
    return l.tag === 3 ? l.stateNode : null;
  }
  var zr = !1;
  function Hd(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function Tg(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function or(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function Lr(n, o, l) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (Be & 2) !== 0) {
      var v = d.pending;
      return v === null ? o.next = o : (o.next = v.next, v.next = o), d.pending = o, rr(n, l);
    }
    return v = d.interleaved, v === null ? (o.next = o, Fd(d)) : (o.next = v.next, v.next = o), d.interleaved = o, rr(n, l);
  }
  function Rl(n, o, l) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (l & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, oi(n, l);
    }
  }
  function jg(n, o) {
    var l = n.updateQueue, d = n.alternate;
    if (d !== null && (d = d.updateQueue, l === d)) {
      var v = null, b = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var M = { eventTime: l.eventTime, lane: l.lane, tag: l.tag, payload: l.payload, callback: l.callback, next: null };
          b === null ? v = b = M : b = b.next = M, l = l.next;
        } while (l !== null);
        b === null ? v = b = o : b = b.next = o;
      } else v = b = o;
      l = { baseState: d.baseState, firstBaseUpdate: v, lastBaseUpdate: b, shared: d.shared, effects: d.effects }, n.updateQueue = l;
      return;
    }
    n = l.lastBaseUpdate, n === null ? l.firstBaseUpdate = o : n.next = o, l.lastBaseUpdate = o;
  }
  function Il(n, o, l, d) {
    var v = n.updateQueue;
    zr = !1;
    var b = v.firstBaseUpdate, M = v.lastBaseUpdate, V = v.shared.pending;
    if (V !== null) {
      v.shared.pending = null;
      var G = V, ie = G.next;
      G.next = null, M === null ? b = ie : M.next = ie, M = G;
      var de = n.alternate;
      de !== null && (de = de.updateQueue, V = de.lastBaseUpdate, V !== M && (V === null ? de.firstBaseUpdate = ie : V.next = ie, de.lastBaseUpdate = G));
    }
    if (b !== null) {
      var pe = v.baseState;
      M = 0, de = ie = G = null, V = b;
      do {
        var ue = V.lane, xe = V.eventTime;
        if ((d & ue) === ue) {
          de !== null && (de = de.next = {
            eventTime: xe,
            lane: 0,
            tag: V.tag,
            payload: V.payload,
            callback: V.callback,
            next: null
          });
          e: {
            var Se = n, _e = V;
            switch (ue = o, xe = l, _e.tag) {
              case 1:
                if (Se = _e.payload, typeof Se == "function") {
                  pe = Se.call(xe, pe, ue);
                  break e;
                }
                pe = Se;
                break e;
              case 3:
                Se.flags = Se.flags & -65537 | 128;
              case 0:
                if (Se = _e.payload, ue = typeof Se == "function" ? Se.call(xe, pe, ue) : Se, ue == null) break e;
                pe = A({}, pe, ue);
                break e;
              case 2:
                zr = !0;
            }
          }
          V.callback !== null && V.lane !== 0 && (n.flags |= 64, ue = v.effects, ue === null ? v.effects = [V] : ue.push(V));
        } else xe = { eventTime: xe, lane: ue, tag: V.tag, payload: V.payload, callback: V.callback, next: null }, de === null ? (ie = de = xe, G = pe) : de = de.next = xe, M |= ue;
        if (V = V.next, V === null) {
          if (V = v.shared.pending, V === null) break;
          ue = V, V = ue.next, ue.next = null, v.lastBaseUpdate = ue, v.shared.pending = null;
        }
      } while (!0);
      if (de === null && (G = pe), v.baseState = G, v.firstBaseUpdate = ie, v.lastBaseUpdate = de, o = v.shared.interleaved, o !== null) {
        v = o;
        do
          M |= v.lane, v = v.next;
        while (v !== o);
      } else b === null && (v.shared.lanes = 0);
      _o |= M, n.lanes = M, n.memoizedState = pe;
    }
  }
  function Ag(n, o, l) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], v = d.callback;
      if (v !== null) {
        if (d.callback = null, d = l, typeof v != "function") throw Error(r(191, v));
        v.call(d);
      }
    }
  }
  var $s = {}, zn = Ar($s), Fs = Ar($s), Hs = Ar($s);
  function ko(n) {
    if (n === $s) throw Error(r(174));
    return n;
  }
  function Vd(n, o) {
    switch (qe(Hs, o), qe(Fs, n), qe(zn, $s), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : gt(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = gt(o, n);
    }
    Je(zn), qe(zn, o);
  }
  function bi() {
    Je(zn), Je(Fs), Je(Hs);
  }
  function Dg(n) {
    ko(Hs.current);
    var o = ko(zn.current), l = gt(o, n.type);
    o !== l && (qe(Fs, n), qe(zn, l));
  }
  function Bd(n) {
    Fs.current === n && (Je(zn), Je(Fs));
  }
  var rt = Ar(0);
  function Tl(n) {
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
  var Wd = [];
  function Ud() {
    for (var n = 0; n < Wd.length; n++) Wd[n]._workInProgressVersionPrimary = null;
    Wd.length = 0;
  }
  var jl = N.ReactCurrentDispatcher, Yd = N.ReactCurrentBatchConfig, So = 0, ot = null, vt = null, St = null, Al = !1, Vs = !1, Bs = 0, W_ = 0;
  function jt() {
    throw Error(r(321));
  }
  function Gd(n, o) {
    if (o === null) return !1;
    for (var l = 0; l < o.length && l < n.length; l++) if (!xn(n[l], o[l])) return !1;
    return !0;
  }
  function Xd(n, o, l, d, v, b) {
    if (So = b, ot = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, jl.current = n === null || n.memoizedState === null ? X_ : K_, n = l(d, v), Vs) {
      b = 0;
      do {
        if (Vs = !1, Bs = 0, 25 <= b) throw Error(r(301));
        b += 1, St = vt = null, o.updateQueue = null, jl.current = q_, n = l(d, v);
      } while (Vs);
    }
    if (jl.current = zl, o = vt !== null && vt.next !== null, So = 0, St = vt = ot = null, Al = !1, o) throw Error(r(300));
    return n;
  }
  function Kd() {
    var n = Bs !== 0;
    return Bs = 0, n;
  }
  function Ln() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return St === null ? ot.memoizedState = St = n : St = St.next = n, St;
  }
  function fn() {
    if (vt === null) {
      var n = ot.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = vt.next;
    var o = St === null ? ot.memoizedState : St.next;
    if (o !== null) St = o, vt = n;
    else {
      if (n === null) throw Error(r(310));
      vt = n, n = { memoizedState: vt.memoizedState, baseState: vt.baseState, baseQueue: vt.baseQueue, queue: vt.queue, next: null }, St === null ? ot.memoizedState = St = n : St = St.next = n;
    }
    return St;
  }
  function Ws(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function qd(n) {
    var o = fn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = vt, v = d.baseQueue, b = l.pending;
    if (b !== null) {
      if (v !== null) {
        var M = v.next;
        v.next = b.next, b.next = M;
      }
      d.baseQueue = v = b, l.pending = null;
    }
    if (v !== null) {
      b = v.next, d = d.baseState;
      var V = M = null, G = null, ie = b;
      do {
        var de = ie.lane;
        if ((So & de) === de) G !== null && (G = G.next = { lane: 0, action: ie.action, hasEagerState: ie.hasEagerState, eagerState: ie.eagerState, next: null }), d = ie.hasEagerState ? ie.eagerState : n(d, ie.action);
        else {
          var pe = {
            lane: de,
            action: ie.action,
            hasEagerState: ie.hasEagerState,
            eagerState: ie.eagerState,
            next: null
          };
          G === null ? (V = G = pe, M = d) : G = G.next = pe, ot.lanes |= de, _o |= de;
        }
        ie = ie.next;
      } while (ie !== null && ie !== b);
      G === null ? M = d : G.next = V, xn(d, o.memoizedState) || (Ut = !0), o.memoizedState = d, o.baseState = M, o.baseQueue = G, l.lastRenderedState = d;
    }
    if (n = l.interleaved, n !== null) {
      v = n;
      do
        b = v.lane, ot.lanes |= b, _o |= b, v = v.next;
      while (v !== n);
    } else v === null && (l.lanes = 0);
    return [o.memoizedState, l.dispatch];
  }
  function Qd(n) {
    var o = fn(), l = o.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = n;
    var d = l.dispatch, v = l.pending, b = o.memoizedState;
    if (v !== null) {
      l.pending = null;
      var M = v = v.next;
      do
        b = n(b, M.action), M = M.next;
      while (M !== v);
      xn(b, o.memoizedState) || (Ut = !0), o.memoizedState = b, o.baseQueue === null && (o.baseState = b), l.lastRenderedState = b;
    }
    return [b, d];
  }
  function Og() {
  }
  function zg(n, o) {
    var l = ot, d = fn(), v = o(), b = !xn(d.memoizedState, v);
    if (b && (d.memoizedState = v, Ut = !0), d = d.queue, Zd(Fg.bind(null, l, d, n), [n]), d.getSnapshot !== o || b || St !== null && St.memoizedState.tag & 1) {
      if (l.flags |= 2048, Us(9, $g.bind(null, l, d, v, o), void 0, null), _t === null) throw Error(r(349));
      (So & 30) !== 0 || Lg(l, o, v);
    }
    return v;
  }
  function Lg(n, o, l) {
    n.flags |= 16384, n = { getSnapshot: o, value: l }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.stores = [n]) : (l = o.stores, l === null ? o.stores = [n] : l.push(n));
  }
  function $g(n, o, l, d) {
    o.value = l, o.getSnapshot = d, Hg(o) && Vg(n);
  }
  function Fg(n, o, l) {
    return l(function() {
      Hg(o) && Vg(n);
    });
  }
  function Hg(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var l = o();
      return !xn(n, l);
    } catch {
      return !0;
    }
  }
  function Vg(n) {
    var o = rr(n, 1);
    o !== null && _n(o, n, 1, -1);
  }
  function Bg(n) {
    var o = Ln();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Ws, lastRenderedState: n }, o.queue = n, n = n.dispatch = G_.bind(null, ot, n), [o.memoizedState, n];
  }
  function Us(n, o, l, d) {
    return n = { tag: n, create: o, destroy: l, deps: d, next: null }, o = ot.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ot.updateQueue = o, o.lastEffect = n.next = n) : (l = o.lastEffect, l === null ? o.lastEffect = n.next = n : (d = l.next, l.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function Wg() {
    return fn().memoizedState;
  }
  function Dl(n, o, l, d) {
    var v = Ln();
    ot.flags |= n, v.memoizedState = Us(1 | o, l, void 0, d === void 0 ? null : d);
  }
  function Ol(n, o, l, d) {
    var v = fn();
    d = d === void 0 ? null : d;
    var b = void 0;
    if (vt !== null) {
      var M = vt.memoizedState;
      if (b = M.destroy, d !== null && Gd(d, M.deps)) {
        v.memoizedState = Us(o, l, b, d);
        return;
      }
    }
    ot.flags |= n, v.memoizedState = Us(1 | o, l, b, d);
  }
  function Ug(n, o) {
    return Dl(8390656, 8, n, o);
  }
  function Zd(n, o) {
    return Ol(2048, 8, n, o);
  }
  function Yg(n, o) {
    return Ol(4, 2, n, o);
  }
  function Gg(n, o) {
    return Ol(4, 4, n, o);
  }
  function Xg(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function Kg(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Ol(4, 4, Xg.bind(null, o, n), l);
  }
  function Jd() {
  }
  function qg(n, o) {
    var l = fn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && Gd(o, d[1]) ? d[0] : (l.memoizedState = [n, o], n);
  }
  function Qg(n, o) {
    var l = fn();
    o = o === void 0 ? null : o;
    var d = l.memoizedState;
    return d !== null && o !== null && Gd(o, d[1]) ? d[0] : (n = n(), l.memoizedState = [n, o], n);
  }
  function Zg(n, o, l) {
    return (So & 21) === 0 ? (n.baseState && (n.baseState = !1, Ut = !0), n.memoizedState = l) : (xn(l, o) || (l = ol(), ot.lanes |= l, _o |= l, n.baseState = !0), o);
  }
  function U_(n, o) {
    var l = Ye;
    Ye = l !== 0 && 4 > l ? l : 4, n(!0);
    var d = Yd.transition;
    Yd.transition = {};
    try {
      n(!1), o();
    } finally {
      Ye = l, Yd.transition = d;
    }
  }
  function Jg() {
    return fn().memoizedState;
  }
  function Y_(n, o, l) {
    var d = Vr(n);
    if (l = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null }, ev(n)) tv(o, l);
    else if (l = Ig(n, o, l, d), l !== null) {
      var v = $t();
      _n(l, n, d, v), nv(l, o, d);
    }
  }
  function G_(n, o, l) {
    var d = Vr(n), v = { lane: d, action: l, hasEagerState: !1, eagerState: null, next: null };
    if (ev(n)) tv(o, v);
    else {
      var b = n.alternate;
      if (n.lanes === 0 && (b === null || b.lanes === 0) && (b = o.lastRenderedReducer, b !== null)) try {
        var M = o.lastRenderedState, V = b(M, l);
        if (v.hasEagerState = !0, v.eagerState = V, xn(V, M)) {
          var G = o.interleaved;
          G === null ? (v.next = v, Fd(o)) : (v.next = G.next, G.next = v), o.interleaved = v;
          return;
        }
      } catch {
      } finally {
      }
      l = Ig(n, o, v, d), l !== null && (v = $t(), _n(l, n, d, v), nv(l, o, d));
    }
  }
  function ev(n) {
    var o = n.alternate;
    return n === ot || o !== null && o === ot;
  }
  function tv(n, o) {
    Vs = Al = !0;
    var l = n.pending;
    l === null ? o.next = o : (o.next = l.next, l.next = o), n.pending = o;
  }
  function nv(n, o, l) {
    if ((l & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, l |= d, o.lanes = l, oi(n, l);
    }
  }
  var zl = { readContext: dn, useCallback: jt, useContext: jt, useEffect: jt, useImperativeHandle: jt, useInsertionEffect: jt, useLayoutEffect: jt, useMemo: jt, useReducer: jt, useRef: jt, useState: jt, useDebugValue: jt, useDeferredValue: jt, useTransition: jt, useMutableSource: jt, useSyncExternalStore: jt, useId: jt, unstable_isNewReconciler: !1 }, X_ = { readContext: dn, useCallback: function(n, o) {
    return Ln().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: dn, useEffect: Ug, useImperativeHandle: function(n, o, l) {
    return l = l != null ? l.concat([n]) : null, Dl(
      4194308,
      4,
      Xg.bind(null, o, n),
      l
    );
  }, useLayoutEffect: function(n, o) {
    return Dl(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return Dl(4, 2, n, o);
  }, useMemo: function(n, o) {
    var l = Ln();
    return o = o === void 0 ? null : o, n = n(), l.memoizedState = [n, o], n;
  }, useReducer: function(n, o, l) {
    var d = Ln();
    return o = l !== void 0 ? l(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = Y_.bind(null, ot, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = Ln();
    return n = { current: n }, o.memoizedState = n;
  }, useState: Bg, useDebugValue: Jd, useDeferredValue: function(n) {
    return Ln().memoizedState = n;
  }, useTransition: function() {
    var n = Bg(!1), o = n[0];
    return n = U_.bind(null, n[1]), Ln().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, l) {
    var d = ot, v = Ln();
    if (tt) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else {
      if (l = o(), _t === null) throw Error(r(349));
      (So & 30) !== 0 || Lg(d, o, l);
    }
    v.memoizedState = l;
    var b = { value: l, getSnapshot: o };
    return v.queue = b, Ug(Fg.bind(
      null,
      d,
      b,
      n
    ), [n]), d.flags |= 2048, Us(9, $g.bind(null, d, b, l, o), void 0, null), l;
  }, useId: function() {
    var n = Ln(), o = _t.identifierPrefix;
    if (tt) {
      var l = nr, d = tr;
      l = (d & ~(1 << 32 - Zt(d) - 1)).toString(32) + l, o = ":" + o + "R" + l, l = Bs++, 0 < l && (o += "H" + l.toString(32)), o += ":";
    } else l = W_++, o = ":" + o + "r" + l.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, K_ = {
    readContext: dn,
    useCallback: qg,
    useContext: dn,
    useEffect: Zd,
    useImperativeHandle: Kg,
    useInsertionEffect: Yg,
    useLayoutEffect: Gg,
    useMemo: Qg,
    useReducer: qd,
    useRef: Wg,
    useState: function() {
      return qd(Ws);
    },
    useDebugValue: Jd,
    useDeferredValue: function(n) {
      var o = fn();
      return Zg(o, vt.memoizedState, n);
    },
    useTransition: function() {
      var n = qd(Ws)[0], o = fn().memoizedState;
      return [n, o];
    },
    useMutableSource: Og,
    useSyncExternalStore: zg,
    useId: Jg,
    unstable_isNewReconciler: !1
  }, q_ = { readContext: dn, useCallback: qg, useContext: dn, useEffect: Zd, useImperativeHandle: Kg, useInsertionEffect: Yg, useLayoutEffect: Gg, useMemo: Qg, useReducer: Qd, useRef: Wg, useState: function() {
    return Qd(Ws);
  }, useDebugValue: Jd, useDeferredValue: function(n) {
    var o = fn();
    return vt === null ? o.memoizedState = n : Zg(o, vt.memoizedState, n);
  }, useTransition: function() {
    var n = Qd(Ws)[0], o = fn().memoizedState;
    return [n, o];
  }, useMutableSource: Og, useSyncExternalStore: zg, useId: Jg, unstable_isNewReconciler: !1 };
  function bn(n, o) {
    if (n && n.defaultProps) {
      o = A({}, o), n = n.defaultProps;
      for (var l in n) o[l] === void 0 && (o[l] = n[l]);
      return o;
    }
    return o;
  }
  function ef(n, o, l, d) {
    o = n.memoizedState, l = l(d, o), l = l == null ? o : A({}, o, l), n.memoizedState = l, n.lanes === 0 && (n.updateQueue.baseState = l);
  }
  var Ll = { isMounted: function(n) {
    return (n = n._reactInternals) ? Dn(n) === n : !1;
  }, enqueueSetState: function(n, o, l) {
    n = n._reactInternals;
    var d = $t(), v = Vr(n), b = or(d, v);
    b.payload = o, l != null && (b.callback = l), o = Lr(n, b, v), o !== null && (_n(o, n, v, d), Rl(o, n, v));
  }, enqueueReplaceState: function(n, o, l) {
    n = n._reactInternals;
    var d = $t(), v = Vr(n), b = or(d, v);
    b.tag = 1, b.payload = o, l != null && (b.callback = l), o = Lr(n, b, v), o !== null && (_n(o, n, v, d), Rl(o, n, v));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var l = $t(), d = Vr(n), v = or(l, d);
    v.tag = 2, o != null && (v.callback = o), o = Lr(n, v, d), o !== null && (_n(o, n, d, l), Rl(o, n, d));
  } };
  function rv(n, o, l, d, v, b, M) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, b, M) : o.prototype && o.prototype.isPureReactComponent ? !Is(l, d) || !Is(v, b) : !0;
  }
  function ov(n, o, l) {
    var d = !1, v = Dr, b = o.contextType;
    return typeof b == "object" && b !== null ? b = dn(b) : (v = Wt(o) ? yo : Tt.current, d = o.contextTypes, b = (d = d != null) ? hi(n, v) : Dr), o = new o(l, b), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Ll, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = v, n.__reactInternalMemoizedMaskedChildContext = b), o;
  }
  function iv(n, o, l, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(l, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(l, d), o.state !== n && Ll.enqueueReplaceState(o, o.state, null);
  }
  function tf(n, o, l, d) {
    var v = n.stateNode;
    v.props = l, v.state = n.memoizedState, v.refs = {}, Hd(n);
    var b = o.contextType;
    typeof b == "object" && b !== null ? v.context = dn(b) : (b = Wt(o) ? yo : Tt.current, v.context = hi(n, b)), v.state = n.memoizedState, b = o.getDerivedStateFromProps, typeof b == "function" && (ef(n, o, b, l), v.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof v.getSnapshotBeforeUpdate == "function" || typeof v.UNSAFE_componentWillMount != "function" && typeof v.componentWillMount != "function" || (o = v.state, typeof v.componentWillMount == "function" && v.componentWillMount(), typeof v.UNSAFE_componentWillMount == "function" && v.UNSAFE_componentWillMount(), o !== v.state && Ll.enqueueReplaceState(v, v.state, null), Il(n, l, v, d), v.state = n.memoizedState), typeof v.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function ki(n, o) {
    try {
      var l = "", d = o;
      do
        l += J(d), d = d.return;
      while (d);
      var v = l;
    } catch (b) {
      v = `
Error generating stack: ` + b.message + `
` + b.stack;
    }
    return { value: n, source: o, stack: v, digest: null };
  }
  function nf(n, o, l) {
    return { value: n, source: null, stack: l ?? null, digest: o ?? null };
  }
  function rf(n, o) {
    try {
      console.error(o.value);
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  var Q_ = typeof WeakMap == "function" ? WeakMap : Map;
  function sv(n, o, l) {
    l = or(-1, l), l.tag = 3, l.payload = { element: null };
    var d = o.value;
    return l.callback = function() {
      Ul || (Ul = !0, xf = d), rf(n, o);
    }, l;
  }
  function av(n, o, l) {
    l = or(-1, l), l.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var v = o.value;
      l.payload = function() {
        return d(v);
      }, l.callback = function() {
        rf(n, o);
      };
    }
    var b = n.stateNode;
    return b !== null && typeof b.componentDidCatch == "function" && (l.callback = function() {
      rf(n, o), typeof d != "function" && (Fr === null ? Fr = /* @__PURE__ */ new Set([this]) : Fr.add(this));
      var M = o.stack;
      this.componentDidCatch(o.value, { componentStack: M !== null ? M : "" });
    }), l;
  }
  function lv(n, o, l) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new Q_();
      var v = /* @__PURE__ */ new Set();
      d.set(o, v);
    } else v = d.get(o), v === void 0 && (v = /* @__PURE__ */ new Set(), d.set(o, v));
    v.has(l) || (v.add(l), n = dC.bind(null, n, o, l), o.then(n, n));
  }
  function cv(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function uv(n, o, l, d, v) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, l.flags |= 131072, l.flags &= -52805, l.tag === 1 && (l.alternate === null ? l.tag = 17 : (o = or(-1, 1), o.tag = 2, Lr(l, o, 1))), l.lanes |= 1), n) : (n.flags |= 65536, n.lanes = v, n);
  }
  var Z_ = N.ReactCurrentOwner, Ut = !1;
  function Lt(n, o, l, d) {
    o.child = n === null ? Rg(o, null, l, d) : yi(o, n.child, l, d);
  }
  function dv(n, o, l, d, v) {
    l = l.render;
    var b = o.ref;
    return wi(o, v), d = Xd(n, o, l, d, b, v), l = Kd(), n !== null && !Ut ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~v, ir(n, o, v)) : (tt && l && Id(o), o.flags |= 1, Lt(n, o, d, v), o.child);
  }
  function fv(n, o, l, d, v) {
    if (n === null) {
      var b = l.type;
      return typeof b == "function" && !Ef(b) && b.defaultProps === void 0 && l.compare === null && l.defaultProps === void 0 ? (o.tag = 15, o.type = b, pv(n, o, b, d, v)) : (n = Ql(l.type, null, d, o, o.mode, v), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (b = n.child, (n.lanes & v) === 0) {
      var M = b.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Is, l(M, d) && n.ref === o.ref) return ir(n, o, v);
    }
    return o.flags |= 1, n = Wr(b, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function pv(n, o, l, d, v) {
    if (n !== null) {
      var b = n.memoizedProps;
      if (Is(b, d) && n.ref === o.ref) if (Ut = !1, o.pendingProps = d = b, (n.lanes & v) !== 0) (n.flags & 131072) !== 0 && (Ut = !0);
      else return o.lanes = n.lanes, ir(n, o, v);
    }
    return of(n, o, l, d, v);
  }
  function hv(n, o, l) {
    var d = o.pendingProps, v = d.children, b = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, qe(_i, nn), nn |= l;
    else {
      if ((l & 1073741824) === 0) return n = b !== null ? b.baseLanes | l : l, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, qe(_i, nn), nn |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = b !== null ? b.baseLanes : l, qe(_i, nn), nn |= d;
    }
    else b !== null ? (d = b.baseLanes | l, o.memoizedState = null) : d = l, qe(_i, nn), nn |= d;
    return Lt(n, o, v, l), o.child;
  }
  function mv(n, o) {
    var l = o.ref;
    (n === null && l !== null || n !== null && n.ref !== l) && (o.flags |= 512, o.flags |= 2097152);
  }
  function of(n, o, l, d, v) {
    var b = Wt(l) ? yo : Tt.current;
    return b = hi(o, b), wi(o, v), l = Xd(n, o, l, d, b, v), d = Kd(), n !== null && !Ut ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~v, ir(n, o, v)) : (tt && d && Id(o), o.flags |= 1, Lt(n, o, l, v), o.child);
  }
  function gv(n, o, l, d, v) {
    if (Wt(l)) {
      var b = !0;
      kl(o);
    } else b = !1;
    if (wi(o, v), o.stateNode === null) Fl(n, o), ov(o, l, d), tf(o, l, d, v), d = !0;
    else if (n === null) {
      var M = o.stateNode, V = o.memoizedProps;
      M.props = V;
      var G = M.context, ie = l.contextType;
      typeof ie == "object" && ie !== null ? ie = dn(ie) : (ie = Wt(l) ? yo : Tt.current, ie = hi(o, ie));
      var de = l.getDerivedStateFromProps, pe = typeof de == "function" || typeof M.getSnapshotBeforeUpdate == "function";
      pe || typeof M.UNSAFE_componentWillReceiveProps != "function" && typeof M.componentWillReceiveProps != "function" || (V !== d || G !== ie) && iv(o, M, d, ie), zr = !1;
      var ue = o.memoizedState;
      M.state = ue, Il(o, d, M, v), G = o.memoizedState, V !== d || ue !== G || Bt.current || zr ? (typeof de == "function" && (ef(o, l, de, d), G = o.memoizedState), (V = zr || rv(o, l, V, d, ue, G, ie)) ? (pe || typeof M.UNSAFE_componentWillMount != "function" && typeof M.componentWillMount != "function" || (typeof M.componentWillMount == "function" && M.componentWillMount(), typeof M.UNSAFE_componentWillMount == "function" && M.UNSAFE_componentWillMount()), typeof M.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof M.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = G), M.props = d, M.state = G, M.context = ie, d = V) : (typeof M.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      M = o.stateNode, Tg(n, o), V = o.memoizedProps, ie = o.type === o.elementType ? V : bn(o.type, V), M.props = ie, pe = o.pendingProps, ue = M.context, G = l.contextType, typeof G == "object" && G !== null ? G = dn(G) : (G = Wt(l) ? yo : Tt.current, G = hi(o, G));
      var xe = l.getDerivedStateFromProps;
      (de = typeof xe == "function" || typeof M.getSnapshotBeforeUpdate == "function") || typeof M.UNSAFE_componentWillReceiveProps != "function" && typeof M.componentWillReceiveProps != "function" || (V !== pe || ue !== G) && iv(o, M, d, G), zr = !1, ue = o.memoizedState, M.state = ue, Il(o, d, M, v);
      var Se = o.memoizedState;
      V !== pe || ue !== Se || Bt.current || zr ? (typeof xe == "function" && (ef(o, l, xe, d), Se = o.memoizedState), (ie = zr || rv(o, l, ie, d, ue, Se, G) || !1) ? (de || typeof M.UNSAFE_componentWillUpdate != "function" && typeof M.componentWillUpdate != "function" || (typeof M.componentWillUpdate == "function" && M.componentWillUpdate(d, Se, G), typeof M.UNSAFE_componentWillUpdate == "function" && M.UNSAFE_componentWillUpdate(d, Se, G)), typeof M.componentDidUpdate == "function" && (o.flags |= 4), typeof M.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof M.componentDidUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof M.getSnapshotBeforeUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Se), M.props = d, M.state = Se, M.context = G, d = ie) : (typeof M.componentDidUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 4), typeof M.getSnapshotBeforeUpdate != "function" || V === n.memoizedProps && ue === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return sf(n, o, l, d, b, v);
  }
  function sf(n, o, l, d, v, b) {
    mv(n, o);
    var M = (o.flags & 128) !== 0;
    if (!d && !M) return v && bg(o, l, !1), ir(n, o, b);
    d = o.stateNode, Z_.current = o;
    var V = M && typeof l.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && M ? (o.child = yi(o, n.child, null, b), o.child = yi(o, null, V, b)) : Lt(n, o, V, b), o.memoizedState = d.state, v && bg(o, l, !0), o.child;
  }
  function vv(n) {
    var o = n.stateNode;
    o.pendingContext ? xg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && xg(n, o.context, !1), Vd(n, o.containerInfo);
  }
  function yv(n, o, l, d, v) {
    return vi(), Dd(v), o.flags |= 256, Lt(n, o, l, d), o.child;
  }
  var af = { dehydrated: null, treeContext: null, retryLane: 0 };
  function lf(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function xv(n, o, l) {
    var d = o.pendingProps, v = rt.current, b = !1, M = (o.flags & 128) !== 0, V;
    if ((V = M) || (V = n !== null && n.memoizedState === null ? !1 : (v & 2) !== 0), V ? (b = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (v |= 1), qe(rt, v & 1), n === null)
      return Ad(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (M = d.children, n = d.fallback, b ? (d = o.mode, b = o.child, M = { mode: "hidden", children: M }, (d & 1) === 0 && b !== null ? (b.childLanes = 0, b.pendingProps = M) : b = Zl(M, d, 0, null), n = Po(n, d, l, null), b.return = o, n.return = o, b.sibling = n, o.child = b, o.child.memoizedState = lf(l), o.memoizedState = af, n) : cf(o, M));
    if (v = n.memoizedState, v !== null && (V = v.dehydrated, V !== null)) return J_(n, o, M, d, V, v, l);
    if (b) {
      b = d.fallback, M = o.mode, v = n.child, V = v.sibling;
      var G = { mode: "hidden", children: d.children };
      return (M & 1) === 0 && o.child !== v ? (d = o.child, d.childLanes = 0, d.pendingProps = G, o.deletions = null) : (d = Wr(v, G), d.subtreeFlags = v.subtreeFlags & 14680064), V !== null ? b = Wr(V, b) : (b = Po(b, M, l, null), b.flags |= 2), b.return = o, d.return = o, d.sibling = b, o.child = d, d = b, b = o.child, M = n.child.memoizedState, M = M === null ? lf(l) : { baseLanes: M.baseLanes | l, cachePool: null, transitions: M.transitions }, b.memoizedState = M, b.childLanes = n.childLanes & ~l, o.memoizedState = af, d;
    }
    return b = n.child, n = b.sibling, d = Wr(b, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = l), d.return = o, d.sibling = null, n !== null && (l = o.deletions, l === null ? (o.deletions = [n], o.flags |= 16) : l.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function cf(n, o) {
    return o = Zl({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function $l(n, o, l, d) {
    return d !== null && Dd(d), yi(o, n.child, null, l), n = cf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function J_(n, o, l, d, v, b, M) {
    if (l)
      return o.flags & 256 ? (o.flags &= -257, d = nf(Error(r(422))), $l(n, o, M, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (b = d.fallback, v = o.mode, d = Zl({ mode: "visible", children: d.children }, v, 0, null), b = Po(b, v, M, null), b.flags |= 2, d.return = o, b.return = o, d.sibling = b, o.child = d, (o.mode & 1) !== 0 && yi(o, n.child, null, M), o.child.memoizedState = lf(M), o.memoizedState = af, b);
    if ((o.mode & 1) === 0) return $l(n, o, M, null);
    if (v.data === "$!") {
      if (d = v.nextSibling && v.nextSibling.dataset, d) var V = d.dgst;
      return d = V, b = Error(r(419)), d = nf(b, d, void 0), $l(n, o, M, d);
    }
    if (V = (M & n.childLanes) !== 0, Ut || V) {
      if (d = _t, d !== null) {
        switch (M & -M) {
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
        v = (v & (d.suspendedLanes | M)) !== 0 ? 0 : v, v !== 0 && v !== b.retryLane && (b.retryLane = v, rr(n, v), _n(d, n, v, -1));
      }
      return Cf(), d = nf(Error(r(421))), $l(n, o, M, d);
    }
    return v.data === "$?" ? (o.flags |= 128, o.child = n.child, o = fC.bind(null, n), v._reactRetry = o, null) : (n = b.treeContext, tn = jr(v.nextSibling), en = o, tt = !0, wn = null, n !== null && (cn[un++] = tr, cn[un++] = nr, cn[un++] = xo, tr = n.id, nr = n.overflow, xo = o), o = cf(o, d.children), o.flags |= 4096, o);
  }
  function wv(n, o, l) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), $d(n.return, o, l);
  }
  function uf(n, o, l, d, v) {
    var b = n.memoizedState;
    b === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: l, tailMode: v } : (b.isBackwards = o, b.rendering = null, b.renderingStartTime = 0, b.last = d, b.tail = l, b.tailMode = v);
  }
  function bv(n, o, l) {
    var d = o.pendingProps, v = d.revealOrder, b = d.tail;
    if (Lt(n, o, d.children, l), d = rt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && wv(n, l, o);
        else if (n.tag === 19) wv(n, l, o);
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
    else switch (v) {
      case "forwards":
        for (l = o.child, v = null; l !== null; ) n = l.alternate, n !== null && Tl(n) === null && (v = l), l = l.sibling;
        l = v, l === null ? (v = o.child, o.child = null) : (v = l.sibling, l.sibling = null), uf(o, !1, v, l, b);
        break;
      case "backwards":
        for (l = null, v = o.child, o.child = null; v !== null; ) {
          if (n = v.alternate, n !== null && Tl(n) === null) {
            o.child = v;
            break;
          }
          n = v.sibling, v.sibling = l, l = v, v = n;
        }
        uf(o, !0, l, null, b);
        break;
      case "together":
        uf(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function Fl(n, o) {
    (o.mode & 1) === 0 && n !== null && (n.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function ir(n, o, l) {
    if (n !== null && (o.dependencies = n.dependencies), _o |= o.lanes, (l & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, l = Wr(n, n.pendingProps), o.child = l, l.return = o; n.sibling !== null; ) n = n.sibling, l = l.sibling = Wr(n, n.pendingProps), l.return = o;
      l.sibling = null;
    }
    return o.child;
  }
  function eC(n, o, l) {
    switch (o.tag) {
      case 3:
        vv(o), vi();
        break;
      case 5:
        Dg(o);
        break;
      case 1:
        Wt(o.type) && kl(o);
        break;
      case 4:
        Vd(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, v = o.memoizedProps.value;
        qe(Pl, d._currentValue), d._currentValue = v;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (qe(rt, rt.current & 1), o.flags |= 128, null) : (l & o.child.childLanes) !== 0 ? xv(n, o, l) : (qe(rt, rt.current & 1), n = ir(n, o, l), n !== null ? n.sibling : null);
        qe(rt, rt.current & 1);
        break;
      case 19:
        if (d = (l & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return bv(n, o, l);
          o.flags |= 128;
        }
        if (v = o.memoizedState, v !== null && (v.rendering = null, v.tail = null, v.lastEffect = null), qe(rt, rt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, hv(n, o, l);
    }
    return ir(n, o, l);
  }
  var kv, df, Sv, _v;
  kv = function(n, o) {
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
  }, df = function() {
  }, Sv = function(n, o, l, d) {
    var v = n.memoizedProps;
    if (v !== d) {
      n = o.stateNode, ko(zn.current);
      var b = null;
      switch (l) {
        case "input":
          v = fe(n, v), d = fe(n, d), b = [];
          break;
        case "select":
          v = A({}, v, { value: void 0 }), d = A({}, d, { value: void 0 }), b = [];
          break;
        case "textarea":
          v = ve(n, v), d = ve(n, d), b = [];
          break;
        default:
          typeof v.onClick != "function" && typeof d.onClick == "function" && (n.onclick = xl);
      }
      co(l, d);
      var M;
      l = null;
      for (ie in v) if (!d.hasOwnProperty(ie) && v.hasOwnProperty(ie) && v[ie] != null) if (ie === "style") {
        var V = v[ie];
        for (M in V) V.hasOwnProperty(M) && (l || (l = {}), l[M] = "");
      } else ie !== "dangerouslySetInnerHTML" && ie !== "children" && ie !== "suppressContentEditableWarning" && ie !== "suppressHydrationWarning" && ie !== "autoFocus" && (s.hasOwnProperty(ie) ? b || (b = []) : (b = b || []).push(ie, null));
      for (ie in d) {
        var G = d[ie];
        if (V = v != null ? v[ie] : void 0, d.hasOwnProperty(ie) && G !== V && (G != null || V != null)) if (ie === "style") if (V) {
          for (M in V) !V.hasOwnProperty(M) || G && G.hasOwnProperty(M) || (l || (l = {}), l[M] = "");
          for (M in G) G.hasOwnProperty(M) && V[M] !== G[M] && (l || (l = {}), l[M] = G[M]);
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
  }, _v = function(n, o, l, d) {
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
    if (o) for (var v = n.child; v !== null; ) l |= v.lanes | v.childLanes, d |= v.subtreeFlags & 14680064, d |= v.flags & 14680064, v.return = n, v = v.sibling;
    else for (v = n.child; v !== null; ) l |= v.lanes | v.childLanes, d |= v.subtreeFlags, d |= v.flags, v.return = n, v = v.sibling;
    return n.subtreeFlags |= d, n.childLanes = l, o;
  }
  function tC(n, o, l) {
    var d = o.pendingProps;
    switch (Td(o), o.tag) {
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
        return Wt(o.type) && bl(), At(o), null;
      case 3:
        return d = o.stateNode, bi(), Je(Bt), Je(Tt), Ud(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (El(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, wn !== null && (kf(wn), wn = null))), df(n, o), At(o), null;
      case 5:
        Bd(o);
        var v = ko(Hs.current);
        if (l = o.type, n !== null && o.stateNode != null) Sv(n, o, l, d, v), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return At(o), null;
          }
          if (n = ko(zn.current), El(o)) {
            d = o.stateNode, l = o.type;
            var b = o.memoizedProps;
            switch (d[On] = o, d[Os] = b, n = (o.mode & 1) !== 0, l) {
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
                for (v = 0; v < js.length; v++) Ze(js[v], d);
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
                ye(d, b), Ze("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!b.multiple }, Ze("invalid", d);
                break;
              case "textarea":
                Ee(d, b), Ze("invalid", d);
            }
            co(l, b), v = null;
            for (var M in b) if (b.hasOwnProperty(M)) {
              var V = b[M];
              M === "children" ? typeof V == "string" ? d.textContent !== V && (b.suppressHydrationWarning !== !0 && yl(d.textContent, V, n), v = ["children", V]) : typeof V == "number" && d.textContent !== "" + V && (b.suppressHydrationWarning !== !0 && yl(
                d.textContent,
                V,
                n
              ), v = ["children", "" + V]) : s.hasOwnProperty(M) && V != null && M === "onScroll" && Ze("scroll", d);
            }
            switch (l) {
              case "input":
                he(d), Ke(d, b, !0);
                break;
              case "textarea":
                he(d), De(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof b.onClick == "function" && (d.onclick = xl);
            }
            d = v, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            M = v.nodeType === 9 ? v : v.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = ze(l)), n === "http://www.w3.org/1999/xhtml" ? l === "script" ? (n = M.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = M.createElement(l, { is: d.is }) : (n = M.createElement(l), l === "select" && (M = n, d.multiple ? M.multiple = !0 : d.size && (M.size = d.size))) : n = M.createElementNS(n, l), n[On] = o, n[Os] = d, kv(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (M = us(l, d), l) {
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
                  for (v = 0; v < js.length; v++) Ze(js[v], n);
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
                  ye(n, d), v = fe(n, d), Ze("invalid", n);
                  break;
                case "option":
                  v = d;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!d.multiple }, v = A({}, d, { value: void 0 }), Ze("invalid", n);
                  break;
                case "textarea":
                  Ee(n, d), v = ve(n, d), Ze("invalid", n);
                  break;
                default:
                  v = d;
              }
              co(l, v), V = v;
              for (b in V) if (V.hasOwnProperty(b)) {
                var G = V[b];
                b === "style" ? lo(n, G) : b === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, G != null && Vt(n, G)) : b === "children" ? typeof G == "string" ? (l !== "textarea" || G !== "") && It(n, G) : typeof G == "number" && It(n, "" + G) : b !== "suppressContentEditableWarning" && b !== "suppressHydrationWarning" && b !== "autoFocus" && (s.hasOwnProperty(b) ? G != null && b === "onScroll" && Ze("scroll", n) : G != null && E(n, b, G, M));
              }
              switch (l) {
                case "input":
                  he(n), Ke(n, d, !1);
                  break;
                case "textarea":
                  he(n), De(n);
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
                  typeof v.onClick == "function" && (n.onclick = xl);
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
        if (n && o.stateNode != null) _v(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (l = ko(Hs.current), ko(zn.current), El(o)) {
            if (d = o.stateNode, l = o.memoizedProps, d[On] = o, (b = d.nodeValue !== l) && (n = en, n !== null)) switch (n.tag) {
              case 3:
                yl(d.nodeValue, l, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && yl(d.nodeValue, l, (n.mode & 1) !== 0);
            }
            b && (o.flags |= 4);
          } else d = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(d), d[On] = o, o.stateNode = d;
        }
        return At(o), null;
      case 13:
        if (Je(rt), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (tt && tn !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) Ng(), vi(), o.flags |= 98560, b = !1;
          else if (b = El(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!b) throw Error(r(318));
              if (b = o.memoizedState, b = b !== null ? b.dehydrated : null, !b) throw Error(r(317));
              b[On] = o;
            } else vi(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            At(o), b = !1;
          } else wn !== null && (kf(wn), wn = null), b = !0;
          if (!b) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = l, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (rt.current & 1) !== 0 ? yt === 0 && (yt = 3) : Cf())), o.updateQueue !== null && (o.flags |= 4), At(o), null);
      case 4:
        return bi(), df(n, o), n === null && As(o.stateNode.containerInfo), At(o), null;
      case 10:
        return Ld(o.type._context), At(o), null;
      case 17:
        return Wt(o.type) && bl(), At(o), null;
      case 19:
        if (Je(rt), b = o.memoizedState, b === null) return At(o), null;
        if (d = (o.flags & 128) !== 0, M = b.rendering, M === null) if (d) Ys(b, !1);
        else {
          if (yt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (M = Tl(n), M !== null) {
              for (o.flags |= 128, Ys(b, !1), d = M.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = l, l = o.child; l !== null; ) b = l, n = d, b.flags &= 14680066, M = b.alternate, M === null ? (b.childLanes = 0, b.lanes = n, b.child = null, b.subtreeFlags = 0, b.memoizedProps = null, b.memoizedState = null, b.updateQueue = null, b.dependencies = null, b.stateNode = null) : (b.childLanes = M.childLanes, b.lanes = M.lanes, b.child = M.child, b.subtreeFlags = 0, b.deletions = null, b.memoizedProps = M.memoizedProps, b.memoizedState = M.memoizedState, b.updateQueue = M.updateQueue, b.type = M.type, n = M.dependencies, b.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), l = l.sibling;
              return qe(rt, rt.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          b.tail !== null && nt() > Ci && (o.flags |= 128, d = !0, Ys(b, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = Tl(M), n !== null) {
            if (o.flags |= 128, d = !0, l = n.updateQueue, l !== null && (o.updateQueue = l, o.flags |= 4), Ys(b, !0), b.tail === null && b.tailMode === "hidden" && !M.alternate && !tt) return At(o), null;
          } else 2 * nt() - b.renderingStartTime > Ci && l !== 1073741824 && (o.flags |= 128, d = !0, Ys(b, !1), o.lanes = 4194304);
          b.isBackwards ? (M.sibling = o.child, o.child = M) : (l = b.last, l !== null ? l.sibling = M : o.child = M, b.last = M);
        }
        return b.tail !== null ? (o = b.tail, b.rendering = o, b.tail = o.sibling, b.renderingStartTime = nt(), o.sibling = null, l = rt.current, qe(rt, d ? l & 1 | 2 : l & 1), o) : (At(o), null);
      case 22:
      case 23:
        return _f(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (nn & 1073741824) !== 0 && (At(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : At(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function nC(n, o) {
    switch (Td(o), o.tag) {
      case 1:
        return Wt(o.type) && bl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return bi(), Je(Bt), Je(Tt), Ud(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return Bd(o), null;
      case 13:
        if (Je(rt), n = o.memoizedState, n !== null && n.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          vi();
        }
        return n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 19:
        return Je(rt), null;
      case 4:
        return bi(), null;
      case 10:
        return Ld(o.type._context), null;
      case 22:
      case 23:
        return _f(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Hl = !1, Dt = !1, rC = typeof WeakSet == "function" ? WeakSet : Set, be = null;
  function Si(n, o) {
    var l = n.ref;
    if (l !== null) if (typeof l == "function") try {
      l(null);
    } catch (d) {
      at(n, o, d);
    }
    else l.current = null;
  }
  function ff(n, o, l) {
    try {
      l();
    } catch (d) {
      at(n, o, d);
    }
  }
  var Cv = !1;
  function oC(n, o) {
    if (Sd = al, n = rg(), md(n)) {
      if ("selectionStart" in n) var l = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        l = (l = n.ownerDocument) && l.defaultView || window;
        var d = l.getSelection && l.getSelection();
        if (d && d.rangeCount !== 0) {
          l = d.anchorNode;
          var v = d.anchorOffset, b = d.focusNode;
          d = d.focusOffset;
          try {
            l.nodeType, b.nodeType;
          } catch {
            l = null;
            break e;
          }
          var M = 0, V = -1, G = -1, ie = 0, de = 0, pe = n, ue = null;
          t: for (; ; ) {
            for (var xe; pe !== l || v !== 0 && pe.nodeType !== 3 || (V = M + v), pe !== b || d !== 0 && pe.nodeType !== 3 || (G = M + d), pe.nodeType === 3 && (M += pe.nodeValue.length), (xe = pe.firstChild) !== null; )
              ue = pe, pe = xe;
            for (; ; ) {
              if (pe === n) break t;
              if (ue === l && ++ie === v && (V = M), ue === b && ++de === d && (G = M), (xe = pe.nextSibling) !== null) break;
              pe = ue, ue = pe.parentNode;
            }
            pe = xe;
          }
          l = V === -1 || G === -1 ? null : { start: V, end: G };
        } else l = null;
      }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (_d = { focusedElem: n, selectionRange: l }, al = !1, be = o; be !== null; ) if (o = be, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, be = n;
    else for (; be !== null; ) {
      o = be;
      try {
        var Se = o.alternate;
        if ((o.flags & 1024) !== 0) switch (o.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (Se !== null) {
              var _e = Se.memoizedProps, ct = Se.memoizedState, te = o.stateNode, K = te.getSnapshotBeforeUpdate(o.elementType === o.type ? _e : bn(o.type, _e), ct);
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
      } catch (ge) {
        at(o, o.return, ge);
      }
      if (n = o.sibling, n !== null) {
        n.return = o.return, be = n;
        break;
      }
      be = o.return;
    }
    return Se = Cv, Cv = !1, Se;
  }
  function Gs(n, o, l) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var v = d = d.next;
      do {
        if ((v.tag & n) === n) {
          var b = v.destroy;
          v.destroy = void 0, b !== void 0 && ff(o, l, b);
        }
        v = v.next;
      } while (v !== d);
    }
  }
  function Vl(n, o) {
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
  function pf(n) {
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
  function Ev(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, Ev(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[On], delete o[Os], delete o[Pd], delete o[F_], delete o[H_])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function Nv(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function Pv(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || Nv(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function hf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.nodeType === 8 ? l.parentNode.insertBefore(n, o) : l.insertBefore(n, o) : (l.nodeType === 8 ? (o = l.parentNode, o.insertBefore(n, l)) : (o = l, o.appendChild(n)), l = l._reactRootContainer, l != null || o.onclick !== null || (o.onclick = xl));
    else if (d !== 4 && (n = n.child, n !== null)) for (hf(n, o, l), n = n.sibling; n !== null; ) hf(n, o, l), n = n.sibling;
  }
  function mf(n, o, l) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? l.insertBefore(n, o) : l.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (mf(n, o, l), n = n.sibling; n !== null; ) mf(n, o, l), n = n.sibling;
  }
  var Pt = null, kn = !1;
  function $r(n, o, l) {
    for (l = l.child; l !== null; ) Mv(n, o, l), l = l.sibling;
  }
  function Mv(n, o, l) {
    if (Qt && typeof Qt.onCommitFiberUnmount == "function") try {
      Qt.onCommitFiberUnmount(ti, l);
    } catch {
    }
    switch (l.tag) {
      case 5:
        Dt || Si(l, o);
      case 6:
        var d = Pt, v = kn;
        Pt = null, $r(n, o, l), Pt = d, kn = v, Pt !== null && (kn ? (n = Pt, l = l.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(l) : n.removeChild(l)) : Pt.removeChild(l.stateNode));
        break;
      case 18:
        Pt !== null && (kn ? (n = Pt, l = l.stateNode, n.nodeType === 8 ? Nd(n.parentNode, l) : n.nodeType === 1 && Nd(n, l), Cs(n)) : Nd(Pt, l.stateNode));
        break;
      case 4:
        d = Pt, v = kn, Pt = l.stateNode.containerInfo, kn = !0, $r(n, o, l), Pt = d, kn = v;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Dt && (d = l.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          v = d = d.next;
          do {
            var b = v, M = b.destroy;
            b = b.tag, M !== void 0 && ((b & 2) !== 0 || (b & 4) !== 0) && ff(l, o, M), v = v.next;
          } while (v !== d);
        }
        $r(n, o, l);
        break;
      case 1:
        if (!Dt && (Si(l, o), d = l.stateNode, typeof d.componentWillUnmount == "function")) try {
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
  function Rv(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var l = n.stateNode;
      l === null && (l = n.stateNode = new rC()), o.forEach(function(d) {
        var v = pC.bind(null, n, d);
        l.has(d) || (l.add(d), d.then(v, v));
      });
    }
  }
  function Sn(n, o) {
    var l = o.deletions;
    if (l !== null) for (var d = 0; d < l.length; d++) {
      var v = l[d];
      try {
        var b = n, M = o, V = M;
        e: for (; V !== null; ) {
          switch (V.tag) {
            case 5:
              Pt = V.stateNode, kn = !1;
              break e;
            case 3:
              Pt = V.stateNode.containerInfo, kn = !0;
              break e;
            case 4:
              Pt = V.stateNode.containerInfo, kn = !0;
              break e;
          }
          V = V.return;
        }
        if (Pt === null) throw Error(r(160));
        Mv(b, M, v), Pt = null, kn = !1;
        var G = v.alternate;
        G !== null && (G.return = null), v.return = null;
      } catch (ie) {
        at(v, o, ie);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) Iv(o, n), o = o.sibling;
  }
  function Iv(n, o) {
    var l = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Sn(o, n), $n(n), d & 4) {
          try {
            Gs(3, n, n.return), Vl(3, n);
          } catch (_e) {
            at(n, n.return, _e);
          }
          try {
            Gs(5, n, n.return);
          } catch (_e) {
            at(n, n.return, _e);
          }
        }
        break;
      case 1:
        Sn(o, n), $n(n), d & 512 && l !== null && Si(l, l.return);
        break;
      case 5:
        if (Sn(o, n), $n(n), d & 512 && l !== null && Si(l, l.return), n.flags & 32) {
          var v = n.stateNode;
          try {
            It(v, "");
          } catch (_e) {
            at(n, n.return, _e);
          }
        }
        if (d & 4 && (v = n.stateNode, v != null)) {
          var b = n.memoizedProps, M = l !== null ? l.memoizedProps : b, V = n.type, G = n.updateQueue;
          if (n.updateQueue = null, G !== null) try {
            V === "input" && b.type === "radio" && b.name != null && Te(v, b), us(V, M);
            var ie = us(V, b);
            for (M = 0; M < G.length; M += 2) {
              var de = G[M], pe = G[M + 1];
              de === "style" ? lo(v, pe) : de === "dangerouslySetInnerHTML" ? Vt(v, pe) : de === "children" ? It(v, pe) : E(v, de, pe, ie);
            }
            switch (V) {
              case "input":
                Me(v, b);
                break;
              case "textarea":
                Ae(v, b);
                break;
              case "select":
                var ue = v._wrapperState.wasMultiple;
                v._wrapperState.wasMultiple = !!b.multiple;
                var xe = b.value;
                xe != null ? le(v, !!b.multiple, xe, !1) : ue !== !!b.multiple && (b.defaultValue != null ? le(
                  v,
                  !!b.multiple,
                  b.defaultValue,
                  !0
                ) : le(v, !!b.multiple, b.multiple ? [] : "", !1));
            }
            v[Os] = b;
          } catch (_e) {
            at(n, n.return, _e);
          }
        }
        break;
      case 6:
        if (Sn(o, n), $n(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          v = n.stateNode, b = n.memoizedProps;
          try {
            v.nodeValue = b;
          } catch (_e) {
            at(n, n.return, _e);
          }
        }
        break;
      case 3:
        if (Sn(o, n), $n(n), d & 4 && l !== null && l.memoizedState.isDehydrated) try {
          Cs(o.containerInfo);
        } catch (_e) {
          at(n, n.return, _e);
        }
        break;
      case 4:
        Sn(o, n), $n(n);
        break;
      case 13:
        Sn(o, n), $n(n), v = n.child, v.flags & 8192 && (b = v.memoizedState !== null, v.stateNode.isHidden = b, !b || v.alternate !== null && v.alternate.memoizedState !== null || (yf = nt())), d & 4 && Rv(n);
        break;
      case 22:
        if (de = l !== null && l.memoizedState !== null, n.mode & 1 ? (Dt = (ie = Dt) || de, Sn(o, n), Dt = ie) : Sn(o, n), $n(n), d & 8192) {
          if (ie = n.memoizedState !== null, (n.stateNode.isHidden = ie) && !de && (n.mode & 1) !== 0) for (be = n, de = n.child; de !== null; ) {
            for (pe = be = de; be !== null; ) {
              switch (ue = be, xe = ue.child, ue.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Gs(4, ue, ue.return);
                  break;
                case 1:
                  Si(ue, ue.return);
                  var Se = ue.stateNode;
                  if (typeof Se.componentWillUnmount == "function") {
                    d = ue, l = ue.return;
                    try {
                      o = d, Se.props = o.memoizedProps, Se.state = o.memoizedState, Se.componentWillUnmount();
                    } catch (_e) {
                      at(d, l, _e);
                    }
                  }
                  break;
                case 5:
                  Si(ue, ue.return);
                  break;
                case 22:
                  if (ue.memoizedState !== null) {
                    Av(pe);
                    continue;
                  }
              }
              xe !== null ? (xe.return = ue, be = xe) : Av(pe);
            }
            de = de.sibling;
          }
          e: for (de = null, pe = n; ; ) {
            if (pe.tag === 5) {
              if (de === null) {
                de = pe;
                try {
                  v = pe.stateNode, ie ? (b = v.style, typeof b.setProperty == "function" ? b.setProperty("display", "none", "important") : b.display = "none") : (V = pe.stateNode, G = pe.memoizedProps.style, M = G != null && G.hasOwnProperty("display") ? G.display : null, V.style.display = yn("display", M));
                } catch (_e) {
                  at(n, n.return, _e);
                }
              }
            } else if (pe.tag === 6) {
              if (de === null) try {
                pe.stateNode.nodeValue = ie ? "" : pe.memoizedProps;
              } catch (_e) {
                at(n, n.return, _e);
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
        Sn(o, n), $n(n), d & 4 && Rv(n);
        break;
      case 21:
        break;
      default:
        Sn(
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
            if (Nv(l)) {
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
            d.flags & 32 && (It(v, ""), d.flags &= -33);
            var b = Pv(n);
            mf(n, b, v);
            break;
          case 3:
          case 4:
            var M = d.stateNode.containerInfo, V = Pv(n);
            hf(n, V, M);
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
  function iC(n, o, l) {
    be = n, Tv(n);
  }
  function Tv(n, o, l) {
    for (var d = (n.mode & 1) !== 0; be !== null; ) {
      var v = be, b = v.child;
      if (v.tag === 22 && d) {
        var M = v.memoizedState !== null || Hl;
        if (!M) {
          var V = v.alternate, G = V !== null && V.memoizedState !== null || Dt;
          V = Hl;
          var ie = Dt;
          if (Hl = M, (Dt = G) && !ie) for (be = v; be !== null; ) M = be, G = M.child, M.tag === 22 && M.memoizedState !== null ? Dv(v) : G !== null ? (G.return = M, be = G) : Dv(v);
          for (; b !== null; ) be = b, Tv(b), b = b.sibling;
          be = v, Hl = V, Dt = ie;
        }
        jv(n);
      } else (v.subtreeFlags & 8772) !== 0 && b !== null ? (b.return = v, be = b) : jv(n);
    }
  }
  function jv(n) {
    for (; be !== null; ) {
      var o = be;
      if ((o.flags & 8772) !== 0) {
        var l = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              Dt || Vl(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !Dt) if (l === null) d.componentDidMount();
              else {
                var v = o.elementType === o.type ? l.memoizedProps : bn(o.type, l.memoizedProps);
                d.componentDidUpdate(v, l.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var b = o.updateQueue;
              b !== null && Ag(o, b, d);
              break;
            case 3:
              var M = o.updateQueue;
              if (M !== null) {
                if (l = null, o.child !== null) switch (o.child.tag) {
                  case 5:
                    l = o.child.stateNode;
                    break;
                  case 1:
                    l = o.child.stateNode;
                }
                Ag(o, M, l);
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
          Dt || o.flags & 512 && pf(o);
        } catch (ue) {
          at(o, o.return, ue);
        }
      }
      if (o === n) {
        be = null;
        break;
      }
      if (l = o.sibling, l !== null) {
        l.return = o.return, be = l;
        break;
      }
      be = o.return;
    }
  }
  function Av(n) {
    for (; be !== null; ) {
      var o = be;
      if (o === n) {
        be = null;
        break;
      }
      var l = o.sibling;
      if (l !== null) {
        l.return = o.return, be = l;
        break;
      }
      be = o.return;
    }
  }
  function Dv(n) {
    for (; be !== null; ) {
      var o = be;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var l = o.return;
            try {
              Vl(4, o);
            } catch (G) {
              at(o, l, G);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var v = o.return;
              try {
                d.componentDidMount();
              } catch (G) {
                at(o, v, G);
              }
            }
            var b = o.return;
            try {
              pf(o);
            } catch (G) {
              at(o, b, G);
            }
            break;
          case 5:
            var M = o.return;
            try {
              pf(o);
            } catch (G) {
              at(o, M, G);
            }
        }
      } catch (G) {
        at(o, o.return, G);
      }
      if (o === n) {
        be = null;
        break;
      }
      var V = o.sibling;
      if (V !== null) {
        V.return = o.return, be = V;
        break;
      }
      be = o.return;
    }
  }
  var sC = Math.ceil, Bl = N.ReactCurrentDispatcher, gf = N.ReactCurrentOwner, pn = N.ReactCurrentBatchConfig, Be = 0, _t = null, pt = null, Mt = 0, nn = 0, _i = Ar(0), yt = 0, Xs = null, _o = 0, Wl = 0, vf = 0, Ks = null, Yt = null, yf = 0, Ci = 1 / 0, sr = null, Ul = !1, xf = null, Fr = null, Yl = !1, Hr = null, Gl = 0, qs = 0, wf = null, Xl = -1, Kl = 0;
  function $t() {
    return (Be & 6) !== 0 ? nt() : Xl !== -1 ? Xl : Xl = nt();
  }
  function Vr(n) {
    return (n.mode & 1) === 0 ? 1 : (Be & 2) !== 0 && Mt !== 0 ? Mt & -Mt : B_.transition !== null ? (Kl === 0 && (Kl = ol()), Kl) : (n = Ye, n !== 0 || (n = window.event, n = n === void 0 ? 16 : zm(n.type)), n);
  }
  function _n(n, o, l, d) {
    if (50 < qs) throw qs = 0, wf = null, Error(r(185));
    go(n, l, d), ((Be & 2) === 0 || n !== _t) && (n === _t && ((Be & 2) === 0 && (Wl |= l), yt === 4 && Br(n, Mt)), Gt(n, d), l === 1 && Be === 0 && (o.mode & 1) === 0 && (Ci = nt() + 500, Sl && Or()));
  }
  function Gt(n, o) {
    var l = n.callbackNode;
    rl(n, o);
    var d = Zn(n, n === _t ? Mt : 0);
    if (d === 0) l !== null && Ja(l), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (l != null && Ja(l), o === 1) n.tag === 0 ? V_(zv.bind(null, n)) : kg(zv.bind(null, n)), L_(function() {
        (Be & 6) === 0 && Or();
      }), l = null;
      else {
        switch (Mm(d)) {
          case 1:
            l = xs;
            break;
          case 4:
            l = tl;
            break;
          case 16:
            l = ei;
            break;
          case 536870912:
            l = nl;
            break;
          default:
            l = ei;
        }
        l = Uv(l, Ov.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = l;
    }
  }
  function Ov(n, o) {
    if (Xl = -1, Kl = 0, (Be & 6) !== 0) throw Error(r(327));
    var l = n.callbackNode;
    if (Ei() && n.callbackNode !== l) return null;
    var d = Zn(n, n === _t ? Mt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = ql(n, d);
    else {
      o = d;
      var v = Be;
      Be |= 2;
      var b = $v();
      (_t !== n || Mt !== o) && (sr = null, Ci = nt() + 500, Eo(n, o));
      do
        try {
          cC();
          break;
        } catch (V) {
          Lv(n, V);
        }
      while (!0);
      zd(), Bl.current = b, Be = v, pt !== null ? o = 0 : (_t = null, Mt = 0, o = yt);
    }
    if (o !== 0) {
      if (o === 2 && (v = ws(n), v !== 0 && (d = v, o = bf(n, v))), o === 1) throw l = Xs, Eo(n, 0), Br(n, d), Gt(n, nt()), l;
      if (o === 6) Br(n, d);
      else {
        if (v = n.current.alternate, (d & 30) === 0 && !aC(v) && (o = ql(n, d), o === 2 && (b = ws(n), b !== 0 && (d = b, o = bf(n, b))), o === 1)) throw l = Xs, Eo(n, 0), Br(n, d), Gt(n, nt()), l;
        switch (n.finishedWork = v, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            No(n, Yt, sr);
            break;
          case 3:
            if (Br(n, d), (d & 130023424) === d && (o = yf + 500 - nt(), 10 < o)) {
              if (Zn(n, 0) !== 0) break;
              if (v = n.suspendedLanes, (v & d) !== d) {
                $t(), n.pingedLanes |= n.suspendedLanes & v;
                break;
              }
              n.timeoutHandle = Ed(No.bind(null, n, Yt, sr), o);
              break;
            }
            No(n, Yt, sr);
            break;
          case 4:
            if (Br(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, v = -1; 0 < d; ) {
              var M = 31 - Zt(d);
              b = 1 << M, M = o[M], M > v && (v = M), d &= ~b;
            }
            if (d = v, d = nt() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * sC(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Ed(No.bind(null, n, Yt, sr), d);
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
    return Gt(n, nt()), n.callbackNode === l ? Ov.bind(null, n) : null;
  }
  function bf(n, o) {
    var l = Ks;
    return n.current.memoizedState.isDehydrated && (Eo(n, o).flags |= 256), n = ql(n, o), n !== 2 && (o = Yt, Yt = l, o !== null && kf(o)), n;
  }
  function kf(n) {
    Yt === null ? Yt = n : Yt.push.apply(Yt, n);
  }
  function aC(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var l = o.updateQueue;
        if (l !== null && (l = l.stores, l !== null)) for (var d = 0; d < l.length; d++) {
          var v = l[d], b = v.getSnapshot;
          v = v.value;
          try {
            if (!xn(b(), v)) return !1;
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
    for (o &= ~vf, o &= ~Wl, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var l = 31 - Zt(o), d = 1 << l;
      n[l] = -1, o &= ~d;
    }
  }
  function zv(n) {
    if ((Be & 6) !== 0) throw Error(r(327));
    Ei();
    var o = Zn(n, 0);
    if ((o & 1) === 0) return Gt(n, nt()), null;
    var l = ql(n, o);
    if (n.tag !== 0 && l === 2) {
      var d = ws(n);
      d !== 0 && (o = d, l = bf(n, d));
    }
    if (l === 1) throw l = Xs, Eo(n, 0), Br(n, o), Gt(n, nt()), l;
    if (l === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, No(n, Yt, sr), Gt(n, nt()), null;
  }
  function Sf(n, o) {
    var l = Be;
    Be |= 1;
    try {
      return n(o);
    } finally {
      Be = l, Be === 0 && (Ci = nt() + 500, Sl && Or());
    }
  }
  function Co(n) {
    Hr !== null && Hr.tag === 0 && (Be & 6) === 0 && Ei();
    var o = Be;
    Be |= 1;
    var l = pn.transition, d = Ye;
    try {
      if (pn.transition = null, Ye = 1, n) return n();
    } finally {
      Ye = d, pn.transition = l, Be = o, (Be & 6) === 0 && Or();
    }
  }
  function _f() {
    nn = _i.current, Je(_i);
  }
  function Eo(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var l = n.timeoutHandle;
    if (l !== -1 && (n.timeoutHandle = -1, z_(l)), pt !== null) for (l = pt.return; l !== null; ) {
      var d = l;
      switch (Td(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && bl();
          break;
        case 3:
          bi(), Je(Bt), Je(Tt), Ud();
          break;
        case 5:
          Bd(d);
          break;
        case 4:
          bi();
          break;
        case 13:
          Je(rt);
          break;
        case 19:
          Je(rt);
          break;
        case 10:
          Ld(d.type._context);
          break;
        case 22:
        case 23:
          _f();
      }
      l = l.return;
    }
    if (_t = n, pt = n = Wr(n.current, null), Mt = nn = o, yt = 0, Xs = null, vf = Wl = _o = 0, Yt = Ks = null, bo !== null) {
      for (o = 0; o < bo.length; o++) if (l = bo[o], d = l.interleaved, d !== null) {
        l.interleaved = null;
        var v = d.next, b = l.pending;
        if (b !== null) {
          var M = b.next;
          b.next = v, d.next = M;
        }
        l.pending = d;
      }
      bo = null;
    }
    return n;
  }
  function Lv(n, o) {
    do {
      var l = pt;
      try {
        if (zd(), jl.current = zl, Al) {
          for (var d = ot.memoizedState; d !== null; ) {
            var v = d.queue;
            v !== null && (v.pending = null), d = d.next;
          }
          Al = !1;
        }
        if (So = 0, St = vt = ot = null, Vs = !1, Bs = 0, gf.current = null, l === null || l.return === null) {
          yt = 1, Xs = o, pt = null;
          break;
        }
        e: {
          var b = n, M = l.return, V = l, G = o;
          if (o = Mt, V.flags |= 32768, G !== null && typeof G == "object" && typeof G.then == "function") {
            var ie = G, de = V, pe = de.tag;
            if ((de.mode & 1) === 0 && (pe === 0 || pe === 11 || pe === 15)) {
              var ue = de.alternate;
              ue ? (de.updateQueue = ue.updateQueue, de.memoizedState = ue.memoizedState, de.lanes = ue.lanes) : (de.updateQueue = null, de.memoizedState = null);
            }
            var xe = cv(M);
            if (xe !== null) {
              xe.flags &= -257, uv(xe, M, V, b, o), xe.mode & 1 && lv(b, ie, o), o = xe, G = ie;
              var Se = o.updateQueue;
              if (Se === null) {
                var _e = /* @__PURE__ */ new Set();
                _e.add(G), o.updateQueue = _e;
              } else Se.add(G);
              break e;
            } else {
              if ((o & 1) === 0) {
                lv(b, ie, o), Cf();
                break e;
              }
              G = Error(r(426));
            }
          } else if (tt && V.mode & 1) {
            var ct = cv(M);
            if (ct !== null) {
              (ct.flags & 65536) === 0 && (ct.flags |= 256), uv(ct, M, V, b, o), Dd(ki(G, V));
              break e;
            }
          }
          b = G = ki(G, V), yt !== 4 && (yt = 2), Ks === null ? Ks = [b] : Ks.push(b), b = M;
          do {
            switch (b.tag) {
              case 3:
                b.flags |= 65536, o &= -o, b.lanes |= o;
                var te = sv(b, G, o);
                jg(b, te);
                break e;
              case 1:
                V = G;
                var K = b.type, ne = b.stateNode;
                if ((b.flags & 128) === 0 && (typeof K.getDerivedStateFromError == "function" || ne !== null && typeof ne.componentDidCatch == "function" && (Fr === null || !Fr.has(ne)))) {
                  b.flags |= 65536, o &= -o, b.lanes |= o;
                  var ge = av(b, V, o);
                  jg(b, ge);
                  break e;
                }
            }
            b = b.return;
          } while (b !== null);
        }
        Hv(l);
      } catch (Ce) {
        o = Ce, pt === l && l !== null && (pt = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function $v() {
    var n = Bl.current;
    return Bl.current = zl, n === null ? zl : n;
  }
  function Cf() {
    (yt === 0 || yt === 3 || yt === 2) && (yt = 4), _t === null || (_o & 268435455) === 0 && (Wl & 268435455) === 0 || Br(_t, Mt);
  }
  function ql(n, o) {
    var l = Be;
    Be |= 2;
    var d = $v();
    (_t !== n || Mt !== o) && (sr = null, Eo(n, o));
    do
      try {
        lC();
        break;
      } catch (v) {
        Lv(n, v);
      }
    while (!0);
    if (zd(), Be = l, Bl.current = d, pt !== null) throw Error(r(261));
    return _t = null, Mt = 0, yt;
  }
  function lC() {
    for (; pt !== null; ) Fv(pt);
  }
  function cC() {
    for (; pt !== null && !Gu(); ) Fv(pt);
  }
  function Fv(n) {
    var o = Wv(n.alternate, n, nn);
    n.memoizedProps = n.pendingProps, o === null ? Hv(n) : pt = o, gf.current = null;
  }
  function Hv(n) {
    var o = n;
    do {
      var l = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (l = tC(l, o, nn), l !== null) {
          pt = l;
          return;
        }
      } else {
        if (l = nC(l, o), l !== null) {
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
  function No(n, o, l) {
    var d = Ye, v = pn.transition;
    try {
      pn.transition = null, Ye = 1, uC(n, o, l, d);
    } finally {
      pn.transition = v, Ye = d;
    }
    return null;
  }
  function uC(n, o, l, d) {
    do
      Ei();
    while (Hr !== null);
    if ((Be & 6) !== 0) throw Error(r(327));
    l = n.finishedWork;
    var v = n.finishedLanes;
    if (l === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, l === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var b = l.lanes | l.childLanes;
    if (td(n, b), n === _t && (pt = _t = null, Mt = 0), (l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0 || Yl || (Yl = !0, Uv(ei, function() {
      return Ei(), null;
    })), b = (l.flags & 15990) !== 0, (l.subtreeFlags & 15990) !== 0 || b) {
      b = pn.transition, pn.transition = null;
      var M = Ye;
      Ye = 1;
      var V = Be;
      Be |= 4, gf.current = null, oC(n, l), Iv(l, n), R_(_d), al = !!Sd, _d = Sd = null, n.current = l, iC(l), el(), Be = V, Ye = M, pn.transition = b;
    } else n.current = l;
    if (Yl && (Yl = !1, Hr = n, Gl = v), b = n.pendingLanes, b === 0 && (Fr = null), qu(l.stateNode), Gt(n, nt()), o !== null) for (d = n.onRecoverableError, l = 0; l < o.length; l++) v = o[l], d(v.value, { componentStack: v.stack, digest: v.digest });
    if (Ul) throw Ul = !1, n = xf, xf = null, n;
    return (Gl & 1) !== 0 && n.tag !== 0 && Ei(), b = n.pendingLanes, (b & 1) !== 0 ? n === wf ? qs++ : (qs = 0, wf = n) : qs = 0, Or(), null;
  }
  function Ei() {
    if (Hr !== null) {
      var n = Mm(Gl), o = pn.transition, l = Ye;
      try {
        if (pn.transition = null, Ye = 16 > n ? 16 : n, Hr === null) var d = !1;
        else {
          if (n = Hr, Hr = null, Gl = 0, (Be & 6) !== 0) throw Error(r(331));
          var v = Be;
          for (Be |= 4, be = n.current; be !== null; ) {
            var b = be, M = b.child;
            if ((be.flags & 16) !== 0) {
              var V = b.deletions;
              if (V !== null) {
                for (var G = 0; G < V.length; G++) {
                  var ie = V[G];
                  for (be = ie; be !== null; ) {
                    var de = be;
                    switch (de.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Gs(8, de, b);
                    }
                    var pe = de.child;
                    if (pe !== null) pe.return = de, be = pe;
                    else for (; be !== null; ) {
                      de = be;
                      var ue = de.sibling, xe = de.return;
                      if (Ev(de), de === ie) {
                        be = null;
                        break;
                      }
                      if (ue !== null) {
                        ue.return = xe, be = ue;
                        break;
                      }
                      be = xe;
                    }
                  }
                }
                var Se = b.alternate;
                if (Se !== null) {
                  var _e = Se.child;
                  if (_e !== null) {
                    Se.child = null;
                    do {
                      var ct = _e.sibling;
                      _e.sibling = null, _e = ct;
                    } while (_e !== null);
                  }
                }
                be = b;
              }
            }
            if ((b.subtreeFlags & 2064) !== 0 && M !== null) M.return = b, be = M;
            else e: for (; be !== null; ) {
              if (b = be, (b.flags & 2048) !== 0) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  Gs(9, b, b.return);
              }
              var te = b.sibling;
              if (te !== null) {
                te.return = b.return, be = te;
                break e;
              }
              be = b.return;
            }
          }
          var K = n.current;
          for (be = K; be !== null; ) {
            M = be;
            var ne = M.child;
            if ((M.subtreeFlags & 2064) !== 0 && ne !== null) ne.return = M, be = ne;
            else e: for (M = K; be !== null; ) {
              if (V = be, (V.flags & 2048) !== 0) try {
                switch (V.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Vl(9, V);
                }
              } catch (Ce) {
                at(V, V.return, Ce);
              }
              if (V === M) {
                be = null;
                break e;
              }
              var ge = V.sibling;
              if (ge !== null) {
                ge.return = V.return, be = ge;
                break e;
              }
              be = V.return;
            }
          }
          if (Be = v, Or(), Qt && typeof Qt.onPostCommitFiberRoot == "function") try {
            Qt.onPostCommitFiberRoot(ti, n);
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
  function Vv(n, o, l) {
    o = ki(l, o), o = sv(n, o, 1), n = Lr(n, o, 1), o = $t(), n !== null && (go(n, 1, o), Gt(n, o));
  }
  function at(n, o, l) {
    if (n.tag === 3) Vv(n, n, l);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        Vv(o, n, l);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (Fr === null || !Fr.has(d))) {
          n = ki(l, n), n = av(o, n, 1), o = Lr(o, n, 1), n = $t(), o !== null && (go(o, 1, n), Gt(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function dC(n, o, l) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = $t(), n.pingedLanes |= n.suspendedLanes & l, _t === n && (Mt & l) === l && (yt === 4 || yt === 3 && (Mt & 130023424) === Mt && 500 > nt() - yf ? Eo(n, 0) : vf |= l), Gt(n, o);
  }
  function Bv(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = ri, ri <<= 1, (ri & 130023424) === 0 && (ri = 4194304)));
    var l = $t();
    n = rr(n, o), n !== null && (go(n, o, l), Gt(n, l));
  }
  function fC(n) {
    var o = n.memoizedState, l = 0;
    o !== null && (l = o.retryLane), Bv(n, l);
  }
  function pC(n, o) {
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
    d !== null && d.delete(o), Bv(n, l);
  }
  var Wv;
  Wv = function(n, o, l) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || Bt.current) Ut = !0;
    else {
      if ((n.lanes & l) === 0 && (o.flags & 128) === 0) return Ut = !1, eC(n, o, l);
      Ut = (n.flags & 131072) !== 0;
    }
    else Ut = !1, tt && (o.flags & 1048576) !== 0 && Sg(o, Cl, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        Fl(n, o), n = o.pendingProps;
        var v = hi(o, Tt.current);
        wi(o, l), v = Xd(null, o, d, n, v, l);
        var b = Kd();
        return o.flags |= 1, typeof v == "object" && v !== null && typeof v.render == "function" && v.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, Wt(d) ? (b = !0, kl(o)) : b = !1, o.memoizedState = v.state !== null && v.state !== void 0 ? v.state : null, Hd(o), v.updater = Ll, o.stateNode = v, v._reactInternals = o, tf(o, d, n, l), o = sf(null, o, d, !0, b, l)) : (o.tag = 0, tt && b && Id(o), Lt(null, o, v, l), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (Fl(n, o), n = o.pendingProps, v = d._init, d = v(d._payload), o.type = d, v = o.tag = mC(d), n = bn(d, n), v) {
            case 0:
              o = of(null, o, d, n, l);
              break e;
            case 1:
              o = gv(null, o, d, n, l);
              break e;
            case 11:
              o = dv(null, o, d, n, l);
              break e;
            case 14:
              o = fv(null, o, d, bn(d.type, n), l);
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
        return d = o.type, v = o.pendingProps, v = o.elementType === d ? v : bn(d, v), of(n, o, d, v, l);
      case 1:
        return d = o.type, v = o.pendingProps, v = o.elementType === d ? v : bn(d, v), gv(n, o, d, v, l);
      case 3:
        e: {
          if (vv(o), n === null) throw Error(r(387));
          d = o.pendingProps, b = o.memoizedState, v = b.element, Tg(n, o), Il(o, d, null, l);
          var M = o.memoizedState;
          if (d = M.element, b.isDehydrated) if (b = { element: d, isDehydrated: !1, cache: M.cache, pendingSuspenseBoundaries: M.pendingSuspenseBoundaries, transitions: M.transitions }, o.updateQueue.baseState = b, o.memoizedState = b, o.flags & 256) {
            v = ki(Error(r(423)), o), o = yv(n, o, d, l, v);
            break e;
          } else if (d !== v) {
            v = ki(Error(r(424)), o), o = yv(n, o, d, l, v);
            break e;
          } else for (tn = jr(o.stateNode.containerInfo.firstChild), en = o, tt = !0, wn = null, l = Rg(o, null, d, l), o.child = l; l; ) l.flags = l.flags & -3 | 4096, l = l.sibling;
          else {
            if (vi(), d === v) {
              o = ir(n, o, l);
              break e;
            }
            Lt(n, o, d, l);
          }
          o = o.child;
        }
        return o;
      case 5:
        return Dg(o), n === null && Ad(o), d = o.type, v = o.pendingProps, b = n !== null ? n.memoizedProps : null, M = v.children, Cd(d, v) ? M = null : b !== null && Cd(d, b) && (o.flags |= 32), mv(n, o), Lt(n, o, M, l), o.child;
      case 6:
        return n === null && Ad(o), null;
      case 13:
        return xv(n, o, l);
      case 4:
        return Vd(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = yi(o, null, d, l) : Lt(n, o, d, l), o.child;
      case 11:
        return d = o.type, v = o.pendingProps, v = o.elementType === d ? v : bn(d, v), dv(n, o, d, v, l);
      case 7:
        return Lt(n, o, o.pendingProps, l), o.child;
      case 8:
        return Lt(n, o, o.pendingProps.children, l), o.child;
      case 12:
        return Lt(n, o, o.pendingProps.children, l), o.child;
      case 10:
        e: {
          if (d = o.type._context, v = o.pendingProps, b = o.memoizedProps, M = v.value, qe(Pl, d._currentValue), d._currentValue = M, b !== null) if (xn(b.value, M)) {
            if (b.children === v.children && !Bt.current) {
              o = ir(n, o, l);
              break e;
            }
          } else for (b = o.child, b !== null && (b.return = o); b !== null; ) {
            var V = b.dependencies;
            if (V !== null) {
              M = b.child;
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
                  b.lanes |= l, G = b.alternate, G !== null && (G.lanes |= l), $d(
                    b.return,
                    l,
                    o
                  ), V.lanes |= l;
                  break;
                }
                G = G.next;
              }
            } else if (b.tag === 10) M = b.type === o.type ? null : b.child;
            else if (b.tag === 18) {
              if (M = b.return, M === null) throw Error(r(341));
              M.lanes |= l, V = M.alternate, V !== null && (V.lanes |= l), $d(M, l, o), M = b.sibling;
            } else M = b.child;
            if (M !== null) M.return = b;
            else for (M = b; M !== null; ) {
              if (M === o) {
                M = null;
                break;
              }
              if (b = M.sibling, b !== null) {
                b.return = M.return, M = b;
                break;
              }
              M = M.return;
            }
            b = M;
          }
          Lt(n, o, v.children, l), o = o.child;
        }
        return o;
      case 9:
        return v = o.type, d = o.pendingProps.children, wi(o, l), v = dn(v), d = d(v), o.flags |= 1, Lt(n, o, d, l), o.child;
      case 14:
        return d = o.type, v = bn(d, o.pendingProps), v = bn(d.type, v), fv(n, o, d, v, l);
      case 15:
        return pv(n, o, o.type, o.pendingProps, l);
      case 17:
        return d = o.type, v = o.pendingProps, v = o.elementType === d ? v : bn(d, v), Fl(n, o), o.tag = 1, Wt(d) ? (n = !0, kl(o)) : n = !1, wi(o, l), ov(o, d, v), tf(o, d, v, l), sf(null, o, d, !0, n, l);
      case 19:
        return bv(n, o, l);
      case 22:
        return hv(n, o, l);
    }
    throw Error(r(156, o.tag));
  };
  function Uv(n, o) {
    return Za(n, o);
  }
  function hC(n, o, l, d) {
    this.tag = n, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function hn(n, o, l, d) {
    return new hC(n, o, l, d);
  }
  function Ef(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function mC(n) {
    if (typeof n == "function") return Ef(n) ? 1 : 0;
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
  function Ql(n, o, l, d, v, b) {
    var M = 2;
    if (d = n, typeof n == "function") Ef(n) && (M = 1);
    else if (typeof n == "string") M = 5;
    else e: switch (n) {
      case j:
        return Po(l.children, v, b, o);
      case z:
        M = 8, v |= 8;
        break;
      case B:
        return n = hn(12, l, o, v | 2), n.elementType = B, n.lanes = b, n;
      case Y:
        return n = hn(13, l, o, v), n.elementType = Y, n.lanes = b, n;
      case I:
        return n = hn(19, l, o, v), n.elementType = I, n.lanes = b, n;
      case H:
        return Zl(l, v, b, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case Z:
            M = 10;
            break e;
          case X:
            M = 9;
            break e;
          case U:
            M = 11;
            break e;
          case W:
            M = 14;
            break e;
          case L:
            M = 16, d = null;
            break e;
        }
        throw Error(r(130, n == null ? n : typeof n, ""));
    }
    return o = hn(M, l, o, v), o.elementType = n, o.type = d, o.lanes = b, o;
  }
  function Po(n, o, l, d) {
    return n = hn(7, n, d, o), n.lanes = l, n;
  }
  function Zl(n, o, l, d) {
    return n = hn(22, n, d, o), n.elementType = H, n.lanes = l, n.stateNode = { isHidden: !1 }, n;
  }
  function Nf(n, o, l) {
    return n = hn(6, n, null, o), n.lanes = l, n;
  }
  function Pf(n, o, l) {
    return o = hn(4, n.children !== null ? n.children : [], n.key, o), o.lanes = l, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function gC(n, o, l, d, v) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = mo(0), this.expirationTimes = mo(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = mo(0), this.identifierPrefix = d, this.onRecoverableError = v, this.mutableSourceEagerHydrationData = null;
  }
  function Mf(n, o, l, d, v, b, M, V, G) {
    return n = new gC(n, o, l, V, G), o === 1 ? (o = 1, b === !0 && (o |= 8)) : o = 0, b = hn(3, null, null, o), n.current = b, b.stateNode = n, b.memoizedState = { element: d, isDehydrated: l, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Hd(b), n;
  }
  function vC(n, o, l) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: R, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: l };
  }
  function Yv(n) {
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
      if (Wt(l)) return wg(n, l, o);
    }
    return o;
  }
  function Gv(n, o, l, d, v, b, M, V, G) {
    return n = Mf(l, d, !0, n, v, b, M, V, G), n.context = Yv(null), l = n.current, d = $t(), v = Vr(l), b = or(d, v), b.callback = o ?? null, Lr(l, b, v), n.current.lanes = v, go(n, v, d), Gt(n, d), n;
  }
  function Jl(n, o, l, d) {
    var v = o.current, b = $t(), M = Vr(v);
    return l = Yv(l), o.context === null ? o.context = l : o.pendingContext = l, o = or(b, M), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = Lr(v, o, M), n !== null && (_n(n, v, M, b), Rl(n, v, M)), M;
  }
  function ec(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function Xv(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var l = n.retryLane;
      n.retryLane = l !== 0 && l < o ? l : o;
    }
  }
  function Rf(n, o) {
    Xv(n, o), (n = n.alternate) && Xv(n, o);
  }
  function yC() {
    return null;
  }
  var Kv = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function If(n) {
    this._internalRoot = n;
  }
  tc.prototype.render = If.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    Jl(n, o, null, null);
  }, tc.prototype.unmount = If.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      Co(function() {
        Jl(null, n, null, null);
      }), o[Jn] = null;
    }
  };
  function tc(n) {
    this._internalRoot = n;
  }
  tc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = Tm();
      n = { blockedOn: null, target: n, priority: o };
      for (var l = 0; l < Rr.length && o !== 0 && o < Rr[l].priority; l++) ;
      Rr.splice(l, 0, n), l === 0 && Dm(n);
    }
  };
  function Tf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function nc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function qv() {
  }
  function xC(n, o, l, d, v) {
    if (v) {
      if (typeof d == "function") {
        var b = d;
        d = function() {
          var ie = ec(M);
          b.call(ie);
        };
      }
      var M = Gv(o, d, n, 0, null, !1, !1, "", qv);
      return n._reactRootContainer = M, n[Jn] = M.current, As(n.nodeType === 8 ? n.parentNode : n), Co(), M;
    }
    for (; v = n.lastChild; ) n.removeChild(v);
    if (typeof d == "function") {
      var V = d;
      d = function() {
        var ie = ec(G);
        V.call(ie);
      };
    }
    var G = Mf(n, 0, !1, null, null, !1, !1, "", qv);
    return n._reactRootContainer = G, n[Jn] = G.current, As(n.nodeType === 8 ? n.parentNode : n), Co(function() {
      Jl(o, G, l, d);
    }), G;
  }
  function rc(n, o, l, d, v) {
    var b = l._reactRootContainer;
    if (b) {
      var M = b;
      if (typeof v == "function") {
        var V = v;
        v = function() {
          var G = ec(M);
          V.call(G);
        };
      }
      Jl(o, M, n, v);
    } else M = xC(l, o, n, v, d);
    return ec(M);
  }
  Rm = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var l = ho(o.pendingLanes);
          l !== 0 && (oi(o, l | 1), Gt(o, nt()), (Be & 6) === 0 && (Ci = nt() + 500, Or()));
        }
        break;
      case 13:
        Co(function() {
          var d = rr(n, 1);
          if (d !== null) {
            var v = $t();
            _n(d, n, 1, v);
          }
        }), Rf(n, 1);
    }
  }, nd = function(n) {
    if (n.tag === 13) {
      var o = rr(n, 134217728);
      if (o !== null) {
        var l = $t();
        _n(o, n, 134217728, l);
      }
      Rf(n, 134217728);
    }
  }, Im = function(n) {
    if (n.tag === 13) {
      var o = Vr(n), l = rr(n, o);
      if (l !== null) {
        var d = $t();
        _n(l, n, o, d);
      }
      Rf(n, o);
    }
  }, Tm = function() {
    return Ye;
  }, jm = function(n, o) {
    var l = Ye;
    try {
      return Ye = n, o();
    } finally {
      Ye = l;
    }
  }, ps = function(n, o, l) {
    switch (o) {
      case "input":
        if (Me(n, l), o = l.name, l.type === "radio" && o != null) {
          for (l = n; l.parentNode; ) l = l.parentNode;
          for (l = l.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < l.length; o++) {
            var d = l[o];
            if (d !== n && d.form === n.form) {
              var v = wl(d);
              if (!v) throw Error(r(90));
              me(d), Me(d, v);
            }
          }
        }
        break;
      case "textarea":
        Ae(n, l);
        break;
      case "select":
        o = l.value, o != null && le(n, !!l.multiple, o, !1);
    }
  }, Ga = Sf, Xa = Co;
  var wC = { usingClientEntryPoint: !1, Events: [zs, fi, wl, Ua, Ya, Sf] }, Qs = { findFiberByHostInstance: vo, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, bC = { bundleType: Qs.bundleType, version: Qs.version, rendererPackageName: Qs.rendererPackageName, rendererConfig: Qs.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: N.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = qa(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: Qs.findFiberByHostInstance || yC, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var oc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!oc.isDisabled && oc.supportsFiber) try {
      ti = oc.inject(bC), Qt = oc;
    } catch {
    }
  }
  return Xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = wC, Xt.createPortal = function(n, o) {
    var l = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Tf(o)) throw Error(r(200));
    return vC(n, o, null, l);
  }, Xt.createRoot = function(n, o) {
    if (!Tf(n)) throw Error(r(299));
    var l = !1, d = "", v = Kv;
    return o != null && (o.unstable_strictMode === !0 && (l = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (v = o.onRecoverableError)), o = Mf(n, 1, !1, null, null, l, !1, d, v), n[Jn] = o.current, As(n.nodeType === 8 ? n.parentNode : n), new If(o);
  }, Xt.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = qa(o), n = n === null ? null : n.stateNode, n;
  }, Xt.flushSync = function(n) {
    return Co(n);
  }, Xt.hydrate = function(n, o, l) {
    if (!nc(o)) throw Error(r(200));
    return rc(null, n, o, !0, l);
  }, Xt.hydrateRoot = function(n, o, l) {
    if (!Tf(n)) throw Error(r(405));
    var d = l != null && l.hydratedSources || null, v = !1, b = "", M = Kv;
    if (l != null && (l.unstable_strictMode === !0 && (v = !0), l.identifierPrefix !== void 0 && (b = l.identifierPrefix), l.onRecoverableError !== void 0 && (M = l.onRecoverableError)), o = Gv(o, null, n, 1, l ?? null, v, !1, b, M), n[Jn] = o.current, As(n), d) for (n = 0; n < d.length; n++) l = d[n], v = l._getVersion, v = v(l._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [l, v] : o.mutableSourceEagerHydrationData.push(
      l,
      v
    );
    return new tc(o);
  }, Xt.render = function(n, o, l) {
    if (!nc(o)) throw Error(r(200));
    return rc(null, n, o, !1, l);
  }, Xt.unmountComponentAtNode = function(n) {
    if (!nc(n)) throw Error(r(40));
    return n._reactRootContainer ? (Co(function() {
      rc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[Jn] = null;
      });
    }), !0) : !1;
  }, Xt.unstable_batchedUpdates = Sf, Xt.unstable_renderSubtreeIntoContainer = function(n, o, l, d) {
    if (!nc(l)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return rc(n, o, l, !1, d);
  }, Xt.version = "18.3.1-next-f1338f8080-20240426", Xt;
}
var ay;
function fx() {
  if (ay) return Of.exports;
  ay = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), Of.exports = TC(), Of.exports;
}
var ly;
function jC() {
  if (ly) return sc;
  ly = 1;
  var e = fx();
  return sc.createRoot = e.createRoot, sc.hydrateRoot = e.hydrateRoot, sc;
}
var AC = jC(), x = Ea();
const px = /* @__PURE__ */ dx(x), Xo = /* @__PURE__ */ CC({
  __proto__: null,
  default: px
}, [x]), DC = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function OC(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: DC(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const zC = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, LC = (e) => {
  const t = zC(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, kp = (...e) => {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of r.split(/\s+/))
        i && t.add(i);
  return [...t].join(" ");
}, Ni = {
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
function $f(e) {
  return e != null;
}
function $C(e, t = {}) {
  var g, w;
  const r = t.attributeNames ?? {}, i = (k) => r[k] ?? k, s = e.size ?? e.width ?? Ni.width, a = e.size ?? e.height ?? Ni.height, c = ((g = e.aliases) == null ? void 0 : g.filter((k) => typeof k == "string" && k.trim() !== "").map((k) => `lucide-${k}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...c], p = ((w = t.className) == null ? void 0 : w.split(" ").filter(Boolean)) ?? [], f = t.includeDefaultClasses === !1 ? kp(...p) : kp("lucide", ...u, ...p);
  let m = t.strokeWidth ?? Ni["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const k = Number(m) * Number(e.size ?? e.width ?? Ni.width) / Number(t.size ?? t.width ?? Ni.width);
    Number.isFinite(k) && (m = k);
  }
  return [
    "svg",
    {
      ...Object.entries(Ni).reduce((k, [_, S]) => (k[i(_)] = S, k), {}),
      ..."color" in t && t.color && {
        [i("stroke")]: t.color
      },
      ..."size" in t && $f(t.size) && {
        [i("width")]: t.size,
        [i("height")]: t.size
      },
      ..."width" in t && $f(t.width) && {
        [i("width")]: t.width
      },
      ..."height" in t && $f(t.height) && {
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
      const [_, S, C] = k, P = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ...S } : S;
      return C ? [_, P, C] : [_, P];
    })
  ];
}
function FC(e, t = {}) {
  return $C(e, {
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
const HC = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, VC = x.createContext({}), BC = () => x.useContext(VC), WC = x.forwardRef(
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
      absoluteStrokeWidth: _ = !1,
      nonScalingStroke: S = !1,
      color: C = "currentColor",
      className: P = ""
    } = BC() ?? {}, E = !!p || HC(h), [N, D, R = []] = FC(m, {
      color: e ?? C,
      width: r ?? t ?? w,
      height: i ?? t ?? w,
      strokeWidth: s ?? k,
      absoluteStrokeWidth: a ?? _,
      nonScalingStroke: c ?? S,
      className: kp(P, u),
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
        ...R.map(([j, z]) => x.createElement(j, z)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function Ve(e, t = [], r = []) {
  const i = typeof e == "string" ? OC(e, t, r) : e, s = x.forwardRef(
    ({ className: a, ...c }, u) => x.createElement(WC, {
      ref: u,
      icon: i,
      className: a,
      ...c
    })
  );
  return i.name && (s.displayName = LC(i.name)), s;
}
const hx = {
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
hx.node;
const ph = Ve(hx), mx = {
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
mx.node;
const UC = Ve(mx), gx = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
gx.node;
const vx = Ve(gx), yx = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
yx.node;
const YC = Ve(yx), xx = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
xx.node;
const hh = Ve(xx), wx = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
wx.node;
const bx = Ve(wx), kx = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
kx.node;
const Sx = Ve(kx), _x = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
_x.node;
const GC = Ve(_x), Cx = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
Cx.node;
const XC = Ve(Cx), Ex = {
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
Ex.node;
const KC = Ve(Ex), Nx = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
Nx.node;
const Sp = Ve(Nx), Px = {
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
Px.node;
const qC = Ve(Px), Mx = {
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
Mx.node;
const _p = Ve(Mx), Rx = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
Rx.node;
const QC = Ve(Rx), Ix = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
Ix.node;
const Tx = Ve(Ix), jx = {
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
jx.node;
const ZC = Ve(jx), Ax = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
Ax.node;
const JC = Ve(Ax), Dx = {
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
Dx.node;
const eE = Ve(Dx), Ox = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Ox.node;
const es = Ve(Ox), zx = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
zx.node;
const tE = Ve(zx), Lx = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
Lx.node;
const nE = Ve(Lx), $x = {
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
$x.node;
const rE = Ve($x), Fx = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
Fx.node;
const mh = Ve(Fx), Hx = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
Hx.node;
const oE = Ve(Hx), Vx = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
Vx.node;
const iE = Ve(Vx), Bx = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
Bx.node;
const Cp = Ve(Bx), Wx = {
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
Wx.node;
const sE = Ve(Wx), Ux = {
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
Ux.node;
const aE = Ve(Ux), Yx = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
Yx.node;
const Ep = Ve(Yx), Gx = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
Gx.node;
const lE = Ve(Gx), Xx = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
Xx.node;
const cE = Ve(Xx), Kx = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
Kx.node;
const cy = Ve(Kx), qx = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
qx.node;
const Qx = Ve(qx), Zx = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Zx.node;
const ts = Ve(Zx);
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
var uE = { value: () => {
} };
function ru() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new Pc(r);
}
function Pc(e) {
  this._ = e;
}
function dE(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Pc.prototype = ru.prototype = {
  constructor: Pc,
  on: function(e, t) {
    var r = this._, i = dE(e + "", r), s, a = -1, c = i.length;
    if (arguments.length < 2) {
      for (; ++a < c; ) if ((s = (e = i[a]).type) && (s = fE(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < c; )
      if (s = (e = i[a]).type) r[s] = uy(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = uy(r[s], e.name, null);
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
function fE(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function uy(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = uE, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Np = "http://www.w3.org/1999/xhtml", dy = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Np,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function ou(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), dy.hasOwnProperty(t) ? { space: dy[t], local: e } : e;
}
function pE(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Np && t.documentElement.namespaceURI === Np ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function hE(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Jx(e) {
  var t = ou(e);
  return (t.local ? hE : pE)(t);
}
function mE() {
}
function gh(e) {
  return e == null ? mE : function() {
    return this.querySelector(e);
  };
}
function gE(e) {
  typeof e != "function" && (e = gh(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = new Array(c), p, f, m = 0; m < c; ++m)
      (p = a[m]) && (f = e.call(p, p.__data__, m, a)) && ("__data__" in p && (f.__data__ = p.__data__), u[m] = f);
  return new sn(i, this._parents);
}
function vE(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function yE() {
  return [];
}
function ew(e) {
  return e == null ? yE : function() {
    return this.querySelectorAll(e);
  };
}
function xE(e) {
  return function() {
    return vE(e.apply(this, arguments));
  };
}
function wE(e) {
  typeof e == "function" ? e = xE(e) : e = ew(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var c = t[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && (i.push(e.call(p, p.__data__, f, c)), s.push(p));
  return new sn(i, s);
}
function tw(e) {
  return function() {
    return this.matches(e);
  };
}
function nw(e) {
  return function(t) {
    return t.matches(e);
  };
}
var bE = Array.prototype.find;
function kE(e) {
  return function() {
    return bE.call(this.children, e);
  };
}
function SE() {
  return this.firstElementChild;
}
function _E(e) {
  return this.select(e == null ? SE : kE(typeof e == "function" ? e : nw(e)));
}
var CE = Array.prototype.filter;
function EE() {
  return Array.from(this.children);
}
function NE(e) {
  return function() {
    return CE.call(this.children, e);
  };
}
function PE(e) {
  return this.selectAll(e == null ? EE : NE(typeof e == "function" ? e : nw(e)));
}
function ME(e) {
  typeof e != "function" && (e = tw(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new sn(i, this._parents);
}
function rw(e) {
  return new Array(e.length);
}
function RE() {
  return new sn(this._enter || this._groups.map(rw), this._parents);
}
function Lc(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
Lc.prototype = {
  constructor: Lc,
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
function IE(e) {
  return function() {
    return e;
  };
}
function TE(e, t, r, i, s, a) {
  for (var c = 0, u, p = t.length, f = a.length; c < f; ++c)
    (u = t[c]) ? (u.__data__ = a[c], i[c] = u) : r[c] = new Lc(e, a[c]);
  for (; c < p; ++c)
    (u = t[c]) && (s[c] = u);
}
function jE(e, t, r, i, s, a, c) {
  var u, p, f = /* @__PURE__ */ new Map(), m = t.length, h = a.length, g = new Array(m), w;
  for (u = 0; u < m; ++u)
    (p = t[u]) && (g[u] = w = c.call(p, p.__data__, u, t) + "", f.has(w) ? s[u] = p : f.set(w, p));
  for (u = 0; u < h; ++u)
    w = c.call(e, a[u], u, a) + "", (p = f.get(w)) ? (i[u] = p, p.__data__ = a[u], f.delete(w)) : r[u] = new Lc(e, a[u]);
  for (u = 0; u < m; ++u)
    (p = t[u]) && f.get(g[u]) === p && (s[u] = p);
}
function AE(e) {
  return e.__data__;
}
function DE(e, t) {
  if (!arguments.length) return Array.from(this, AE);
  var r = t ? jE : TE, i = this._parents, s = this._groups;
  typeof e != "function" && (e = IE(e));
  for (var a = s.length, c = new Array(a), u = new Array(a), p = new Array(a), f = 0; f < a; ++f) {
    var m = i[f], h = s[f], g = h.length, w = OE(e.call(m, m && m.__data__, f, i)), k = w.length, _ = u[f] = new Array(k), S = c[f] = new Array(k), C = p[f] = new Array(g);
    r(m, h, _, S, C, w, t);
    for (var P = 0, E = 0, N, D; P < k; ++P)
      if (N = _[P]) {
        for (P >= E && (E = P + 1); !(D = S[E]) && ++E < k; ) ;
        N._next = D || null;
      }
  }
  return c = new sn(c, i), c._enter = u, c._exit = p, c;
}
function OE(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function zE() {
  return new sn(this._exit || this._groups.map(rw), this._parents);
}
function LE(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function $E(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, c = Math.min(s, a), u = new Array(s), p = 0; p < c; ++p)
    for (var f = r[p], m = i[p], h = f.length, g = u[p] = new Array(h), w, k = 0; k < h; ++k)
      (w = f[k] || m[k]) && (g[k] = w);
  for (; p < s; ++p)
    u[p] = r[p];
  return new sn(u, this._parents);
}
function FE() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], c; --s >= 0; )
      (c = i[s]) && (a && c.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(c, a), a = c);
  return this;
}
function HE(e) {
  e || (e = VE);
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
function VE(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function BE() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function WE() {
  return Array.from(this);
}
function UE() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var c = i[s];
      if (c) return c;
    }
  return null;
}
function YE() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function GE() {
  return !this.node();
}
function XE(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, c = s.length, u; a < c; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function KE(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function qE(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function QE(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function ZE(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function JE(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function e2(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function t2(e, t) {
  var r = ou(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? qE : KE : typeof t == "function" ? r.local ? e2 : JE : r.local ? ZE : QE)(r, t));
}
function ow(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function n2(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function r2(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function o2(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function i2(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? n2 : typeof t == "function" ? o2 : r2)(e, t, r ?? "")) : Ui(this.node(), e);
}
function Ui(e, t) {
  return e.style.getPropertyValue(t) || ow(e).getComputedStyle(e, null).getPropertyValue(t);
}
function s2(e) {
  return function() {
    delete this[e];
  };
}
function a2(e, t) {
  return function() {
    this[e] = t;
  };
}
function l2(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function c2(e, t) {
  return arguments.length > 1 ? this.each((t == null ? s2 : typeof t == "function" ? l2 : a2)(e, t)) : this.node()[e];
}
function iw(e) {
  return e.trim().split(/^|\s+/);
}
function vh(e) {
  return e.classList || new sw(e);
}
function sw(e) {
  this._node = e, this._names = iw(e.getAttribute("class") || "");
}
sw.prototype = {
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
function aw(e, t) {
  for (var r = vh(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function lw(e, t) {
  for (var r = vh(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function u2(e) {
  return function() {
    aw(this, e);
  };
}
function d2(e) {
  return function() {
    lw(this, e);
  };
}
function f2(e, t) {
  return function() {
    (t.apply(this, arguments) ? aw : lw)(this, e);
  };
}
function p2(e, t) {
  var r = iw(e + "");
  if (arguments.length < 2) {
    for (var i = vh(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? f2 : t ? u2 : d2)(r, t));
}
function h2() {
  this.textContent = "";
}
function m2(e) {
  return function() {
    this.textContent = e;
  };
}
function g2(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function v2(e) {
  return arguments.length ? this.each(e == null ? h2 : (typeof e == "function" ? g2 : m2)(e)) : this.node().textContent;
}
function y2() {
  this.innerHTML = "";
}
function x2(e) {
  return function() {
    this.innerHTML = e;
  };
}
function w2(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function b2(e) {
  return arguments.length ? this.each(e == null ? y2 : (typeof e == "function" ? w2 : x2)(e)) : this.node().innerHTML;
}
function k2() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function S2() {
  return this.each(k2);
}
function _2() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function C2() {
  return this.each(_2);
}
function E2(e) {
  var t = typeof e == "function" ? e : Jx(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function N2() {
  return null;
}
function P2(e, t) {
  var r = typeof e == "function" ? e : Jx(e), i = t == null ? N2 : typeof t == "function" ? t : gh(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function M2() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function R2() {
  return this.each(M2);
}
function I2() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function T2() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function j2(e) {
  return this.select(e ? T2 : I2);
}
function A2(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function D2(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function O2(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function z2(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function L2(e, t, r) {
  return function() {
    var i = this.__on, s, a = D2(t);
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
function $2(e, t, r) {
  var i = O2(e + ""), s, a = i.length, c;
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
  for (u = t ? L2 : z2, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function cw(e, t, r) {
  var i = ow(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function F2(e, t) {
  return function() {
    return cw(this, e, t);
  };
}
function H2(e, t) {
  return function() {
    return cw(this, e, t.apply(this, arguments));
  };
}
function V2(e, t) {
  return this.each((typeof t == "function" ? H2 : F2)(e, t));
}
function* B2() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, c; s < a; ++s)
      (c = i[s]) && (yield c);
}
var uw = [null];
function sn(e, t) {
  this._groups = e, this._parents = t;
}
function Na() {
  return new sn([[document.documentElement]], uw);
}
function W2() {
  return this;
}
sn.prototype = Na.prototype = {
  constructor: sn,
  select: gE,
  selectAll: wE,
  selectChild: _E,
  selectChildren: PE,
  filter: ME,
  data: DE,
  enter: RE,
  exit: zE,
  join: LE,
  merge: $E,
  selection: W2,
  order: FE,
  sort: HE,
  call: BE,
  nodes: WE,
  node: UE,
  size: YE,
  empty: GE,
  each: XE,
  attr: t2,
  style: i2,
  property: c2,
  classed: p2,
  text: v2,
  html: b2,
  raise: S2,
  lower: C2,
  append: E2,
  insert: P2,
  remove: R2,
  clone: j2,
  datum: A2,
  on: $2,
  dispatch: V2,
  [Symbol.iterator]: B2
};
function on(e) {
  return typeof e == "string" ? new sn([[document.querySelector(e)]], [document.documentElement]) : new sn([[e]], uw);
}
var U2 = 0;
function fy() {
  this._ = "@" + (++U2).toString(36);
}
fy.prototype = {
  constructor: fy,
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
function Y2(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function En(e, t) {
  if (e = Y2(e), t === void 0 && (t = e.currentTarget), t) {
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
const G2 = { passive: !1 }, ca = { capture: !0, passive: !1 };
function Ff(e) {
  e.stopImmediatePropagation();
}
function $i(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function dw(e) {
  var t = e.document.documentElement, r = on(e).on("dragstart.drag", $i, ca);
  "onselectstart" in t ? r.on("selectstart.drag", $i, ca) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function fw(e, t) {
  var r = e.document.documentElement, i = on(e).on("dragstart.drag", null);
  t && (i.on("click.drag", $i, ca), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var ac = (e) => () => e;
function Pp(e, {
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
Pp.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function X2(e) {
  return !e.ctrlKey && !e.button;
}
function K2() {
  return this.parentNode;
}
function q2(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function Q2() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function pw() {
  var e = X2, t = K2, r = q2, i = Q2, s = {}, a = ru("start", "drag", "end"), c = 0, u, p, f, m, h = 0;
  function g(N) {
    N.on("mousedown.drag", w).filter(i).on("touchstart.drag", S).on("touchmove.drag", C, G2).on("touchend.drag touchcancel.drag", P).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function w(N, D) {
    if (!(m || !e.call(this, N, D))) {
      var R = E(this, t.call(this, N, D), N, D, "mouse");
      R && (on(N.view).on("mousemove.drag", k, ca).on("mouseup.drag", _, ca), dw(N.view), Ff(N), f = !1, u = N.clientX, p = N.clientY, R("start", N));
    }
  }
  function k(N) {
    if ($i(N), !f) {
      var D = N.clientX - u, R = N.clientY - p;
      f = D * D + R * R > h;
    }
    s.mouse("drag", N);
  }
  function _(N) {
    on(N.view).on("mousemove.drag mouseup.drag", null), fw(N.view, f), $i(N), s.mouse("end", N);
  }
  function S(N, D) {
    if (e.call(this, N, D)) {
      var R = N.changedTouches, j = t.call(this, N, D), z = R.length, B, Z;
      for (B = 0; B < z; ++B)
        (Z = E(this, j, N, D, R[B].identifier, R[B])) && (Ff(N), Z("start", N, R[B]));
    }
  }
  function C(N) {
    var D = N.changedTouches, R = D.length, j, z;
    for (j = 0; j < R; ++j)
      (z = s[D[j].identifier]) && ($i(N), z("drag", N, D[j]));
  }
  function P(N) {
    var D = N.changedTouches, R = D.length, j, z;
    for (m && clearTimeout(m), m = setTimeout(function() {
      m = null;
    }, 500), j = 0; j < R; ++j)
      (z = s[D[j].identifier]) && (Ff(N), z("end", N, D[j]));
  }
  function E(N, D, R, j, z, B) {
    var Z = a.copy(), X = En(B || R, D), U, Y, I;
    if ((I = r.call(N, new Pp("beforestart", {
      sourceEvent: R,
      target: g,
      identifier: z,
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
            s[z] = W, A = c++;
            break;
          case "end":
            delete s[z], --c;
          // falls through
          case "drag":
            X = En($ || H, D), A = c;
            break;
        }
        Z.call(
          L,
          N,
          new Pp(L, {
            sourceEvent: H,
            subject: I,
            target: g,
            identifier: z,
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
    return arguments.length ? (e = typeof N == "function" ? N : ac(!!N), g) : e;
  }, g.container = function(N) {
    return arguments.length ? (t = typeof N == "function" ? N : ac(N), g) : t;
  }, g.subject = function(N) {
    return arguments.length ? (r = typeof N == "function" ? N : ac(N), g) : r;
  }, g.touchable = function(N) {
    return arguments.length ? (i = typeof N == "function" ? N : ac(!!N), g) : i;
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
var Oo = 0.7, Yi = 1 / Oo, Fi = "\\s*([+-]?\\d+)\\s*", ua = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Un = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Z2 = /^#([0-9a-f]{3,8})$/, J2 = new RegExp(`^rgb\\(${Fi},${Fi},${Fi}\\)$`), eN = new RegExp(`^rgb\\(${Un},${Un},${Un}\\)$`), tN = new RegExp(`^rgba\\(${Fi},${Fi},${Fi},${ua}\\)$`), nN = new RegExp(`^rgba\\(${Un},${Un},${Un},${ua}\\)$`), rN = new RegExp(`^hsl\\(${ua},${Un},${Un}\\)$`), oN = new RegExp(`^hsla\\(${ua},${Un},${Un},${ua}\\)$`), py = {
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
ns(ro, zo, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: hy,
  // Deprecated! Use color.formatHex.
  formatHex: hy,
  formatHex8: iN,
  formatHsl: sN,
  formatRgb: my,
  toString: my
});
function hy() {
  return this.rgb().formatHex();
}
function iN() {
  return this.rgb().formatHex8();
}
function sN() {
  return hw(this).formatHsl();
}
function my() {
  return this.rgb().formatRgb();
}
function zo(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = Z2.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? gy(t) : r === 3 ? new Nt(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? lc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? lc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = J2.exec(e)) ? new Nt(t[1], t[2], t[3], 1) : (t = eN.exec(e)) ? new Nt(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = tN.exec(e)) ? lc(t[1], t[2], t[3], t[4]) : (t = nN.exec(e)) ? lc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = rN.exec(e)) ? xy(t[1], t[2] / 100, t[3] / 100, 1) : (t = oN.exec(e)) ? xy(t[1], t[2] / 100, t[3] / 100, t[4]) : py.hasOwnProperty(e) ? gy(py[e]) : e === "transparent" ? new Nt(NaN, NaN, NaN, 0) : null;
}
function gy(e) {
  return new Nt(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function lc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new Nt(e, t, r, i);
}
function yh(e) {
  return e instanceof ro || (e = zo(e)), e ? (e = e.rgb(), new Nt(e.r, e.g, e.b, e.opacity)) : new Nt();
}
function Mp(e, t, r, i) {
  return arguments.length === 1 ? yh(e) : new Nt(e, t, r, i ?? 1);
}
function Nt(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
ns(Nt, Mp, Pa(ro, {
  brighter(e) {
    return e = e == null ? Yi : Math.pow(Yi, e), new Nt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Oo : Math.pow(Oo, e), new Nt(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Nt(jo(this.r), jo(this.g), jo(this.b), $c(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: vy,
  // Deprecated! Use color.formatHex.
  formatHex: vy,
  formatHex8: aN,
  formatRgb: yy,
  toString: yy
}));
function vy() {
  return `#${To(this.r)}${To(this.g)}${To(this.b)}`;
}
function aN() {
  return `#${To(this.r)}${To(this.g)}${To(this.b)}${To((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function yy() {
  const e = $c(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${jo(this.r)}, ${jo(this.g)}, ${jo(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function $c(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function jo(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function To(e) {
  return e = jo(e), (e < 16 ? "0" : "") + e.toString(16);
}
function xy(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Nn(e, t, r, i);
}
function hw(e) {
  if (e instanceof Nn) return new Nn(e.h, e.s, e.l, e.opacity);
  if (e instanceof ro || (e = zo(e)), !e) return new Nn();
  if (e instanceof Nn) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), c = NaN, u = a - s, p = (a + s) / 2;
  return u ? (t === a ? c = (r - i) / u + (r < i) * 6 : r === a ? c = (i - t) / u + 2 : c = (t - r) / u + 4, u /= p < 0.5 ? a + s : 2 - a - s, c *= 60) : u = p > 0 && p < 1 ? 0 : c, new Nn(c, u, p, e.opacity);
}
function lN(e, t, r, i) {
  return arguments.length === 1 ? hw(e) : new Nn(e, t, r, i ?? 1);
}
function Nn(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
ns(Nn, lN, Pa(ro, {
  brighter(e) {
    return e = e == null ? Yi : Math.pow(Yi, e), new Nn(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Oo : Math.pow(Oo, e), new Nn(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new Nt(
      Hf(e >= 240 ? e - 240 : e + 120, s, i),
      Hf(e, s, i),
      Hf(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new Nn(wy(this.h), cc(this.s), cc(this.l), $c(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = $c(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${wy(this.h)}, ${cc(this.s) * 100}%, ${cc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function wy(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function cc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Hf(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const mw = Math.PI / 180, gw = 180 / Math.PI, Fc = 18, vw = 0.96422, yw = 1, xw = 0.82521, ww = 4 / 29, Hi = 6 / 29, bw = 3 * Hi * Hi, cN = Hi * Hi * Hi;
function kw(e) {
  if (e instanceof Yn) return new Yn(e.l, e.a, e.b, e.opacity);
  if (e instanceof dr) return Sw(e);
  e instanceof Nt || (e = yh(e));
  var t = Uf(e.r), r = Uf(e.g), i = Uf(e.b), s = Vf((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / yw), a, c;
  return t === r && r === i ? a = c = s : (a = Vf((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / vw), c = Vf((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / xw)), new Yn(116 * s - 16, 500 * (a - s), 200 * (s - c), e.opacity);
}
function uN(e, t, r, i) {
  return arguments.length === 1 ? kw(e) : new Yn(e, t, r, i ?? 1);
}
function Yn(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
ns(Yn, uN, Pa(ro, {
  brighter(e) {
    return new Yn(this.l + Fc * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new Yn(this.l - Fc * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = vw * Bf(t), e = yw * Bf(e), r = xw * Bf(r), new Nt(
      Wf(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      Wf(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      Wf(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function Vf(e) {
  return e > cN ? Math.pow(e, 1 / 3) : e / bw + ww;
}
function Bf(e) {
  return e > Hi ? e * e * e : bw * (e - ww);
}
function Wf(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function Uf(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function dN(e) {
  if (e instanceof dr) return new dr(e.h, e.c, e.l, e.opacity);
  if (e instanceof Yn || (e = kw(e)), e.a === 0 && e.b === 0) return new dr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * gw;
  return new dr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function fN(e, t, r, i) {
  return arguments.length === 1 ? dN(e) : new dr(e, t, r, i ?? 1);
}
function dr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function Sw(e) {
  if (isNaN(e.h)) return new Yn(e.l, 0, 0, e.opacity);
  var t = e.h * mw;
  return new Yn(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
ns(dr, fN, Pa(ro, {
  brighter(e) {
    return new dr(this.h, this.c, this.l + Fc * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new dr(this.h, this.c, this.l - Fc * (e ?? 1), this.opacity);
  },
  rgb() {
    return Sw(this).rgb();
  }
}));
var _w = -0.14861, xh = 1.78277, wh = -0.29227, iu = -0.90649, da = 1.97294, by = da * iu, ky = da * xh, Sy = xh * wh - iu * _w;
function pN(e) {
  if (e instanceof Ao) return new Ao(e.h, e.s, e.l, e.opacity);
  e instanceof Nt || (e = yh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Sy * i + by * t - ky * r) / (Sy + by - ky), a = i - s, c = (da * (r - s) - wh * a) / iu, u = Math.sqrt(c * c + a * a) / (da * s * (1 - s)), p = u ? Math.atan2(c, a) * gw - 120 : NaN;
  return new Ao(p < 0 ? p + 360 : p, u, s, e.opacity);
}
function Rp(e, t, r, i) {
  return arguments.length === 1 ? pN(e) : new Ao(e, t, r, i ?? 1);
}
function Ao(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
ns(Ao, Rp, Pa(ro, {
  brighter(e) {
    return e = e == null ? Yi : Math.pow(Yi, e), new Ao(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? Oo : Math.pow(Oo, e), new Ao(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * mw, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new Nt(
      255 * (t + r * (_w * i + xh * s)),
      255 * (t + r * (wh * i + iu * s)),
      255 * (t + r * (da * i)),
      this.opacity
    );
  }
}));
var su = (e) => () => e;
function Cw(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function hN(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function mN(e, t) {
  var r = t - e;
  return r ? Cw(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : su(isNaN(e) ? t : e);
}
function gN(e) {
  return (e = +e) == 1 ? Vi : function(t, r) {
    return r - t ? hN(t, r, e) : su(isNaN(t) ? r : t);
  };
}
function Vi(e, t) {
  var r = t - e;
  return r ? Cw(e, r) : su(isNaN(e) ? t : e);
}
var Hc = (function e(t) {
  var r = gN(t);
  function i(s, a) {
    var c = r((s = Mp(s)).r, (a = Mp(a)).r), u = r(s.g, a.g), p = r(s.b, a.b), f = Vi(s.opacity, a.opacity);
    return function(m) {
      return s.r = c(m), s.g = u(m), s.b = p(m), s.opacity = f(m), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function vN(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function yN(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function xN(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), c;
  for (c = 0; c < i; ++c) s[c] = sa(e[c], t[c]);
  for (; c < r; ++c) a[c] = t[c];
  return function(u) {
    for (c = 0; c < i; ++c) a[c] = s[c](u);
    return a;
  };
}
function wN(e, t) {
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
function bN(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = sa(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Ip = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Yf = new RegExp(Ip.source, "g");
function kN(e) {
  return function() {
    return e;
  };
}
function SN(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Ew(e, t) {
  var r = Ip.lastIndex = Yf.lastIndex = 0, i, s, a, c = -1, u = [], p = [];
  for (e = e + "", t = t + ""; (i = Ip.exec(e)) && (s = Yf.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[c] ? u[c] += a : u[++c] = a), (i = i[0]) === (s = s[0]) ? u[c] ? u[c] += s : u[++c] = s : (u[++c] = null, p.push({ i: c, x: Vn(i, s) })), r = Yf.lastIndex;
  return r < t.length && (a = t.slice(r), u[c] ? u[c] += a : u[++c] = a), u.length < 2 ? p[0] ? SN(p[0].x) : kN(t) : (t = p.length, function(f) {
    for (var m = 0, h; m < t; ++m) u[(h = p[m]).i] = h.x(f);
    return u.join("");
  });
}
function sa(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? su(t) : (r === "number" ? Vn : r === "string" ? (i = zo(t)) ? (t = i, Hc) : Ew : t instanceof zo ? Hc : t instanceof Date ? wN : yN(t) ? vN : Array.isArray(t) ? xN : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? bN : Vn)(e, t);
}
var _y = 180 / Math.PI, Tp = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Nw(e, t, r, i, s, a) {
  var c, u, p;
  return (c = Math.sqrt(e * e + t * t)) && (e /= c, t /= c), (p = e * r + t * i) && (r -= e * p, i -= t * p), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, p /= u), e * i < t * r && (e = -e, t = -t, p = -p, c = -c), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * _y,
    skewX: Math.atan(p) * _y,
    scaleX: c,
    scaleY: u
  };
}
var uc;
function _N(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Tp : Nw(t.a, t.b, t.c, t.d, t.e, t.f);
}
function CN(e) {
  return e == null || (uc || (uc = document.createElementNS("http://www.w3.org/2000/svg", "g")), uc.setAttribute("transform", e), !(e = uc.transform.baseVal.consolidate())) ? Tp : (e = e.matrix, Nw(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Pw(e, t, r, i) {
  function s(f) {
    return f.length ? f.pop() + " " : "";
  }
  function a(f, m, h, g, w, k) {
    if (f !== h || m !== g) {
      var _ = w.push("translate(", null, t, null, r);
      k.push({ i: _ - 4, x: Vn(f, h) }, { i: _ - 2, x: Vn(m, g) });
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
      var _ = w.push(s(w) + "scale(", null, ",", null, ")");
      k.push({ i: _ - 4, x: Vn(f, h) }, { i: _ - 2, x: Vn(m, g) });
    } else (h !== 1 || g !== 1) && w.push(s(w) + "scale(" + h + "," + g + ")");
  }
  return function(f, m) {
    var h = [], g = [];
    return f = e(f), m = e(m), a(f.translateX, f.translateY, m.translateX, m.translateY, h, g), c(f.rotate, m.rotate, h, g), u(f.skewX, m.skewX, h, g), p(f.scaleX, f.scaleY, m.scaleX, m.scaleY, h, g), f = m = null, function(w) {
      for (var k = -1, _ = g.length, S; ++k < _; ) h[(S = g[k]).i] = S.x(w);
      return h.join("");
    };
  };
}
var EN = Pw(_N, "px, ", "px)", "deg)"), NN = Pw(CN, ", ", ")", ")"), PN = 1e-12;
function Cy(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function MN(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function RN(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Mc = (function e(t, r, i) {
  function s(a, c) {
    var u = a[0], p = a[1], f = a[2], m = c[0], h = c[1], g = c[2], w = m - u, k = h - p, _ = w * w + k * k, S, C;
    if (_ < PN)
      C = Math.log(g / f) / t, S = function(j) {
        return [
          u + j * w,
          p + j * k,
          f * Math.exp(t * j * C)
        ];
      };
    else {
      var P = Math.sqrt(_), E = (g * g - f * f + i * _) / (2 * f * r * P), N = (g * g - f * f - i * _) / (2 * g * r * P), D = Math.log(Math.sqrt(E * E + 1) - E), R = Math.log(Math.sqrt(N * N + 1) - N);
      C = (R - D) / t, S = function(j) {
        var z = j * C, B = Cy(D), Z = f / (r * P) * (B * RN(t * z + D) - MN(D));
        return [
          u + Z * w,
          p + Z * k,
          f * B / Cy(t * z + D)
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
function Mw(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var c = e((s = Rp(s)).h, (a = Rp(a)).h), u = Vi(s.s, a.s), p = Vi(s.l, a.l), f = Vi(s.opacity, a.opacity);
      return function(m) {
        return s.h = c(m), s.s = u(m), s.l = p(Math.pow(m, r)), s.opacity = f(m), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
Mw(mN);
Mw(Vi);
var Gi = 0, ra = 0, Js = 0, Rw = 1e3, Vc, oa, Bc = 0, Lo = 0, au = 0, fa = typeof performance == "object" && performance.now ? performance : Date, Iw = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function bh() {
  return Lo || (Iw(IN), Lo = fa.now() + au);
}
function IN() {
  Lo = 0;
}
function Wc() {
  this._call = this._time = this._next = null;
}
Wc.prototype = Tw.prototype = {
  constructor: Wc,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? bh() : +r) + (t == null ? 0 : +t), !this._next && oa !== this && (oa ? oa._next = this : Vc = this, oa = this), this._call = e, this._time = r, jp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, jp());
  }
};
function Tw(e, t, r) {
  var i = new Wc();
  return i.restart(e, t, r), i;
}
function TN() {
  bh(), ++Gi;
  for (var e = Vc, t; e; )
    (t = Lo - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --Gi;
}
function Ey() {
  Lo = (Bc = fa.now()) + au, Gi = ra = 0;
  try {
    TN();
  } finally {
    Gi = 0, AN(), Lo = 0;
  }
}
function jN() {
  var e = fa.now(), t = e - Bc;
  t > Rw && (au -= t, Bc = e);
}
function AN() {
  for (var e, t = Vc, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : Vc = r);
  oa = e, jp(i);
}
function jp(e) {
  if (!Gi) {
    ra && (ra = clearTimeout(ra));
    var t = e - Lo;
    t > 24 ? (e < 1 / 0 && (ra = setTimeout(Ey, Math.ceil(e - fa.now() - au) + 1)), Js && (Js = clearInterval(Js))) : (Js || (Bc = fa.now(), Js = setInterval(jN, Rw)), Gi = 1, Iw(Ey));
  }
}
function Ny(e, t, r) {
  var i = new Wc();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function DN(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var kh = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(kh);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(kh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(kh);
function Uc(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var Sh = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(Sh);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(Sh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(Sh);
var Xi = 2 * Math.PI, _h = 1, Ch = 0.3;
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Xi);
  function s(a) {
    return t * Uc(- --a) * Math.sin((i - a) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * Xi);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(_h, Ch);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Xi);
  function s(a) {
    return 1 - t * Uc(a = +a) * Math.sin((a + i) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * Xi);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(_h, Ch);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Xi);
  function s(a) {
    return ((a = a * 2 - 1) < 0 ? t * Uc(-a) * Math.sin((i - a) / r) : 2 - t * Uc(a) * Math.sin((i + a) / r)) / 2;
  }
  return s.amplitude = function(a) {
    return e(a, r * Xi);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(_h, Ch);
var ON = ru("start", "end", "cancel", "interrupt"), zN = [], jw = 0, Py = 1, Ap = 2, Rc = 3, My = 4, Dp = 5, Ic = 6;
function lu(e, t, r, i, s, a) {
  var c = e.__transition;
  if (!c) e.__transition = {};
  else if (r in c) return;
  LN(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: ON,
    tween: zN,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: jw
  });
}
function Eh(e, t) {
  var r = jn(e, t);
  if (r.state > jw) throw new Error("too late; already scheduled");
  return r;
}
function Kn(e, t) {
  var r = jn(e, t);
  if (r.state > Rc) throw new Error("too late; already running");
  return r;
}
function jn(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function LN(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = Tw(a, 0, r.time);
  function a(f) {
    r.state = Py, r.timer.restart(c, r.delay, r.time), r.delay <= f && c(f - r.delay);
  }
  function c(f) {
    var m, h, g, w;
    if (r.state !== Py) return p();
    for (m in i)
      if (w = i[m], w.name === r.name) {
        if (w.state === Rc) return Ny(c);
        w.state === My ? (w.state = Ic, w.timer.stop(), w.on.call("interrupt", e, e.__data__, w.index, w.group), delete i[m]) : +m < t && (w.state = Ic, w.timer.stop(), w.on.call("cancel", e, e.__data__, w.index, w.group), delete i[m]);
      }
    if (Ny(function() {
      r.state === Rc && (r.state = My, r.timer.restart(u, r.delay, r.time), u(f));
    }), r.state = Ap, r.on.call("start", e, e.__data__, r.index, r.group), r.state === Ap) {
      for (r.state = Rc, s = new Array(g = r.tween.length), m = 0, h = -1; m < g; ++m)
        (w = r.tween[m].value.call(e, e.__data__, r.index, r.group)) && (s[++h] = w);
      s.length = h + 1;
    }
  }
  function u(f) {
    for (var m = f < r.duration ? r.ease.call(null, f / r.duration) : (r.timer.restart(p), r.state = Dp, 1), h = -1, g = s.length; ++h < g; )
      s[h].call(e, m);
    r.state === Dp && (r.on.call("end", e, e.__data__, r.index, r.group), p());
  }
  function p() {
    r.state = Ic, r.timer.stop(), delete i[t];
    for (var f in i) return;
    delete e.__transition;
  }
}
function Tc(e, t) {
  var r = e.__transition, i, s, a = !0, c;
  if (r) {
    t = t == null ? null : t + "";
    for (c in r) {
      if ((i = r[c]).name !== t) {
        a = !1;
        continue;
      }
      s = i.state > Ap && i.state < Dp, i.state = Ic, i.timer.stop(), i.on.call(s ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[c];
    }
    a && delete e.__transition;
  }
}
function $N(e) {
  return this.each(function() {
    Tc(this, e);
  });
}
function FN(e, t) {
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
function HN(e, t, r) {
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
function VN(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = jn(this.node(), r).tween, s = 0, a = i.length, c; s < a; ++s)
      if ((c = i[s]).name === e)
        return c.value;
    return null;
  }
  return this.each((t == null ? FN : HN)(r, e, t));
}
function Nh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = Kn(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return jn(s, i).value[t];
  };
}
function Aw(e, t) {
  var r;
  return (typeof t == "number" ? Vn : t instanceof zo ? Hc : (r = zo(t)) ? (t = r, Hc) : Ew)(e, t);
}
function BN(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function WN(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function UN(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttribute(e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function YN(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = this.getAttributeNS(e.space, e.local);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function GN(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttribute(e) : (c = this.getAttribute(e), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function XN(e, t, r) {
  var i, s, a;
  return function() {
    var c, u = r(this), p;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (c = this.getAttributeNS(e.space, e.local), p = u + "", c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u)));
  };
}
function KN(e, t) {
  var r = ou(e), i = r === "transform" ? NN : Aw;
  return this.attrTween(e, typeof t == "function" ? (r.local ? XN : GN)(r, i, Nh(this, "attr." + e, t)) : t == null ? (r.local ? WN : BN)(r) : (r.local ? YN : UN)(r, i, t));
}
function qN(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function QN(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function ZN(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && QN(e, a)), r;
  }
  return s._value = t, s;
}
function JN(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && qN(e, a)), r;
  }
  return s._value = t, s;
}
function eP(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = ou(e);
  return this.tween(r, (i.local ? ZN : JN)(i, t));
}
function tP(e, t) {
  return function() {
    Eh(this, e).delay = +t.apply(this, arguments);
  };
}
function nP(e, t) {
  return t = +t, function() {
    Eh(this, e).delay = t;
  };
}
function rP(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? tP : nP)(t, e)) : jn(this.node(), t).delay;
}
function oP(e, t) {
  return function() {
    Kn(this, e).duration = +t.apply(this, arguments);
  };
}
function iP(e, t) {
  return t = +t, function() {
    Kn(this, e).duration = t;
  };
}
function sP(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? oP : iP)(t, e)) : jn(this.node(), t).duration;
}
function aP(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    Kn(this, e).ease = t;
  };
}
function lP(e) {
  var t = this._id;
  return arguments.length ? this.each(aP(t, e)) : jn(this.node(), t).ease;
}
function cP(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    Kn(this, e).ease = r;
  };
}
function uP(e) {
  if (typeof e != "function") throw new Error();
  return this.each(cP(this._id, e));
}
function dP(e) {
  typeof e != "function" && (e = tw(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], c = a.length, u = i[s] = [], p, f = 0; f < c; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new vr(i, this._parents, this._name, this._id);
}
function fP(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), c = new Array(i), u = 0; u < a; ++u)
    for (var p = t[u], f = r[u], m = p.length, h = c[u] = new Array(m), g, w = 0; w < m; ++w)
      (g = p[w] || f[w]) && (h[w] = g);
  for (; u < i; ++u)
    c[u] = t[u];
  return new vr(c, this._parents, this._name, this._id);
}
function pP(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function hP(e, t, r) {
  var i, s, a = pP(t) ? Eh : Kn;
  return function() {
    var c = a(this, e), u = c.on;
    u !== i && (s = (i = u).copy()).on(t, r), c.on = s;
  };
}
function mP(e, t) {
  var r = this._id;
  return arguments.length < 2 ? jn(this.node(), r).on.on(e) : this.each(hP(r, e, t));
}
function gP(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function vP() {
  return this.on("end.remove", gP(this._id));
}
function yP(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = gh(e));
  for (var i = this._groups, s = i.length, a = new Array(s), c = 0; c < s; ++c)
    for (var u = i[c], p = u.length, f = a[c] = new Array(p), m, h, g = 0; g < p; ++g)
      (m = u[g]) && (h = e.call(m, m.__data__, g, u)) && ("__data__" in m && (h.__data__ = m.__data__), f[g] = h, lu(f[g], t, r, g, f, jn(m, r)));
  return new vr(a, this._parents, t, r);
}
function xP(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = ew(e));
  for (var i = this._groups, s = i.length, a = [], c = [], u = 0; u < s; ++u)
    for (var p = i[u], f = p.length, m, h = 0; h < f; ++h)
      if (m = p[h]) {
        for (var g = e.call(m, m.__data__, h, p), w, k = jn(m, r), _ = 0, S = g.length; _ < S; ++_)
          (w = g[_]) && lu(w, t, r, _, g, k);
        a.push(g), c.push(m);
      }
  return new vr(a, c, t, r);
}
var wP = Na.prototype.constructor;
function bP() {
  return new wP(this._groups, this._parents);
}
function kP(e, t) {
  var r, i, s;
  return function() {
    var a = Ui(this, e), c = (this.style.removeProperty(e), Ui(this, e));
    return a === c ? null : a === r && c === i ? s : s = t(r = a, i = c);
  };
}
function Dw(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function SP(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var c = Ui(this, e);
    return c === s ? null : c === i ? a : a = t(i = c, r);
  };
}
function _P(e, t, r) {
  var i, s, a;
  return function() {
    var c = Ui(this, e), u = r(this), p = u + "";
    return u == null && (p = u = (this.style.removeProperty(e), Ui(this, e))), c === p ? null : c === i && p === s ? a : (s = p, a = t(i = c, u));
  };
}
function CP(e, t) {
  var r, i, s, a = "style." + t, c = "end." + a, u;
  return function() {
    var p = Kn(this, e), f = p.on, m = p.value[a] == null ? u || (u = Dw(t)) : void 0;
    (f !== r || s !== m) && (i = (r = f).copy()).on(c, s = m), p.on = i;
  };
}
function EP(e, t, r) {
  var i = (e += "") == "transform" ? EN : Aw;
  return t == null ? this.styleTween(e, kP(e, i)).on("end.style." + e, Dw(e)) : typeof t == "function" ? this.styleTween(e, _P(e, i, Nh(this, "style." + e, t))).each(CP(this._id, e)) : this.styleTween(e, SP(e, i, t), r).on("end.style." + e, null);
}
function NP(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function PP(e, t, r) {
  var i, s;
  function a() {
    var c = t.apply(this, arguments);
    return c !== s && (i = (s = c) && NP(e, c, r)), i;
  }
  return a._value = t, a;
}
function MP(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, PP(e, t, r ?? ""));
}
function RP(e) {
  return function() {
    this.textContent = e;
  };
}
function IP(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function TP(e) {
  return this.tween("text", typeof e == "function" ? IP(Nh(this, "text", e)) : RP(e == null ? "" : e + ""));
}
function jP(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function AP(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && jP(s)), t;
  }
  return i._value = e, i;
}
function DP(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, AP(e));
}
function OP() {
  for (var e = this._name, t = this._id, r = Ow(), i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      if (p = c[f]) {
        var m = jn(p, t);
        lu(p, e, r, f, c, {
          time: m.time + m.delay + m.duration,
          delay: 0,
          duration: m.duration,
          ease: m.ease
        });
      }
  return new vr(i, this._parents, e, r);
}
function zP() {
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
var LP = 0;
function vr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function Ow() {
  return ++LP;
}
var ar = Na.prototype;
vr.prototype = {
  constructor: vr,
  select: yP,
  selectAll: xP,
  selectChild: ar.selectChild,
  selectChildren: ar.selectChildren,
  filter: dP,
  merge: fP,
  selection: bP,
  transition: OP,
  call: ar.call,
  nodes: ar.nodes,
  node: ar.node,
  size: ar.size,
  empty: ar.empty,
  each: ar.each,
  on: mP,
  attr: KN,
  attrTween: eP,
  style: EP,
  styleTween: MP,
  text: TP,
  textTween: DP,
  remove: vP,
  tween: VN,
  delay: rP,
  duration: sP,
  ease: lP,
  easeVarying: uP,
  end: zP,
  [Symbol.iterator]: ar[Symbol.iterator]
};
var $P = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: DN
};
function FP(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function HP(e) {
  var t, r;
  e instanceof vr ? (t = e._id, e = e._name) : (t = Ow(), (r = $P).time = bh(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var c = i[a], u = c.length, p, f = 0; f < u; ++f)
      (p = c[f]) && lu(p, e, t, f, c, r || FP(p, t));
  return new vr(i, this._parents, e, t);
}
Na.prototype.interrupt = $N;
Na.prototype.transition = HP;
var dc = (e) => () => e;
function VP(e, {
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
var cu = new fr(1, 0, 0);
zw.prototype = fr.prototype;
function zw(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return cu;
  return e.__zoom;
}
function Gf(e) {
  e.stopImmediatePropagation();
}
function ea(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function BP(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function WP() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function Ry() {
  return this.__zoom || cu;
}
function UP(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function YP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function GP(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], c = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    c > a ? (a + c) / 2 : Math.min(0, a) || Math.max(0, c)
  );
}
function Lw() {
  var e = BP, t = WP, r = GP, i = UP, s = YP, a = [0, 1 / 0], c = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, p = Mc, f = ru("start", "zoom", "end"), m, h, g, w = 500, k = 150, _ = 0, S = 10;
  function C(I) {
    I.property("__zoom", Ry).on("wheel.zoom", z, { passive: !1 }).on("mousedown.zoom", B).on("dblclick.zoom", Z).filter(s).on("touchstart.zoom", X).on("touchmove.zoom", U).on("touchend.zoom touchcancel.zoom", Y).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(I, W, L, H) {
    var $ = I.selection ? I.selection() : I;
    $.property("__zoom", Ry), I !== $ ? D(I, W, L, H) : $.interrupt().each(function() {
      R(this, arguments).event(H).start().zoom(null, typeof W == "function" ? W.apply(this, arguments) : W).end();
    });
  }, C.scaleBy = function(I, W, L, H) {
    C.scaleTo(I, function() {
      var $ = this.__zoom.k, F = typeof W == "function" ? W.apply(this, arguments) : W;
      return $ * F;
    }, L, H);
  }, C.scaleTo = function(I, W, L, H) {
    C.transform(I, function() {
      var $ = t.apply(this, arguments), F = this.__zoom, A = L == null ? N($) : typeof L == "function" ? L.apply(this, arguments) : L, T = F.invert(A), O = typeof W == "function" ? W.apply(this, arguments) : W;
      return r(E(P(F, O), A, T), $, c);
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
      return r(cu.translate(T[0], T[1]).scale(A.k).translate(
        typeof W == "function" ? -W.apply(this, arguments) : -W,
        typeof L == "function" ? -L.apply(this, arguments) : -L
      ), F, c);
    }, H, $);
  };
  function P(I, W) {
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
      var $ = this, F = arguments, A = R($, F).event(H), T = t.apply($, F), O = L == null ? N(T) : typeof L == "function" ? L.apply($, F) : L, ee = Math.max(T[1][0] - T[0][0], T[1][1] - T[0][1]), oe = $.__zoom, J = typeof W == "function" ? W.apply($, F) : W, Q = p(oe.invert(O).concat(ee / oe.k), J.invert(O).concat(ee / J.k));
      return function(se) {
        if (se === 1) se = J;
        else {
          var q = Q(se), re = ee / q[2];
          se = new fr(re, O[0] - q[0] * re, O[1] - q[1] * re);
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
        new VP(I, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: f
        }),
        W
      );
    }
  };
  function z(I, ...W) {
    if (!e.apply(this, arguments)) return;
    var L = R(this, W).event(I), H = this.__zoom, $ = Math.max(a[0], Math.min(a[1], H.k * Math.pow(2, i.apply(this, arguments)))), F = En(I);
    if (L.wheel)
      (L.mouse[0][0] !== F[0] || L.mouse[0][1] !== F[1]) && (L.mouse[1] = H.invert(L.mouse[0] = F)), clearTimeout(L.wheel);
    else {
      if (H.k === $) return;
      L.mouse = [F, H.invert(F)], Tc(this), L.start();
    }
    ea(I), L.wheel = setTimeout(A, k), L.zoom("mouse", r(E(P(H, $), L.mouse[0], L.mouse[1]), L.extent, c));
    function A() {
      L.wheel = null, L.end();
    }
  }
  function B(I, ...W) {
    if (g || !e.apply(this, arguments)) return;
    var L = I.currentTarget, H = R(this, W, !0).event(I), $ = on(I.view).on("mousemove.zoom", O, !0).on("mouseup.zoom", ee, !0), F = En(I, L), A = I.clientX, T = I.clientY;
    dw(I.view), Gf(I), H.mouse = [F, this.__zoom.invert(F)], Tc(this), H.start();
    function O(oe) {
      if (ea(oe), !H.moved) {
        var J = oe.clientX - A, Q = oe.clientY - T;
        H.moved = J * J + Q * Q > _;
      }
      H.event(oe).zoom("mouse", r(E(H.that.__zoom, H.mouse[0] = En(oe, L), H.mouse[1]), H.extent, c));
    }
    function ee(oe) {
      $.on("mousemove.zoom mouseup.zoom", null), fw(oe.view, H.moved), ea(oe), H.event(oe).end();
    }
  }
  function Z(I, ...W) {
    if (e.apply(this, arguments)) {
      var L = this.__zoom, H = En(I.changedTouches ? I.changedTouches[0] : I, this), $ = L.invert(H), F = L.k * (I.shiftKey ? 0.5 : 2), A = r(E(P(L, F), H, $), t.apply(this, W), c);
      ea(I), u > 0 ? on(this).transition().duration(u).call(D, A, H, I) : on(this).call(C.transform, A, H, I);
    }
  }
  function X(I, ...W) {
    if (e.apply(this, arguments)) {
      var L = I.touches, H = L.length, $ = R(this, W, I.changedTouches.length === H).event(I), F, A, T, O;
      for (Gf(I), A = 0; A < H; ++A)
        T = L[A], O = En(T, this), O = [O, this.__zoom.invert(O), T.identifier], $.touch0 ? !$.touch1 && $.touch0[2] !== O[2] && ($.touch1 = O, $.taps = 0) : ($.touch0 = O, F = !0, $.taps = 1 + !!m);
      m && (m = clearTimeout(m)), F && ($.taps < 2 && (h = O[0], m = setTimeout(function() {
        m = null;
      }, w)), Tc(this), $.start());
    }
  }
  function U(I, ...W) {
    if (this.__zooming) {
      var L = R(this, W).event(I), H = I.changedTouches, $ = H.length, F, A, T, O;
      for (ea(I), F = 0; F < $; ++F)
        A = H[F], T = En(A, this), L.touch0 && L.touch0[2] === A.identifier ? L.touch0[0] = T : L.touch1 && L.touch1[2] === A.identifier && (L.touch1[0] = T);
      if (A = L.that.__zoom, L.touch1) {
        var ee = L.touch0[0], oe = L.touch0[1], J = L.touch1[0], Q = L.touch1[1], se = (se = J[0] - ee[0]) * se + (se = J[1] - ee[1]) * se, q = (q = Q[0] - oe[0]) * q + (q = Q[1] - oe[1]) * q;
        A = P(A, Math.sqrt(se / q)), T = [(ee[0] + J[0]) / 2, (ee[1] + J[1]) / 2], O = [(oe[0] + Q[0]) / 2, (oe[1] + Q[1]) / 2];
      } else if (L.touch0) T = L.touch0[0], O = L.touch0[1];
      else return;
      L.zoom("touch", r(E(A, T, O), L.extent, c));
    }
  }
  function Y(I, ...W) {
    if (this.__zooming) {
      var L = R(this, W).event(I), H = I.changedTouches, $ = H.length, F, A;
      for (Gf(I), g && clearTimeout(g), g = setTimeout(function() {
        g = null;
      }, w), F = 0; F < $; ++F)
        A = H[F], L.touch0 && L.touch0[2] === A.identifier ? delete L.touch0 : L.touch1 && L.touch1[2] === A.identifier && delete L.touch1;
      if (L.touch1 && !L.touch0 && (L.touch0 = L.touch1, delete L.touch1), L.touch0) L.touch0[1] = this.__zoom.invert(L.touch0[0]);
      else if (L.end(), L.taps === 2 && (A = En(A, this), Math.hypot(h[0] - A[0], h[1] - A[1]) < S)) {
        var T = on(this).on("dblclick.zoom");
        T && T.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(I) {
    return arguments.length ? (i = typeof I == "function" ? I : dc(+I), C) : i;
  }, C.filter = function(I) {
    return arguments.length ? (e = typeof I == "function" ? I : dc(!!I), C) : e;
  }, C.touchable = function(I) {
    return arguments.length ? (s = typeof I == "function" ? I : dc(!!I), C) : s;
  }, C.extent = function(I) {
    return arguments.length ? (t = typeof I == "function" ? I : dc([[+I[0][0], +I[0][1]], [+I[1][0], +I[1][1]]]), C) : t;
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
    return arguments.length ? (_ = (I = +I) * I, C) : Math.sqrt(_);
  }, C.tapDistance = function(I) {
    return arguments.length ? (S = +I, C) : S;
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
}, pa = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], $w = ["Enter", " ", "Escape"], Fw = {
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
var Ki;
(function(e) {
  e.Strict = "strict", e.Loose = "loose";
})(Ki || (Ki = {}));
var Do;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(Do || (Do = {}));
var ha;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(ha || (ha = {}));
const Hw = {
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
var Yc;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(Yc || (Yc = {}));
var Pe;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(Pe || (Pe = {}));
const Iy = {
  [Pe.Left]: Pe.Right,
  [Pe.Right]: Pe.Left,
  [Pe.Top]: Pe.Bottom,
  [Pe.Bottom]: Pe.Top
}, Vw = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, XP = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Ph = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), Ma = (e, t = [0, 0]) => {
  const { width: r, height: i } = An(e), s = e.origin ?? t, a = r * s[0], c = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - c
  };
}, KP = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const c = typeof a == "string";
    let u = !t.nodeLookup && !c ? a : void 0;
    return t.nodeLookup && (u = c ? t.nodeLookup.get(a) : Ph(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, uu(s, Gc(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? du(i) : { x: 0, y: 0, width: 0, height: 0 };
}, Ra = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = uu(r, Gc(s)), i = !0);
  }), i ? du(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Mh = (e, t, [r, i, s] = [0, 0, 1], a = !1, c = !1) => {
  const u = (t.x - r) / s, p = (t.y - i) / s, f = t.width / s, m = t.height / s, h = [];
  for (const g of e.values()) {
    const { measured: w, selectable: k = !0, hidden: _ = !1 } = g;
    if (c && !k || _)
      continue;
    const S = w.width ?? g.width ?? g.initialWidth ?? 0, C = w.height ?? g.height ?? g.initialHeight ?? 0, { x: P, y: E } = g.internals.positionAbsolute, N = Yw(u, p, f, m, P, E, S, C), D = S * C, R = a && N > 0;
    (!g.internals.handleBounds || R || N >= D || g.dragging) && h.push(g);
  }
  return h;
}, qP = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function QP(e, t) {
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
async function ZP({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, c) {
  if (e.size === 0)
    return !0;
  const u = QP(e, c), p = Ra(u), f = Ih(p, t, r, (c == null ? void 0 : c.minZoom) ?? s, (c == null ? void 0 : c.maxZoom) ?? a, (c == null ? void 0 : c.padding) ?? 0.1);
  return await i.setViewport(f, {
    duration: c == null ? void 0 : c.duration,
    ease: c == null ? void 0 : c.ease,
    interpolate: c == null ? void 0 : c.interpolate
  }), !0;
}
function Bw({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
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
async function JP({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((g) => g.id)), c = [];
  for (const g of r) {
    if (g.deletable === !1)
      continue;
    const w = a.has(g.id), k = !w && g.parentId && c.find((_) => _.id === g.parentId);
    (w || k) && c.push(g);
  }
  const u = new Set(t.map((g) => g.id)), p = i.filter((g) => g.deletable !== !1), m = qP(c, p);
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
const qi = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), $o = (e = { x: 0, y: 0 }, t, r) => ({
  x: qi(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: qi(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function Ww(e, t, r) {
  const { width: i, height: s } = An(r), { x: a, y: c } = r.internals.positionAbsolute;
  return $o(e, [
    [a, c],
    [a + i, c + s]
  ], t);
}
const Ty = (e, t, r) => e < t ? qi(Math.abs(e - t), 1, t) / t : e > r ? -qi(Math.abs(e - r), 1, t) / t : 0, Rh = (e, t, r = 15, i = 40) => {
  const s = Ty(e.x, i, t.width - i) * r, a = Ty(e.y, i, t.height - i) * r;
  return [s, a];
}, uu = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), Op = ({ x: e, y: t, width: r, height: i }) => ({
  x: e,
  y: t,
  x2: e + r,
  y2: t + i
}), du = ({ x: e, y: t, x2: r, y2: i }) => ({
  x: e,
  y: t,
  width: r - e,
  height: i - t
}), ma = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Ph(e) ? e.internals.positionAbsolute : Ma(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, Gc = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Ph(e) ? e.internals.positionAbsolute : Ma(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, Uw = (e, t) => du(uu(Op(e), Op(t))), Yw = (e, t, r, i, s, a, c, u) => {
  const p = Math.max(0, Math.min(e + r, s + c) - Math.max(e, s)), f = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(p * f);
}, Xc = (e, t) => Yw(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), jy = (e) => Pn(e.width) && Pn(e.height) && Pn(e.x) && Pn(e.y), Pn = (e) => !isNaN(e) && isFinite(e), Gw = (e, t) => (r, i) => {
}, Ia = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), Ta = ({ x: e, y: t }, [r, i, s], a = !1, c = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? Ia(u, c) : u;
}, Qi = ({ x: e, y: t }, [r, i, s]) => ({
  x: e * s + r,
  y: t * s + i
});
function Pi(e, t) {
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
function eM(e, t, r) {
  if (typeof e == "string" || typeof e == "number") {
    const i = Pi(e, r), s = Pi(e, t);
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
    const i = Pi(e.top ?? e.y ?? 0, r), s = Pi(e.bottom ?? e.y ?? 0, r), a = Pi(e.left ?? e.x ?? 0, t), c = Pi(e.right ?? e.x ?? 0, t);
    return { top: i, right: c, bottom: s, left: a, x: a + c, y: i + s };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function tM(e, t, r, i, s, a) {
  const { x: c, y: u } = Qi(e, [t, r, i]), { x: p, y: f } = Qi({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), m = s - p, h = a - f;
  return {
    left: Math.floor(c),
    top: Math.floor(u),
    right: Math.floor(m),
    bottom: Math.floor(h)
  };
}
const Ih = (e, t, r, i, s, a) => {
  const c = eM(a, t, r), u = (t - c.x) / e.width, p = (r - c.y) / e.height, f = Math.min(u, p), m = qi(f, i, s), h = e.x + e.width / 2, g = e.y + e.height / 2, w = t / 2 - h * m, k = r / 2 - g * m, _ = tM(e, w, k, m, t, r), S = {
    left: Math.min(_.left - c.left, 0),
    top: Math.min(_.top - c.top, 0),
    right: Math.min(_.right - c.right, 0),
    bottom: Math.min(_.bottom - c.bottom, 0)
  };
  return {
    x: w - S.left + S.right,
    y: k - S.top + S.bottom,
    zoom: m
  };
}, ga = () => {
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
function Xw(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function Kw(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, c = i.get(r);
  if (c) {
    const u = c.origin || s;
    a.x += c.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += c.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function Ay(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function nM() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function rM(e) {
  return { ...Fw, ...e || {} };
}
function qw(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function aa(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: c } = Mn(e), u = Ta({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: c - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: p, y: f } = r ? Ia(u, t) : u;
  return {
    xSnapped: p,
    ySnapped: f,
    ...u
  };
}
const Th = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), Qw = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, oM = ["INPUT", "SELECT", "TEXTAREA"];
function Zw(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : oM.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const Jw = (e) => "clientX" in e, Mn = (e, t) => {
  var a, c;
  const r = Jw(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (c = e.touches) == null ? void 0 : c[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, Dy = (e, t, r, i, s) => {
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
      ...Th(c)
    };
  });
};
function e1({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: c, targetControlY: u }) {
  const p = e * 0.125 + s * 0.375 + c * 0.375 + r * 0.125, f = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, m = Math.abs(p - e), h = Math.abs(f - t);
  return [p, f, m, h];
}
function fc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function Oy({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case Pe.Left:
      return [t - fc(t - i, a), r];
    case Pe.Right:
      return [t + fc(i - t, a), r];
    case Pe.Top:
      return [t, r - fc(r - s, a)];
    case Pe.Bottom:
      return [t, r + fc(s - r, a)];
  }
}
function t1({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top, curvature: c = 0.25 }) {
  const [u, p] = Oy({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c
  }), [f, m] = Oy({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c
  }), [h, g, w, k] = e1({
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
function n1({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, c = Math.abs(i - t) / 2, u = i < t ? i + c : i - c;
  return [a, u, s, c];
}
function iM({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const c = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return c + u;
}
function sM({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
  const a = uu(Gc(e), Gc(t));
  a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1);
  const c = {
    x: -s[0] / s[2],
    y: -s[1] / s[2],
    width: r / s[2],
    height: i / s[2]
  };
  return Xc(c, du(a)) > 0;
}
const aM = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, lM = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), cM = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", Rn.error006()), t;
  const i = r.getEdgeId || aM;
  let s;
  return Vw(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, lM(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function r1({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, c, u] = n1({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, c, u];
}
const zy = {
  [Pe.Left]: { x: -1, y: 0 },
  [Pe.Right]: { x: 1, y: 0 },
  [Pe.Top]: { x: 0, y: -1 },
  [Pe.Bottom]: { x: 0, y: 1 }
}, uM = ({ source: e, sourcePosition: t = Pe.Bottom, target: r }) => t === Pe.Left || t === Pe.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, Ly = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), dM = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function fM({ source: e, sourcePosition: t = Pe.Bottom, target: r, targetPosition: i = Pe.Top, center: s, offset: a, stepPosition: c }) {
  const u = zy[t], p = zy[i], f = { x: e.x + u.x * a, y: e.y + u.y * a }, m = { x: r.x + p.x * a, y: r.y + p.y * a }, h = uM({
    source: f,
    sourcePosition: t,
    target: m
  }), g = h.x !== 0 ? "x" : "y", w = h[g];
  let k = [], _, S;
  const C = { x: 0, y: 0 }, P = { x: 0, y: 0 }, [, , E, N] = n1({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[g] * p[g] === -1) {
    g === "x" ? (_ = s.x ?? f.x + (m.x - f.x) * c, S = s.y ?? (f.y + m.y) / 2) : (_ = s.x ?? (f.x + m.x) / 2, S = s.y ?? f.y + (m.y - f.y) * c);
    const z = [
      { x: _, y: f.y },
      { x: _, y: m.y }
    ], B = [
      { x: f.x, y: S },
      { x: m.x, y: S }
    ];
    u[g] === w ? k = g === "x" ? z : B : k = g === "x" ? B : z;
  } else {
    const z = [{ x: f.x, y: m.y }], B = [{ x: m.x, y: f.y }];
    if (g === "x" ? k = u.x === w ? B : z : k = u.y === w ? z : B, t === i) {
      const I = Math.abs(e[g] - r[g]);
      if (I <= a) {
        const W = Math.min(a - 1, a - I);
        u[g] === w ? C[g] = (f[g] > e[g] ? -1 : 1) * W : P[g] = (m[g] > r[g] ? -1 : 1) * W;
      }
    }
    if (t !== i) {
      const I = g === "x" ? "y" : "x", W = u[g] === p[I], L = f[I] > m[I], H = f[I] < m[I];
      (u[g] === 1 && (!W && L || W && H) || u[g] !== 1 && (!W && H || W && L)) && (k = g === "x" ? z : B);
    }
    const Z = { x: f.x + C.x, y: f.y + C.y }, X = { x: m.x + P.x, y: m.y + P.y }, U = Math.max(Math.abs(Z.x - k[0].x), Math.abs(X.x - k[0].x)), Y = Math.max(Math.abs(Z.y - k[0].y), Math.abs(X.y - k[0].y));
    U >= Y ? (_ = (Z.x + X.x) / 2, S = k[0].y) : (_ = k[0].x, S = (Z.y + X.y) / 2);
  }
  const D = { x: f.x + C.x, y: f.y + C.y }, R = { x: m.x + P.x, y: m.y + P.y }, j = [];
  for (const z of [e, D, ...k, R, r]) {
    const [B, Z] = j.slice(-2);
    Z && dM(B, Z, z) && j.pop(), j.push(z);
  }
  return [j, _, S, E, N];
}
function pM(e, t, r, i) {
  const s = Math.min(Ly(e, t) / 2, Ly(t, r) / 2, i), { x: a, y: c } = t;
  if (e.x === a && a === r.x || e.y === c && c === r.y)
    return `L${a} ${c}`;
  if (e.y === c) {
    const f = e.x < r.x ? -1 : 1, m = e.y < r.y ? 1 : -1;
    return `L ${a + s * f},${c}Q ${a},${c} ${a},${c + s * m}`;
  }
  const u = e.x < r.x ? 1 : -1, p = e.y < r.y ? -1 : 1;
  return `L ${a},${c + s * p}Q ${a},${c} ${a + s * u},${c}`;
}
function zp({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top, borderRadius: c = 5, centerX: u, centerY: p, offset: f = 20, stepPosition: m = 0.5 }) {
  const [h, g, w, k, _] = fM({
    source: { x: e, y: t },
    sourcePosition: r,
    target: { x: i, y: s },
    targetPosition: a,
    center: { x: u, y: p },
    offset: f,
    stepPosition: m
  });
  let S = `M${h[0].x} ${h[0].y}`;
  for (let C = 1; C < h.length - 1; C++)
    S += pM(h[C - 1], h[C], h[C + 1], c);
  return S += `L${h[h.length - 1].x} ${h[h.length - 1].y}`, [S, g, w, k, _];
}
function $y(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function hM(e) {
  var h;
  const { sourceNode: t, targetNode: r } = e;
  if (!$y(t) || !$y(r))
    return null;
  const i = t.internals.handleBounds || Fy(t.handles), s = r.internals.handleBounds || Fy(r.handles), a = Hy((i == null ? void 0 : i.source) ?? [], e.sourceHandle), c = Hy(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === Ki.Strict ? (s == null ? void 0 : s.target) ?? [] : ((s == null ? void 0 : s.target) ?? []).concat((s == null ? void 0 : s.source) ?? []),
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
function Fy(e) {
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
function Hy(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function Lp(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function mM(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((c, u) => ([u.markerStart || i, u.markerEnd || s].forEach((p) => {
    if (p && typeof p == "object") {
      const f = Lp(p, t);
      a.has(f) || (c.push({ id: f, color: p.color || r, ...p }), a.add(f));
    }
  }), c), []).sort((c, u) => c.id.localeCompare(u.id));
}
const o1 = 1e3, gM = 10, jh = {
  nodeOrigin: [0, 0],
  nodeExtent: pa,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, vM = {
  ...jh,
  checkEquality: !0
};
function Ah(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function yM(e, t, r) {
  const i = Ah(jh, r);
  for (const s of e.values())
    if (s.parentId)
      Oh(s, e, t, i);
    else {
      const a = Ma(s, i.nodeOrigin), c = Fo(s.extent) ? s.extent : i.nodeExtent, u = $o(a, c, An(s));
      s.internals.positionAbsolute = u;
    }
}
function xM(e, t) {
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
function Dh(e) {
  return e === "manual";
}
function $p(e, t, r, i = {}) {
  var m, h;
  const s = Ah(vM, i), a = { i: 0 }, c = new Map(t), u = s != null && s.elevateNodesOnSelect && !Dh(s.zIndexMode) ? o1 : 0;
  let p = e.length > 0, f = !1;
  t.clear(), r.clear();
  for (const g of e) {
    let w = c.get(g.id);
    if (s.checkEquality && g === (w == null ? void 0 : w.internals.userNode))
      t.set(g.id, w);
    else {
      const k = Ma(g, s.nodeOrigin), _ = Fo(g.extent) ? g.extent : s.nodeExtent, S = $o(k, _, An(g));
      w = {
        ...s.defaults,
        ...g,
        measured: {
          width: (m = g.measured) == null ? void 0 : m.width,
          height: (h = g.measured) == null ? void 0 : h.height
        },
        internals: {
          positionAbsolute: S,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: xM(g, w),
          z: i1(g, u, s.zIndexMode),
          userNode: g
        }
      }, t.set(g.id, w);
    }
    (w.measured === void 0 || w.measured.width === void 0 || w.measured.height === void 0) && !w.hidden && (p = !1), g.parentId && Oh(w, t, r, i, a), f || (f = g.selected ?? !1);
  }
  return { nodesInitialized: p, hasSelectedNodes: f };
}
function wM(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function Oh(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: c, nodeExtent: u, zIndexMode: p } = Ah(jh, i), f = e.parentId, m = t.get(f);
  if (!m) {
    console.warn(`Parent node ${f} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  wM(e, r), s && !m.parentId && m.internals.rootParentIndex === void 0 && p === "auto" && (m.internals.rootParentIndex = ++s.i, m.internals.z = m.internals.z + s.i * gM), s && m.internals.rootParentIndex !== void 0 && (s.i = m.internals.rootParentIndex);
  const h = a && !Dh(p) ? o1 : 0, { x: g, y: w, z: k } = bM(e, m, c, u, h, p), { positionAbsolute: _ } = e.internals, S = g !== _.x || w !== _.y;
  (S || k !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: S ? { x: g, y: w } : _,
      z: k
    }
  });
}
function i1(e, t, r) {
  const i = Pn(e.zIndex) ? e.zIndex : 0;
  return Dh(r) ? i : i + (e.selected ? t : 0);
}
function bM(e, t, r, i, s, a) {
  const { x: c, y: u } = t.internals.positionAbsolute, p = An(e), f = Ma(e, r), m = Fo(e.extent) ? $o(f, e.extent, p) : f;
  let h = $o({ x: c + m.x, y: u + m.y }, i, p);
  e.extent === "parent" && (h = Ww(h, p, t));
  const g = i1(e, s, a), w = t.internals.z ?? 0;
  return {
    x: h.x,
    y: h.y,
    z: w >= g ? w + 1 : g
  };
}
function zh(e, t, r, i = [0, 0]) {
  var c;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const p = t.get(u.parentId);
    if (!p)
      continue;
    const f = ((c = a.get(u.parentId)) == null ? void 0 : c.expandedRect) ?? ma(p), m = Uw(f, u.rect);
    a.set(u.parentId, { expandedRect: m, parent: p });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: p }, f) => {
    var E;
    const m = p.internals.positionAbsolute, h = An(p), g = p.origin ?? i, w = u.x < m.x ? Math.round(Math.abs(m.x - u.x)) : 0, k = u.y < m.y ? Math.round(Math.abs(m.y - u.y)) : 0, _ = Math.max(h.width, Math.round(u.width)), S = Math.max(h.height, Math.round(u.height)), C = (_ - h.width) * g[0], P = (S - h.height) * g[1];
    (w > 0 || k > 0 || C || P) && (s.push({
      id: f,
      type: "position",
      position: {
        x: p.position.x - w + C,
        y: p.position.y - k + P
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
        width: _ + (w ? g[0] * w - C : 0),
        height: S + (k ? g[1] * k - P : 0)
      }
    });
  }), s;
}
function kM(e, t, r, i, s, a, c) {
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
    const _ = Th(w.nodeElement), S = k.measured.width !== _.width || k.measured.height !== _.height;
    if (!!(_.width && _.height && (S || !k.internals.handleBounds || w.force))) {
      const P = w.nodeElement.getBoundingClientRect(), E = Fo(k.extent) ? k.extent : a;
      let { positionAbsolute: N } = k.internals;
      if (k.parentId && k.extent === "parent") {
        const R = t.get(k.parentId);
        R && (N = Ww(N, _, R));
      } else E && (N = $o(N, E, _));
      const D = {
        ...k,
        measured: _,
        internals: {
          ...k.internals,
          positionAbsolute: N,
          handleBounds: {
            source: Dy("source", w.nodeElement, P, h, k.id),
            target: Dy("target", w.nodeElement, P, h, k.id)
          }
        }
      };
      t.set(k.id, D), k.parentId && Oh(D, t, r, { nodeOrigin: s, zIndexMode: c }), p = !0, S && (f.push({
        id: k.id,
        type: "dimensions",
        dimensions: _
      }), k.expandParent && k.parentId && g.push({
        id: k.id,
        parentId: k.parentId,
        rect: ma(D, s)
      }));
    }
  }
  if (g.length > 0) {
    const w = zh(g, t, r, s);
    f.push(...w);
  }
  return { changes: f, updatedInternals: p };
}
async function SM({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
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
function Vy(e, t, r, i, s, a) {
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
function s1(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: c = null, targetHandle: u = null } = i, p = { edgeId: i.id, source: s, target: a, sourceHandle: c, targetHandle: u }, f = `${s}-${c}--${a}-${u}`, m = `${a}-${u}--${s}-${c}`;
    Vy("source", p, m, e, s, c), Vy("target", p, f, e, a, u), t.set(i.id, i);
  }
}
function a1(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : a1(r, t) : !1;
}
function By(e, t, r) {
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
function _M(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [c, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !a1(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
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
function Xf({ nodeId: e, dragItems: t, nodeLookup: r, dragging: i = !0 }) {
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
function CM({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, c = Ia(a, t);
  return {
    x: c.x - a.x,
    y: c.y - a.y
  };
}
function EM({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, c = 0, u = /* @__PURE__ */ new Map(), p = !1, f = { x: 0, y: 0 }, m = null, h = !1, g = null, w = !1, k = !1, _ = null;
  function S({ noDragClassName: P, handleSelector: E, domNode: N, isSelectable: D, nodeId: R, nodeClickDistance: j = 0 }) {
    g = on(N);
    function z({ x: U, y: Y }) {
      const { nodeLookup: I, nodeExtent: W, snapGrid: L, snapToGrid: H, nodeOrigin: $, onNodeDrag: F, onSelectionDrag: A, onError: T, updateNodePositions: O } = t();
      a = { x: U, y: Y };
      let ee = !1;
      const oe = u.size > 1, J = oe && W ? Op(Ra(u)) : null, Q = oe && H ? CM({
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
        } : Ia(re, L));
        let ae = null;
        if (oe && W && !q.extent && J) {
          const { positionAbsolute: ce } = q.internals, fe = ce.x - J.x + W[0][0], ye = ce.x + q.measured.width - J.x2 + W[1][0], Te = ce.y - J.y + W[0][1], Me = ce.y + q.measured.height - J.y2 + W[1][1];
          ae = [
            [fe, Te],
            [ye, Me]
          ];
        }
        const { position: he, positionAbsolute: me } = Bw({
          nodeId: se,
          nextPosition: re,
          nodeLookup: I,
          nodeExtent: ae || W,
          nodeOrigin: $,
          onError: T
        });
        ee = ee || q.position.x !== he.x || q.position.y !== he.y, q.position = he, q.internals.positionAbsolute = me;
      }
      if (k = k || ee, !!ee && (O(u, !0), _ && (i || F || !R && A))) {
        const [se, q] = Xf({
          nodeId: R,
          dragItems: u,
          nodeLookup: I
        });
        i == null || i(_, u, se, q), F == null || F(_, se, q), R || A == null || A(_, q);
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
      const [L, H] = Rh(f, m, I);
      (L !== 0 || H !== 0) && (a.x = (a.x ?? 0) - L / U[2], a.y = (a.y ?? 0) - H / U[2], await Y({ x: L, y: H }) && z(a)), c = requestAnimationFrame(B);
    }
    function Z(U) {
      var J, Q;
      const { nodeLookup: Y, multiSelectionActive: I, nodesDraggable: W, transform: L, snapGrid: H, snapToGrid: $, selectNodesOnDrag: F, onNodeDragStart: A, onSelectionDragStart: T, unselectNodesAndEdges: O } = t();
      h = !0;
      const ee = !!R && !I && !((J = Y.get(R)) != null && J.selected);
      (!F || !D) && !I && R && ((Q = Y.get(R)) != null && Q.selected || O()), D && F && R && (e == null || e(R));
      const oe = aa(U.sourceEvent, { transform: L, snapGrid: H, snapToGrid: $, containerBounds: m });
      if (a = oe, u = _M(Y, W, oe, R, ee), u.size > 0 && (r || A || !R && T)) {
        const [se, q] = Xf({
          nodeId: R,
          dragItems: u,
          nodeLookup: Y
        });
        r == null || r(U.sourceEvent, u, se, q), A == null || A(U.sourceEvent, se, q), R || T == null || T(U.sourceEvent, q);
      }
    }
    const X = pw().clickDistance(j).on("start", (U) => {
      const { domNode: Y, nodeDragThreshold: I, transform: W, snapGrid: L, snapToGrid: H } = t();
      m = (Y == null ? void 0 : Y.getBoundingClientRect()) || null, w = !1, k = !1, _ = U.sourceEvent, I === 0 && Z(U), a = aa(U.sourceEvent, { transform: W, snapGrid: L, snapToGrid: H, containerBounds: m }), f = Mn(U.sourceEvent, m);
    }).on("drag", (U) => {
      const { autoPanOnNodeDrag: Y, transform: I, snapGrid: W, snapToGrid: L, nodeDragThreshold: H, nodeLookup: $ } = t(), F = aa(U.sourceEvent, { transform: I, snapGrid: W, snapToGrid: L, containerBounds: m });
      if (_ = U.sourceEvent, (U.sourceEvent.type === "touchmove" && U.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      R && !$.has(R)) && (w = !0), !w) {
        if (!p && Y && h && (p = !0, B()), !h) {
          const A = Mn(U.sourceEvent, m), T = A.x - f.x, O = A.y - f.y;
          Math.sqrt(T * T + O * O) > H && Z(U);
        }
        (a.x !== F.xSnapped || a.y !== F.ySnapped) && u && h && (f = Mn(U.sourceEvent, m), z(F));
      }
    }).on("end", (U) => {
      if (!h || w) {
        w && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (p = !1, h = !1, cancelAnimationFrame(c), u.size > 0) {
        const { nodeLookup: Y, updateNodePositions: I, onNodeDragStop: W, onSelectionDragStop: L } = t();
        if (k && (I(u, !1), k = !1), s || W || !R && L) {
          const [H, $] = Xf({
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
      return !U.button && (!P || !By(Y, `.${P}`, N)) && (!E || By(Y, E, N));
    });
    g.call(X);
  }
  function C() {
    g == null || g.on(".drag", null);
  }
  return {
    update: S,
    destroy: C
  };
}
function NM(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    Xc(s, ma(a)) > 0 && i.push(a);
  return i;
}
const PM = 250;
function MM(e, t, r, i) {
  var u, p;
  let s = [], a = 1 / 0;
  const c = NM(e, r, t + PM);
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
function l1(e, t, r, i, s, a = !1) {
  var f, m, h;
  const c = i.get(e);
  if (!c)
    return null;
  const u = s === "strict" ? (f = c.internals.handleBounds) == null ? void 0 : f[t] : [...((m = c.internals.handleBounds) == null ? void 0 : m.source) ?? [], ...((h = c.internals.handleBounds) == null ? void 0 : h.target) ?? []], p = (r ? u == null ? void 0 : u.find((g) => g.id === r) : u == null ? void 0 : u[0]) ?? null;
  return p && a ? { ...p, ...Ho(c, p, p.position, !0) } : p;
}
function c1(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function RM(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const u1 = () => !0;
function IM(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: c, domNode: u, nodeLookup: p, lib: f, autoPanOnConnect: m, flowId: h, panBy: g, cancelConnection: w, onConnectStart: k, onConnect: _, onConnectEnd: S, isValidConnection: C = u1, onReconnectEnd: P, updateConnection: E, getTransform: N, getFromHandle: D, autoPanSpeed: R, dragThreshold: j = 1, handleDomNode: z }) {
  const B = Qw(e.target);
  let Z = 0, X;
  const { x: U, y: Y } = Mn(e), I = c1(a, z), W = u == null ? void 0 : u.getBoundingClientRect();
  let L = !1;
  if (!W || !I)
    return;
  const H = l1(s, I, i, p, t);
  if (!H)
    return;
  let $ = Mn(e, W), F = !1, A = null, T = !1, O = null;
  function ee() {
    if (!m || !W)
      return;
    const [he, me] = Rh($, W, R);
    g({ x: he, y: me }), Z = requestAnimationFrame(ee);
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
    toPosition: Iy[oe.position],
    toNode: null,
    pointer: $
  };
  function q() {
    L = !0, E(se), k == null || k(e, { nodeId: s, handleId: i, handleType: I });
  }
  j === 0 && q();
  function re(he) {
    if (!L) {
      const { x: Me, y: Ke } = Mn(he), st = Me - U, lt = Ke - Y;
      if (!(st * st + lt * lt > j * j))
        return;
      q();
    }
    if (!D() || !oe) {
      ae(he);
      return;
    }
    const me = N();
    $ = Mn(he, W), X = MM(Ta($, me, !1, [1, 1]), r, p, oe), F || (ee(), F = !0);
    const ce = d1(he, {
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
    O = ce.handleDomNode, A = ce.connection, T = RM(!!X, ce.isValid);
    const fe = p.get(s), ye = fe ? Ho(fe, oe, Pe.Left, !0) : se.from, Te = {
      ...se,
      from: ye,
      isValid: T,
      to: ce.toHandle && T ? Qi({ x: ce.toHandle.x, y: ce.toHandle.y }, me) : $,
      toHandle: ce.toHandle,
      toPosition: T && ce.toHandle ? ce.toHandle.position : Iy[oe.position],
      toNode: ce.toHandle ? p.get(ce.toHandle.nodeId) : null,
      pointer: $
    };
    E(Te), se = Te;
  }
  function ae(he) {
    if (!("touches" in he && he.touches.length > 0)) {
      if (L) {
        (X || O) && A && T && (_ == null || _(A));
        const { inProgress: me, ...ce } = se, fe = {
          ...ce,
          toPosition: se.toHandle ? se.toPosition : null
        };
        S == null || S(he, fe), a && (P == null || P(he, fe));
      }
      w(), cancelAnimationFrame(Z), F = !1, T = !1, A = null, O = null, B.removeEventListener("mousemove", re), B.removeEventListener("mouseup", ae), B.removeEventListener("touchmove", re), B.removeEventListener("touchend", ae);
    }
  }
  B.addEventListener("mousemove", re), B.addEventListener("mouseup", ae), B.addEventListener("touchmove", re), B.addEventListener("touchend", ae);
}
function d1(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: c, lib: u, flowId: p, isValidConnection: f = u1, nodeLookup: m }) {
  const h = a === "target", g = t ? c.querySelector(`.${u}-flow__handle[data-id="${p}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x: w, y: k } = Mn(e), _ = c.elementFromPoint(w, k), S = _ != null && _.classList.contains(`${u}-flow__handle`) ? _ : g, C = {
    handleDomNode: S,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (S) {
    const P = c1(void 0, S), E = S.getAttribute("data-nodeid"), N = S.getAttribute("data-handleid"), D = S.classList.contains("connectable"), R = S.classList.contains("connectableend");
    if (!E || !P)
      return C;
    const j = {
      source: h ? E : i,
      sourceHandle: h ? N : s,
      target: h ? i : E,
      targetHandle: h ? s : N
    };
    C.connection = j;
    const B = D && R && (r === Ki.Strict ? h && P === "source" || !h && P === "target" : E !== i || N !== s);
    C.isValid = B && f(j), C.toHandle = l1(E, P, N, m, r, !0);
  }
  return C;
}
const Fp = {
  onPointerDown: IM,
  isValid: d1
};
function TM({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = on(e);
  function a({ translateExtent: u, width: p, height: f, zoomStep: m = 1, pannable: h = !0, zoomable: g = !0, inversePan: w = !1 }) {
    const k = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const N = r(), D = E.sourceEvent.ctrlKey && ga() ? 10 : 1, R = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * m, j = N[2] * Math.pow(2, R * D);
      t.scaleTo(j);
    };
    let _ = [0, 0];
    const S = (E) => {
      (E.sourceEvent.type === "mousedown" || E.sourceEvent.type === "touchstart") && (_ = [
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
      ], R = [D[0] - _[0], D[1] - _[1]];
      _ = D;
      const j = i() * Math.max(N[2], Math.log(N[2])) * (w ? -1 : 1), z = {
        x: N[0] - R[0] * j,
        y: N[1] - R[1] * j
      }, B = [
        [0, 0],
        [p, f]
      ];
      t.setViewportConstrained({
        x: z.x,
        y: z.y,
        zoom: N[2]
      }, B, u);
    }, P = Lw().on("start", S).on("zoom", h ? C : null).on("zoom.wheel", g ? k : null);
    s.call(P, {});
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
const fu = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), Kf = ({ x: e, y: t, zoom: r }) => cu.translate(e, t).scale(r), Kr = (e, t) => e.target.closest(`.${t}`), f1 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), jM = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, qf = (e, t = 0, r = jM, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, p1 = (e) => {
  const t = e.ctrlKey && ga() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function AM({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: c, onPanZoomStart: u, onPanZoom: p, onPanZoomEnd: f }) {
  return (m) => {
    if (Kr(m, t))
      return m.ctrlKey && m.preventDefault(), !1;
    m.preventDefault(), m.stopImmediatePropagation();
    const h = r.property("__zoom").k || 1;
    if (m.ctrlKey && c) {
      const S = En(m), C = p1(m), P = h * Math.pow(2, C);
      i.scaleTo(r, P, S, m);
      return;
    }
    const g = m.deltaMode === 1 ? 20 : 1;
    let w = s === Do.Vertical ? 0 : m.deltaX * g, k = s === Do.Horizontal ? 0 : m.deltaY * g;
    !ga() && m.shiftKey && s !== Do.Vertical && (w = m.deltaY * g, k = 0), i.translateBy(
      r,
      -(w / h) * a,
      -(k / h) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const _ = fu(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? p == null || p(m, _) : (e.isPanScrolling = !0, u == null || u(m, _)), e.panScrollTimeout = setTimeout(() => {
      f == null || f(m, _), e.isPanScrolling = !1;
    }, 150);
  };
}
function DM({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", c = !t && a && !i.ctrlKey, u = Kr(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), c || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function OM({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, c, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = fu(i.transform);
    e.mouseButton = ((c = i.sourceEvent) == null ? void 0 : c.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function zM({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var c, u;
    e.usedRightMouseButton = !!(r && f1(t, e.mouseButton ?? 0)), (c = a.sourceEvent) != null && c.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, fu(a.transform)));
  };
}
function LM({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (c) => {
    var u;
    if (!((u = c.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && f1(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && c.sourceEvent && a(c.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
      const p = fu(c.transform);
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
function $M({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: c, userSelectionActive: u, noWheelClassName: p, noPanClassName: f, lib: m, connectionInProgress: h }) {
  return (g) => {
    var C;
    const w = t || r, k = i && g.ctrlKey, _ = g.type === "wheel";
    if (g.button === 1 && g.type === "mousedown" && (Kr(g, `${m}-flow__node`) || Kr(g, `${m}-flow__edge`) || Kr(g, `${m}-flow__selection`) || Kr(g, `${m}-flow__nodesselection`)))
      return !0;
    if (!s && !w && !a && !c && !i || u || h && !_ || Kr(g, p) && _ || Kr(g, f) && (!_ || a && _ && !t) || !i && g.ctrlKey && _)
      return !1;
    if (!i && g.type === "touchstart" && ((C = g.touches) == null ? void 0 : C.length) > 1)
      return g.preventDefault(), !1;
    if (!w && !a && !k && _ || !s && (g.type === "mousedown" || g.type === "touchstart") || Array.isArray(s) && !s.includes(g.button) && g.type === "mousedown")
      return !1;
    const S = Array.isArray(s) && s.includes(g.button) || !g.button || g.button <= 1;
    return (!g.ctrlKey || _ || e) && S;
  };
}
function FM({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: c, onPanZoomEnd: u, onDraggingChange: p }) {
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
  const w = Lw().extent(() => h).scaleExtent([t, r]).translateExtent(i), k = on(e).call(w);
  N({
    x: s.x,
    y: s.y,
    zoom: qi(s.zoom, t, r)
  }, [
    [0, 0],
    [m.width, m.height]
  ], i);
  const _ = k.on("wheel.zoom"), S = k.on("dblclick.zoom");
  w.wheelDelta(p1);
  async function C(Y, I) {
    return k ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? sa : Mc).transform(qf(k, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  function P({ noWheelClassName: Y, noPanClassName: I, onPaneContextMenu: W, userSelectionActive: L, panOnScroll: H, panOnDrag: $, panOnScrollMode: F, panOnScrollSpeed: A, preventScrolling: T, zoomOnPinch: O, zoomOnScroll: ee, zoomOnDoubleClick: oe, panActivationKeyPressed: J = !1, zoomActivationKeyPressed: Q, lib: se, onTransformChange: q, connectionInProgress: re, paneClickDistance: ae, selectionOnDrag: he }) {
    L && !f.isZoomingOrPanning && w.on("zoom", null);
    const me = H && !Q && !L;
    w.clickDistance(he ? 1 / 0 : !Pn(ae) || ae < 0 ? 0 : ae);
    const ce = me ? AM({
      zoomPanValues: f,
      noWheelClassName: Y,
      d3Selection: k,
      d3Zoom: w,
      panOnScrollMode: F,
      panOnScrollSpeed: A,
      zoomOnPinch: O,
      onPanZoomStart: c,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : DM({
      noWheelClassName: Y,
      preventScrolling: T,
      d3ZoomHandler: _
    });
    k.on("wheel.zoom", ce, { passive: !1 });
    const fe = OM({
      zoomPanValues: f,
      onDraggingChange: p,
      onPanZoomStart: c
    });
    w.on("start", fe);
    const ye = zM({
      zoomPanValues: f,
      panOnDrag: $,
      onPaneContextMenu: !!W,
      onPanZoom: a,
      onTransformChange: q
    });
    w.on("zoom", ye);
    const Te = LM({
      zoomPanValues: f,
      panOnDrag: $,
      panOnScroll: H,
      onPaneContextMenu: W,
      onPanZoomEnd: u,
      onDraggingChange: p
    });
    w.on("end", Te);
    const Me = $M({
      panActivationKeyPressed: J,
      zoomActivationKeyPressed: Q,
      panOnDrag: $,
      zoomOnScroll: ee,
      panOnScroll: H,
      zoomOnDoubleClick: oe,
      zoomOnPinch: O,
      userSelectionActive: L,
      noPanClassName: I,
      noWheelClassName: Y,
      lib: se,
      connectionInProgress: re
    });
    w.filter(Me), oe ? k.on("dblclick.zoom", S) : k.on("dblclick.zoom", null);
  }
  function E() {
    w.on("zoom", null), g == null || g.disconnect();
  }
  async function N(Y, I, W) {
    const L = Kf(Y), H = w == null ? void 0 : w.constrain()(L, I, W);
    return H && await C(H), H;
  }
  async function D(Y, I) {
    const W = Kf(Y);
    return await C(W, I), W;
  }
  function R(Y) {
    if (k) {
      const I = Kf(Y), W = k.property("__zoom");
      (W.k !== Y.zoom || W.x !== Y.x || W.y !== Y.y) && (w == null || w.transform(k, I, null, { sync: !0 }));
    }
  }
  function j() {
    const Y = k ? zw(k.node()) : { x: 0, y: 0, k: 1 };
    return { x: Y.x, y: Y.y, zoom: Y.k };
  }
  async function z(Y, I) {
    return k ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? sa : Mc).scaleTo(qf(k, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  async function B(Y, I) {
    return k ? new Promise((W) => {
      w == null || w.interpolate((I == null ? void 0 : I.interpolate) === "linear" ? sa : Mc).scaleBy(qf(k, I == null ? void 0 : I.duration, I == null ? void 0 : I.ease, () => W(!0)), Y);
    }) : !1;
  }
  function Z(Y) {
    w == null || w.scaleExtent(Y);
  }
  function X(Y) {
    w == null || w.translateExtent(Y);
  }
  function U(Y) {
    const I = !Pn(Y) || Y < 0 ? 0 : Y;
    w == null || w.clickDistance(I);
  }
  return {
    update: P,
    destroy: E,
    setViewport: D,
    setViewportConstrained: N,
    getViewport: j,
    scaleTo: z,
    scaleBy: B,
    setScaleExtent: Z,
    setTranslateExtent: X,
    syncViewport: R,
    setClickDistance: U
  };
}
var Zi;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(Zi || (Zi = {}));
function HM({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const c = e - t, u = r - i, p = [c > 0 ? 1 : c < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return c && s && (p[0] = p[0] * -1), u && a && (p[1] = p[1] * -1), p;
}
function Wy(e) {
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
function pc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function Uy(e, t) {
  return e ? !t : t;
}
function VM(e, t, r, i, s, a, c, u) {
  let { affectsX: p, affectsY: f } = t;
  const { isHorizontal: m, isVertical: h } = t, g = m && h, { xSnapped: w, ySnapped: k } = r, { minWidth: _, maxWidth: S, minHeight: C, maxHeight: P } = i, { x: E, y: N, width: D, height: R, aspectRatio: j } = e;
  let z = Math.floor(m ? w - e.pointerX : 0), B = Math.floor(h ? k - e.pointerY : 0);
  const Z = D + (p ? -z : z), X = R + (f ? -B : B), U = -a[0] * D, Y = -a[1] * R;
  let I = pc(Z, _, S), W = pc(X, C, P);
  if (c) {
    let $ = 0, F = 0;
    p && z < 0 ? $ = Yr(E + z + U, c[0][0]) : !p && z > 0 && ($ = Gr(E + Z + U, c[1][0])), f && B < 0 ? F = Yr(N + B + Y, c[0][1]) : !f && B > 0 && (F = Gr(N + X + Y, c[1][1])), I = Math.max(I, $), W = Math.max(W, F);
  }
  if (u) {
    let $ = 0, F = 0;
    p && z > 0 ? $ = Gr(E + z, u[0][0]) : !p && z < 0 && ($ = Yr(E + Z, u[1][0])), f && B > 0 ? F = Gr(N + B, u[0][1]) : !f && B < 0 && (F = Yr(N + X, u[1][1])), I = Math.max(I, $), W = Math.max(W, F);
  }
  if (s) {
    if (m) {
      const $ = pc(Z / j, C, P) * j;
      if (I = Math.max(I, $), c) {
        let F = 0;
        !p && !f || p && !f && g ? F = Gr(N + Y + Z / j, c[1][1]) * j : F = Yr(N + Y + (p ? z : -z) / j, c[0][1]) * j, I = Math.max(I, F);
      }
      if (u) {
        let F = 0;
        !p && !f || p && !f && g ? F = Yr(N + Z / j, u[1][1]) * j : F = Gr(N + (p ? z : -z) / j, u[0][1]) * j, I = Math.max(I, F);
      }
    }
    if (h) {
      const $ = pc(X * j, _, S) / j;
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
  B = B + (B < 0 ? W : -W), z = z + (z < 0 ? I : -I), s && (g ? Z > X * j ? B = (Uy(p, f) ? -z : z) / j : z = (Uy(p, f) ? -B : B) * j : m ? (B = z / j, f = p) : (z = B * j, p = f));
  const L = p ? E + z : E, H = f ? N + B : N;
  return {
    width: D + (p ? -z : z),
    height: R + (f ? -B : B),
    x: a[0] * z * (p ? -1 : 1) + L,
    y: a[1] * B * (f ? -1 : 1) + H
  };
}
const h1 = { width: 0, height: 0, x: 0, y: 0 }, BM = {
  ...h1,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function WM(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, c = e.measured.height ?? 0, u = r[0] * a, p = r[1] * c;
  return [
    [i - u, s - p],
    [i + a - u, s + c - p]
  ];
}
function UM({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = on(e);
  let c = {
    controlDirection: Wy("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: f, boundaries: m, keepAspectRatio: h, resizeDirection: g, onResizeStart: w, onResize: k, onResizeEnd: _, shouldResize: S }) {
    let C = { ...h1 }, P = { ...BM };
    c = {
      boundaries: m,
      resizeDirection: g,
      keepAspectRatio: h,
      controlDirection: Wy(f)
    };
    let E, N = null, D = [], R, j, z;
    const B = pw().on("start", (Z) => {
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
      }, P = {
        ...C,
        pointerX: H,
        pointerY: $,
        aspectRatio: C.width / C.height
      }, R = void 0, j = Fo(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (R = X.get(E.parentId)), R && E.extent === "parent" && (j = [
        [0, 0],
        [R.measured.width, R.measured.height]
      ]), D = [], z = void 0;
      for (const [F, A] of X)
        if (A.parentId === t && (D.push({
          id: F,
          position: { ...A.position },
          extent: A.extent
        }), A.extent === "parent" || A.expandParent)) {
          const T = WM(A, E, A.origin ?? W);
          z ? z = [
            [Math.min(T[0][0], z[0][0]), Math.min(T[0][1], z[0][1])],
            [Math.max(T[1][0], z[1][0]), Math.max(T[1][1], z[1][1])]
          ] : z = T;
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
      const { x: H, y: $, width: F, height: A } = C, T = {}, O = E.origin ?? I, { width: ee, height: oe, x: J, y: Q } = VM(P, c.controlDirection, W, c.boundaries, c.keepAspectRatio, O, j, z), se = ee !== F, q = oe !== A, re = J !== H && se, ae = Q !== $ && q;
      if (!re && !ae && !se && !q)
        return;
      const he = {
        prevValues: { ...C },
        startX: P.x,
        startY: P.y,
        childNodes: D.map((ye) => ({
          ...ye,
          position: { ...ye.position }
        }))
      };
      if ((re || ae || O[0] === 1 || O[1] === 1) && (T.x = re ? J : C.x, T.y = ae ? Q : C.y, C.x = T.x, C.y = T.y, D.length > 0)) {
        const ye = J - H, Te = Q - $;
        for (const Me of D)
          Me.position = {
            x: Me.position.x - ye + O[0] * (ee - F),
            y: Me.position.y - Te + O[1] * (oe - A)
          }, L.push(Me);
      }
      if ((se || q) && (T.width = se && (!c.resizeDirection || c.resizeDirection === "horizontal") ? ee : C.width, T.height = q && (!c.resizeDirection || c.resizeDirection === "vertical") ? oe : C.height, C.width = T.width, C.height = T.height), R && E.expandParent) {
        const ye = O[0] * (T.width ?? 0);
        T.x && T.x < ye && (C.x = ye, P.x = P.x - (T.x - ye));
        const Te = O[1] * (T.height ?? 0);
        T.y && T.y < Te && (C.y = Te, P.y = P.y - (T.y - Te));
      }
      const me = HM({
        width: C.width,
        prevWidth: F,
        height: C.height,
        prevHeight: A,
        affectsX: c.controlDirection.affectsX,
        affectsY: c.controlDirection.affectsY
      }), ce = { ...C, direction: me };
      if ((S == null ? void 0 : S(Z, ce)) === !1) {
        C = he.prevValues, P.x = he.startX, P.y = he.startY, D.forEach((ye, Te) => {
          ye.position = he.childNodes[Te].position;
        });
        return;
      }
      k == null || k(Z, ce), i(T, L);
    }).on("end", (Z) => {
      _ == null || _(Z, { ...C }), s == null || s({ ...C });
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
var Qf = { exports: {} }, Zf = {}, Jf = { exports: {} }, ep = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yy;
function YM() {
  if (Yy) return ep;
  Yy = 1;
  var e = Ea();
  function t(h, g) {
    return h === g && (h !== 0 || 1 / h === 1 / g) || h !== h && g !== g;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, c = e.useDebugValue;
  function u(h, g) {
    var w = g(), k = i({ inst: { value: w, getSnapshot: g } }), _ = k[0].inst, S = k[1];
    return a(
      function() {
        _.value = w, _.getSnapshot = g, p(_) && S({ inst: _ });
      },
      [h, w, g]
    ), s(
      function() {
        return p(_) && S({ inst: _ }), h(function() {
          p(_) && S({ inst: _ });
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
  return ep.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : m, ep;
}
var Gy;
function GM() {
  return Gy || (Gy = 1, Jf.exports = YM()), Jf.exports;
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
var Xy;
function XM() {
  if (Xy) return Zf;
  Xy = 1;
  var e = Ea(), t = GM();
  function r(f, m) {
    return f === m && (f !== 0 || 1 / f === 1 / m) || f !== f && m !== m;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, c = e.useEffect, u = e.useMemo, p = e.useDebugValue;
  return Zf.useSyncExternalStoreWithSelector = function(f, m, h, g, w) {
    var k = a(null);
    if (k.current === null) {
      var _ = { hasValue: !1, value: null };
      k.current = _;
    } else _ = k.current;
    k = u(
      function() {
        function C(R) {
          if (!P) {
            if (P = !0, E = R, R = g(R), w !== void 0 && _.hasValue) {
              var j = _.value;
              if (w(j, R))
                return N = j;
            }
            return N = R;
          }
          if (j = N, i(E, R)) return j;
          var z = g(R);
          return w !== void 0 && w(j, z) ? (E = R, j) : (E = R, N = z);
        }
        var P = !1, E, N, D = h === void 0 ? null : h;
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
    var S = s(f, k[0], k[1]);
    return c(
      function() {
        _.hasValue = !0, _.value = S;
      },
      [S]
    ), p(S), S;
  }, Zf;
}
var Ky;
function KM() {
  return Ky || (Ky = 1, Qf.exports = XM()), Qf.exports;
}
var qM = KM();
const QM = /* @__PURE__ */ dx(qM), ZM = {}, qy = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (m, h) => {
    const g = typeof m == "function" ? m(t) : m;
    if (!Object.is(g, t)) {
      const w = t;
      t = h ?? (typeof g != "object" || g === null) ? g : Object.assign({}, t, g), r.forEach((k) => k(t, w));
    }
  }, s = () => t, p = { setState: i, getState: s, getInitialState: () => f, subscribe: (m) => (r.add(m), () => r.delete(m)), destroy: () => {
    (ZM ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, f = t = e(i, s, p);
  return p;
}, JM = (e) => e ? qy(e) : qy, { useDebugValue: eR } = px, { useSyncExternalStoreWithSelector: tR } = QM, nR = (e) => e;
function m1(e, t = nR, r) {
  const i = tR(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return eR(i), i;
}
const Qy = (e, t) => {
  const r = JM(e), i = (s, a = t) => m1(r, s, a);
  return Object.assign(i, r), i;
}, rR = (e, t) => e ? Qy(e, t) : Qy;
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
var ja = fx();
const pu = x.createContext(null), oR = pu.Provider, g1 = Rn.error001("react");
function He(e, t) {
  const r = x.useContext(pu);
  if (r === null)
    throw new Error(g1);
  return m1(r, e, t);
}
function Qe() {
  const e = x.useContext(pu);
  if (e === null)
    throw new Error(g1);
  return x.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const Zy = { display: "none" }, iR = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, v1 = "react-flow__node-desc", y1 = "react-flow__edge-desc", sR = "react-flow__aria-live", aR = (e) => e.ariaLiveMessage, lR = (e) => e.ariaLabelConfig;
function cR({ rfId: e }) {
  const t = He(aR);
  return y.jsx("div", { id: `${sR}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: iR, children: t });
}
function uR({ rfId: e, disableKeyboardA11y: t }) {
  const r = He(lR);
  return y.jsxs(y.Fragment, { children: [y.jsx("div", { id: `${v1}-${e}`, style: Zy, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), y.jsx("div", { id: `${y1}-${e}`, style: Zy, children: r["edge.a11yDescription.default"] }), !t && y.jsx(cR, { rfId: e })] });
}
const hu = x.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const c = `${e}`.split("-");
  return y.jsx("div", { className: mt(["react-flow__panel", r, ...c]), style: i, ref: a, ...s, children: t });
});
hu.displayName = "Panel";
const Jy = "https://reactflow.dev?utm_source=attribution";
function dR({ proOptions: e, position: t = "bottom-right" }) {
  return x.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : y.jsx(hu, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Jy}`, children: y.jsx("a", { href: Jy, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const fR = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, hc = (e) => e.id;
function pR(e, t) {
  return it(e.selectedNodes.map(hc), t.selectedNodes.map(hc)) && it(e.selectedEdges.map(hc), t.selectedEdges.map(hc));
}
function hR({ onSelectionChange: e }) {
  const t = Qe(), { selectedNodes: r, selectedEdges: i } = He(fR, pR);
  return x.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const mR = (e) => !!e.onSelectionChangeHandlers;
function gR({ onSelectionChange: e }) {
  const t = He(mR);
  return e || t ? y.jsx(hR, { onSelectionChange: e }) : null;
}
const x1 = [0, 0], vR = { x: 0, y: 0, zoom: 1 }, yR = [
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
], e0 = [...yR, "rfId"], xR = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), t0 = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: pa,
  nodeOrigin: x1,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function wR(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: c, reset: u, setDefaultNodesAndEdges: p } = He(xR, it), f = Qe();
  x.useEffect(() => (p(e.defaultNodes, e.defaultEdges), () => {
    m.current = t0, u();
  }), []);
  const m = x.useRef(t0);
  return x.useEffect(
    () => {
      for (const h of e0) {
        const g = e[h], w = m.current[h];
        g !== w && (typeof e[h] > "u" || (h === "nodes" ? t(g) : h === "edges" ? r(g) : h === "minZoom" ? i(g) : h === "maxZoom" ? s(g) : h === "translateExtent" ? a(g) : h === "nodeExtent" ? c(g) : h === "ariaLabelConfig" ? f.setState({ ariaLabelConfig: rM(g) }) : h === "fitView" ? f.setState({ fitViewQueued: g }) : h === "fitViewOptions" ? f.setState({ fitViewOptions: g }) : f.setState({ [h]: g })));
      }
      m.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    e0.map((h) => e[h])
  ), null;
}
function n0() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function bR(e) {
  var i;
  const [t, r] = x.useState(e === "system" ? null : e);
  return x.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = n0(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = n0()) != null && i.matches ? "dark" : "light";
}
const r0 = typeof document < "u" ? document : null;
function va(e = null, t = { target: r0, actInsideInputWithModifier: !0 }) {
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
    const p = (t == null ? void 0 : t.target) ?? r0, f = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const m = (w) => {
        var S, C;
        if (s.current = w.ctrlKey || w.metaKey || w.shiftKey || w.altKey, (!s.current || s.current && !f) && Zw(w))
          return !1;
        const _ = i0(w.code, u);
        if (a.current.add(w[_]), o0(c, a.current, !1)) {
          const P = ((C = (S = w.composedPath) == null ? void 0 : S.call(w)) == null ? void 0 : C[0]) || w.target, E = (P == null ? void 0 : P.nodeName) === "BUTTON" || (P == null ? void 0 : P.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && w.preventDefault(), i(!0);
        }
      }, h = (w) => {
        const k = i0(w.code, u);
        o0(c, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(w[k]), w.key === "Meta" && a.current.clear(), s.current = !1;
      }, g = () => {
        a.current.clear(), i(!1);
      };
      return p == null || p.addEventListener("keydown", m), p == null || p.addEventListener("keyup", h), window.addEventListener("blur", g), window.addEventListener("contextmenu", g), () => {
        p == null || p.removeEventListener("keydown", m), p == null || p.removeEventListener("keyup", h), window.removeEventListener("blur", g), window.removeEventListener("contextmenu", g);
      };
    }
  }, [e, i]), r;
}
function o0(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function i0(e, t) {
  return t.includes(e) ? "code" : "key";
}
const kR = () => {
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
      const { width: i, height: s, minZoom: a, maxZoom: c, panZoom: u } = e.getState(), p = Ih(t, i, s, a, c, (r == null ? void 0 : r.padding) ?? 0.1);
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
      return Ta(f, i, h, m);
    },
    flowToScreenPosition: (t) => {
      const { transform: r, domNode: i } = e.getState();
      if (!i)
        return t;
      const { x: s, y: a } = i.getBoundingClientRect(), c = Qi(t, r);
      return {
        x: c.x + s,
        y: c.y + a
      };
    }
  }), []);
};
function w1(e, t) {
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
      SR(p, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function SR(e, t) {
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
function b1(e, t) {
  return w1(e, t);
}
function k1(e, t) {
  return w1(e, t);
}
function Io(e, t) {
  return {
    id: e,
    type: "select",
    selected: t
  };
}
function Li(e, t = /* @__PURE__ */ new Set()) {
  const r = [];
  for (const [i, s] of e) {
    const a = t.has(i);
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(Io(s.id, a));
  }
  return r;
}
function s0({ items: e = [], lookup: t }) {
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
function a0(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const _R = Gw();
function S1(e, t, r = {}) {
  return cM(e, t, {
    ...r,
    onError: r.onError ?? _R
  });
}
const l0 = (e) => XP(e), CR = (e) => Vw(e);
function _1(e) {
  return x.forwardRef(e);
}
const C1 = typeof window < "u" ? x.useLayoutEffect : x.useEffect;
function c0(e) {
  const [t, r] = x.useState(BigInt(0)), [i] = x.useState(() => ER(() => r((s) => s + BigInt(1))));
  return C1(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function ER(e) {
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
const E1 = x.createContext(null);
function NR({ children: e }) {
  const t = Qe(), r = x.useCallback((u) => {
    const { nodes: p = [], setNodes: f, hasDefaultNodes: m, onNodesChange: h, nodeLookup: g, fitViewQueued: w, onNodesChangeMiddlewareMap: k } = t.getState();
    let _ = p;
    for (const C of u)
      _ = typeof C == "function" ? C(_) : C;
    let S = s0({
      items: _,
      lookup: g
    });
    for (const C of k.values())
      S = C(S);
    m && f(_), S.length > 0 ? h == null || h(S) : w && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: P, setNodes: E } = t.getState();
      C && E(P);
    });
  }, []), i = c0(r), s = x.useCallback((u) => {
    const { edges: p = [], setEdges: f, hasDefaultEdges: m, onEdgesChange: h, edgeLookup: g } = t.getState();
    let w = p;
    for (const k of u)
      w = typeof k == "function" ? k(w) : k;
    m ? f(w) : h && h(s0({
      items: w,
      lookup: g
    }));
  }, []), a = c0(s), c = x.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return y.jsx(E1.Provider, { value: c, children: e });
}
function PR() {
  const e = x.useContext(E1);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const MR = (e) => !!e.panZoom;
function rs() {
  const e = kR(), t = Qe(), r = PR(), i = He(MR), s = x.useMemo(() => {
    const a = (h) => t.getState().nodeLookup.get(h), c = (h) => {
      r.nodeQueue.push(h);
    }, u = (h) => {
      r.edgeQueue.push(h);
    }, p = (h) => {
      var C, P;
      const { nodeLookup: g, nodeOrigin: w } = t.getState(), k = l0(h) ? h : g.get(h.id), _ = k.parentId ? Kw(k.position, k.measured, k.parentId, g, w) : k.position, S = {
        ...k,
        position: _,
        width: ((C = k.measured) == null ? void 0 : C.width) ?? k.width,
        height: ((P = k.measured) == null ? void 0 : P.height) ?? k.height
      };
      return ma(S, k.parentId ? void 0 : w);
    }, f = (h, g, w = { replace: !1 }) => {
      c((k) => k.map((_) => {
        if (_.id === h) {
          const S = typeof g == "function" ? g(_) : g;
          return w.replace && l0(S) ? S : { ..._, ...S };
        }
        return _;
      }));
    }, m = (h, g, w = { replace: !1 }) => {
      u((k) => k.map((_) => {
        if (_.id === h) {
          const S = typeof g == "function" ? g(_) : g;
          return w.replace && CR(S) ? S : { ..._, ...S };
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
        r.nodeQueue.push((w) => [...w, ...g]);
      },
      addEdges: (h) => {
        const g = Array.isArray(h) ? h : [h];
        r.edgeQueue.push((w) => [...w, ...g]);
      },
      toObject: () => {
        const { nodes: h = [], edges: g = [], transform: w } = t.getState(), [k, _, S] = w;
        return {
          nodes: h.map((C) => ({ ...C })),
          edges: g.map((C) => ({ ...C })),
          viewport: {
            x: k,
            y: _,
            zoom: S
          }
        };
      },
      deleteElements: async ({ nodes: h = [], edges: g = [] }) => {
        const { nodes: w, edges: k, onNodesDelete: _, onEdgesDelete: S, triggerNodeChanges: C, triggerEdgeChanges: P, onDelete: E, onBeforeDelete: N } = t.getState(), { nodes: D, edges: R } = await JP({
          nodesToRemove: h,
          edgesToRemove: g,
          nodes: w,
          edges: k,
          onBeforeDelete: N
        }), j = R.length > 0, z = D.length > 0;
        if (j) {
          const B = R.map(a0);
          S == null || S(R), P(B);
        }
        if (z) {
          const B = D.map(a0);
          _ == null || _(D), C(B);
        }
        return (z || j) && (E == null || E({ nodes: D, edges: R })), { deletedNodes: D, deletedEdges: R };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (h, g = !0, w) => {
        const k = jy(h), _ = k ? h : p(h), S = w !== void 0;
        if (!_)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (w || t.getState().nodes).filter((P) => {
          const E = t.getState().nodeLookup.get(P.id);
          if (E && !k && (P.id === h.id || !E.internals.positionAbsolute))
            return !1;
          const N = ma(S ? P : E, C), D = Xc(N, _);
          return g && D > 0 || D >= N.width * N.height || D >= _.width * _.height;
        });
      },
      isNodeIntersecting: (h, g, w = !0) => {
        const _ = jy(h) ? h : p(h);
        if (!_)
          return !1;
        const S = Xc(_, g);
        return w && S > 0 || S >= g.width * g.height || S >= _.width * _.height;
      },
      updateNode: f,
      updateNodeData: (h, g, w = { replace: !1 }) => {
        f(h, (k) => {
          const _ = typeof g == "function" ? g(k) : g;
          return w.replace ? { ...k, data: _ } : { ...k, data: { ...k.data, ..._ } };
        }, w);
      },
      updateEdge: m,
      updateEdgeData: (h, g, w = { replace: !1 }) => {
        m(h, (k) => {
          const _ = typeof g == "function" ? g(k) : g;
          return w.replace ? { ...k, data: _ } : { ...k, data: { ...k.data, ..._ } };
        }, w);
      },
      getNodesBounds: (h) => {
        const { nodeLookup: g, nodeOrigin: w } = t.getState();
        return KP(h, { nodeLookup: g, nodeOrigin: w });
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
        const g = t.getState().fitViewResolver ?? nM();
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
const u0 = (e) => e.selected, RR = typeof window < "u" ? window : void 0;
function IR({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = Qe(), { deleteElements: i } = rs(), s = va(e, { actInsideInputWithModifier: !1 }), a = va(t, { target: RR });
  x.useEffect(() => {
    if (s) {
      const { edges: c, nodes: u } = r.getState();
      i({ nodes: u.filter(u0), edges: c.filter(u0) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), x.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function TR(e) {
  const t = Qe();
  x.useEffect(() => {
    const r = () => {
      var s, a, c, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = Th(e.current);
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
const mu = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, jR = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function AR({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: c = Do.Free, zoomOnDoubleClick: u = !0, panOnDrag: p = !0, defaultViewport: f, translateExtent: m, minZoom: h, maxZoom: g, zoomActivationKeyCode: w, preventScrolling: k = !0, children: _, noWheelClassName: S, noPanClassName: C, onViewportChange: P, isControlledViewport: E, paneClickDistance: N, selectionOnDrag: D }) {
  const R = Qe(), j = x.useRef(null), { userSelectionActive: z, lib: B, connectionInProgress: Z } = He(jR, it), X = va(w), U = x.useRef();
  TR(j);
  const Y = x.useCallback((I) => {
    P == null || P({ x: I[0], y: I[1], zoom: I[2] }), E || R.setState({ transform: I });
  }, [P, E]);
  return x.useEffect(() => {
    if (j.current) {
      U.current = FM({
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
      userSelectionActive: z,
      noWheelClassName: S,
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
    z,
    S,
    B,
    Y,
    Z,
    D,
    N
  ]), y.jsx("div", { className: "react-flow__renderer", ref: j, style: mu, children: _ });
}
const DR = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function OR() {
  const { userSelectionActive: e, userSelectionRect: t } = He(DR, it);
  return e && t ? y.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const tp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, zR = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function LR({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = ha.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: c, onSelectionStart: u, onSelectionEnd: p, onPaneClick: f, onPaneContextMenu: m, onPaneScroll: h, onPaneMouseEnter: g, onPaneMouseMove: w, onPaneMouseLeave: k, children: _ }) {
  const S = x.useRef(0), C = Qe(), { userSelectionActive: P, elementsSelectable: E, dragging: N, panBy: D, autoPanSpeed: R } = He(zR, it), j = E && (e || P), z = x.useRef(null), B = x.useRef(), Z = x.useRef(/* @__PURE__ */ new Set()), X = x.useRef(/* @__PURE__ */ new Set()), U = x.useRef(!1), Y = x.useRef(!1), I = x.useRef({ x: 0, y: 0 }), W = x.useRef(!1), L = (q) => {
    if (Y.current || U.current || C.getState().connection.inProgress) {
      Y.current = !1, U.current = !1;
      return;
    }
    const { connectionClickStartHandle: re, connection: ae, onClickConnectEnd: he, resetSelectedElements: me } = C.getState();
    if (re) {
      const ce = structuredClone(ae);
      delete ce.inProgress, ce.toPosition = ce.toHandle ? ce.toHandle.position : null, he == null || he(q.nativeEvent, ce), C.setState({ connectionClickStartHandle: null });
    }
    f == null || f(q), me(), C.setState({ nodesSelectionActive: !1 });
  }, H = (q) => {
    if (Array.isArray(i) && (i != null && i.includes(2))) {
      q.preventDefault();
      return;
    }
    m == null || m(q);
  }, $ = h ? (q) => h(q) : void 0, F = (q) => {
    Y.current && (q.stopPropagation(), Y.current = !1);
  }, A = (q) => {
    var Me, Ke;
    if (q.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: re, transform: ae } = C.getState();
    if (B.current = re == null ? void 0 : re.getBoundingClientRect(), !B.current)
      return;
    const he = q.target === z.current;
    if (!he && !!q.target.closest(".nokey") || !e || !(c && he || t) || q.button !== 0 || !q.isPrimary)
      return;
    (Ke = (Me = q.target) == null ? void 0 : Me.setPointerCapture) == null || Ke.call(Me, q.pointerId), Y.current = !1;
    const { x: fe, y: ye } = Mn(q.nativeEvent, B.current), Te = Ta({ x: fe, y: ye }, ae);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Te.x,
        startY: Te.y,
        x: fe,
        y: ye
      }
    }), he || (q.stopPropagation(), q.preventDefault());
  };
  function T(q, re) {
    const { userSelectionRect: ae } = C.getState();
    if (!ae)
      return;
    const { transform: he, nodeLookup: me, edgeLookup: ce, connectionLookup: fe, triggerNodeChanges: ye, triggerEdgeChanges: Te, defaultEdgeOptions: Me } = C.getState(), Ke = { x: ae.startX, y: ae.startY }, { x: st, y: lt } = Qi(Ke, he), le = {
      startX: Ke.x,
      startY: Ke.y,
      x: q < st ? q : st,
      y: re < lt ? re : lt,
      width: Math.abs(q - st),
      height: Math.abs(re - lt)
    }, ve = Z.current, Ee = X.current;
    Z.current = new Set(Mh(me, le, he, r === ha.Partial, !0).map((De) => De.id)), X.current = /* @__PURE__ */ new Set();
    const Ae = (Me == null ? void 0 : Me.selectable) ?? !0;
    for (const De of Z.current) {
      const ze = fe.get(De);
      if (ze)
        for (const { edgeId: gt } of ze.values()) {
          const ft = ce.get(gt);
          ft && (ft.selectable ?? Ae) && X.current.add(gt);
        }
    }
    if (!Ay(ve, Z.current)) {
      const De = Li(me, Z.current);
      ye(De);
    }
    if (!Ay(Ee, X.current)) {
      const De = Li(ce, X.current);
      Te(De);
    }
    C.setState({
      userSelectionRect: le,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function O() {
    if (!s || !B.current)
      return;
    const [q, re] = Rh(I.current, B.current, R);
    D({ x: q, y: re }).then((ae) => {
      if (!Y.current || !ae) {
        S.current = requestAnimationFrame(O);
        return;
      }
      const { x: he, y: me } = I.current;
      T(he, me), S.current = requestAnimationFrame(O);
    });
  }
  const ee = () => {
    cancelAnimationFrame(S.current), S.current = 0, W.current = !1;
  };
  x.useEffect(() => () => ee(), []);
  const oe = (q) => {
    const { userSelectionRect: re, transform: ae, resetSelectedElements: he } = C.getState();
    if (!B.current || !re)
      return;
    const { x: me, y: ce } = Mn(q.nativeEvent, B.current);
    I.current = { x: me, y: ce };
    const fe = Qi({ x: re.startX, y: re.startY }, ae);
    if (!Y.current) {
      const ye = t ? 0 : a;
      if (Math.hypot(me - fe.x, ce - fe.y) <= ye)
        return;
      he(), u == null || u(q);
    }
    Y.current = !0, W.current || (O(), W.current = !0), T(me, ce);
  }, J = (q) => {
    var re, ae;
    if (!j) {
      q.target === z.current && C.getState().connection.inProgress && (U.current = !0);
      return;
    }
    q.button === 0 && ((ae = (re = q.target) == null ? void 0 : re.releasePointerCapture) == null || ae.call(re, q.pointerId), !P && q.target === z.current && C.getState().userSelectionRect && (L == null || L(q)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), Y.current && (p == null || p(q), C.setState({
      nodesSelectionActive: Z.current.size > 0
    })), ee());
  }, Q = (q) => {
    var re, ae;
    (ae = (re = q.target) == null ? void 0 : re.releasePointerCapture) == null || ae.call(re, q.pointerId), ee();
  }, se = i === !0 || Array.isArray(i) && i.includes(0);
  return y.jsxs("div", { className: mt(["react-flow__pane", { draggable: se, dragging: N, selection: e }]), onClick: j ? void 0 : tp(L, z), onContextMenu: tp(H, z), onWheel: tp($, z), onPointerEnter: j ? void 0 : g, onPointerMove: j ? oe : w, onPointerUp: J, onPointerCancel: j ? Q : void 0, onPointerDownCapture: j ? A : void 0, onClickCapture: j ? F : void 0, onPointerLeave: k, ref: z, style: mu, children: [_, y.jsx(OR, {})] });
}
function Hp({ id: e, store: t, unselect: r = !1, nodeRef: i }) {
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
function N1({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: c }) {
  const u = Qe(), [p, f] = x.useState(!1), m = x.useRef();
  return x.useEffect(() => {
    if (!t)
      return m.current = EM({
        getStoreItems: () => u.getState(),
        onNodeMouseDown: (h) => {
          Hp({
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
const $R = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function P1() {
  const e = Qe();
  return x.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: c, onError: u, updateNodePositions: p, nodeLookup: f, nodeOrigin: m } = e.getState(), h = /* @__PURE__ */ new Map(), g = $R(c), w = s ? a[0] : 5, k = s ? a[1] : 5, _ = r.direction.x * w * r.factor, S = r.direction.y * k * r.factor;
    for (const [, C] of f) {
      if (!g(C))
        continue;
      let P = {
        x: C.internals.positionAbsolute.x + _,
        y: C.internals.positionAbsolute.y + S
      };
      s && (P = Ia(P, a));
      const { position: E, positionAbsolute: N } = Bw({
        nodeId: C.id,
        nextPosition: P,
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
const Lh = x.createContext(null), FR = Lh.Provider;
Lh.Consumer;
const M1 = () => x.useContext(Lh), HR = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), R1 = x.createContext(null);
function VR({ children: e }) {
  const t = He(HR, it);
  return y.jsx(R1.Provider, { value: t, children: e });
}
function BR() {
  const e = x.useContext(R1);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const WR = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, UR = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: c } = i, { fromHandle: u, toHandle: p, isValid: f } = c;
  if (!u && !s)
    return WR;
  const m = (p == null ? void 0 : p.nodeId) === e && (p == null ? void 0 : p.id) === t && (p == null ? void 0 : p.type) === r;
  return {
    connectingFrom: (u == null ? void 0 : u.nodeId) === e && (u == null ? void 0 : u.id) === t && (u == null ? void 0 : u.type) === r,
    connectingTo: m,
    clickConnecting: (s == null ? void 0 : s.nodeId) === e && (s == null ? void 0 : s.id) === t && (s == null ? void 0 : s.type) === r,
    isPossibleEndHandle: a === Ki.Strict ? (u == null ? void 0 : u.type) !== r : e !== (u == null ? void 0 : u.nodeId) || t !== (u == null ? void 0 : u.id),
    connectionInProcess: !!u,
    clickConnectionInProcess: !!s,
    valid: m && f
  };
};
function YR({ type: e = "source", position: t = Pe.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: c, onConnect: u, children: p, className: f, onMouseDown: m, onTouchStart: h, ...g }, w) {
  var W, L;
  const k = c || null, _ = e === "target", S = Qe(), C = M1(), { connectOnClick: P, noPanClassName: E, rfId: N } = BR(), { connectingFrom: D, connectingTo: R, clickConnecting: j, isPossibleEndHandle: z, connectionInProcess: B, clickConnectionInProcess: Z, valid: X } = He(UR(C, k, e), it);
  C || (L = (W = S.getState()).onError) == null || L.call(W, "010", Rn.error010());
  const U = (H) => {
    const { defaultEdgeOptions: $, onConnect: F, hasDefaultEdges: A } = S.getState(), T = {
      ...$,
      ...H
    };
    if (A) {
      const { edges: O, setEdges: ee, onError: oe } = S.getState();
      ee(S1(T, O, { onError: oe }));
    }
    F == null || F(T), u == null || u(T);
  }, Y = (H) => {
    if (!C)
      return;
    const $ = Jw(H.nativeEvent);
    if (s && ($ && H.button === 0 || !$)) {
      const F = S.getState();
      Fp.onPointerDown(H.nativeEvent, {
        handleDomNode: H.currentTarget,
        autoPanOnConnect: F.autoPanOnConnect,
        connectionMode: F.connectionMode,
        connectionRadius: F.connectionRadius,
        domNode: F.domNode,
        nodeLookup: F.nodeLookup,
        lib: F.lib,
        isTarget: _,
        handleId: k,
        nodeId: C,
        flowId: F.rfId,
        panBy: F.panBy,
        cancelConnection: F.cancelConnection,
        onConnectStart: F.onConnectStart,
        onConnectEnd: (...A) => {
          var T, O;
          return (O = (T = S.getState()).onConnectEnd) == null ? void 0 : O.call(T, ...A);
        },
        updateConnection: F.updateConnection,
        onConnect: U,
        isValidConnection: r || ((...A) => {
          var T, O;
          return ((O = (T = S.getState()).isValidConnection) == null ? void 0 : O.call(T, ...A)) ?? !0;
        }),
        getTransform: () => S.getState().transform,
        getFromHandle: () => S.getState().connection.fromHandle,
        autoPanSpeed: F.autoPanSpeed,
        dragThreshold: F.connectionDragThreshold
      });
    }
    $ ? m == null || m(H) : h == null || h(H);
  }, I = (H) => {
    const { onClickConnectStart: $, onClickConnectEnd: F, connectionClickStartHandle: A, connectionMode: T, isValidConnection: O, lib: ee, rfId: oe, nodeLookup: J, connection: Q } = S.getState();
    if (!C || !A && !s)
      return;
    if (!A) {
      $ == null || $(H.nativeEvent, { nodeId: C, handleId: k, handleType: e }), S.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: k } });
      return;
    }
    const se = Qw(H.target), q = r || O, { connection: re, isValid: ae } = Fp.isValid(H.nativeEvent, {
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
    const he = structuredClone(Q);
    delete he.inProgress, he.toPosition = he.toHandle ? he.toHandle.position : null, F == null || F(H, he), S.setState({ connectionClickStartHandle: null });
  };
  return y.jsx("div", { "data-handleid": k, "data-nodeid": C, "data-handlepos": t, "data-id": `${N}-${C}-${k}-${e}`, className: mt([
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
      clickconnecting: j,
      connectingfrom: D,
      connectingto: R,
      valid: X,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!B || z) && (B || Z ? a : s)
    }
  ]), onMouseDown: Y, onTouchStart: Y, onClick: P ? I : void 0, ref: w, ...g, children: p });
}
const ya = x.memo(_1(YR));
function GR({ data: e, isConnectable: t, sourcePosition: r = Pe.Bottom }) {
  return y.jsxs(y.Fragment, { children: [e == null ? void 0 : e.label, y.jsx(ya, { type: "source", position: r, isConnectable: t })] });
}
function XR({ data: e, isConnectable: t, targetPosition: r = Pe.Top, sourcePosition: i = Pe.Bottom }) {
  return y.jsxs(y.Fragment, { children: [y.jsx(ya, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, y.jsx(ya, { type: "source", position: i, isConnectable: t })] });
}
function KR() {
  return null;
}
function qR({ data: e, isConnectable: t, targetPosition: r = Pe.Top }) {
  return y.jsxs(y.Fragment, { children: [y.jsx(ya, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const Kc = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, d0 = {
  input: GR,
  default: XR,
  output: qR,
  group: KR
};
function QR(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const ZR = (e) => {
  const { width: t, height: r, x: i, y: s } = Ra(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: Pn(t) ? t : null,
    height: Pn(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function JR({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = Qe(), { width: s, height: a, transformString: c, userSelectionActive: u } = He(ZR, it), p = P1(), f = x.useRef(null);
  x.useEffect(() => {
    var w;
    r || (w = f.current) == null || w.focus({
      preventScroll: !0
    });
  }, [r]);
  const m = !u && s !== null && a !== null;
  if (N1({
    nodeRef: f,
    disabled: !m
  }), !m)
    return null;
  const h = e ? (w) => {
    const k = i.getState().nodes.filter((_) => _.selected);
    e(w, k);
  } : void 0, g = (w) => {
    Object.prototype.hasOwnProperty.call(Kc, w.key) && (w.preventDefault(), p({
      direction: Kc[w.key],
      factor: w.shiftKey ? 4 : 1
    }));
  };
  return y.jsx("div", { className: mt(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: c
  }, children: y.jsx("div", { ref: f, className: "react-flow__nodesselection-rect", onContextMenu: h, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : g, style: {
    width: s,
    height: a
  } }) });
}
const f0 = typeof window < "u" ? window : void 0, eI = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function I1({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, paneClickDistance: u, deleteKeyCode: p, selectionKeyCode: f, selectionOnDrag: m, selectionMode: h, onSelectionStart: g, onSelectionEnd: w, multiSelectionKeyCode: k, panActivationKeyCode: _, zoomActivationKeyCode: S, elementsSelectable: C, zoomOnScroll: P, zoomOnPinch: E, panOnScroll: N, panOnScrollSpeed: D, panOnScrollMode: R, zoomOnDoubleClick: j, panOnDrag: z, autoPanOnSelection: B, defaultViewport: Z, translateExtent: X, minZoom: U, maxZoom: Y, preventScrolling: I, onSelectionContextMenu: W, noWheelClassName: L, noPanClassName: H, disableKeyboardA11y: $, onViewportChange: F, isControlledViewport: A }) {
  const { nodesSelectionActive: T, userSelectionActive: O } = He(eI, it), ee = va(f, { target: f0 }), oe = va(_, { target: f0 }), J = oe || z, Q = oe || N, se = m && J !== !0, q = ee || O || se;
  return IR({ deleteKeyCode: p, multiSelectionKeyCode: k }), y.jsx(AR, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: P, zoomOnPinch: E, panOnScroll: Q, panActivationKeyPressed: oe, panOnScrollSpeed: D, panOnScrollMode: R, zoomOnDoubleClick: j, panOnDrag: !ee && J, defaultViewport: Z, translateExtent: X, minZoom: U, maxZoom: Y, zoomActivationKeyCode: S, preventScrolling: I, noWheelClassName: L, noPanClassName: H, onViewportChange: F, isControlledViewport: A, paneClickDistance: u, selectionOnDrag: se, children: y.jsxs(LR, { onSelectionStart: g, onSelectionEnd: w, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: c, panOnDrag: J, autoPanOnSelection: B, isSelecting: !!q, selectionMode: h, selectionKeyPressed: ee, paneClickDistance: u, selectionOnDrag: se, children: [e, T && y.jsx(JR, { onSelectionContextMenu: W, noPanClassName: H, disableKeyboardA11y: $ })] }) });
}
I1.displayName = "FlowRenderer";
const tI = x.memo(I1), nI = (e) => (t) => e ? Mh(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function rI(e) {
  return He(x.useCallback(nI(e), [e]), it);
}
const oI = (e) => e.updateNodeInternals;
function iI() {
  const e = He(oI), [t] = x.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
function sI({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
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
function aI({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: c, nodesDraggable: u, elementsSelectable: p, nodesConnectable: f, nodesFocusable: m, resizeObserver: h, noDragClassName: g, noPanClassName: w, disableKeyboardA11y: k, rfId: _, nodeTypes: S, nodeClickDistance: C, onError: P }) {
  const { node: E, internals: N, isParent: D } = He((q) => {
    const re = q.nodeLookup.get(e), ae = q.parentLookup.has(e);
    return {
      node: re,
      internals: re.internals,
      isParent: ae
    };
  }, it);
  let R = E.type || "default", j = (S == null ? void 0 : S[R]) || d0[R];
  j === void 0 && (P == null || P("003", Rn.error003(R)), R = "default", j = (S == null ? void 0 : S.default) || d0.default);
  const z = !!(E.draggable || u && typeof E.draggable > "u"), B = !!(E.selectable || p && typeof E.selectable > "u"), Z = !!(E.connectable || f && typeof E.connectable > "u"), X = !!(E.focusable || m && typeof E.focusable > "u"), U = Qe(), Y = Xw(E), I = sI({ node: E, nodeType: R, hasDimensions: Y, resizeObserver: h }), W = N1({
    nodeRef: I,
    disabled: E.hidden || !z,
    noDragClassName: g,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: B,
    nodeClickDistance: C
  }), L = P1();
  if (E.hidden)
    return null;
  const H = An(E), $ = QR(E), F = B || z || t || r || i || s, A = r ? (q) => r(q, { ...N.userNode }) : void 0, T = i ? (q) => i(q, { ...N.userNode }) : void 0, O = s ? (q) => s(q, { ...N.userNode }) : void 0, ee = a ? (q) => a(q, { ...N.userNode }) : void 0, oe = c ? (q) => c(q, { ...N.userNode }) : void 0, J = (q) => {
    const { selectNodesOnDrag: re, nodeDragThreshold: ae } = U.getState();
    B && (!re || !z || ae > 0) && Hp({
      id: e,
      store: U,
      nodeRef: I
    }), t && t(q, { ...N.userNode });
  }, Q = (q) => {
    if (!(Zw(q.nativeEvent) || k)) {
      if ($w.includes(q.key) && B) {
        const re = q.key === "Escape";
        Hp({
          id: e,
          store: U,
          unselect: re,
          nodeRef: I
        });
      } else if (z && E.selected && Object.prototype.hasOwnProperty.call(Kc, q.key)) {
        q.preventDefault();
        const { ariaLabelConfig: re } = U.getState();
        U.setState({
          ariaLiveMessage: re["node.a11yDescription.ariaLiveMessage"]({
            direction: q.key.replace("Arrow", "").toLowerCase(),
            x: ~~N.positionAbsolute.x,
            y: ~~N.positionAbsolute.y
          })
        }), L({
          direction: Kc[q.key],
          factor: q.shiftKey ? 4 : 1
        });
      }
    }
  }, se = () => {
    var fe;
    if (k || !((fe = I.current) != null && fe.matches(":focus-visible")))
      return;
    const { transform: q, width: re, height: ae, autoPanOnNodeFocus: he, setCenter: me } = U.getState();
    if (!he)
      return;
    Mh(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: re, height: ae }, q, !0).length > 0 || me(E.position.x + H.width / 2, E.position.y + H.height / 2, {
      zoom: q[2]
    });
  };
  return y.jsx("div", { className: mt([
    "react-flow__node",
    `react-flow__node-${R}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [w]: z
    },
    E.className,
    {
      selected: E.selected,
      selectable: B,
      parent: D,
      draggable: z,
      dragging: W
    }
  ]), ref: I, style: {
    zIndex: N.z,
    transform: `translate(${N.positionAbsolute.x}px,${N.positionAbsolute.y}px)`,
    pointerEvents: F ? "all" : "none",
    visibility: Y ? "visible" : "hidden",
    ...E.style,
    ...$
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: A, onMouseMove: T, onMouseLeave: O, onContextMenu: ee, onClick: J, onDoubleClick: oe, onKeyDown: X ? Q : void 0, tabIndex: X ? 0 : void 0, onFocus: X ? se : void 0, role: E.ariaRole ?? (X ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": k ? void 0 : `${v1}-${_}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: y.jsx(FR, { value: e, children: y.jsx(j, { id: e, data: E.data, type: R, positionAbsoluteX: N.positionAbsolute.x, positionAbsoluteY: N.positionAbsolute.y, selected: E.selected ?? !1, selectable: B, draggable: z, deletable: E.deletable ?? !0, isConnectable: Z, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: W, dragHandle: E.dragHandle, zIndex: N.z, parentId: E.parentId, ...H }) }) });
}
var lI = x.memo(aI);
const cI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function T1(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = He(cI, it), a = rI(e.onlyRenderVisibleElements), c = iI();
  return y.jsx("div", { className: "react-flow__nodes", style: mu, children: a.map((u) => (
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
    y.jsx(lI, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: c, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
T1.displayName = "NodeRenderer";
const uI = x.memo(T1);
function dI(e) {
  return He(x.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), c = r.nodeLookup.get(s.target);
        a && c && sM({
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
const fI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return y.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, pI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return y.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, p0 = {
  [Yc.Arrow]: fI,
  [Yc.ArrowClosed]: pI
};
function hI(e) {
  const t = Qe();
  return x.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(p0, e) ? p0[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", Rn.error009(e)), null);
  }, [e]);
}
const mI = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: c, orient: u = "auto-start-reverse" }) => {
  const p = hI(t);
  return p ? y.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: y.jsx(p, { color: r, strokeWidth: c }) }) : null;
}, j1 = ({ defaultColor: e, rfId: t }) => {
  const r = He((a) => a.edges), i = He((a) => a.defaultEdgeOptions), s = x.useMemo(() => mM(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? y.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: y.jsx("defs", { children: s.map((a) => y.jsx(mI, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
j1.displayName = "MarkerDefinitions";
var gI = x.memo(j1);
function A1({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: c = [2, 4], labelBgBorderRadius: u = 2, children: p, className: f, ...m }) {
  const [h, g] = x.useState({ x: 1, y: 0, width: 0, height: 0 }), w = mt(["react-flow__edge-textwrapper", f]), k = x.useRef(null);
  return x.useEffect(() => {
    if (k.current) {
      const _ = k.current.getBBox();
      g({
        x: _.x,
        y: _.y,
        width: _.width,
        height: _.height
      });
    }
  }, [r]), r ? y.jsxs("g", { transform: `translate(${e - h.width / 2} ${t - h.height / 2})`, className: w, visibility: h.width ? "visible" : "hidden", ...m, children: [s && y.jsx("rect", { width: h.width + 2 * c[0], x: -c[0], y: -c[1], height: h.height + 2 * c[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), y.jsx("text", { className: "react-flow__edge-text", y: h.height / 2, dy: "0.3em", ref: k, style: i, children: r }), p] }) : null;
}
A1.displayName = "EdgeText";
const vI = x.memo(A1);
function gu({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p, interactionWidth: f = 20, ...m }) {
  return y.jsxs(y.Fragment, { children: [y.jsx("path", { ...m, d: e, fill: "none", className: mt(["react-flow__edge-path", m.className]) }), f ? y.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: f, className: "react-flow__edge-interaction" }) : null, i && Pn(t) && Pn(r) ? y.jsx(vI, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: c, labelBgPadding: u, labelBgBorderRadius: p }) : null] });
}
function h0({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === Pe.Left || e === Pe.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function D1({ sourceX: e, sourceY: t, sourcePosition: r = Pe.Bottom, targetX: i, targetY: s, targetPosition: a = Pe.Top }) {
  const [c, u] = h0({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [p, f] = h0({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [m, h, g, w] = e1({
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
function O1(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c, targetPosition: u, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: k, markerEnd: _, markerStart: S, interactionWidth: C }) => {
    const [P, E, N] = D1({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), D = e.isInternal ? void 0 : t;
    return y.jsx(gu, { id: D, path: P, labelX: E, labelY: N, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: k, markerEnd: _, markerStart: S, interactionWidth: C });
  });
}
const yI = O1({ isInternal: !1 }), z1 = O1({ isInternal: !0 });
yI.displayName = "SimpleBezierEdge";
z1.displayName = "SimpleBezierEdgeInternal";
function L1(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, sourcePosition: w = Pe.Bottom, targetPosition: k = Pe.Top, markerEnd: _, markerStart: S, pathOptions: C, interactionWidth: P }) => {
    const [E, N, D] = zp({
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
    return y.jsx(gu, { id: R, path: E, labelX: N, labelY: D, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: _, markerStart: S, interactionWidth: P });
  });
}
const $1 = L1({ isInternal: !1 }), F1 = L1({ isInternal: !0 });
$1.displayName = "SmoothStepEdge";
F1.displayName = "SmoothStepEdgeInternal";
function H1(e) {
  return x.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return y.jsx($1, { ...r, id: i, pathOptions: x.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const xI = H1({ isInternal: !1 }), V1 = H1({ isInternal: !0 });
xI.displayName = "StepEdge";
V1.displayName = "StepEdgeInternal";
function B1(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: w, markerStart: k, interactionWidth: _ }) => {
    const [S, C, P] = r1({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return y.jsx(gu, { id: E, path: S, labelX: C, labelY: P, label: c, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: h, style: g, markerEnd: w, markerStart: k, interactionWidth: _ });
  });
}
const wI = B1({ isInternal: !1 }), W1 = B1({ isInternal: !0 });
wI.displayName = "StraightEdge";
W1.displayName = "StraightEdgeInternal";
function U1(e) {
  return x.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: c = Pe.Bottom, targetPosition: u = Pe.Top, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: k, markerEnd: _, markerStart: S, pathOptions: C, interactionWidth: P }) => {
    const [E, N, D] = t1({
      sourceX: r,
      sourceY: i,
      sourcePosition: c,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), R = e.isInternal ? void 0 : t;
    return y.jsx(gu, { id: R, path: E, labelX: N, labelY: D, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: h, labelBgPadding: g, labelBgBorderRadius: w, style: k, markerEnd: _, markerStart: S, interactionWidth: P });
  });
}
const bI = U1({ isInternal: !1 }), Y1 = U1({ isInternal: !0 });
bI.displayName = "BezierEdge";
Y1.displayName = "BezierEdgeInternal";
const m0 = {
  default: Y1,
  straight: W1,
  step: V1,
  smoothstep: F1,
  simplebezier: z1
}, g0 = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, kI = (e, t, r) => r === Pe.Left ? e - t : r === Pe.Right ? e + t : e, SI = (e, t, r) => r === Pe.Top ? e - t : r === Pe.Bottom ? e + t : e, v0 = "react-flow__edgeupdater";
function y0({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: c, type: u }) {
  return y.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: c, className: mt([v0, `${v0}-${u}`]), cx: kI(t, i, e), cy: SI(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function _I({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: c, sourcePosition: u, targetPosition: p, onReconnect: f, onReconnectStart: m, onReconnectEnd: h, setReconnecting: g, setUpdateHover: w }) {
  const k = Qe(), _ = (N, D) => {
    if (N.button !== 0)
      return;
    const { autoPanOnConnect: R, domNode: j, connectionMode: z, connectionRadius: B, lib: Z, onConnectStart: X, cancelConnection: U, nodeLookup: Y, rfId: I, panBy: W, updateConnection: L } = k.getState(), H = D.type === "target", $ = (T, O) => {
      g(!1), h == null || h(T, r, D.type, O);
    }, F = (T) => f == null ? void 0 : f(r, T), A = (T, O) => {
      g(!0), m == null || m(N, r, D.type), X == null || X(T, O);
    };
    Fp.onPointerDown(N.nativeEvent, {
      autoPanOnConnect: R,
      connectionMode: z,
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
        var O, ee;
        return ((ee = (O = k.getState()).isValidConnection) == null ? void 0 : ee.call(O, ...T)) ?? !0;
      },
      onConnect: F,
      onConnectStart: A,
      onConnectEnd: (...T) => {
        var O, ee;
        return (ee = (O = k.getState()).onConnectEnd) == null ? void 0 : ee.call(O, ...T);
      },
      onReconnectEnd: $,
      updateConnection: L,
      getTransform: () => k.getState().transform,
      getFromHandle: () => k.getState().connection.fromHandle,
      dragThreshold: k.getState().connectionDragThreshold,
      handleDomNode: N.currentTarget
    });
  }, S = (N) => _(N, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (N) => _(N, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), P = () => w(!0), E = () => w(!1);
  return y.jsxs(y.Fragment, { children: [(e === !0 || e === "source") && y.jsx(y0, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: S, onMouseEnter: P, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && y.jsx(y0, { position: p, centerX: a, centerY: c, radius: t, onMouseDown: C, onMouseEnter: P, onMouseOut: E, type: "target" })] });
}
function CI({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: w, rfId: k, edgeTypes: _, noPanClassName: S, onError: C, disableKeyboardA11y: P }) {
  let E = He((me) => me.edgeLookup.get(e));
  const N = He((me) => me.defaultEdgeOptions);
  E = N ? { ...N, ...E } : E;
  let D = E.type || "default", R = (_ == null ? void 0 : _[D]) || m0[D];
  R === void 0 && (C == null || C("011", Rn.error011(D)), D = "default", R = (_ == null ? void 0 : _.default) || m0.default);
  const j = !!(E.focusable || t && typeof E.focusable > "u"), z = typeof h < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), B = !!(E.selectable || i && typeof E.selectable > "u"), Z = x.useRef(null), [X, U] = x.useState(!1), [Y, I] = x.useState(!1), W = Qe(), { zIndex: L = E.zIndex, sourceX: H, sourceY: $, targetX: F, targetY: A, sourcePosition: T, targetPosition: O } = He(x.useCallback((me) => {
    const ce = me.nodeLookup.get(E.source), fe = me.nodeLookup.get(E.target);
    if (!ce || !fe)
      return g0;
    const ye = hM({
      id: e,
      sourceNode: ce,
      targetNode: fe,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: me.connectionMode,
      onError: C
    }), Te = iM({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: ce,
      targetNode: fe,
      elevateOnSelect: me.elevateEdgesOnSelect,
      zIndexMode: me.zIndexMode
    });
    return {
      ...ye || g0,
      zIndex: Te
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), it), ee = x.useMemo(() => E.markerStart ? `url('#${Lp(E.markerStart, k)}')` : void 0, [E.markerStart, k]), oe = x.useMemo(() => E.markerEnd ? `url('#${Lp(E.markerEnd, k)}')` : void 0, [E.markerEnd, k]);
  if (E.hidden || H === null || $ === null || F === null || A === null)
    return null;
  const J = (me) => {
    var Te;
    const { addSelectedEdges: ce, unselectNodesAndEdges: fe, multiSelectionActive: ye } = W.getState();
    B && (W.setState({ nodesSelectionActive: !1 }), E.selected && ye ? (fe({ nodes: [], edges: [E] }), (Te = Z.current) == null || Te.blur()) : ce([e])), s && s(me, E);
  }, Q = a ? (me) => {
    a(me, { ...E });
  } : void 0, se = c ? (me) => {
    c(me, { ...E });
  } : void 0, q = u ? (me) => {
    u(me, { ...E });
  } : void 0, re = p ? (me) => {
    p(me, { ...E });
  } : void 0, ae = f ? (me) => {
    f(me, { ...E });
  } : void 0, he = (me) => {
    var ce;
    if (!P && $w.includes(me.key) && B) {
      const { unselectNodesAndEdges: fe, addSelectedEdges: ye } = W.getState();
      me.key === "Escape" ? ((ce = Z.current) == null || ce.blur(), fe({ edges: [E] })) : ye([e]);
    }
  };
  return y.jsx("svg", { style: { zIndex: L }, children: y.jsxs("g", { className: mt([
    "react-flow__edge",
    `react-flow__edge-${D}`,
    E.className,
    S,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !B && !s,
      updating: X,
      selectable: B
    }
  ]), onClick: J, onDoubleClick: Q, onContextMenu: se, onMouseEnter: q, onMouseMove: re, onMouseLeave: ae, onKeyDown: j ? he : void 0, tabIndex: j ? 0 : void 0, role: E.ariaRole ?? (j ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": j ? `${y1}-${k}` : void 0, ref: Z, ...E.domAttributes, children: [!Y && y.jsx(R, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: B, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: H, sourceY: $, targetX: F, targetY: A, sourcePosition: T, targetPosition: O, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: ee, markerEnd: oe, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), z && y.jsx(_I, { edge: E, isReconnectable: z, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: w, sourceX: H, sourceY: $, targetX: F, targetY: A, sourcePosition: T, targetPosition: O, setUpdateHover: U, setReconnecting: I })] }) });
}
var EI = x.memo(CI);
const NI = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function G1({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: c, onEdgeMouseEnter: u, onEdgeMouseMove: p, onEdgeMouseLeave: f, onEdgeClick: m, reconnectRadius: h, onEdgeDoubleClick: g, onReconnectStart: w, onReconnectEnd: k, disableKeyboardA11y: _ }) {
  const { edgesFocusable: S, edgesReconnectable: C, elementsSelectable: P, onError: E } = He(NI, it), N = dI(t);
  return y.jsxs("div", { className: "react-flow__edges", children: [y.jsx(gI, { defaultColor: e, rfId: r }), N.map((D) => y.jsx(EI, { id: D, edgesFocusable: S, edgesReconnectable: C, elementsSelectable: P, noPanClassName: s, onReconnect: a, onContextMenu: c, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, onClick: m, reconnectRadius: h, onDoubleClick: g, onReconnectStart: w, onReconnectEnd: k, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: _ }, D))] });
}
G1.displayName = "EdgeRenderer";
const PI = x.memo(G1), x0 = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function MI({ children: e }) {
  const t = Qe(), r = x.useRef(null), [i] = x.useState(() => t.getState().transform);
  return C1(() => {
    let s = null;
    const a = () => {
      const c = t.getState().transform;
      s && c[0] === s[0] && c[1] === s[1] && c[2] === s[2] || (s = c, r.current && (r.current.style.transform = x0(c)));
    };
    return a(), t.subscribe(a);
  }, [t]), y.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: x0(i) }, children: e });
}
function RI(e) {
  const t = rs(), r = x.useRef(!1);
  x.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const II = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function TI(e) {
  const t = He(II), r = Qe();
  return x.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function jI(e) {
  return e.connection.inProgress ? { ...e.connection, to: Ta(e.connection.to, e.transform) } : { ...e.connection };
}
function AI(e) {
  return jI;
}
function DI(e) {
  const t = AI();
  return He(t, it);
}
const OI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function zI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: c, isValid: u, inProgress: p } = He(OI, it);
  return !(a && s && p) ? null : y.jsx("svg", { style: e, width: a, height: c, className: "react-flow__connectionline react-flow__container", children: y.jsx("g", { className: mt(["react-flow__connection", qw(u)]), children: y.jsx(X1, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const X1 = ({ style: e, type: t = qr.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: c, fromHandle: u, fromPosition: p, to: f, toNode: m, toHandle: h, toPosition: g, pointer: w } = DI();
  if (!s)
    return;
  if (r)
    return y.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: c, fromHandle: u, fromX: a.x, fromY: a.y, toX: f.x, toY: f.y, fromPosition: p, toPosition: g, connectionStatus: qw(i), toNode: m, toHandle: h, pointer: w });
  let k = "";
  const _ = {
    sourceX: a.x,
    sourceY: a.y,
    sourcePosition: p,
    targetX: f.x,
    targetY: f.y,
    targetPosition: g
  };
  switch (t) {
    case qr.Bezier:
      [k] = t1(_);
      break;
    case qr.SimpleBezier:
      [k] = D1(_);
      break;
    case qr.Step:
      [k] = zp({
        ..._,
        borderRadius: 0
      });
      break;
    case qr.SmoothStep:
      [k] = zp(_);
      break;
    default:
      [k] = r1(_);
  }
  return y.jsx("path", { d: k, fill: "none", className: "react-flow__connection-path", style: e });
};
X1.displayName = "ConnectionLine";
const LI = {};
function w0(e = LI) {
  x.useRef(e), Qe(), x.useEffect(() => {
  }, [e]);
}
function $I() {
  Qe(), x.useRef(!1), x.useEffect(() => {
  }, []);
}
function K1({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: c, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, onSelectionContextMenu: h, onSelectionStart: g, onSelectionEnd: w, connectionLineType: k, connectionLineStyle: _, connectionLineComponent: S, connectionLineContainerStyle: C, selectionKeyCode: P, selectionOnDrag: E, selectionMode: N, multiSelectionKeyCode: D, panActivationKeyCode: R, zoomActivationKeyCode: j, deleteKeyCode: z, onlyRenderVisibleElements: B, elementsSelectable: Z, defaultViewport: X, translateExtent: U, minZoom: Y, maxZoom: I, preventScrolling: W, defaultMarkerColor: L, zoomOnScroll: H, zoomOnPinch: $, panOnScroll: F, panOnScrollSpeed: A, panOnScrollMode: T, zoomOnDoubleClick: O, panOnDrag: ee, autoPanOnSelection: oe, onPaneClick: J, onPaneMouseEnter: Q, onPaneMouseMove: se, onPaneMouseLeave: q, onPaneScroll: re, onPaneContextMenu: ae, paneClickDistance: he, nodeClickDistance: me, onEdgeContextMenu: ce, onEdgeMouseEnter: fe, onEdgeMouseMove: ye, onEdgeMouseLeave: Te, reconnectRadius: Me, onReconnect: Ke, onReconnectStart: st, onReconnectEnd: lt, noDragClassName: le, noWheelClassName: ve, noPanClassName: Ee, disableKeyboardA11y: Ae, nodeExtent: De, rfId: ze, viewport: gt, onViewportChange: ft, nodesDraggable: Vt }) {
  return w0(e), w0(t), $I(), RI(r), TI(gt), y.jsx(tI, { onPaneClick: J, onPaneMouseEnter: Q, onPaneMouseMove: se, onPaneMouseLeave: q, onPaneContextMenu: ae, onPaneScroll: re, paneClickDistance: he, deleteKeyCode: z, selectionKeyCode: P, selectionOnDrag: E, selectionMode: N, onSelectionStart: g, onSelectionEnd: w, multiSelectionKeyCode: D, panActivationKeyCode: R, zoomActivationKeyCode: j, elementsSelectable: Z, zoomOnScroll: H, zoomOnPinch: $, zoomOnDoubleClick: O, panOnScroll: F, panOnScrollSpeed: A, panOnScrollMode: T, panOnDrag: ee, autoPanOnSelection: oe, defaultViewport: X, translateExtent: U, minZoom: Y, maxZoom: I, onSelectionContextMenu: h, preventScrolling: W, noDragClassName: le, noWheelClassName: ve, noPanClassName: Ee, disableKeyboardA11y: Ae, onViewportChange: ft, isControlledViewport: !!gt, children: y.jsxs(MI, { children: [y.jsx(PI, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: c, onReconnect: Ke, onReconnectStart: st, onReconnectEnd: lt, onlyRenderVisibleElements: B, onEdgeContextMenu: ce, onEdgeMouseEnter: fe, onEdgeMouseMove: ye, onEdgeMouseLeave: Te, reconnectRadius: Me, defaultMarkerColor: L, noPanClassName: Ee, disableKeyboardA11y: Ae, rfId: ze }), y.jsx(zI, { style: _, type: k, component: S, containerStyle: C }), y.jsx("div", { className: "react-flow__edgelabel-renderer" }), y.jsx(uI, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, nodeClickDistance: me, onlyRenderVisibleElements: B, noPanClassName: Ee, noDragClassName: le, disableKeyboardA11y: Ae, nodeExtent: De, rfId: ze, nodesDraggable: Vt }), y.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
K1.displayName = "GraphView";
const FI = x.memo(K1), HI = Gw(), b0 = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p = 0.5, maxZoom: f = 2, nodeOrigin: m, nodeExtent: h, zIndexMode: g = "basic" } = {}) => {
  const w = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), S = /* @__PURE__ */ new Map(), C = i ?? t ?? [], P = r ?? e ?? [], E = m ?? [0, 0], N = h ?? pa;
  s1(_, S, C);
  const { nodesInitialized: D } = $p(P, w, k, {
    nodeOrigin: E,
    nodeExtent: N,
    zIndexMode: g
  });
  let R = [0, 0, 1];
  if (c && s && a) {
    const j = Ra(w, {
      filter: (X) => !!((X.width || X.initialWidth) && (X.height || X.initialHeight))
    }), { x: z, y: B, zoom: Z } = Ih(j, s, a, p, f, (u == null ? void 0 : u.padding) ?? 0.1);
    R = [z, B, Z];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: R,
    nodes: P,
    nodesInitialized: D,
    nodeLookup: w,
    parentLookup: k,
    edges: C,
    edgeLookup: S,
    connectionLookup: _,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: r !== void 0,
    hasDefaultEdges: i !== void 0,
    panZoom: null,
    minZoom: p,
    maxZoom: f,
    translateExtent: pa,
    nodeExtent: N,
    nodesSelectionActive: !1,
    userSelectionActive: !1,
    userSelectionRect: null,
    connectionMode: Ki.Strict,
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
    connection: { ...Hw },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: HI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: Fw,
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
}, VI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: c, fitViewOptions: u, minZoom: p, maxZoom: f, nodeOrigin: m, nodeExtent: h, zIndexMode: g }) => rR((w, k) => {
  async function _() {
    const { nodeLookup: S, panZoom: C, fitViewOptions: P, fitViewResolver: E, width: N, height: D, minZoom: R, maxZoom: j } = k();
    C && (await ZP({
      nodes: S,
      width: N,
      height: D,
      panZoom: C,
      minZoom: R,
      maxZoom: j
    }, P), E == null || E.resolve(!0), w({ fitViewResolver: null }));
  }
  return {
    ...b0({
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
    setNodes: (S) => {
      const { nodeLookup: C, parentLookup: P, nodeOrigin: E, nodeExtent: N, elevateNodesOnSelect: D, fitViewQueued: R, zIndexMode: j, nodesSelectionActive: z } = k(), { nodesInitialized: B, hasSelectedNodes: Z } = $p(S, C, P, {
        nodeOrigin: E,
        nodeExtent: N,
        elevateNodesOnSelect: D,
        checkEquality: !0,
        zIndexMode: j
      }), X = z && Z;
      R && B ? (_(), w({
        nodes: S,
        nodesInitialized: B,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: X
      })) : w({ nodes: S, nodesInitialized: B, nodesSelectionActive: X });
    },
    setEdges: (S) => {
      const { connectionLookup: C, edgeLookup: P } = k();
      s1(C, P, S), w({ edges: S });
    },
    setDefaultNodesAndEdges: (S, C) => {
      if (S) {
        const { setNodes: P } = k();
        P(S), w({ hasDefaultNodes: !0 });
      }
      if (C) {
        const { setEdges: P } = k();
        P(C), w({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registered at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (S) => {
      const { triggerNodeChanges: C, nodeLookup: P, parentLookup: E, domNode: N, nodeOrigin: D, nodeExtent: R, debug: j, fitViewQueued: z, zIndexMode: B } = k(), { changes: Z, updatedInternals: X } = kM(S, P, E, N, D, R, B);
      X && (yM(P, E, { nodeOrigin: D, nodeExtent: R, zIndexMode: B }), z ? (_(), w({ fitViewQueued: !1, fitViewOptions: void 0 })) : w({}), (Z == null ? void 0 : Z.length) > 0 && (j && console.log("React Flow: trigger node changes", Z), C == null || C(Z)));
    },
    updateNodePositions: (S, C = !1) => {
      const P = [];
      let E = [];
      const { nodeLookup: N, triggerNodeChanges: D, connection: R, updateConnection: j, onNodesChangeMiddlewareMap: z } = k();
      for (const [B, Z] of S) {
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
        U && X.parentId && P.push({
          id: B,
          parentId: X.parentId,
          rect: {
            ...Z.internals.positionAbsolute,
            width: Z.measured.width ?? 0,
            height: Z.measured.height ?? 0
          }
        }), E.push(Y);
      }
      if (P.length > 0) {
        const { parentLookup: B, nodeOrigin: Z } = k(), X = zh(P, N, B, Z);
        E.push(...X);
      }
      for (const B of z.values())
        E = B(E);
      D(E);
    },
    triggerNodeChanges: (S) => {
      const { onNodesChange: C, setNodes: P, nodes: E, hasDefaultNodes: N, debug: D } = k();
      if (S != null && S.length) {
        if (N) {
          const R = b1(S, E);
          P(R);
        }
        D && console.log("React Flow: trigger node changes", S), C == null || C(S);
      }
    },
    triggerEdgeChanges: (S) => {
      const { onEdgesChange: C, setEdges: P, edges: E, hasDefaultEdges: N, debug: D } = k();
      if (S != null && S.length) {
        if (N) {
          const R = k1(S, E);
          P(R);
        }
        D && console.log("React Flow: trigger edge changes", S), C == null || C(S);
      }
    },
    addSelectedNodes: (S) => {
      const { multiSelectionActive: C, edgeLookup: P, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: D } = k();
      if (C) {
        const R = S.map((j) => Io(j, !0));
        N(R);
        return;
      }
      N(Li(E, /* @__PURE__ */ new Set([...S]))), D(Li(P));
    },
    addSelectedEdges: (S) => {
      const { multiSelectionActive: C, edgeLookup: P, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: D } = k();
      if (C) {
        const R = S.map((j) => Io(j, !0));
        D(R);
        return;
      }
      D(Li(P, /* @__PURE__ */ new Set([...S]))), N(Li(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: S, edges: C } = {}) => {
      const { edges: P, nodes: E, nodeLookup: N, triggerNodeChanges: D, triggerEdgeChanges: R } = k(), j = S || E, z = C || P, B = [];
      for (const X of j)
        X.selected && B.push(Io(X.id, !1));
      const Z = [];
      for (const X of z)
        X.selected && Z.push(Io(X.id, !1));
      D(B), R(Z);
    },
    setMinZoom: (S) => {
      const { panZoom: C, maxZoom: P } = k();
      C == null || C.setScaleExtent([S, P]), w({ minZoom: S });
    },
    setMaxZoom: (S) => {
      const { panZoom: C, minZoom: P } = k();
      C == null || C.setScaleExtent([P, S]), w({ maxZoom: S });
    },
    setTranslateExtent: (S) => {
      var C;
      (C = k().panZoom) == null || C.setTranslateExtent(S), w({ translateExtent: S });
    },
    resetSelectedElements: () => {
      const { edges: S, nodes: C, triggerNodeChanges: P, triggerEdgeChanges: E, elementsSelectable: N } = k();
      if (!N)
        return;
      const D = C.reduce((j, z) => z.selected ? [...j, Io(z.id, !1)] : j, []), R = S.reduce((j, z) => z.selected ? [...j, Io(z.id, !1)] : j, []);
      P(D), E(R);
    },
    setNodeExtent: (S) => {
      const { nodes: C, nodeLookup: P, parentLookup: E, nodeOrigin: N, elevateNodesOnSelect: D, nodeExtent: R, zIndexMode: j } = k();
      S[0][0] === R[0][0] && S[0][1] === R[0][1] && S[1][0] === R[1][0] && S[1][1] === R[1][1] || ($p(C, P, E, {
        nodeOrigin: N,
        nodeExtent: S,
        elevateNodesOnSelect: D,
        checkEquality: !1,
        zIndexMode: j
      }), w({ nodeExtent: S }));
    },
    panBy: (S) => {
      const { transform: C, width: P, height: E, panZoom: N, translateExtent: D } = k();
      return SM({ delta: S, panZoom: N, transform: C, translateExtent: D, width: P, height: E });
    },
    setCenter: async (S, C, P) => {
      const { width: E, height: N, maxZoom: D, panZoom: R } = k();
      if (!R)
        return !1;
      const j = typeof (P == null ? void 0 : P.zoom) < "u" ? P.zoom : D;
      return await R.setViewport({
        x: E / 2 - S * j,
        y: N / 2 - C * j,
        zoom: j
      }, { duration: P == null ? void 0 : P.duration, ease: P == null ? void 0 : P.ease, interpolate: P == null ? void 0 : P.interpolate }), !0;
    },
    cancelConnection: () => {
      w({
        connection: { ...Hw }
      });
    },
    updateConnection: (S) => {
      w({ connection: S });
    },
    reset: () => w({ ...b0() })
  };
}, Object.is);
function q1({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: c, initialMaxZoom: u, initialFitViewOptions: p, fitView: f, nodeOrigin: m, nodeExtent: h, zIndexMode: g, children: w }) {
  const [k] = x.useState(() => VI({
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
  return y.jsx(oR, { value: k, children: y.jsx(NR, { children: y.jsx(VR, { children: w }) }) });
}
function BI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: c, fitView: u, fitViewOptions: p, minZoom: f, maxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: w }) {
  return x.useContext(pu) ? y.jsx(y.Fragment, { children: e }) : y.jsx(q1, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: c, fitView: u, initialFitViewOptions: p, initialMinZoom: f, initialMaxZoom: m, nodeOrigin: h, nodeExtent: g, zIndexMode: w, children: e });
}
const WI = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function UI({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: c, onNodeClick: u, onEdgeClick: p, onInit: f, onMove: m, onMoveStart: h, onMoveEnd: g, onConnect: w, onConnectStart: k, onConnectEnd: _, onClickConnectStart: S, onClickConnectEnd: C, onNodeMouseEnter: P, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: D, onNodeDoubleClick: R, onNodeDragStart: j, onNodeDrag: z, onNodeDragStop: B, onNodesDelete: Z, onEdgesDelete: X, onDelete: U, onSelectionChange: Y, onSelectionDragStart: I, onSelectionDrag: W, onSelectionDragStop: L, onSelectionContextMenu: H, onSelectionStart: $, onSelectionEnd: F, onBeforeDelete: A, connectionMode: T, connectionLineType: O = qr.Bezier, connectionLineStyle: ee, connectionLineComponent: oe, connectionLineContainerStyle: J, deleteKeyCode: Q = "Backspace", selectionKeyCode: se = "Shift", selectionOnDrag: q = !1, selectionMode: re = ha.Full, panActivationKeyCode: ae = "Space", multiSelectionKeyCode: he = ga() ? "Meta" : "Control", zoomActivationKeyCode: me = ga() ? "Meta" : "Control", snapToGrid: ce, snapGrid: fe, onlyRenderVisibleElements: ye = !1, selectNodesOnDrag: Te, nodesDraggable: Me, autoPanOnNodeFocus: Ke, nodesConnectable: st, nodesFocusable: lt, nodeOrigin: le = x1, edgesFocusable: ve, edgesReconnectable: Ee, elementsSelectable: Ae = !0, defaultViewport: De = vR, minZoom: ze = 0.5, maxZoom: gt = 2, translateExtent: ft = pa, preventScrolling: Vt = !0, nodeExtent: It, defaultMarkerColor: qt = "#b1b1b7", zoomOnScroll: Ot = !0, zoomOnPinch: yn = !0, panOnScroll: lo = !1, panOnScrollSpeed: zt = 0.5, panOnScrollMode: co = Do.Free, zoomOnDoubleClick: us = !0, panOnDrag: ds = !0, onPaneClick: fs, onPaneMouseEnter: ps, onPaneMouseMove: Cr, onPaneMouseLeave: Er, onPaneScroll: Wa, onPaneContextMenu: Ua, paneClickDistance: Ya = 1, nodeClickDistance: Ga = 0, children: Xa, onReconnect: hs, onReconnectStart: Ka, onReconnectEnd: uo, onEdgeContextMenu: ms, onEdgeDoubleClick: fo, onEdgeMouseEnter: Vu, onEdgeMouseMove: po, onEdgeMouseLeave: Zo, reconnectRadius: Jo = 10, onNodesChange: gs, onEdgesChange: Bu, noDragClassName: Wu = "nodrag", noWheelClassName: Uu = "nowheel", noPanClassName: Dn = "nopan", fitView: vs, fitViewOptions: ys, connectOnClick: Yu, attributionPosition: qa, proOptions: Qa, defaultEdgeOptions: Za, elevateNodesOnSelect: Ja = !0, elevateEdgesOnSelect: Gu = !1, disableKeyboardA11y: el = !1, autoPanOnConnect: nt, autoPanOnNodeDrag: Xu, autoPanOnSelection: xs = !0, autoPanSpeed: tl, connectionRadius: ei, isValidConnection: Ku, onError: nl, style: ti, id: Qt, nodeDragThreshold: qu, connectionDragThreshold: Zt, viewport: Qu, onViewportChange: Zu, width: Ju, height: ni, colorMode: ri = "light", debug: ho, onScroll: Zn, ariaLabelConfig: ed, zIndexMode: rl = "basic", ...ws }, ol) {
  const mo = Qt || "1", go = bR(ri), td = x.useCallback((oi) => {
    oi.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), Zn == null || Zn(oi);
  }, [Zn]);
  return y.jsx("div", { "data-testid": "rf__wrapper", ...ws, onScroll: td, style: { ...ti, ...WI }, ref: ol, className: mt(["react-flow", s, go]), id: Qt, role: "application", children: y.jsxs(BI, { nodes: e, edges: t, width: Ju, height: ni, fitView: vs, fitViewOptions: ys, minZoom: ze, maxZoom: gt, nodeOrigin: le, nodeExtent: It, zIndexMode: rl, children: [y.jsx(wR, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: w, onConnectStart: k, onConnectEnd: _, onClickConnectStart: S, onClickConnectEnd: C, nodesDraggable: Me, autoPanOnNodeFocus: Ke, nodesConnectable: st, nodesFocusable: lt, edgesFocusable: ve, edgesReconnectable: Ee, elementsSelectable: Ae, elevateNodesOnSelect: Ja, elevateEdgesOnSelect: Gu, minZoom: ze, maxZoom: gt, nodeExtent: It, onNodesChange: gs, onEdgesChange: Bu, snapToGrid: ce, snapGrid: fe, connectionMode: T, translateExtent: ft, connectOnClick: Yu, defaultEdgeOptions: Za, fitView: vs, fitViewOptions: ys, onNodesDelete: Z, onEdgesDelete: X, onDelete: U, onNodeDragStart: j, onNodeDrag: z, onNodeDragStop: B, onSelectionDrag: W, onSelectionDragStart: I, onSelectionDragStop: L, onMove: m, onMoveStart: h, onMoveEnd: g, noPanClassName: Dn, nodeOrigin: le, rfId: mo, autoPanOnConnect: nt, autoPanOnNodeDrag: Xu, autoPanSpeed: tl, onError: nl, connectionRadius: ei, isValidConnection: Ku, selectNodesOnDrag: Te, nodeDragThreshold: qu, connectionDragThreshold: Zt, onBeforeDelete: A, debug: ho, ariaLabelConfig: ed, zIndexMode: rl }), y.jsx(FI, { onInit: f, onNodeClick: u, onEdgeClick: p, onNodeMouseEnter: P, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: D, onNodeDoubleClick: R, nodeTypes: a, edgeTypes: c, connectionLineType: O, connectionLineStyle: ee, connectionLineComponent: oe, connectionLineContainerStyle: J, selectionKeyCode: se, selectionOnDrag: q, selectionMode: re, deleteKeyCode: Q, multiSelectionKeyCode: he, panActivationKeyCode: ae, zoomActivationKeyCode: me, onlyRenderVisibleElements: ye, defaultViewport: De, translateExtent: ft, minZoom: ze, maxZoom: gt, preventScrolling: Vt, zoomOnScroll: Ot, zoomOnPinch: yn, zoomOnDoubleClick: us, panOnScroll: lo, panOnScrollSpeed: zt, panOnScrollMode: co, panOnDrag: ds, autoPanOnSelection: xs, onPaneClick: fs, onPaneMouseEnter: ps, onPaneMouseMove: Cr, onPaneMouseLeave: Er, onPaneScroll: Wa, onPaneContextMenu: Ua, paneClickDistance: Ya, nodeClickDistance: Ga, onSelectionContextMenu: H, onSelectionStart: $, onSelectionEnd: F, onReconnect: hs, onReconnectStart: Ka, onReconnectEnd: uo, onEdgeContextMenu: ms, onEdgeDoubleClick: fo, onEdgeMouseEnter: Vu, onEdgeMouseMove: po, onEdgeMouseLeave: Zo, reconnectRadius: Jo, defaultMarkerColor: qt, noDragClassName: Wu, noWheelClassName: Uu, noPanClassName: Dn, rfId: mo, disableKeyboardA11y: el, nodeExtent: It, viewport: Qu, onViewportChange: Zu, nodesDraggable: Me }), y.jsx(gR, { onSelectionChange: Y }), Xa, y.jsx(dR, { proOptions: Qa, position: qa }), y.jsx(uR, { rfId: mo, disableKeyboardA11y: el })] }) });
}
var YI = _1(UI);
function GI() {
  const e = Qe();
  return x.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((c) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${c}"]`);
      u && a.set(c, { id: c, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function XI(e) {
  const [t, r] = x.useState(e), i = x.useCallback((s) => r((a) => b1(s, a)), []);
  return [t, r, i];
}
function KI(e) {
  const [t, r] = x.useState(e), i = x.useCallback((s) => r((a) => k1(s, a)), []);
  return [t, r, i];
}
function qI({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return y.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: mt(["react-flow__background-pattern", r, i]) });
}
function QI({ radius: e, className: t }) {
  return y.jsx("circle", { cx: e, cy: e, r: e, className: mt(["react-flow__background-pattern", "dots", t]) });
}
var hr;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(hr || (hr = {}));
const ZI = {
  [hr.Dots]: 1,
  [hr.Lines]: 1,
  [hr.Cross]: 6
}, JI = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function Q1({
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
  const h = x.useRef(null), { transform: g, patternId: w } = He(JI, it), k = i || ZI[t], _ = t === hr.Dots, S = t === hr.Cross, C = Array.isArray(r) ? r : [r, r], P = [C[0] * g[2] || 1, C[1] * g[2] || 1], E = k * g[2], N = Array.isArray(a) ? a : [a, a], D = S ? [E, E] : P, R = [
    N[0] * g[2] + D[0] / 2,
    N[1] * g[2] + D[1] / 2
  ], j = `${w}${e || ""}`;
  return y.jsxs("svg", { className: mt(["react-flow__background", f]), style: {
    ...p,
    ...mu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": c
  }, ref: h, "data-testid": "rf__background", children: [y.jsx("pattern", { id: j, x: g[0] % P[0], y: g[1] % P[1], width: P[0], height: P[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${R[0]},-${R[1]})`, children: _ ? y.jsx(QI, { radius: E / 2, className: m }) : y.jsx(qI, { dimensions: D, lineWidth: s, variant: t, className: m }) }), y.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${j})` })] });
}
Q1.displayName = "Background";
const eT = x.memo(Q1);
function tT() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: y.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function nT() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: y.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function rT() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: y.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function oT() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: y.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function iT() {
  return y.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: y.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function mc({ children: e, className: t, ...r }) {
  return y.jsx("button", { type: "button", className: mt(["react-flow__controls-button", t]), ...r, children: e });
}
const sT = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function Z1({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: c, onFitView: u, onInteractiveChange: p, className: f, children: m, position: h = "bottom-left", orientation: g = "vertical", "aria-label": w }) {
  const k = Qe(), { isInteractive: _, minZoomReached: S, maxZoomReached: C, ariaLabelConfig: P } = He(sT, it), { zoomIn: E, zoomOut: N, fitView: D } = rs(), R = () => {
    E(), a == null || a();
  }, j = () => {
    N(), c == null || c();
  }, z = () => {
    D(s), u == null || u();
  }, B = () => {
    k.setState({
      nodesDraggable: !_,
      nodesConnectable: !_,
      elementsSelectable: !_
    }), p == null || p(!_);
  }, Z = g === "horizontal" ? "horizontal" : "vertical";
  return y.jsxs(hu, { className: mt(["react-flow__controls", Z, f]), position: h, style: e, "data-testid": "rf__controls", "aria-label": w ?? P["controls.ariaLabel"], children: [t && y.jsxs(y.Fragment, { children: [y.jsx(mc, { onClick: R, className: "react-flow__controls-zoomin", title: P["controls.zoomIn.ariaLabel"], "aria-label": P["controls.zoomIn.ariaLabel"], disabled: C, children: y.jsx(tT, {}) }), y.jsx(mc, { onClick: j, className: "react-flow__controls-zoomout", title: P["controls.zoomOut.ariaLabel"], "aria-label": P["controls.zoomOut.ariaLabel"], disabled: S, children: y.jsx(nT, {}) })] }), r && y.jsx(mc, { className: "react-flow__controls-fitview", onClick: z, title: P["controls.fitView.ariaLabel"], "aria-label": P["controls.fitView.ariaLabel"], children: y.jsx(rT, {}) }), i && y.jsx(mc, { className: "react-flow__controls-interactive", onClick: B, title: P["controls.interactive.ariaLabel"], "aria-label": P["controls.interactive.ariaLabel"], children: _ ? y.jsx(iT, {}) : y.jsx(oT, {}) }), m] });
}
Z1.displayName = "Controls";
const aT = x.memo(Z1);
function lT({ id: e, x: t, y: r, width: i, height: s, style: a, color: c, strokeColor: u, strokeWidth: p, className: f, borderRadius: m, shapeRendering: h, selected: g, onClick: w }) {
  const { background: k, backgroundColor: _ } = a || {}, S = c || k || _;
  return y.jsx("rect", { className: mt(["react-flow__minimap-node", { selected: g }, f]), x: t, y: r, rx: m, ry: m, width: i, height: s, style: {
    fill: S,
    stroke: u,
    strokeWidth: p
  }, shapeRendering: h, onClick: w ? (C) => w(C, e) : void 0 });
}
const cT = x.memo(lT), uT = (e) => e.nodes.map((t) => t.id), np = (e) => e instanceof Function ? e : () => e;
function dT({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = cT,
  onClick: c
}) {
  const u = He(uT, it), p = np(t), f = np(e), m = np(r), h = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return y.jsx(y.Fragment, { children: u.map((g) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    y.jsx(pT, { id: g, nodeColorFunc: p, nodeStrokeColorFunc: f, nodeClassNameFunc: m, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: c, shapeRendering: h }, g)
  )) });
}
function fT({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: c, NodeComponent: u, onClick: p }) {
  const { node: f, x: m, y: h, width: g, height: w } = He((k) => {
    const _ = k.nodeLookup.get(e);
    if (!_)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const S = _.internals.userNode, { x: C, y: P } = _.internals.positionAbsolute, { width: E, height: N } = An(S);
    return {
      node: S,
      x: C,
      y: P,
      width: E,
      height: N
    };
  }, it);
  return !f || f.hidden || !Xw(f) ? null : y.jsx(u, { x: m, y: h, width: g, height: w, style: f.style, selected: !!f.selected, className: i(f), color: t(f), borderRadius: s, strokeColor: r(f), strokeWidth: a, shapeRendering: c, onClick: p, id: f.id });
}
const pT = x.memo(fT);
var hT = x.memo(dT);
const mT = 200, gT = 150, vT = (e) => !e.hidden, yT = (e) => {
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
    boundingRect: r ? Uw(Ra(e.nodeLookup, { filter: vT }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, k0 = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, xT = (e, t) => k0(e.viewBB, t.viewBB) && k0(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, wT = "react-flow__minimap-desc";
function J1({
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
  pannable: _ = !1,
  zoomable: S = !1,
  ariaLabel: C,
  inversePan: P,
  zoomStep: E = 1,
  offsetScale: N = 5
}) {
  const D = Qe(), R = x.useRef(null), { boundingRect: j, panZoom: z, viewBB: B, rfId: Z, translateExtent: X, flowWidth: U, flowHeight: Y, ariaLabelConfig: I } = He(yT, xT), W = (e == null ? void 0 : e.width) ?? mT, L = (e == null ? void 0 : e.height) ?? gT, H = j.width / W, $ = j.height / L, F = Math.max(H, $), A = F * W, T = F * L, O = N * F, ee = j.x - (A - j.width) / 2 - O, oe = j.y - (T - j.height) / 2 - O, J = A + O * 2, Q = T + O * 2, se = `${wT}-${Z}`, q = x.useRef(0), re = x.useRef();
  q.current = F, x.useEffect(() => {
    const fe = D.getState().panZoom;
    if (R.current && fe)
      return re.current = TM({
        domNode: R.current,
        panZoom: fe,
        getTransform: () => D.getState().transform,
        getViewScale: () => q.current
      }), () => {
        var ye;
        (ye = re.current) == null || ye.destroy();
      };
  }, [z]), x.useEffect(() => {
    var fe;
    (fe = re.current) == null || fe.update({
      translateExtent: X,
      width: U,
      height: Y,
      inversePan: P,
      pannable: _,
      zoomStep: E,
      zoomable: S
    });
  }, [_, S, P, E, X, U, Y]);
  const ae = w ? (fe) => {
    var Me;
    const [ye, Te] = ((Me = re.current) == null ? void 0 : Me.pointer(fe)) || [0, 0];
    w(fe, { x: ye, y: Te });
  } : void 0, he = x.useCallback((fe, ye) => {
    const Te = D.getState().nodeLookup.get(ye).internals.userNode;
    k == null || k(fe, Te);
  }, [k]), me = k ? he : void 0, ce = C ?? I["minimap.ariaLabel"];
  return y.jsx(hu, { position: g, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof m == "string" ? m : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof h == "number" ? h * F : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof c == "number" ? c : void 0
  }, className: mt(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: y.jsxs("svg", { width: W, height: L, viewBox: `${ee} ${oe} ${J} ${Q}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": se, ref: R, onClick: ae, children: [ce && y.jsx("title", { id: se, children: ce }), y.jsx(hT, { onClick: me, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: c, nodeComponent: u }), y.jsx("path", { className: "react-flow__minimap-mask", d: `M${ee - O},${oe - O}h${J + O * 2}v${Q + O * 2}h${-J - O * 2}z
        M${B.x},${B.y}h${B.width}v${B.height}h${-B.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
J1.displayName = "MiniMap";
const bT = x.memo(J1), kT = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, ST = {
  [Zi.Line]: "right",
  [Zi.Handle]: "bottom-right"
};
function _T({ nodeId: e, position: t, variant: r = Zi.Handle, className: i, style: s = void 0, children: a, color: c, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: h = !1, resizeDirection: g, autoScale: w = !0, shouldResize: k, onResizeStart: _, onResize: S, onResizeEnd: C }) {
  const P = M1(), E = typeof e == "string" ? e : P, N = Qe(), D = x.useRef(null), R = r === Zi.Handle, j = He(x.useCallback(kT(R && w), [R, w]), it), z = x.useRef(null), B = t ?? ST[r];
  x.useEffect(() => {
    if (!(!D.current || !E))
      return z.current || (z.current = UM({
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
            const A = F.origin ?? L, T = X.width ?? F.measured.width ?? 0, O = X.height ?? F.measured.height ?? 0, ee = {
              id: F.id,
              parentId: F.parentId,
              rect: {
                width: T,
                height: O,
                ...Kw({
                  x: X.x ?? F.position.x,
                  y: X.y ?? F.position.y
                }, { width: T, height: O }, F.parentId, I, A)
              }
            }, oe = zh([ee], I, W, L);
            H.push(...oe), $.x = X.x ? Math.max(A[0] * T, X.x) : void 0, $.y = X.y ? Math.max(A[1] * O, X.y) : void 0;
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
      })), z.current.update({
        controlPosition: B,
        boundaries: {
          minWidth: u,
          minHeight: p,
          maxWidth: f,
          maxHeight: m
        },
        keepAspectRatio: h,
        resizeDirection: g,
        onResizeStart: _,
        onResize: S,
        onResizeEnd: C,
        shouldResize: k
      }), () => {
        var X;
        (X = z.current) == null || X.destroy();
      };
  }, [
    B,
    u,
    p,
    f,
    m,
    h,
    _,
    S,
    C,
    k
  ]);
  const Z = B.split("-");
  return y.jsx("div", { className: mt(["react-flow__resize-control", "nodrag", ...Z, r, i]), ref: D, style: {
    ...s,
    scale: j,
    ...c && { [R ? "backgroundColor" : "borderColor"]: c }
  }, children: a });
}
x.memo(_T);
function eb(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = eb(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function tb() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = eb(e)) && (i && (i += " "), i += t);
  return i;
}
const CT = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, ET = (e, t) => ({
  classGroupId: e,
  validator: t
}), nb = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), qc = "-", S0 = [], NT = "arbitrary..", PT = (e) => {
  const t = RT(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (c) => {
      if (c.startsWith("[") && c.endsWith("]"))
        return MT(c);
      const u = c.split(qc), p = u[0] === "" && u.length > 1 ? 1 : 0;
      return rb(u, p, t);
    },
    getConflictingClassGroupIds: (c, u) => {
      if (u) {
        const p = i[c], f = r[c];
        return p ? f ? CT(f, p) : p : f || S0;
      }
      return r[c] || S0;
    }
  };
}, rb = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const f = rb(e, t + 1, a);
    if (f) return f;
  }
  const c = r.validators;
  if (c === null)
    return;
  const u = t === 0 ? e.join(qc) : e.slice(t).join(qc), p = c.length;
  for (let f = 0; f < p; f++) {
    const m = c[f];
    if (m.validator(u))
      return m.classGroupId;
  }
}, MT = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? NT + i : void 0;
})(), RT = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return IT(r, t);
}, IT = (e, t) => {
  const r = nb();
  for (const i in e) {
    const s = e[i];
    $h(s, r, i, t);
  }
  return r;
}, $h = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const c = e[a];
    TT(c, t, r, i);
  }
}, TT = (e, t, r, i) => {
  if (typeof e == "string") {
    jT(e, t, r);
    return;
  }
  if (typeof e == "function") {
    AT(e, t, r, i);
    return;
  }
  DT(e, t, r, i);
}, jT = (e, t, r) => {
  const i = e === "" ? t : ob(t, e);
  i.classGroupId = r;
}, AT = (e, t, r, i) => {
  if (OT(e)) {
    $h(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(ET(r, e));
}, DT = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let c = 0; c < a; c++) {
    const [u, p] = s[c];
    $h(p, ob(t, u), r, i);
  }
}, ob = (e, t) => {
  let r = e;
  const i = t.split(qc), s = i.length;
  for (let a = 0; a < s; a++) {
    const c = i[a];
    let u = r.nextPart.get(c);
    u || (u = nb(), r.nextPart.set(c, u)), r = u;
  }
  return r;
}, OT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, zT = (e) => {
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
}, ia = "!", _0 = ":", LT = [], C0 = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), $T = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let i = (s) => {
    const a = [];
    let c = 0, u = 0, p = 0, f;
    const m = s.length;
    for (let S = 0; S < m; S++) {
      const C = s[S];
      if (c === 0 && u === 0) {
        if (C === _0) {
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
        for (; ++S < m; ) {
          const P = s[S];
          if (P === "\\") S++;
          else if (P === C) break;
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
    const k = w && h.startsWith(ia) ? ia.length : 0, _ = f && f > p ? f - p - k : void 0;
    return C0(a, w, g, _);
  };
  if (t) {
    const s = t + _0, a = i;
    i = (c) => c.startsWith(s) ? a(c.slice(s.length)) : C0(LT, !1, c, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, FT = (e) => {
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
}, HT = (e) => ({
  cache: zT(e.cacheSize),
  parseClassName: $T(e),
  sortModifiers: FT(e),
  postfixLookupClassGroupIds: VT(e),
  ...PT(e)
}), VT = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, BT = /\s+/, WT = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: c
  } = t, u = [], p = e.trim().split(BT);
  let f = "";
  for (let m = p.length - 1; m >= 0; m -= 1) {
    const h = p[m], {
      isExternal: g,
      modifiers: w,
      hasImportantModifier: k,
      baseClassName: _,
      maybePostfixModifierPosition: S
    } = r(h);
    if (g) {
      f = h + (f.length > 0 ? " " + f : f);
      continue;
    }
    let C = !!S, P;
    if (C) {
      const j = _.substring(0, S);
      P = i(j);
      const z = P && c[P] ? i(_) : void 0;
      z && z !== P && (P = z, C = !1);
    } else
      P = i(_);
    if (!P) {
      if (!C) {
        f = h + (f.length > 0 ? " " + f : f);
        continue;
      }
      if (P = i(_), !P) {
        f = h + (f.length > 0 ? " " + f : f);
        continue;
      }
      C = !1;
    }
    const E = w.length === 0 ? "" : w.length === 1 ? w[0] : a(w).join(":"), N = k ? E + ia : E, D = N + P;
    if (u.indexOf(D) > -1)
      continue;
    u.push(D);
    const R = s(P, C);
    for (let j = 0; j < R.length; ++j) {
      const z = R[j];
      u.push(N + z);
    }
    f = h + (f.length > 0 ? " " + f : f);
  }
  return f;
}, UT = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = ib(r)) && (s && (s += " "), s += i);
  return s;
}, ib = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = ib(e[i])) && (r && (r += " "), r += t);
  return r;
}, YT = (e, ...t) => {
  let r, i, s, a;
  const c = (p) => {
    const f = t.reduce((m, h) => h(m), e());
    return r = HT(f), i = r.cache.get, s = r.cache.set, a = u, u(p);
  }, u = (p) => {
    const f = i(p);
    if (f)
      return f;
    const m = WT(p, r);
    return s(p, m), m;
  };
  return a = c, (...p) => a(UT(...p));
}, GT = [], xt = (e) => {
  const t = (r) => r[e] || GT;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, sb = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, ab = /^\((?:(\w[\w-]*):)?(.+)\)$/i, XT = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, KT = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, qT = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, lb = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, QT = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, ZT = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, JT = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Xr = (e) => XT.test(e), Oe = (e) => !!e && !Number.isNaN(Number(e)), Fn = (e) => !!e && Number.isInteger(Number(e)), rp = (e) => e.endsWith("%") && Oe(e.slice(0, -1)), lr = (e) => KT.test(e), cb = () => !0, ej = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  qT.test(e) && !lb.test(e)
), tj = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  QT.test(e) && !lb.test(e)
), Fh = () => !1, nj = (e) => ZT.test(e), rj = (e) => JT.test(e), oj = (e) => !we(e) && !ke(e), ij = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), sj = (e) => kr(e, fb, Fh), we = (e) => sb.test(e), Mo = (e) => kr(e, pb, ej), aj = (e) => kr(e, hb, tj), lj = (e) => kr(e, yj, Oe), cj = (e) => kr(e, gb, cb), uj = (e) => kr(e, mb, Fh), dj = (e) => kr(e, ub, Fh), fj = (e) => kr(e, db, rj), gc = (e) => kr(e, vb, nj), ke = (e) => ab.test(e), Mi = (e) => oo(e, pb), pj = (e) => oo(e, hb, !0), hj = (e) => oo(e, mb), E0 = (e) => oo(e, ub), mj = (e) => oo(e, fb), gj = (e) => oo(e, db), vc = (e) => oo(e, vb, !0), vj = (e) => oo(e, gb, !0), kr = (e, t, r) => {
  const i = sb.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, oo = (e, t, r = !1) => {
  const i = ab.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, ub = (e) => e === "position" || e === "percentage", db = (e) => e === "image" || e === "url", fb = (e) => e === "length" || e === "size" || e === "bg-size", pb = (e) => e === "length", hb = (e) => e !== "color", yj = (e) => e === "number", mb = (e) => e === "family-name", gb = (e) => e === "number" || e === "weight", vb = (e) => e === "shadow", xj = () => {
  const e = xt("color"), t = xt("font"), r = xt("text"), i = xt("font-weight"), s = xt("tracking"), a = xt("leading"), c = xt("breakpoint"), u = xt("container"), p = xt("spacing"), f = xt("radius"), m = xt("shadow"), h = xt("inset-shadow"), g = xt("text-shadow"), w = xt("drop-shadow"), k = xt("blur"), _ = xt("perspective"), S = xt("aspect"), C = xt("ease"), P = xt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], N = () => [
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
  ], D = () => [...N(), ke, we], R = () => ["auto", "hidden", "clip", "visible", "scroll"], j = () => ["auto", "contain", "none"], z = () => [ke, we, p], B = () => [Xr, "full", "auto", ...z()], Z = () => [Fn, "none", "subgrid", ke, we], X = () => ["auto", {
    span: ["full", Fn, ke, we]
  }, Fn, ke, we], U = () => [Fn, "auto", ke, we], Y = () => ["auto", "min", "max", "fr", ke, we], I = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], W = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], L = () => ["auto", ...z()], H = () => [Xr, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...z()], $ = () => [u, Xr, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...z()], F = () => [Xr, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...z()], A = () => [e, ke, we], T = () => [...N(), E0, dj, {
    position: [ke, we]
  }], O = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], ee = () => ["auto", "cover", "contain", mj, sj, {
    size: [ke, we]
  }], oe = () => [rp, Mi, Mo], J = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    f,
    ke,
    we
  ], Q = () => ["", Oe, Mi, Mo], se = () => ["solid", "dashed", "dotted", "double"], q = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], re = () => [Oe, rp, pj, aj], ae = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    k,
    ke,
    we
  ], he = () => ["none", Oe, ke, we], me = () => ["none", Oe, ke, we], ce = () => [Oe, ke, we], fe = () => [Xr, "full", ...z()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [lr],
      breakpoint: [lr],
      color: [cb],
      container: [lr],
      "drop-shadow": [lr],
      ease: ["in", "out", "in-out"],
      font: [oj],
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
        aspect: ["auto", "square", Xr, we, ke, S]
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
        "@container": ["", "normal", "size", ke, we]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [ij],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Oe, "auto", we, ke, u]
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
        z: [Fn, "auto", ke, we]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [Xr, "full", "auto", u, ...z()]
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
        flex: [Oe, Xr, "auto", "initial", "none", ke, we]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Oe, ke, we]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Oe, ke, we]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [Fn, "first", "last", "none", ke, we]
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
        gap: z()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": z()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": z()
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
        p: z()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: z()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: z()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: z()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: z()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: z()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: z()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: z()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: z()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: z()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: z()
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
        "space-x": z()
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
        "space-y": z()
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
        text: ["base", r, Mi, Mo]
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
        font: [i, vj, cj]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", rp, we]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [hj, uj, t]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [we]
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
        tracking: [s, ke, we]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [Oe, "none", ke, we]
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
          ...z()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", ke, we]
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
        list: ["disc", "decimal", "none", ke, we]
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
        decoration: [Oe, "from-font", "auto", Mi, E0, Mo]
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
        "underline-offset": [Oe, "auto", ke, we]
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
        indent: z()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [Fn, ke, we]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", ke, we]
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
        content: ["none", ke, we]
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
          }, Fn, ke, we],
          radial: ["", ke, we],
          conic: ["", Fn, ke, we]
        }, gj, fj]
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
        "outline-offset": [Oe, ke, we]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Oe, Mi, Mo]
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
          gc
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
        "inset-shadow": ["none", h, vc, gc]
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
        "ring-offset": [Oe, Mo]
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
        "text-shadow": ["none", g, vc, gc]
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
        opacity: [Oe, ke, we]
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
        "mask-radial": [ke, we]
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
        mask: O()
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
        mask: ["none", ke, we]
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
          ke,
          we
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
        brightness: [Oe, ke, we]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Oe, ke, we]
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
          gc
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
        grayscale: ["", Oe, ke, we]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Oe, ke, we]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Oe, ke, we]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Oe, ke, we]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Oe, ke, we]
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
          ke,
          we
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
        "backdrop-brightness": [Oe, ke, we]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Oe, ke, we]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Oe, ke, we]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Oe, ke, we]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Oe, ke, we]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Oe, ke, we]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Oe, ke, we]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Oe, ke, we]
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
        "border-spacing": z()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": z()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": z()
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
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", ke, we]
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
        duration: [Oe, "initial", ke, we]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", C, ke, we]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [Oe, ke, we]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", P, ke, we]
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
        perspective: [_, ke, we]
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
        rotate: he()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": he()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": he()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": he()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: me()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": me()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": me()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": me()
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
        transform: [ke, we, "", "none", "gpu", "cpu"]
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
        zoom: [Fn, ke, we]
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
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", ke, we]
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
        "scroll-m": z()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": z()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": z()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": z()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": z()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": z()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": z()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": z()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": z()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": z()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": z()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": z()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": z()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": z()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": z()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": z()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": z()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": z()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": z()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": z()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": z()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": z()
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
        "will-change": ["auto", "scroll", "contents", "transform", ke, we]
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
        stroke: [Oe, Mi, Mo, lj]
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
}, wj = /* @__PURE__ */ YT(xj), Ue = (...e) => wj(tb(e)), pr = () => Math.random().toString(36).slice(2, 10);
let Hh = null;
const Vp = /* @__PURE__ */ new Set();
function bj(e) {
  Hh = e, Vp.forEach((t) => t());
}
const kj = (e) => (Vp.add(e), () => void Vp.delete(e));
function In(e) {
  return x.useSyncExternalStore(kj, () => e(Hh));
}
const ji = (e) => Hh.callWS(e), Ai = (e) => (e == null ? void 0 : e.message) ?? String(e), Vo = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: ph },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: bx },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: Sp },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: Cp },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: ZC },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: _p },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: Ep }
}, yb = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, Vh = {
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
function xa(e) {
  return e == null ? "indisponible" : typeof e == "boolean" ? e ? "vrai" : "faux" : typeof e == "number" ? String(Math.round(e * 1e4) / 1e4) : Array.isArray(e) ? `[${e.map(xa).join(", ")}]` : String(e);
}
function xb(e, t) {
  const r = Number(e), i = e.trim() && Number.isFinite(r) ? String(Math.round(r * 100) / 100) : e;
  return t ? `${i} ${t}` : i;
}
function Sj(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
var _j = Object.defineProperty, os = (e, t) => _j(e, "name", { value: t, configurable: !0 }), wb = !!(typeof window < "u" && window.document && window.document.createElement);
function Ne(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ os(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
os(Ne, "composeEventHandlers");
function Cj(e) {
  var t;
  if (!wb)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
os(Cj, "getOwnerWindow");
function Bp(e) {
  if (!wb)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
os(Bp, "getOwnerDocument");
function bb(e, t = !1) {
  const { activeElement: r } = Bp(e);
  if (!(r != null && r.nodeName))
    return null;
  if (kb(r) && r.contentDocument)
    return bb(r.contentDocument.body, t);
  if (t) {
    const i = r.getAttribute("aria-activedescendant");
    if (i) {
      const s = Bp(r).getElementById(i);
      if (s)
        return s;
    }
  }
  return r;
}
os(bb, "getActiveElement");
function kb(e) {
  return e.tagName === "IFRAME";
}
os(kb, "isFrame");
var Ej = Object.defineProperty, Bh = (e, t) => Ej(e, "name", { value: t, configurable: !0 });
function Wp(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Bh(Wp, "setRef");
function Bo(...e) {
  return (t) => {
    let r = !1;
    const i = e.map((s) => {
      const a = Wp(s, t);
      return !r && typeof a == "function" && (r = !0), a;
    });
    if (r)
      return () => {
        for (let s = 0; s < i.length; s++) {
          const a = i[s];
          typeof a == "function" ? a() : Wp(e[s], null);
        }
      };
  };
}
Bh(Bo, "composeRefs");
function $e(...e) {
  return x.useCallback(Bo(...e), e);
}
Bh($e, "useComposedRefs");
var Nj = Object.defineProperty, mn = (e, t) => Nj(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Pj(e, t) {
  const r = x.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ mn((a) => {
    const { children: c, ...u } = a, p = x.useMemo(() => u, Object.values(u));
    return /* @__PURE__ */ y.jsx(r.Provider, { value: p, children: c });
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
mn(Pj, "createContext");
// @__NO_SIDE_EFFECTS__
function vn(e, t = []) {
  let r = [];
  function i(a, c) {
    const u = x.createContext(c);
    u.displayName = a + "Context";
    const p = r.length;
    r = [...r, c];
    const f = /* @__PURE__ */ mn((h) => {
      var C;
      const { scope: g, children: w, ...k } = h, _ = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[p]) || u, S = x.useMemo(() => k, Object.values(k));
      return /* @__PURE__ */ y.jsx(_.Provider, { value: S, children: w });
    }, "Provider");
    f.displayName = a + "Provider";
    function m(h, g, w = {}) {
      var C;
      const { optional: k = !1 } = w, _ = ((C = g == null ? void 0 : g[e]) == null ? void 0 : C[p]) || u, S = x.useContext(_);
      if (S) return S;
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
  return s.scopeName = e, [i, Sb(s, ...t)];
}
mn(vn, "createContextScope");
function Sb(...e) {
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
mn(Sb, "composeContextScopes");
var dt = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {
}, Mj = Object.defineProperty, Rj = (e, t) => Mj(e, "name", { value: t, configurable: !0 }), Ij = Xo[" useId ".trim().toString()] || (() => {
}), Tj = 0;
function kt(e) {
  const [t, r] = x.useState(Ij());
  return dt(() => {
    e || r((i) => i ?? String(Tj++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
Rj(kt, "useId");
var jj = Object.defineProperty, Aj = (e, t) => jj(e, "name", { value: t, configurable: !0 }), N0 = Xo[" useEffectEvent ".trim().toString()], P0 = Xo[" useInsertionEffect ".trim().toString()];
function _b(e) {
  if (typeof N0 == "function")
    return N0(e);
  const t = x.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof P0 == "function" ? P0(() => {
    t.current = e;
  }) : dt(() => {
    t.current = e;
  }), x.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
Aj(_b, "useEffectEvent");
var Dj = Object.defineProperty, Aa = (e, t) => Dj(e, "name", { value: t, configurable: !0 }), Oj = Xo[" useInsertionEffect ".trim().toString()] || dt;
function yr({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ Aa(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, c] = Cb({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, p = u ? e : s, f = x.useCallback(
    (m) => {
      var h;
      if (u) {
        const g = Eb(m) ? m(e) : m;
        g !== e && ((h = c.current) == null || h.call(c, g));
      } else
        a(m);
    },
    [u, e, a, c]
  );
  return [p, f];
}
Aa(yr, "useControllableState");
function Cb({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = x.useState(e), s = x.useRef(r), a = x.useRef(t);
  return Oj(() => {
    a.current = t;
  }, [t]), x.useEffect(() => {
    var c;
    s.current !== r && ((c = a.current) == null || c.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
Aa(Cb, "useUncontrolledState");
function Eb(e) {
  return typeof e == "function";
}
Aa(Eb, "isFunction");
var M0 = Symbol("RADIX:SYNC_STATE");
function zj(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: c, caller: u } = t, p = s !== void 0, f = _b(c), m = [{ ...r, state: a }];
  i && m.push(i);
  const [h, g] = x.useReducer(
    (S, C) => {
      if (C.type === M0)
        return { ...S, state: C.state };
      const P = e(S, C);
      return p && !Object.is(P.state, S.state) && f(P.state), P;
    },
    ...m
  ), w = h.state, k = x.useRef(w);
  x.useEffect(() => {
    k.current !== w && (k.current = w, p || f(w));
  }, [w, k, p]);
  const _ = x.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return x.useEffect(() => {
    p && !Object.is(s, h.state) && g({ type: M0, state: s });
  }, [s, h.state, p]), [_, g];
}
Aa(zj, "useControllableStateReducer");
var Lj = Object.defineProperty, an = (e, t) => Lj(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Tn(e) {
  const t = x.forwardRef((r, i) => {
    let { children: s, ...a } = r, c = null, u = !1;
    const p = [];
    s = jb(s), x.Children.forEach(s, (g) => {
      var w;
      if (Ib(g)) {
        u = !0;
        const k = g;
        let _ = "child" in k.props ? k.props.child : k.props.children;
        for (; Wh(_) && typeof Qc == "function"; )
          _ = Qc(_._payload);
        c = Fj(k, _), p.push((w = c == null ? void 0 : c.props) == null ? void 0 : w.children);
      } else
        p.push(g);
    }), c ? c = x.cloneElement(c, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && x.Children.count(s) === 1 && x.isValidElement(s) && (c = s)
    );
    const f = c ? Rb(c) : void 0, m = $e(i, f);
    if (!c) {
      if (s || s === 0)
        throw new Error(
          u ? Bj(e) : Vj(e)
        );
      return s;
    }
    const h = Mb(a, c.props ?? {});
    return c.type !== x.Fragment && (h.ref = i ? m : f), x.cloneElement(c, h);
  });
  return t.displayName = `${e}.Slot`, t;
}
an(Tn, "createSlot");
var $j = /* @__PURE__ */ Tn("Slot"), Nb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Pb(e) {
  const t = /* @__PURE__ */ an((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = Nb, t;
}
an(Pb, "createSlottable");
var Fj = /* @__PURE__ */ an((e, t) => "child" in e.props ? x.isValidElement(t) ? x.cloneElement(t, void 0, e.props.children(t.props.children)) : null : x.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function Mb(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const p = a(...u);
      return s(...u), p;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = Ab(a, s));
  }
  return { ...e, ...r };
}
an(Mb, "mergeProps");
function Rb(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
an(Rb, "getElementRef");
function Ib(e) {
  return x.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === Nb;
}
an(Ib, "isSlottable");
var Hj = Symbol.for("react.lazy");
function Wh(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === Hj && "_payload" in e && Tb(e._payload);
}
an(Wh, "isLazyComponent");
function Tb(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
an(Tb, "isPromiseLike");
function jb(e) {
  let t = e;
  for (; Wh(t) && typeof Qc == "function"; )
    t = Qc(t._payload);
  return t;
}
an(jb, "useUnwrappedLazy");
function Ab(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
an(Ab, "concatAriaDescribedby");
var Vj = /* @__PURE__ */ an((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), Bj = /* @__PURE__ */ an((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Qc = Xo[" use ".trim().toString()], Wj = Object.defineProperty, Uj = (e, t) => Wj(e, "name", { value: t, configurable: !0 }), Yj = [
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
], Fe = Yj.reduce((e, t) => {
  const r = /* @__PURE__ */ Tn(`Primitive.${t}`), i = x.forwardRef((s, a) => {
    const { asChild: c, ...u } = s, p = c ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ y.jsx(p, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function Uh(e, t) {
  e && ja.flushSync(() => e.dispatchEvent(t));
}
Uj(Uh, "dispatchDiscreteCustomEvent");
var Gj = Object.defineProperty, Xj = (e, t) => Gj(e, "name", { value: t, configurable: !0 }), R0 = Xo[" useInsertionEffect ".trim().toString()];
function gn(e) {
  const t = x.useRef(e);
  return typeof R0 == "function" ? R0(() => {
    t.current = e;
  }) : dt(() => {
    t.current = e;
  }), x.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
Xj(gn, "useCallbackRef");
var Kj = Object.defineProperty, Et = (e, t) => Kj(e, "name", { value: t, configurable: !0 }), Up = "dismissableLayer.update", qj = "dismissableLayer.pointerDownOutside", Qj = "dismissableLayer.focusOutside", I0, Db = x.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Da = /* @__PURE__ */ x.forwardRef(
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
    } = t, h = x.useContext(Db), [g, w] = x.useState(null), k = (g == null ? void 0 : g.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = x.useState({}), S = $e(r, w), C = Array.from(h.layers), [P] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = P ? C.indexOf(P) : -1, N = g ? C.indexOf(g) : -1, D = h.layersWithOutsidePointerEventsDisabled.size > 0, R = N >= E, j = x.useRef(!1), z = zb(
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
    ), B = Lb((U) => {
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
        return i && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (I0 = k.body.style.pointerEvents, k.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(g)), h.layers.add(g), Yp(), () => {
          i && (h.layersWithOutsidePointerEventsDisabled.delete(g), h.layersWithOutsidePointerEventsDisabled.size === 0 && (k.body.style.pointerEvents = I0));
        };
    }, [g, k, i, h]), x.useEffect(() => () => {
      g && (h.layers.delete(g), h.layersWithOutsidePointerEventsDisabled.delete(g), Yp());
    }, [g, h]), x.useEffect(() => {
      const U = /* @__PURE__ */ Et(() => _({}), "handleUpdate");
      return document.addEventListener(Up, U), () => document.removeEventListener(Up, U);
    }, []), /* @__PURE__ */ y.jsx(
      Fe.div,
      {
        ...m,
        ref: S,
        style: {
          pointerEvents: D ? R ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: Ne(t.onFocusCapture, B.onFocusCapture),
        onBlurCapture: Ne(t.onBlurCapture, B.onBlurCapture),
        onPointerDownCapture: Ne(
          t.onPointerDownCapture,
          z.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function Ob() {
  const e = x.useContext(Db), [t, r] = x.useState(null);
  return x.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Et(Ob, "useDismissableLayerSurface");
var Zj = /* @__PURE__ */ Et(() => !0, "IS_TRUE");
function zb(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: c = Zj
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
    function _(E) {
      f.current && m.current.set(E.type, !1);
    }
    Et(_, "handleInteractionBubble");
    const S = /* @__PURE__ */ Et((E) => {
      if (E.target && !p.current) {
        let N = function() {
          r.removeEventListener("click", h.current);
          const R = w();
          g(), R || Yh(
            qj,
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
      r.addEventListener(E, k, !0), r.addEventListener(E, _);
    const P = window.setTimeout(() => {
      r.addEventListener("pointerdown", S);
    }, 0);
    return () => {
      window.clearTimeout(P), r.removeEventListener("pointerdown", S), r.removeEventListener("click", h.current);
      for (const E of C)
        r.removeEventListener(E, k, !0), r.removeEventListener(E, _);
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
Et(zb, "usePointerDownOutside");
function Lb(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = gn(e), i = x.useRef(!1);
  return x.useEffect(() => {
    const s = /* @__PURE__ */ Et((a) => {
      a.target && !i.current && Yh(Qj, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Et(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Et(() => i.current = !1, "onBlurCapture")
  };
}
Et(Lb, "useFocusOutside");
function Yp() {
  const e = new CustomEvent(Up);
  document.dispatchEvent(e);
}
Et(Yp, "dispatchUpdate");
function Yh(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? Uh(s, a) : s.dispatchEvent(a);
}
Et(Yh, "handleAndDispatchCustomEvent");
var Jj = Object.defineProperty, ht = (e, t) => Jj(e, "name", { value: t, configurable: !0 }), op = "focusScope.autoFocusOnMount", ip = "focusScope.autoFocusOnUnmount", T0 = { bubbles: !1, cancelable: !0 }, vu = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ht(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: c,
      onUnmountAutoFocus: u,
      ...p
    } = t, [f, m] = x.useState(null), h = gn(c), g = gn(u), w = x.useRef(null), k = $e(r, m), _ = x.useRef(a);
    x.useEffect(() => {
      _.current = a;
    });
    const S = x.useCallback(
      (E) => {
        var N;
        return E ? f != null && f.contains(E) ? !0 : !!((N = _.current) != null && N.some((D) => D.contains(E))) : !1;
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
          const z = j.target;
          S(z) ? w.current = z : cr(w.current, { select: !0 });
        }, N = function(j) {
          if (C.paused || !f) return;
          const z = j.relatedTarget;
          z !== null && (S(z) || cr(w.current, { select: !0 }));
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
    }, [s, f, C.paused, S]), x.useEffect(() => {
      if (f) {
        j0.add(C);
        const E = document.activeElement;
        if (!f.contains(E)) {
          const D = new CustomEvent(op, T0);
          f.addEventListener(op, h), f.dispatchEvent(D), D.defaultPrevented || (Fb(Ub(Gh(f)), { select: !0 }), document.activeElement === E && cr(f));
        }
        return () => {
          f.removeEventListener(op, h);
          const D = f.ownerDocument, R = CustomEvent;
          setTimeout(() => {
            const j = new R(ip, T0);
            f.addEventListener(ip, g), f.dispatchEvent(j), j.defaultPrevented || cr(E ?? D.body, { select: !0 }), f.removeEventListener(ip, g), j0.remove(C);
          }, 0);
        };
      }
    }, [f, h, g, C]);
    const P = x.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const N = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, D = document.activeElement;
        if (N && D) {
          const R = E.currentTarget, [j, z] = Hb(R);
          j && z ? !E.shiftKey && D === z ? (E.preventDefault(), i && cr(j, { select: !0 })) : E.shiftKey && D === j && (E.preventDefault(), i && cr(z, { select: !0 })) : D === R && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ y.jsx(Fe.div, { tabIndex: -1, ...p, ref: k, onKeyDown: P });
  }, "FocusScope")
), $b = x.createContext(null);
function yu({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ y.jsx($b.Provider, { value: e, children: t }) : t;
}
ht(yu, "FocusScopeBranchProvider");
function xu() {
  const [e, t] = x.useState([]), r = x.useMemo(
    () => ({
      add: /* @__PURE__ */ ht((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ ht((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
ht(xu, "useFocusScopeBranchRegistry");
function wu(e) {
  const t = x.useContext($b);
  x.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
ht(wu, "useFocusScopeBranch");
function Fb(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if (cr(i, { select: t }), document.activeElement !== r) return;
}
ht(Fb, "focusFirst");
function Hb(e) {
  const t = Gh(e), r = Gp(t, e), i = Gp(t.reverse(), e);
  return [r, i];
}
ht(Hb, "getTabbableEdges");
function Gh(e) {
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
ht(Gh, "getTabbableCandidates");
function Gp(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : Vb(i, { upTo: t })))
      return i;
}
ht(Gp, "findVisible");
function Vb(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
ht(Vb, "isHidden");
function Bb(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
ht(Bb, "isSelectableInput");
function cr(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && Bb(e) && t && e.select();
  }
}
ht(cr, "focus");
var j0 = Wb();
function Wb() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = Xp(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = Xp(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
ht(Wb, "createFocusScopesStack");
function Xp(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
ht(Xp, "arrayRemove");
function Ub(e) {
  return e.filter((t) => t.tagName !== "A");
}
ht(Ub, "removeLinks");
var eA = Object.defineProperty, tA = (e, t) => eA(e, "name", { value: t, configurable: !0 }), Oa = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ tA(function(t, r) {
    var p;
    const { container: i, ...s } = t, [a, c] = x.useState(!1);
    dt(() => c(!0), []);
    const u = i || a && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return u ? ja.createPortal(/* @__PURE__ */ y.jsx(Fe.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), nA = Object.defineProperty, xr = (e, t) => nA(e, "name", { value: t, configurable: !0 });
function Yb(e, t) {
  return x.useReducer((r, i) => t[r][i] ?? r, e);
}
xr(Yb, "useStateMachine");
var qn = /* @__PURE__ */ xr((e) => {
  const { present: t, children: r } = e, i = Gb(t), s = typeof r == "function" ? r({ present: i.isPresent }) : x.Children.only(r), a = Xb(i.ref, Kb(s));
  return typeof r == "function" || i.isPresent ? x.cloneElement(s, { ref: a }) : null;
}, "Presence");
function Gb(e) {
  const [t, r] = x.useState(), i = x.useRef(null), s = x.useRef(e), a = x.useRef("none"), c = x.useRef(void 0), u = e ? "mounted" : "unmounted", [p, f] = Yb(u, {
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
    p === "mounted" ? (a.current = c.current ?? Di(i.current), c.current = void 0) : a.current = "none";
  }, [p]), dt(() => {
    const m = i.current, h = s.current;
    if (h !== e) {
      const w = a.current, k = Di(m);
      e ? (c.current = k, f("MOUNT")) : k === "none" || (m == null ? void 0 : m.display) === "none" ? f("UNMOUNT") : f(h && w !== k ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, f]), dt(() => {
    if (t) {
      let m;
      const h = t.ownerDocument.defaultView ?? window, g = /* @__PURE__ */ xr((k) => {
        const S = Di(i.current).includes(CSS.escape(k.animationName));
        if (k.target === t && S && (f("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", m = h.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), w = /* @__PURE__ */ xr((k) => {
        k.target === t && (a.current = Di(i.current));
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
        i.current = h, c.current = Di(h);
      } else
        i.current = null;
      r(m);
    }, [])
  };
}
xr(Gb, "usePresence");
function Kp(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
xr(Kp, "setRef");
function Xb(...e) {
  const t = x.useRef(e);
  return t.current = e, x.useCallback((r) => {
    const i = t.current;
    let s = !1;
    const a = i.map((c) => {
      const u = Kp(c, r);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let c = 0; c < a.length; c++) {
          const u = a[c];
          typeof u == "function" ? u() : Kp(i[c], null);
        }
      };
  }, []);
}
xr(Xb, "useStableComposedRefs");
function Di(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
xr(Di, "getAnimationName");
function Kb(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
xr(Kb, "getElementRef");
var rA = Object.defineProperty, Xh = (e, t) => rA(e, "name", { value: t, configurable: !0 }), yc = 0, Hn = null;
function oA(e) {
  return is(), e.children;
}
Xh(oA, "FocusGuards");
function is() {
  x.useEffect(() => {
    Hn || (Hn = { start: qp(), end: qp() });
    const { start: e, end: t } = Hn;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), yc++, () => {
      yc === 1 && (Hn == null || Hn.start.remove(), Hn == null || Hn.end.remove(), Hn = null), yc = Math.max(0, yc - 1);
    };
  }, []);
}
Xh(is, "useFocusGuards");
function qp() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
Xh(qp, "createFocusGuard");
var Bn = function() {
  return Bn = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, Bn.apply(this, arguments);
};
function qb(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function iA(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var jc = "right-scroll-bar-position", Ac = "width-before-scroll-bar", sA = "with-scroll-bars-hidden", aA = "--removed-body-scroll-bar-size";
function sp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function lA(e, t) {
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
var cA = typeof window < "u" ? x.useLayoutEffect : x.useEffect, A0 = /* @__PURE__ */ new WeakMap();
function uA(e, t) {
  var r = lA(null, function(i) {
    return e.forEach(function(s) {
      return sp(s, i);
    });
  });
  return cA(function() {
    var i = A0.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), c = r.current;
      s.forEach(function(u) {
        a.has(u) || sp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || sp(u, c);
      });
    }
    A0.set(r, e);
  }, [e]), r;
}
function dA(e) {
  return e;
}
function fA(e, t) {
  t === void 0 && (t = dA);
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
function pA(e) {
  e === void 0 && (e = {});
  var t = fA(null);
  return t.options = Bn({ async: !0, ssr: !1 }, e), t;
}
var Qb = function(e) {
  var t = e.sideCar, r = qb(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return x.createElement(i, Bn({}, r));
};
Qb.isSideCarExport = !0;
function hA(e, t) {
  return e.useMedium(t), Qb;
}
var Zb = pA(), ap = function() {
}, bu = x.forwardRef(function(e, t) {
  var r = x.useRef(null), i = x.useState({
    onScrollCapture: ap,
    onWheelCapture: ap,
    onTouchMoveCapture: ap
  }), s = i[0], a = i[1], c = e.forwardProps, u = e.children, p = e.className, f = e.removeScrollBar, m = e.enabled, h = e.shards, g = e.sideCar, w = e.noRelative, k = e.noIsolation, _ = e.inert, S = e.allowPinchZoom, C = e.as, P = C === void 0 ? "div" : C, E = e.gapMode, N = qb(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), D = g, R = uA([r, t]), j = Bn(Bn({}, N), s);
  return x.createElement(
    x.Fragment,
    null,
    m && x.createElement(D, { sideCar: Zb, removeScrollBar: f, shards: h, noRelative: w, noIsolation: k, inert: _, setCallbacks: a, allowPinchZoom: !!S, lockRef: r, gapMode: E }),
    c ? x.cloneElement(x.Children.only(u), Bn(Bn({}, j), { ref: R })) : x.createElement(P, Bn({}, j, { className: p, ref: R }), u)
  );
});
bu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
bu.classNames = {
  fullWidth: Ac,
  zeroRight: jc
};
var mA = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function gA() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = mA();
  return t && e.setAttribute("nonce", t), e;
}
function vA(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function yA(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var xA = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = gA()) && (vA(t, r), yA(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, wA = function() {
  var e = xA();
  return function(t, r) {
    x.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, Jb = function() {
  var e = wA(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, bA = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, lp = function(e) {
  return parseInt(e || "", 10) || 0;
}, kA = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [lp(r), lp(i), lp(s)];
}, SA = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return bA;
  var t = kA(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, _A = Jb(), Bi = "data-scroll-locked", CA = function(e, t, r, i) {
  var s = e.left, a = e.top, c = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(sA, ` {
   overflow: hidden `).concat(i, `;
   padding-right: `).concat(u, "px ").concat(i, `;
  }
  body[`).concat(Bi, `] {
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
  
  .`).concat(jc, ` {
    right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(Ac, ` {
    margin-right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(jc, " .").concat(jc, ` {
    right: 0 `).concat(i, `;
  }
  
  .`).concat(Ac, " .").concat(Ac, ` {
    margin-right: 0 `).concat(i, `;
  }
  
  body[`).concat(Bi, `] {
    `).concat(aA, ": ").concat(u, `px;
  }
`);
}, D0 = function() {
  var e = parseInt(document.body.getAttribute(Bi) || "0", 10);
  return isFinite(e) ? e : 0;
}, EA = function() {
  x.useEffect(function() {
    return document.body.setAttribute(Bi, (D0() + 1).toString()), function() {
      var e = D0() - 1;
      e <= 0 ? document.body.removeAttribute(Bi) : document.body.setAttribute(Bi, e.toString());
    };
  }, []);
}, NA = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  EA();
  var a = x.useMemo(function() {
    return SA(s);
  }, [s]);
  return x.createElement(_A, { styles: CA(a, !t, s, r ? "" : "!important") });
}, Qp = !1;
if (typeof window < "u")
  try {
    var xc = Object.defineProperty({}, "passive", {
      get: function() {
        return Qp = !0, !0;
      }
    });
    window.addEventListener("test", xc, xc), window.removeEventListener("test", xc, xc);
  } catch {
    Qp = !1;
  }
var Ri = Qp ? { passive: !1 } : !1, PA = function(e) {
  return e.tagName === "TEXTAREA";
}, ek = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !PA(e) && r[t] === "visible")
  );
}, MA = function(e) {
  return ek(e, "overflowY");
}, RA = function(e) {
  return ek(e, "overflowX");
}, O0 = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = tk(e, i);
    if (s) {
      var a = nk(e, i), c = a[1], u = a[2];
      if (c > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, IA = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, TA = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, tk = function(e, t) {
  return e === "v" ? MA(t) : RA(t);
}, nk = function(e, t) {
  return e === "v" ? IA(t) : TA(t);
}, jA = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, AA = function(e, t, r, i, s) {
  var a = jA(e, window.getComputedStyle(t).direction), c = a * i, u = r.target, p = t.contains(u), f = !1, m = c > 0, h = 0, g = 0;
  do {
    if (!u)
      break;
    var w = nk(e, u), k = w[0], _ = w[1], S = w[2], C = _ - S - a * k;
    (k || C) && tk(e, u) && (h += C, g += k);
    var P = u.parentNode;
    u = P && P.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? P.host : P;
  } while (
    // portaled content
    !p && u !== document.body || // self content
    p && (t.contains(u) || t === u)
  );
  return (m && Math.abs(h) < 1 || !m && Math.abs(g) < 1) && (f = !0), f;
}, wc = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, z0 = function(e) {
  return [e.deltaX, e.deltaY];
}, L0 = function(e) {
  return e && "current" in e ? e.current : e;
}, DA = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, OA = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, zA = 0, Ii = [];
function LA(e) {
  var t = x.useRef([]), r = x.useRef([0, 0]), i = x.useRef(), s = x.useState(zA++)[0], a = x.useState(Jb)[0], c = x.useRef(e);
  x.useEffect(function() {
    c.current = e;
  }, [e]), x.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var _ = iA([e.lockRef.current], (e.shards || []).map(L0), !0).filter(Boolean);
      return _.forEach(function(S) {
        return S.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), _.forEach(function(S) {
          return S.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = x.useCallback(function(_, S) {
    if ("touches" in _ && _.touches.length === 2 || _.type === "wheel" && _.ctrlKey)
      return !c.current.allowPinchZoom;
    var C = wc(_), P = r.current, E = "deltaX" in _ ? _.deltaX : P[0] - C[0], N = "deltaY" in _ ? _.deltaY : P[1] - C[1], D, R = _.target, j = Math.abs(E) > Math.abs(N) ? "h" : "v";
    if ("touches" in _ && j === "h" && R.type === "range")
      return !1;
    var z = window.getSelection(), B = z && z.anchorNode, Z = B ? B === R || B.contains(R) : !1;
    if (Z)
      return !1;
    var X = O0(j, R);
    if (!X)
      return !0;
    if (X ? D = j : (D = j === "v" ? "h" : "v", X = O0(j, R)), !X)
      return !1;
    if (!i.current && "changedTouches" in _ && (E || N) && (i.current = D), !D)
      return !0;
    var U = i.current || D;
    return AA(U, S, _, U === "h" ? E : N);
  }, []), p = x.useCallback(function(_) {
    var S = _;
    if (!(!Ii.length || Ii[Ii.length - 1] !== a)) {
      var C = "deltaY" in S ? z0(S) : wc(S), P = t.current.filter(function(D) {
        return D.name === S.type && (D.target === S.target || S.target === D.shadowParent) && DA(D.delta, C);
      })[0];
      if (P && P.should) {
        S.cancelable && S.preventDefault();
        return;
      }
      if (!P) {
        var E = (c.current.shards || []).map(L0).filter(Boolean).filter(function(D) {
          return D.contains(S.target);
        }), N = E.length > 0 ? u(S, E[0]) : !c.current.noIsolation;
        N && S.cancelable && S.preventDefault();
      }
    }
  }, []), f = x.useCallback(function(_, S, C, P) {
    var E = { name: _, delta: S, target: C, should: P, shadowParent: $A(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(N) {
        return N !== E;
      });
    }, 1);
  }, []), m = x.useCallback(function(_) {
    r.current = wc(_), i.current = void 0;
  }, []), h = x.useCallback(function(_) {
    f(_.type, z0(_), _.target, u(_, e.lockRef.current));
  }, []), g = x.useCallback(function(_) {
    f(_.type, wc(_), _.target, u(_, e.lockRef.current));
  }, []);
  x.useEffect(function() {
    return Ii.push(a), e.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: g
    }), document.addEventListener("wheel", p, Ri), document.addEventListener("touchmove", p, Ri), document.addEventListener("touchstart", m, Ri), function() {
      Ii = Ii.filter(function(_) {
        return _ !== a;
      }), document.removeEventListener("wheel", p, Ri), document.removeEventListener("touchmove", p, Ri), document.removeEventListener("touchstart", m, Ri);
    };
  }, []);
  var w = e.removeScrollBar, k = e.inert;
  return x.createElement(
    x.Fragment,
    null,
    k ? x.createElement(a, { styles: OA(s) }) : null,
    w ? x.createElement(NA, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function $A(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const FA = hA(Zb, LA);
var za = x.forwardRef(function(e, t) {
  return x.createElement(bu, Bn({}, e, { ref: t, sideCar: FA }));
});
za.classNames = bu.classNames;
var HA = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, Ti = /* @__PURE__ */ new WeakMap(), bc = /* @__PURE__ */ new WeakMap(), kc = {}, cp = 0, rk = function(e) {
  return e && (e.host || rk(e.parentNode));
}, VA = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = rk(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, BA = function(e, t, r, i) {
  var s = VA(t, Array.isArray(e) ? e : [e]);
  kc[r] || (kc[r] = /* @__PURE__ */ new WeakMap());
  var a = kc[r], c = [], u = /* @__PURE__ */ new Set(), p = new Set(s), f = function(h) {
    !h || u.has(h) || (u.add(h), f(h.parentNode));
  };
  s.forEach(f);
  var m = function(h) {
    !h || p.has(h) || Array.prototype.forEach.call(h.children, function(g) {
      if (u.has(g))
        m(g);
      else
        try {
          var w = g.getAttribute(i), k = w !== null && w !== "false", _ = (Ti.get(g) || 0) + 1, S = (a.get(g) || 0) + 1;
          Ti.set(g, _), a.set(g, S), c.push(g), _ === 1 && k && bc.set(g, !0), S === 1 && g.setAttribute(r, "true"), k || g.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", g, C);
        }
    });
  };
  return m(t), u.clear(), cp++, function() {
    c.forEach(function(h) {
      var g = Ti.get(h) - 1, w = a.get(h) - 1;
      Ti.set(h, g), a.set(h, w), g || (bc.has(h) || h.removeAttribute(i), bc.delete(h)), w || h.removeAttribute(r);
    }), cp--, cp || (Ti = /* @__PURE__ */ new WeakMap(), Ti = /* @__PURE__ */ new WeakMap(), bc = /* @__PURE__ */ new WeakMap(), kc = {});
  };
}, ku = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = HA(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), BA(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, WA = Object.defineProperty, ln = (e, t) => WA(e, "name", { value: t, configurable: !0 }), Kh = "Dialog", [ok, X5] = /* @__PURE__ */ vn(Kh), [UA, Qn] = ok(Kh), ik = /* @__PURE__ */ ln((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !0
  } = e, u = x.useRef(null), p = x.useRef(null), { nodes: f, registry: m } = xu(), [h, g] = yr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Kh
  }), [w, k] = x.useState(0), [_, S] = x.useState(0);
  return /* @__PURE__ */ y.jsx(
    UA,
    {
      scope: t,
      triggerRef: u,
      contentRef: p,
      contentId: kt(),
      titleId: kt(),
      descriptionId: kt(),
      titlePresent: w > 0,
      descriptionPresent: _ > 0,
      setTitleCount: k,
      setDescriptionCount: S,
      open: h,
      onOpenChange: g,
      onOpenToggle: x.useCallback(() => g((C) => !C), [g]),
      modal: c,
      branchNodes: f,
      branchRegistry: m,
      children: r
    }
  );
}, "Dialog"), sk = "DialogPortal", [YA, ak] = ok(sk, {
  forceMount: void 0
}), lk = /* @__PURE__ */ ln((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = Qn(sk, t);
  return /* @__PURE__ */ y.jsx(YA, { scope: t, forceMount: r, children: x.Children.map(i, (c) => /* @__PURE__ */ y.jsx(qn, { present: r || a.open, children: /* @__PURE__ */ y.jsx(Oa, { asChild: !0, container: s, children: c }) })) });
}, "DialogPortal"), Zp = "DialogOverlay", ck = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ln(function(t, r) {
    const i = ak(Zp, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = Qn(Zp, t.__scopeDialog);
    return c.modal ? /* @__PURE__ */ y.jsx(qn, { present: s || c.open, children: /* @__PURE__ */ y.jsx(XA, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), GA = /* @__PURE__ */ Tn("DialogOverlay.RemoveScroll"), XA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Qn(Zp, i), c = Ob(), u = $e(r, c);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ y.jsx(
        za,
        {
          as: GA,
          allowPinchZoom: !0,
          shards: x.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((p) => ({ current: p }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ y.jsx(
            Fe.div,
            {
              "data-state": qh(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), wa = "DialogContent", uk = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ln(function(t, r) {
    const i = ak(wa, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, c = Qn(wa, t.__scopeDialog);
    return /* @__PURE__ */ y.jsx(qn, { present: s || c.open, children: c.modal ? /* @__PURE__ */ y.jsx(KA, { ...a, ref: r }) : /* @__PURE__ */ y.jsx(qA, { ...a, ref: r }) });
  }, "DialogContent")
), KA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const i = Qn(wa, t.__scopeDialog), s = x.useRef(null), a = $e(r, i.contentRef, s);
    return x.useEffect(() => {
      const c = s.current;
      if (c) return ku(c);
    }, []), /* @__PURE__ */ y.jsx(
      dk,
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
          const u = c.detail.originalEvent, p = u.button === 0 && u.ctrlKey === !0;
          (u.button === 2 || p) && c.preventDefault();
        }),
        onFocusOutside: Ne(
          t.onFocusOutside,
          (c) => c.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), qA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const i = Qn(wa, t.__scopeDialog), s = x.useRef(!1), a = x.useRef(!1);
    return /* @__PURE__ */ y.jsx(
      dk,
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
), dk = /* @__PURE__ */ x.forwardRef(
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
    } = t, m = Qn(wa, i);
    return is(), /* @__PURE__ */ y.jsx(yu, { registry: m.branchRegistry, children: /* @__PURE__ */ y.jsx(
      vu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: m.branchNodes,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ y.jsx(
          Da,
          {
            role: "dialog",
            id: m.contentId,
            "aria-labelledby": m.titlePresent ? m.titleId : void 0,
            "aria-describedby": m.descriptionPresent ? fk(u, m.descriptionId) : u,
            "data-state": qh(m.open),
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
), QA = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ln(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Qn("DialogTitle", i), { setTitleCount: c } = a;
    return dt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ y.jsx(Fe.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), ZA = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ln(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Qn("DialogDescription", i), { setDescriptionCount: c } = a;
    return dt(() => (c((u) => u + 1), () => c((u) => u - 1)), [c]), /* @__PURE__ */ y.jsx(Fe.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), JA = "DialogClose", eD = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ln(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Qn(JA, i);
    return /* @__PURE__ */ y.jsx(
      Fe.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: Ne(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function fk(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
ln(fk, "concatAriaDescribedby");
function qh(e) {
  return e ? "open" : "closed";
}
ln(qh, "getState");
var tD = Object.defineProperty, wt = (e, t) => tD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Su(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ vn(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), c = /* @__PURE__ */ wt((_) => {
    const { scope: S, children: C } = _, P = x.useRef(null), E = x.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ y.jsx(s, { scope: S, itemMap: E, collectionRef: P, children: C });
  }, "CollectionProvider");
  c.displayName = t;
  const u = e + "CollectionSlot", p = /* @__PURE__ */ Tn(u), f = x.forwardRef(
    (_, S) => {
      const { scope: C, children: P } = _, E = a(u, C), N = $e(S, E.collectionRef);
      return /* @__PURE__ */ y.jsx(p, { ref: N, children: P });
    }
  );
  f.displayName = u;
  const m = e + "CollectionItemSlot", h = "data-radix-collection-item", g = /* @__PURE__ */ Tn(m), w = x.forwardRef(
    (_, S) => {
      const { scope: C, children: P, ...E } = _, N = x.useRef(null), D = $e(S, N), R = a(m, C);
      return x.useEffect(() => (R.itemMap.set(N, { ref: N, ...E }), () => void R.itemMap.delete(N))), /* @__PURE__ */ y.jsx(g, { [h]: "", ref: D, children: P });
    }
  );
  w.displayName = m;
  function k(_) {
    const S = a(e + "CollectionConsumer", _);
    return x.useCallback(() => {
      const P = S.collectionRef.current;
      if (!P) return [];
      const E = Array.from(P.querySelectorAll(`[${h}]`));
      return Array.from(S.itemMap.values()).sort(
        (R, j) => E.indexOf(R.ref.current) - E.indexOf(j.ref.current)
      );
    }, [S.collectionRef, S.itemMap]);
  }
  return wt(k, "useCollection"), [
    { Provider: c, Slot: f, ItemSlot: w },
    k,
    i
  ];
}
wt(Su, "createCollection");
var $0 = /* @__PURE__ */ new WeakMap(), ut, rn, Sc = (rn = class extends Map {
  constructor(r) {
    super(r);
    Jv(this, ut);
    jf(this, ut, [...super.keys()]), $0.set(this, !0);
  }
  set(r, i) {
    return $0.get(this) && !this.has(r) && Rt(this, ut).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), c = a ? this.size : this.size + 1, u = Qh(r), p = u >= 0 ? Math.min(u, c - 1) : Math.max(c + u, 0);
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
    return jf(this, ut, []), super.clear();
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
    const i = Dc(Rt(this, ut), r);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(r) {
    const i = Dc(Rt(this, ut), r);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(r) {
    return Rt(this, ut).indexOf(r);
  }
  keyAt(r) {
    return Dc(Rt(this, ut), r);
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
function Dc(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = pk(e, t);
  return r === -1 ? void 0 : e[r];
}
wt(Dc, "at");
function pk(e, t) {
  const r = e.length, i = Qh(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
wt(pk, "toSafeIndex");
function Qh(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
wt(Qh, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function nD(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ vn(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [c, u] = r(t);
  c.displayName = e + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ wt(({ state: R, ...j }) => R ? /* @__PURE__ */ y.jsx(m, { ...j, state: R }) : /* @__PURE__ */ y.jsx(f, { ...j }), "CollectionProvider");
  p.displayName = t;
  const f = /* @__PURE__ */ wt((R) => {
    const j = P();
    return /* @__PURE__ */ y.jsx(m, { ...R, state: j });
  }, "CollectionInit");
  f.displayName = e + "CollectionInit";
  const m = /* @__PURE__ */ wt((R) => {
    const { scope: j, children: z, state: B } = R, Z = x.useRef(null), [X, U] = x.useState(
      null
    ), Y = $e(Z, U), [I, W] = B, L = x.useRef(
      new Sc()
    ), H = x.useCallback(() => {
      const $ = L.current;
      return gk($) || $.sort(Oc), $;
    }, []);
    return x.useEffect(() => {
      if (!X)
        return;
      const $ = vk(() => {
        W((F) => {
          const A = F.toSorted(Oc);
          return A.some(([O], ee) => F.keyAt(ee) !== O) ? A : F;
        });
      });
      return $.observe(X, {
        childList: !0,
        subtree: !0
      }), () => {
        $.disconnect();
      };
    }, [X, W]), /* @__PURE__ */ y.jsx(
      s,
      {
        scope: j,
        collectionElementRef: Y,
        collectionElementRefObject: Z,
        getCollection: H,
        setCollection: W,
        registryRef: L,
        children: /* @__PURE__ */ y.jsx(
          c,
          {
            scope: j,
            collectionElement: X,
            collection: I,
            children: z
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  m.displayName = e + "CollectionProviderImpl";
  const h = e + "CollectionSlot", g = /* @__PURE__ */ Tn(h), w = x.forwardRef(
    (R, j) => {
      const { scope: z, children: B } = R, Z = a(h, z), X = $e(j, Z.collectionElementRef);
      return /* @__PURE__ */ y.jsx(g, { ref: X, children: B });
    }
  );
  w.displayName = h;
  const k = e + "CollectionItemSlot", _ = "data-radix-collection-item", S = /* @__PURE__ */ Tn(k), C = x.forwardRef(
    (R, j) => {
      const { scope: z, children: B, ...Z } = R, X = x.useRef(null), U = a(k, z), { setCollection: Y, registryRef: I } = U, W = x.useRef(Z);
      hk(W.current, Z) || (W.current = Z);
      const L = W.current, H = x.useCallback(
        (A) => {
          const T = I.current;
          A ? T.set(A, {
            ...W.current,
            element: A
          }) : X.current && T.delete(X.current);
        },
        [I]
      ), $ = $e(j, H, X);
      dt(() => {
        const A = X.current, T = I.current;
        A && T.has(A) && T.set(A, { ...L, element: A });
      }, [L, I]);
      const F = x.useRef(null);
      return x.useEffect(() => {
        const A = X.current, T = F.current;
        ((T == null ? void 0 : T.element) ?? null) === A && (!A || (T == null ? void 0 : T.itemData) === L) || (F.current = A ? { element: A, itemData: L } : null, Y((O) => {
          const ee = new Sc(O);
          return T && T.element !== A && ee.delete(T.element), A && ee.set(A, { ...L, element: A }), ee.sort(Oc);
        }));
      }), x.useEffect(() => () => {
        const A = F.current;
        F.current = null, A && Y((T) => {
          if (!T.has(A.element))
            return T;
          const O = new Sc(T);
          return O.delete(A.element), O;
        });
      }, [Y]), /* @__PURE__ */ y.jsx(S, { [_]: "", ref: $, children: B });
    }
  );
  C.displayName = k;
  function P() {
    return x.useState(new Sc());
  }
  wt(P, "useInitCollection");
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
      useInitCollection: P
    }
  ];
}
wt(nD, "createCollection");
function hk(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
wt(hk, "shallowEqual");
function mk(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
wt(mk, "isElementPreceding");
function gk(e) {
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
wt(gk, "isInDocumentOrder");
function Oc(e, t) {
  return !e[1].element || !t[1].element ? 0 : mk(e[1].element, t[1].element) ? -1 : 1;
}
wt(Oc, "sortByDocumentPosition");
function vk(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
wt(vk, "getChildListObserver");
var rD = Object.defineProperty, oD = (e, t) => rD(e, "name", { value: t, configurable: !0 }), iD = {
  LTR: "ltr"
}, sD = x.createContext(void 0);
function _u(e) {
  const t = x.useContext(sD);
  return e || t || iD.LTR;
}
oD(_u, "useDirection");
const aD = ["top", "right", "bottom", "left"], Jr = Math.min, mr = Math.max, Zc = Math.round, _c = Math.floor, gr = (e) => ({
  x: e,
  y: e
}), lD = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function yk(e, t, r) {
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
function Zh(e) {
  return e === "x" ? "y" : "x";
}
function Jh(e) {
  return e === "y" ? "height" : "width";
}
function Wn(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function em(e) {
  return Zh(Wn(e));
}
function cD(e, t, r) {
  r === void 0 && (r = !1);
  const i = ss(e), s = em(e), a = Jh(s);
  let c = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (c = Jc(c)), [c, Jc(c)];
}
function uD(e) {
  const t = Jc(e);
  return [Jp(e), t, Jp(t)];
}
function Jp(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const F0 = ["left", "right"], H0 = ["right", "left"], dD = ["top", "bottom"], fD = ["bottom", "top"];
function pD(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? H0 : F0 : t ? F0 : H0;
    case "left":
    case "right":
      return t ? dD : fD;
    default:
      return [];
  }
}
function hD(e, t, r, i) {
  const s = ss(e);
  let a = pD(eo(e), r === "start", i);
  return s && (a = a.map((c) => c + "-" + s), t && (a = a.concat(a.map(Jp)))), a;
}
function Jc(e) {
  const t = eo(e);
  return lD[t] + e.slice(t.length);
}
function mD(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function xk(e) {
  return typeof e != "number" ? mD(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function eu(e) {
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
function V0(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = Wn(t), c = em(t), u = Jh(c), p = eo(t), f = a === "y", m = i.x + i.width / 2 - s.width / 2, h = i.y + i.height / 2 - s.height / 2, g = i[u] / 2 - s[u] / 2;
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
async function gD(e, t) {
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
  } = wr(t, e), k = xk(w), S = u[g ? h === "floating" ? "reference" : "floating" : h], C = eu(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(S))) == null || r ? S : S.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
    boundary: f,
    rootBoundary: m,
    strategy: p
  })), P = h === "floating" ? {
    x: i,
    y: s,
    width: c.floating.width,
    height: c.floating.height
  } : c.reference, E = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u.floating)), N = await (a.isElement == null ? void 0 : a.isElement(E)) && await (a.getScale == null ? void 0 : a.getScale(E)) || {
    x: 1,
    y: 1
  }, D = eu(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: u,
    rect: P,
    offsetParent: E,
    strategy: p
  }) : P);
  return {
    top: (C.top - D.top + k.top) / N.y,
    bottom: (D.bottom - C.bottom + k.bottom) / N.y,
    left: (C.left - D.left + k.left) / N.x,
    right: (D.right - C.right + k.right) / N.x
  };
}
const vD = 50, yD = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: c
  } = r, u = c.detectOverflow ? c : {
    ...c,
    detectOverflow: gD
  }, p = await (c.isRTL == null ? void 0 : c.isRTL(t));
  let f = await c.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: m,
    y: h
  } = V0(f, i, p), g = i, w = 0;
  const k = {};
  for (let _ = 0; _ < a.length; _++) {
    const S = a[_];
    if (!S)
      continue;
    const {
      name: C,
      fn: P
    } = S, {
      x: E,
      y: N,
      data: D,
      reset: R
    } = await P({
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
    }, R && w < vD && (w++, typeof R == "object" && (R.placement && (g = R.placement), R.rects && (f = R.rects === !0 ? await c.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : R.rects), {
      x: m,
      y: h
    } = V0(f, g, p)), _ = -1);
  }
  return {
    x: m,
    y: h,
    placement: g,
    strategy: s,
    middlewareData: k
  };
}, xD = (e) => ({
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
    const h = xk(m), g = {
      x: r,
      y: i
    }, w = em(s), k = Jh(w), _ = await c.getDimensions(f), S = w === "y", C = S ? "top" : "left", P = S ? "bottom" : "right", E = S ? "clientHeight" : "clientWidth", N = a.reference[k] + a.reference[w] - g[w] - a.floating[k], D = g[w] - a.reference[w], R = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(f));
    let j = R ? R[E] : 0;
    (!j || !await (c.isElement == null ? void 0 : c.isElement(R))) && (j = u.floating[E] || a.floating[k]);
    const z = N / 2 - D / 2, B = j / 2 - _[k] / 2 - 1, Z = Jr(h[C], B), X = Jr(h[P], B), U = j - _[k] - X, Y = j / 2 - _[k] / 2 + z, I = yk(Z, Y, U), W = !p.arrow && ss(s) != null && Y !== I && a.reference[k] / 2 - (Y < Z ? Z : X) - _[k] / 2 < 0, L = W ? Y < Z ? Y - Z : Y - U : 0;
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
}), wD = function(e) {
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
        flipAlignment: _ = !0,
        ...S
      } = wr(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = eo(s), P = Wn(u), E = eo(u) === u, N = await (p.isRTL == null ? void 0 : p.isRTL(f.floating)), D = g || (E || !_ ? [Jc(u)] : uD(u)), R = k !== "none";
      !g && R && D.push(...hD(u, _, k, N));
      const j = [u, ...D], z = await p.detectOverflow(t, S), B = [];
      let Z = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (m && B.push(z[C]), h) {
        const I = cD(s, c, N);
        B.push(z[I[0]], z[I[1]]);
      }
      if (Z = [...Z, {
        placement: s,
        overflows: B
      }], !B.every((I) => I <= 0)) {
        var X, U;
        const I = (((X = a.flip) == null ? void 0 : X.index) || 0) + 1, W = j[I];
        if (W && (!(h === "alignment" ? P !== Wn(W) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        Z.every(($) => Wn($.placement) === P ? $.overflows[0] > 0 : !0)))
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
                  return F === P || // Create a bias to the `y` side axis due to horizontal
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
function B0(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function W0(e) {
  return aD.some((t) => e[t] >= 0);
}
const bD = function(e) {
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
          }), u = B0(c, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: W0(u)
            }
          };
        }
        case "escaped": {
          const c = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = B0(c, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: W0(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, wk = /* @__PURE__ */ new Set(["left", "top"]);
async function kD(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), c = eo(r), u = ss(r), p = Wn(r) === "y", f = wk.has(c) ? -1 : 1, m = a && p ? -1 : 1, h = wr(t, e);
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
const SD = function(e) {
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
      } = t, p = await kD(t, e);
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
}, _D = function(e) {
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
          fn: (P) => {
            let {
              x: E,
              y: N
            } = P;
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
      }, h = await a.detectOverflow(t, f), g = Wn(s), w = Zh(g);
      let k = m[w], _ = m[g];
      const S = (P, E) => yk(E + h[P === "y" ? "top" : "left"], E, E - h[P === "y" ? "bottom" : "right"]);
      c && (k = S(w, k)), u && (_ = S(g, _));
      const C = p.fn({
        ...t,
        [w]: k,
        [g]: _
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
}, CD = function(e) {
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
      }, w = Wn(c), k = Zh(w);
      let _ = g[k], S = g[w];
      const C = wr(f, t), P = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (m) {
        const D = k === "y" ? "height" : "width", R = u.reference[k] - u.floating[D] + P.mainAxis, j = u.reference[k] + u.reference[D] - P.mainAxis;
        _ < R ? _ = R : _ > j && (_ = j);
      }
      if (h) {
        var E, N;
        const D = k === "y" ? "width" : "height", R = wk.has(eo(c)), j = u.reference[w] - u.floating[D] + (R && ((E = p.offset) == null ? void 0 : E[w]) || 0) + (R ? 0 : P.crossAxis), z = u.reference[w] + u.reference[D] + (R ? 0 : ((N = p.offset) == null ? void 0 : N[w]) || 0) - (R ? P.crossAxis : 0);
        S < j ? S = j : S > z && (S = z);
      }
      return {
        [k]: _,
        [w]: S
      };
    }
  };
}, ED = function(e) {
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
      let k, _;
      f === "top" || f === "bottom" ? (k = f, _ = m === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (_ = f, k = m === "end" ? "top" : "bottom");
      const S = w - p.top - p.bottom, C = g - p.left - p.right, P = Jr(w - p[k], S), E = Jr(g - p[_], C), N = t.middlewareData.shift, D = !N;
      let R = P, j = E;
      N != null && N.enabled.x && (j = C), N != null && N.enabled.y && (R = S), D && !m && (h ? j = g - 2 * mr(p.left, p.right) : R = w - 2 * mr(p.top, p.bottom)), await c({
        ...t,
        availableWidth: j,
        availableHeight: R
      });
      const z = await s.getDimensions(a.floating);
      return g !== z.width || w !== z.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Cu() {
  return typeof window < "u";
}
function as(e) {
  return bk(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Kt(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Sr(e) {
  var t;
  return (t = (bk(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function bk(e) {
  return Cu() ? e instanceof Node || e instanceof Kt(e).Node : !1;
}
function Gn(e) {
  return Cu() ? e instanceof Element || e instanceof Kt(e).Element : !1;
}
function io(e) {
  return Cu() ? e instanceof HTMLElement || e instanceof Kt(e).HTMLElement : !1;
}
function U0(e) {
  return !Cu() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Kt(e).ShadowRoot;
}
function Eu(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: i,
    display: s
  } = Xn(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + r) && s !== "inline" && s !== "contents";
}
function ND(e) {
  return /^(table|td|th)$/.test(as(e));
}
function Nu(e) {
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
const PD = /transform|translate|scale|rotate|perspective|filter/, MD = /paint|layout|strict|content/, Ro = (e) => !!e && e !== "none";
let up;
function tm(e) {
  const t = Gn(e) ? Xn(e) : e;
  return Ro(t.transform) || Ro(t.translate) || Ro(t.scale) || Ro(t.rotate) || Ro(t.perspective) || !nm() && (Ro(t.backdropFilter) || Ro(t.filter)) || PD.test(t.willChange || "") || MD.test(t.contain || "");
}
function RD(e) {
  let t = Wo(e);
  for (; io(t) && !ba(t); ) {
    if (tm(t))
      return t;
    if (Nu(t))
      return null;
    t = Wo(t);
  }
  return null;
}
function nm() {
  return up == null && (up = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), up;
}
function ba(e) {
  return /^(html|body|#document)$/.test(as(e));
}
function Xn(e) {
  return Kt(e).getComputedStyle(e);
}
function Pu(e) {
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
    U0(e) && e.host || // Fallback.
    Sr(e)
  );
  return U0(t) ? t.host : t;
}
function kk(e) {
  const t = Wo(e);
  return ba(t) ? (e.ownerDocument || e).body : io(t) && Eu(t) ? t : kk(t);
}
function ka(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = kk(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), c = Kt(s);
  if (a) {
    const u = eh(c);
    return t.concat(c, c.visualViewport || [], Eu(s) ? s : [], u && r ? ka(u) : []);
  } else
    return t.concat(s, ka(s, [], r));
}
function eh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Sk(e) {
  const t = Xn(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = io(e), a = s ? e.offsetWidth : r, c = s ? e.offsetHeight : i, u = Zc(r) !== a || Zc(i) !== c;
  return u && (r = a, i = c), {
    width: r,
    height: i,
    $: u
  };
}
function rm(e) {
  return Gn(e) ? e : e.contextElement;
}
function Wi(e) {
  const t = rm(e);
  if (!io(t))
    return gr(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = Sk(t);
  let c = (a ? Zc(r.width) : r.width) / i, u = (a ? Zc(r.height) : r.height) / s;
  return (!c || !Number.isFinite(c)) && (c = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: c,
    y: u
  };
}
const ID = /* @__PURE__ */ gr(0);
function _k(e) {
  const t = Kt(e);
  return !nm() || !t.visualViewport ? ID : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function TD(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === Kt(e);
}
function Uo(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = rm(e);
  let c = gr(1);
  t && (i ? Gn(i) && (c = Wi(i)) : c = Wi(e));
  const u = TD(a, r, i) ? _k(a) : gr(0);
  let p = (s.left + u.x) / c.x, f = (s.top + u.y) / c.y, m = s.width / c.x, h = s.height / c.y;
  if (a && i) {
    const g = Kt(a), w = Gn(i) ? Kt(i) : i;
    let k = g, _ = eh(k);
    for (; _ && w !== k; ) {
      const S = Wi(_), C = _.getBoundingClientRect(), P = Xn(_), E = C.left + (_.clientLeft + parseFloat(P.paddingLeft)) * S.x, N = C.top + (_.clientTop + parseFloat(P.paddingTop)) * S.y;
      p *= S.x, f *= S.y, m *= S.x, h *= S.y, p += E, f += N, k = Kt(_), _ = eh(k);
    }
  }
  return eu({
    width: m,
    height: h,
    x: p,
    y: f
  });
}
function Mu(e, t) {
  const r = Pu(e).scrollLeft;
  return t ? t.left + r : Uo(Sr(e)).left + r;
}
function Ck(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - Mu(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function jD(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", c = Sr(i), u = t ? Nu(t.floating) : !1;
  if (i === c || u && a)
    return r;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, f = gr(1);
  const m = gr(0), h = io(i);
  if ((h || !a) && ((as(i) !== "body" || Eu(c)) && (p = Pu(i)), h)) {
    const w = Uo(i);
    f = Wi(i), m.x = w.x + i.clientLeft, m.y = w.y + i.clientTop;
  }
  const g = c && !h && !a ? Ck(c, p) : gr(0);
  return {
    width: r.width * f.x,
    height: r.height * f.y,
    x: r.x * f.x - p.scrollLeft * f.x + m.x + g.x,
    y: r.y * f.y - p.scrollTop * f.y + m.y + g.y
  };
}
function AD(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function DD(e) {
  const t = Pu(e), r = e.ownerDocument.body, i = mr(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = mr(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + Mu(e);
  const c = -t.scrollTop;
  return Xn(r).direction === "rtl" && (a += mr(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: c
  };
}
const OD = 25;
function zD(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = Kt(e), a = Sr(e), c = s.visualViewport;
  let u = a.clientWidth, p = a.clientHeight, f = 0, m = 0;
  if (c) {
    const g = !nm() || t === "fixed";
    i ? g || (f = -c.offsetLeft, m = -c.offsetTop) : (u = c.width, p = c.height, g && (f = c.offsetLeft, m = c.offsetTop));
  }
  if (Mu(a) <= 0) {
    const g = a.ownerDocument, w = g.body, k = getComputedStyle(w), _ = g.compatMode === "CSS1Compat" && parseFloat(k.marginLeft) + parseFloat(k.marginRight) || 0, S = Math.abs(a.clientWidth - w.clientWidth - _), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? S / 2 : S;
    C <= OD && (u -= C);
  }
  return {
    width: u,
    height: p,
    x: f,
    y: m
  };
}
function LD(e, t) {
  const r = Uo(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = Wi(e), c = e.clientWidth * a.x, u = e.clientHeight * a.y, p = s * a.x, f = i * a.y;
  return {
    width: c,
    height: u,
    x: p,
    y: f
  };
}
function Y0(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = zD(e, r, t);
  else if (t === "document")
    i = DD(Sr(e));
  else if (Gn(t))
    i = LD(t, r);
  else {
    const s = _k(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return eu(i);
}
function $D(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = ka(e, [], !1).filter((u) => Gn(u) && as(u) !== "body"), s = null;
  const a = Xn(e).position === "fixed";
  let c = a ? Wo(e) : e;
  for (; Gn(c) && !ba(c); ) {
    const u = Xn(c), p = tm(c), f = s ? s.position : a ? "fixed" : "";
    !p && (f === "fixed" || f === "absolute" && u.position === "static") ? i = i.filter((h) => h !== c) : s = u, c = Wo(c);
  }
  return t.set(e, i), i;
}
function FD(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const c = [...r === "clippingAncestors" ? Nu(t) ? [] : $D(t, this._c) : [].concat(r), i], u = Y0(t, c[0], s);
  let p = u.top, f = u.right, m = u.bottom, h = u.left;
  for (let g = 1; g < c.length; g++) {
    const w = Y0(t, c[g], s);
    p = mr(w.top, p), f = Jr(w.right, f), m = Jr(w.bottom, m), h = mr(w.left, h);
  }
  return {
    width: f - h,
    height: m - p,
    x: h,
    y: p
  };
}
function HD(e) {
  const {
    width: t,
    height: r
  } = Sk(e);
  return {
    width: t,
    height: r
  };
}
function VD(e, t, r) {
  const i = io(t), s = Sr(t), a = r === "fixed", c = Uo(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = gr(0);
  if ((i || !a) && ((as(t) !== "body" || Eu(s)) && (u = Pu(t)), i)) {
    const g = Uo(t, !0, a, t);
    p.x = g.x + t.clientLeft, p.y = g.y + t.clientTop;
  }
  !i && s && (p.x = Mu(s));
  const f = s && !i && !a ? Ck(s, u) : gr(0), m = c.left + u.scrollLeft - p.x - f.x, h = c.top + u.scrollTop - p.y - f.y;
  return {
    x: m,
    y: h,
    width: c.width,
    height: c.height
  };
}
function dp(e) {
  return Xn(e).position === "static";
}
function G0(e, t) {
  if (!io(e) || Xn(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Sr(e) === r && (r = r.ownerDocument.body), r;
}
function Ek(e, t) {
  const r = Kt(e);
  if (Nu(e))
    return r;
  if (!io(e)) {
    let s = Wo(e);
    for (; s && !ba(s); ) {
      if (Gn(s) && !dp(s))
        return s;
      s = Wo(s);
    }
    return r;
  }
  let i = G0(e, t);
  for (; i && ND(i) && dp(i); )
    i = G0(i, t);
  return i && ba(i) && dp(i) && !tm(i) ? r : i || RD(e) || r;
}
const BD = async function(e) {
  const t = this.getOffsetParent || Ek, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: VD(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function WD(e) {
  return Xn(e).direction === "rtl";
}
const UD = {
  convertOffsetParentRelativeRectToViewportRelativeRect: jD,
  getDocumentElement: Sr,
  getClippingRect: FD,
  getOffsetParent: Ek,
  getElementRects: BD,
  getClientRects: AD,
  getDimensions: HD,
  getScale: Wi,
  isElement: Gn,
  isRTL: WD
};
function Nk(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function YD(e, t, r) {
  let i = null, s;
  const a = Sr(e);
  function c() {
    var m;
    clearTimeout(s), (m = i) == null || m.disconnect(), i = null;
  }
  function u(m, h) {
    m === void 0 && (m = !1), h === void 0 && (h = 1), c();
    const g = e.getBoundingClientRect(), {
      left: w,
      top: k,
      width: _,
      height: S
    } = g;
    if (m || t(), !_ || !S)
      return;
    const C = _c(k), P = _c(a.clientWidth - (w + _)), E = _c(a.clientHeight - (k + S)), N = _c(w), R = {
      rootMargin: -C + "px " + -P + "px " + -E + "px " + -N + "px",
      threshold: mr(0, Jr(1, h)) || 1
    };
    let j = !0;
    function z(B) {
      const Z = B[0].intersectionRatio;
      if (!Nk(g, e.getBoundingClientRect()))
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
      i = new IntersectionObserver(z, {
        ...R,
        // Handle <iframe>s
        root: a.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(z, R);
    }
    i.observe(e);
  }
  const p = Kt(e), f = () => u(r);
  return p.addEventListener("resize", f), u(!0), () => {
    p.removeEventListener("resize", f), c();
  };
}
function GD(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: c = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = i, f = rm(e), m = s || a ? [...f ? ka(f) : [], ...t ? ka(t) : []] : [];
  m.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const h = f && u ? YD(f, r, a) : null;
  let g = -1, w = null;
  c && (w = new ResizeObserver((C) => {
    let [P] = C;
    P && P.target === f && w && t && (w.unobserve(t), cancelAnimationFrame(g), g = requestAnimationFrame(() => {
      var E;
      (E = w) == null || E.observe(t);
    })), r();
  }), f && !p && w.observe(f), t && w.observe(t));
  let k, _ = p ? Uo(e) : null;
  p && S();
  function S() {
    const C = Uo(e);
    _ && !Nk(_, C) && r(), _ = C, k = requestAnimationFrame(S);
  }
  return r(), () => {
    var C;
    m.forEach((P) => {
      s && P.removeEventListener("scroll", r), a && P.removeEventListener("resize", r);
    }), h == null || h(), (C = w) == null || C.disconnect(), w = null, p && cancelAnimationFrame(k);
  };
}
const XD = SD, KD = _D, qD = wD, QD = ED, ZD = bD, X0 = xD, JD = CD, e4 = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...UD,
    ...s.platform,
    _c: i
  };
  return yD(e, t, {
    ...s,
    platform: a
  });
};
var t4 = typeof document < "u", n4 = function() {
}, zc = t4 ? x.useLayoutEffect : n4;
function tu(e, t) {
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
        if (!tu(e[i], t[i]))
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
      if (!(a === "_owner" && e.$$typeof) && !tu(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Pk(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function K0(e, t) {
  const r = Pk(e);
  return Math.round(t * r) / r;
}
function fp(e) {
  const t = x.useRef(e);
  return zc(() => {
    t.current = e;
  }), t;
}
function r4(e) {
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
  tu(g, i) || w(i);
  const [k, _] = x.useState(null), [S, C] = x.useState(null), P = x.useCallback(($) => {
    $ !== R.current && (R.current = $, _($));
  }, []), E = x.useCallback(($) => {
    $ !== j.current && (j.current = $, C($));
  }, []), N = a || k, D = c || S, R = x.useRef(null), j = x.useRef(null), z = x.useRef(m), B = p != null, Z = fp(p), X = fp(s), U = fp(f), Y = x.useCallback(() => {
    if (!R.current || !j.current)
      return;
    const $ = {
      placement: t,
      strategy: r,
      middleware: g
    };
    X.current && ($.platform = X.current), e4(R.current, j.current, $).then((F) => {
      const A = {
        ...F,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: U.current !== !1
      };
      I.current && !tu(z.current, A) && (z.current = A, ja.flushSync(() => {
        h(A);
      }));
    });
  }, [g, t, r, X, U]);
  zc(() => {
    f === !1 && z.current.isPositioned && (z.current.isPositioned = !1, h(($) => ({
      ...$,
      isPositioned: !1
    })));
  }, [f]);
  const I = x.useRef(!1);
  zc(() => (I.current = !0, () => {
    I.current = !1;
  }), []), zc(() => {
    if (N && (R.current = N), D && (j.current = D), N && D) {
      if (Z.current)
        return Z.current(N, D, Y);
      Y();
    }
  }, [N, D, Y, Z, B]);
  const W = x.useMemo(() => ({
    reference: R,
    floating: j,
    setReference: P,
    setFloating: E
  }), [P, E]), L = x.useMemo(() => ({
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
    const F = K0(L.floating, m.x), A = K0(L.floating, m.y);
    return u ? {
      ...$,
      transform: "translate(" + F + "px, " + A + "px)",
      ...Pk(L.floating) >= 1.5 && {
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
const o4 = (e) => {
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
      return i && t(i) ? i.current != null ? X0({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? X0({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, i4 = (e, t) => {
  const r = XD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, s4 = (e, t) => {
  const r = KD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, a4 = (e, t) => ({
  fn: JD(e).fn,
  options: [e, t]
}), l4 = (e, t) => {
  const r = qD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, c4 = (e, t) => {
  const r = QD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, u4 = (e, t) => {
  const r = ZD(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, d4 = (e, t) => {
  const r = o4(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var f4 = Object.defineProperty, p4 = (e, t) => f4(e, "name", { value: t, configurable: !0 });
function om(e) {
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
p4(om, "useSize");
var h4 = Object.defineProperty, Qr = (e, t) => h4(e, "name", { value: t, configurable: !0 }), q0 = {
  Partial: "partial"
}, Q0 = {
  Optimized: "optimized",
  Always: "always"
}, Mk = "Popper", [Rk, so] = /* @__PURE__ */ vn(Mk), [m4, Ik] = Rk(Mk), Ru = /* @__PURE__ */ Qr((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = x.useState(null), [a, c] = x.useState(void 0);
  return /* @__PURE__ */ y.jsx(
    m4,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: c,
      children: r
    }
  );
}, "Popper"), g4 = "PopperAnchor", Iu = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qr(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, c = Ik(g4, i), u = x.useRef(null), p = c.onAnchorChange, f = x.useCallback(
      (_) => {
        u.current = _, _ && p(_);
      },
      [p]
    ), m = $e(r, f), h = x.useRef(null);
    x.useEffect(() => {
      if (!s)
        return;
      const _ = h.current;
      h.current = s.current, _ !== h.current && p(h.current);
    });
    const g = c.placementState && ju(c.placementState), w = g == null ? void 0 : g[0], k = g == null ? void 0 : g[1];
    return s ? null : /* @__PURE__ */ y.jsx(
      Fe.div,
      {
        "data-radix-popper-side": w,
        "data-radix-popper-align": k,
        ...a,
        ref: m
      }
    );
  }, "PopperAnchor")
), Tk = "PopperContent", [v4, K5] = Rk(Tk), Tu = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qr(function(t, r) {
    var re, ae, he, me, ce, fe, ye;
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
      sticky: g = q0.Partial,
      hideWhenDetached: w = !1,
      updatePositionStrategy: k = Q0.Optimized,
      onPlaced: _,
      ...S
    } = t, C = Ik(Tk, i), [P, E] = x.useState(null), N = $e(r, E), [D, R] = x.useState(null), j = om(D), z = (j == null ? void 0 : j.width) ?? 0, B = (j == null ? void 0 : j.height) ?? 0, Z = s + (c !== "center" ? "-" + c : ""), X = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, U = Array.isArray(m) ? m : [m], Y = U.length > 0, I = {
      padding: X,
      boundary: U.filter(jk),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: Y
    }, { refs: W, floatingStyles: L, placement: H, isPositioned: $, middlewareData: F } = r4({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: Z,
      whileElementsMounted: /* @__PURE__ */ Qr((...Te) => GD(...Te, {
        animationFrame: k === Q0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        i4({ mainAxis: a + B, alignmentAxis: u }),
        f && s4({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...g === q0.Partial ? { limiter: a4() } : {},
          ...I
        }),
        f && l4({ ...I }),
        c4({
          ...I,
          apply: /* @__PURE__ */ Qr(({ elements: Te, rects: Me, availableWidth: Ke, availableHeight: st }) => {
            const { width: lt, height: le } = Me.reference, ve = Te.floating.style;
            ve.setProperty("--radix-popper-available-width", `${Ke}px`), ve.setProperty("--radix-popper-available-height", `${st}px`), ve.setProperty("--radix-popper-anchor-width", `${lt}px`), ve.setProperty("--radix-popper-anchor-height", `${le}px`);
          }, "apply")
        }),
        D && d4({ element: D, padding: p }),
        y4({ arrowWidth: z, arrowHeight: B }),
        w && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        u4(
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
    const [T, O] = ju(H), ee = gn(_);
    dt(() => {
      $ && (ee == null || ee());
    }, [$, ee]);
    const oe = (re = F.arrow) == null ? void 0 : re.x, J = (ae = F.arrow) == null ? void 0 : ae.y, Q = ((he = F.arrow) == null ? void 0 : he.centerOffset) !== 0, [se, q] = x.useState();
    return dt(() => {
      P && q(window.getComputedStyle(P).zIndex);
    }, [P]), /* @__PURE__ */ y.jsx(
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
            (me = F.transformOrigin) == null ? void 0 : me.x,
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
        children: /* @__PURE__ */ y.jsx(
          v4,
          {
            scope: i,
            placedSide: T,
            placedAlign: O,
            onArrowChange: R,
            arrowX: oe,
            arrowY: J,
            shouldHideArrow: Q,
            children: /* @__PURE__ */ y.jsx(
              Fe.div,
              {
                "data-side": T,
                "data-align": O,
                ...S,
                ref: N,
                style: {
                  ...S.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: $ ? (ye = S.style) == null ? void 0 : ye.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function jk(e) {
  return e !== null;
}
Qr(jk, "isNotNull");
var y4 = /* @__PURE__ */ Qr((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var S, C, P;
    const { placement: r, rects: i, middlewareData: s } = t, c = ((S = s.arrow) == null ? void 0 : S.centerOffset) !== 0, u = c ? 0 : e.arrowWidth, p = c ? 0 : e.arrowHeight, [f, m] = ju(r), h = { start: "0%", center: "50%", end: "100%" }[m], g = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, w = (((P = s.arrow) == null ? void 0 : P.y) ?? 0) + p / 2;
    let k = "", _ = "";
    return f === "bottom" ? (k = c ? h : `${g}px`, _ = `${-p}px`) : f === "top" ? (k = c ? h : `${g}px`, _ = `${i.floating.height + p}px`) : f === "right" ? (k = `${-p}px`, _ = c ? h : `${w}px`) : f === "left" && (k = `${i.floating.width + p}px`, _ = c ? h : `${w}px`), { data: { x: k, y: _ } };
  }
}), "transformOrigin");
function ju(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
Qr(ju, "getSideAndAlignFromPlacement");
var x4 = Object.defineProperty, im = (e, t) => x4(e, "name", { value: t, configurable: !0 }), pp = !1;
function Ak() {
  const [e, t] = x.useState(pp);
  return x.useEffect(() => {
    pp || (pp = !0, t(!0));
  }, []), e;
}
im(Ak, "useIsHydrated");
var Dk = Xo[" useSyncExternalStore ".trim().toString()];
function Ok() {
  return () => {
  };
}
im(Ok, "subscribe");
function zk() {
  return Dk(
    Ok,
    () => !0,
    () => !1
  );
}
im(zk, "useIsHydratedModern");
var w4 = typeof Dk == "function" ? zk : Ak, b4 = Object.defineProperty, Ko = (e, t) => b4(e, "name", { value: t, configurable: !0 }), hp = "rovingFocusGroup.onEntryFocus", k4 = { bubbles: !1, cancelable: !0 }, Au = "RovingFocusGroup", [th, Lk, S4] = /* @__PURE__ */ Su(Au), [_4, $k] = /* @__PURE__ */ vn(
  Au,
  [S4]
), Z0 = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, C4 = {
  RTL: "rtl"
}, [E4, N4] = _4(Au), P4 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ko(function(t, r) {
    return /* @__PURE__ */ y.jsx(th.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ y.jsx(th.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ y.jsx(M4, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), M4 = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Ko(function(t, r) {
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
  } = t, w = x.useRef(null), k = $e(r, w), _ = _u(c), [S, C] = yr({
    prop: u,
    defaultProp: p ?? null,
    onChange: f,
    caller: Au
  }), [P, E] = x.useState(!1), N = gn(m), D = Lk(i), R = x.useRef(!1), [j, z] = x.useState(0);
  return x.useEffect(() => {
    const B = w.current;
    if (B)
      return B.addEventListener(hp, N), () => B.removeEventListener(hp, N);
  }, [N]), /* @__PURE__ */ y.jsx(
    E4,
    {
      scope: i,
      orientation: s,
      dir: _,
      loop: a,
      currentTabStopId: S,
      onItemFocus: x.useCallback(
        (B) => C(B),
        [C]
      ),
      onItemShiftTab: x.useCallback(() => E(!0), []),
      onFocusableItemAdd: x.useCallback(
        () => z((B) => B + 1),
        []
      ),
      onFocusableItemRemove: x.useCallback(
        () => z((B) => B - 1),
        []
      ),
      children: /* @__PURE__ */ y.jsx(
        Fe.div,
        {
          tabIndex: P || j === 0 ? -1 : 0,
          "data-orientation": s,
          ...g,
          ref: k,
          style: { outline: "none", ...t.style },
          onMouseDown: Ne(t.onMouseDown, () => {
            R.current = !0;
          }),
          onFocus: Ne(t.onFocus, (B) => {
            const Z = !R.current;
            if (B.target === B.currentTarget && Z && !P) {
              const X = new CustomEvent(hp, k4);
              if (B.currentTarget.dispatchEvent(X), !X.defaultPrevented) {
                const U = D().filter((H) => H.focusable), Y = U.find((H) => H.active), I = U.find((H) => H.id === S), L = [Y, I, ...U].filter(
                  Boolean
                ).map((H) => H.ref.current);
                sm(L, h);
              }
            }
            R.current = !1;
          }),
          onBlur: Ne(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), R4 = "RovingFocusGroupItem", I4 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ko(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: c,
      children: u,
      ...p
    } = t, f = kt(), m = c || f, h = N4(R4, i), g = h.currentTabStopId === m, w = Lk(i), { onFocusableItemAdd: k, onFocusableItemRemove: _, currentTabStopId: S } = h, C = w4();
    return dt(() => {
      if (!(!C || !s))
        return k(), () => _();
    }, [C, s, k, _]), x.useEffect(() => {
      if (!(C || !s))
        return k(), () => _();
    }, [C, s, k, _]), /* @__PURE__ */ y.jsx(
      th.ItemSlot,
      {
        scope: i,
        id: m,
        focusable: s,
        active: a,
        children: /* @__PURE__ */ y.jsx(
          Fe.span,
          {
            tabIndex: g ? 0 : -1,
            "data-orientation": h.orientation,
            ...p,
            ref: r,
            onMouseDown: Ne(t.onMouseDown, (P) => {
              s ? h.onItemFocus(m) : P.preventDefault();
            }),
            onFocus: Ne(t.onFocus, () => h.onItemFocus(m)),
            onKeyDown: Ne(t.onKeyDown, (P) => {
              if (P.key === "Tab" && P.shiftKey) {
                h.onItemShiftTab();
                return;
              }
              if (P.target !== P.currentTarget) return;
              const E = Hk(P, h.orientation, h.dir);
              if (E !== void 0) {
                if (P.metaKey || P.ctrlKey || P.altKey || P.shiftKey) return;
                P.preventDefault();
                let D = w().filter((R) => R.focusable).map((R) => R.ref.current);
                if (E === "last") D.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && D.reverse();
                  const R = D.indexOf(P.currentTarget);
                  D = h.loop ? Vk(D, R + 1) : D.slice(R + 1);
                }
                setTimeout(() => sm(D));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: g, hasTabStop: S != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), T4 = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Fk(e, t) {
  return t !== C4.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
Ko(Fk, "getDirectionAwareKey");
function Hk(e, t, r) {
  const i = Fk(e.key, r);
  if (!(t === Z0.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === Z0.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return T4[i];
}
Ko(Hk, "getFocusIntent");
function sm(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
Ko(sm, "focusFirst");
function Vk(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Ko(Vk, "wrapArray");
var j4 = Object.defineProperty, et = (e, t) => j4(e, "name", { value: t, configurable: !0 }), A4 = ["Enter", " "], D4 = ["ArrowDown", "PageUp", "Home"], Bk = ["ArrowUp", "PageDown", "End"], O4 = [...D4, ...Bk], Du = "Menu", [nh, z4, L4] = /* @__PURE__ */ Su(Du), [qo, Wk] = /* @__PURE__ */ vn(Du, [
  L4,
  so,
  $k
]), am = so(), Uk = $k(), [$4, La] = qo(Du), [F4, lm] = qo(Du), H4 = /* @__PURE__ */ et((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: c = !0 } = e, u = am(t), [p, f] = x.useState(null), m = x.useRef(!1), h = gn(a), g = _u(s);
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
  }, [r, h]), /* @__PURE__ */ y.jsx(Ru, { ...u, children: /* @__PURE__ */ y.jsx(
    $4,
    {
      scope: t,
      open: r,
      onOpenChange: h,
      content: p,
      onContentChange: f,
      children: /* @__PURE__ */ y.jsx(
        F4,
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
}, "Menu"), V4 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = am(i);
    return /* @__PURE__ */ y.jsx(Iu, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), Yk = "MenuPortal", [B4, W4] = qo(Yk, {
  forceMount: void 0
}), U4 = /* @__PURE__ */ et((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = La(Yk, t);
  return /* @__PURE__ */ y.jsx(B4, { scope: t, forceMount: r, children: /* @__PURE__ */ y.jsx(qn, { present: r || a.open, children: /* @__PURE__ */ y.jsx(Oa, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), Zr = "MenuContent", [Y4, Gk] = qo(Zr), G4 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const i = W4(Zr, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, c = La(Zr, t.__scopeMenu), u = lm(Zr, t.__scopeMenu);
    return /* @__PURE__ */ y.jsx(nh.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ y.jsx(qn, { present: s || c.open, children: /* @__PURE__ */ y.jsx(nh.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ y.jsx(X4, { ...a, ref: r }) : /* @__PURE__ */ y.jsx(K4, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), X4 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const i = La(Zr, t.__scopeMenu), s = x.useRef(null), a = $e(r, s);
    return x.useEffect(() => {
      const c = s.current;
      if (c) return ku(c);
    }, []), /* @__PURE__ */ y.jsx(
      Xk,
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
), K4 = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const i = La(Zr, t.__scopeMenu);
  return /* @__PURE__ */ y.jsx(
    Xk,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), q4 = /* @__PURE__ */ Tn("MenuContent.ScrollLock"), Xk = /* @__PURE__ */ x.forwardRef(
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
      disableOutsideScroll: _,
      ...S
    } = t, C = La(Zr, i), P = lm(Zr, i), E = am(i), N = Uk(i), D = z4(i), [R, j] = x.useState(null), z = x.useRef(null), [B, Z] = x.useState(null);
    wu(B);
    const { nodes: X, registry: U } = xu(), Y = !!(a || _), I = $e(
      r,
      z,
      C.onContentChange,
      Z
    ), W = x.useRef(0), L = x.useRef(""), H = x.useRef(0), $ = x.useRef(null), F = x.useRef("right"), A = x.useRef(0), T = x.useMemo(
      () => _ ? [z, ...X.map((Q) => ({ current: Q }))] : [],
      [z, X, _]
    ), O = _ ? za : x.Fragment, ee = _ ? {
      as: q4,
      allowPinchZoom: !0,
      shards: T
    } : void 0, oe = /* @__PURE__ */ et((Q) => {
      var ye, Te;
      const se = L.current + Q, q = D().filter((Me) => !Me.disabled), re = document.activeElement, ae = (ye = q.find((Me) => Me.ref.current === re)) == null ? void 0 : ye.textValue, he = q.map((Me) => Me.textValue), me = Jk(he, se, ae), ce = (Te = q.find((Me) => Me.textValue === me)) == null ? void 0 : Te.ref.current;
      function fe(Me) {
        L.current = Me, window.clearTimeout(W.current), Me !== "" && (W.current = window.setTimeout(() => fe(""), 1e3));
      }
      et(fe, "updateSearch"), fe(se), ce && setTimeout(() => ce.focus());
    }, "handleTypeaheadSearch");
    x.useEffect(() => () => window.clearTimeout(W.current), []), is();
    const J = x.useCallback((Q) => {
      var q, re;
      return F.current === ((q = $.current) == null ? void 0 : q.side) && tS(Q, (re = $.current) == null ? void 0 : re.area);
    }, []);
    return /* @__PURE__ */ y.jsx(
      Y4,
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
            J(Q) || ((se = z.current) == null || se.focus(), j(null));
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
        children: /* @__PURE__ */ y.jsx(yu, { registry: Y ? U : null, children: /* @__PURE__ */ y.jsx(O, { ...ee, children: /* @__PURE__ */ y.jsx(
          vu,
          {
            asChild: !0,
            trapped: a,
            branches: X,
            onMountAutoFocus: Ne(c, (Q) => {
              var se;
              Q.preventDefault(), (se = z.current) == null || se.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: u,
            children: /* @__PURE__ */ y.jsx(
              Da,
              {
                asChild: !0,
                disableOutsidePointerEvents: p,
                onEscapeKeyDown: m,
                onPointerDownOutside: h,
                onFocusOutside: g,
                onInteractOutside: w,
                onDismiss: k,
                children: /* @__PURE__ */ y.jsx(
                  P4,
                  {
                    asChild: !0,
                    ...N,
                    dir: P.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: R,
                    onCurrentTabStopIdChange: j,
                    onEntryFocus: Ne(f, (Q) => {
                      P.isUsingKeyboardRef.current || Q.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ y.jsx(
                      Tu,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": Kk(C.open),
                        "data-radix-menu-content": "",
                        dir: P.dir,
                        ...E,
                        ...S,
                        ref: I,
                        style: { outline: "none", ...S.style },
                        onKeyDown: Ne(S.onKeyDown, (Q) => {
                          const q = Q.target.closest("[data-radix-menu-content]") === Q.currentTarget, re = Q.ctrlKey || Q.altKey || Q.metaKey, ae = Q.key.length === 1;
                          q && (Q.key === "Tab" && Q.preventDefault(), !re && ae && oe(Q.key));
                          const he = z.current;
                          if (Q.target !== he || !O4.includes(Q.key)) return;
                          Q.preventDefault();
                          const ce = D().filter((fe) => !fe.disabled).map((fe) => fe.ref.current);
                          Bk.includes(Q.key) && ce.reverse(), Qk(ce);
                        }),
                        onBlur: Ne(t.onBlur, (Q) => {
                          Q.currentTarget.contains(Q.target) || (window.clearTimeout(W.current), L.current = "");
                        }),
                        onPointerMove: Ne(
                          t.onPointerMove,
                          nu((Q) => {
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
), rh = "MenuItem", J0 = "menu.itemSelect", Q4 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, c = x.useRef(null), u = lm(rh, t.__scopeMenu), p = Gk(rh, t.__scopeMenu), f = $e(r, c), m = x.useRef(!1), h = /* @__PURE__ */ et(() => {
      const g = c.current;
      if (!i && g) {
        const w = new CustomEvent(J0, { bubbles: !0, cancelable: !0 });
        g.addEventListener(J0, (k) => s == null ? void 0 : s(k), { once: !0 }), Uh(g, w), w.defaultPrevented ? m.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ y.jsx(
      Z4,
      {
        ...a,
        ref: f,
        disabled: i,
        onClick: Ne(t.onClick, h),
        onPointerDown: (g) => {
          var w;
          (w = t.onPointerDown) == null || w.call(t, g), m.current = !0;
        },
        onPointerUp: Ne(t.onPointerUp, (g) => {
          var w;
          m.current || (w = g.currentTarget) == null || w.click();
        }),
        onKeyDown: Ne(t.onKeyDown, (g) => {
          i || g.target !== g.currentTarget || p.searchRef.current !== "" && g.key === " " || A4.includes(g.key) && (g.currentTarget.click(), g.preventDefault());
        })
      }
    );
  }, "MenuItem")
), Z4 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...c } = t, u = Gk(rh, i), p = Uk(i), f = x.useRef(null), m = $e(r, f), [h, g] = x.useState(!1), [w, k] = x.useState("");
    return x.useEffect(() => {
      const _ = f.current;
      _ && k((_.textContent ?? "").trim());
    }, [c.children]), /* @__PURE__ */ y.jsx(
      nh.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? w,
        children: /* @__PURE__ */ y.jsx(I4, { asChild: !0, ...p, focusable: !s, children: /* @__PURE__ */ y.jsx(
          Fe.div,
          {
            role: "menuitem",
            "data-highlighted": h ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...c,
            ref: m,
            onPointerMove: Ne(
              t.onPointerMove,
              nu((_) => {
                s ? u.onItemLeave(_) : (u.onItemEnter(_), _.defaultPrevented || _.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: Ne(
              t.onPointerLeave,
              nu((_) => u.onItemLeave(_))
            ),
            onFocus: Ne(t.onFocus, () => g(!0)),
            onBlur: Ne(t.onBlur, () => g(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), J4 = "MenuRadioGroup", [q5, Q5] = qo(
  J4,
  { value: void 0, onValueChange: /* @__PURE__ */ et(() => {
  }, "onValueChange") }
), eO = "MenuItemIndicator", [Z5, J5] = qo(
  eO,
  { checked: !1 }
), tO = "MenuSub", [e3, t3] = qo(tO);
function Kk(e) {
  return e ? "open" : "closed";
}
et(Kk, "getOpenState");
function qk(e) {
  return e === "indeterminate";
}
et(qk, "isIndeterminate");
function nO(e) {
  return qk(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
et(nO, "getCheckedState");
function Qk(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
et(Qk, "focusFirst");
function Zk(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
et(Zk, "wrapArray");
function Jk(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = Zk(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
et(Jk, "getNextMatch");
function eS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, m = u.y, h = p.x, g = p.y;
    m > i != g > i && r < (h - f) * (i - m) / (g - m) + f && (s = !s);
  }
  return s;
}
et(eS, "isPointInPolygon");
function tS(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return eS(r, t);
}
et(tS, "isPointerInGraceArea");
function nu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
et(nu, "whenMouse");
var rO = Object.defineProperty, $a = (e, t) => rO(e, "name", { value: t, configurable: !0 }), cm = "DropdownMenu", [oO, n3] = /* @__PURE__ */ vn(
  cm,
  [Wk]
), Fa = Wk(), [iO, nS] = oO(cm), sO = /* @__PURE__ */ $a((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: c,
    modal: u = !0
  } = e, p = Fa(t), f = x.useRef(null), [m, h] = yr({
    prop: s,
    defaultProp: a ?? !1,
    onChange: c,
    caller: cm
  });
  return /* @__PURE__ */ y.jsx(
    iO,
    {
      scope: t,
      triggerId: kt(),
      triggerRef: f,
      contentId: kt(),
      open: m,
      onOpenChange: h,
      onOpenToggle: x.useCallback(() => h((g) => !g), [h]),
      modal: u,
      children: /* @__PURE__ */ y.jsx(H4, { ...p, open: m, onOpenChange: h, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), aO = "DropdownMenuTrigger", lO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $a(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, c = nS(aO, i), u = Fa(i), p = $e(r, c.triggerRef);
    return /* @__PURE__ */ y.jsx(V4, { asChild: !0, ...u, children: /* @__PURE__ */ y.jsx(
      Fe.button,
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
        onPointerDown: Ne(t.onPointerDown, (f) => {
          !s && f.button === 0 && f.ctrlKey === !1 && (c.onOpenToggle(), c.open || f.preventDefault());
        }),
        onKeyDown: Ne(t.onKeyDown, (f) => {
          s || (["Enter", " "].includes(f.key) && c.onOpenToggle(), f.key === "ArrowDown" && c.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(f.key) && f.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), cO = /* @__PURE__ */ $a((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = Fa(t);
  return /* @__PURE__ */ y.jsx(U4, { ...i, ...r });
}, "DropdownMenuPortal"), uO = "DropdownMenuContent", dO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $a(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = nS(uO, i), c = Fa(i), u = x.useRef(!1);
    return /* @__PURE__ */ y.jsx(
      G4,
      {
        id: a.contentId,
        "aria-labelledby": a.triggerId,
        ...c,
        ...s,
        ref: r,
        onCloseAutoFocus: Ne(t.onCloseAutoFocus, (p) => {
          var f;
          u.current || (f = a.triggerRef.current) == null || f.focus(), u.current = !1, p.preventDefault();
        }),
        onInteractOutside: Ne(t.onInteractOutside, (p) => {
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
), fO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $a(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = Fa(i);
    return /* @__PURE__ */ y.jsx(Q4, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), pO = Object.defineProperty, _r = (e, t) => pO(e, "name", { value: t, configurable: !0 }), um = "Popover", [rS, r3] = /* @__PURE__ */ vn(um, [
  so
]), dm = so(), [hO, ls] = rS(um), mO = /* @__PURE__ */ _r((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: c = !1
  } = e, u = dm(t), p = x.useRef(null), [f, m] = x.useState(!1), [h, g] = x.useState(0), [w, k] = x.useState(0), [_, S] = yr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: um
  });
  return /* @__PURE__ */ y.jsx(Ru, { ...u, children: /* @__PURE__ */ y.jsx(
    hO,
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
      open: _,
      onOpenChange: S,
      onOpenToggle: x.useCallback(() => S((C) => !C), [S]),
      hasCustomAnchor: f,
      onCustomAnchorAdd: x.useCallback(() => m(!0), []),
      onCustomAnchorRemove: x.useCallback(() => m(!1), []),
      modal: c,
      children: r
    }
  ) });
}, "Popover"), gO = "PopoverTrigger", vO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ _r(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = ls(gO, i), c = dm(i), u = $e(r, a.triggerRef), p = /* @__PURE__ */ y.jsx(
      Fe.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": fm(a.open),
        ...s,
        ref: u,
        onClick: Ne(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? p : /* @__PURE__ */ y.jsx(Iu, { asChild: !0, ...c, children: p });
  }, "PopoverTrigger")
), oS = "PopoverPortal", [yO, xO] = rS(oS, {
  forceMount: void 0
}), wO = /* @__PURE__ */ _r((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = ls(oS, t);
  return /* @__PURE__ */ y.jsx(yO, { scope: t, forceMount: r, children: /* @__PURE__ */ y.jsx(qn, { present: r || a.open, children: /* @__PURE__ */ y.jsx(Oa, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), Sa = "PopoverContent", bO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _r(function(t, r) {
    const i = xO(Sa, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, c = ls(Sa, t.__scopePopover);
    return /* @__PURE__ */ y.jsx(qn, { present: s || c.open, children: c.modal ? /* @__PURE__ */ y.jsx(SO, { ...a, ref: r }) : /* @__PURE__ */ y.jsx(_O, { ...a, ref: r }) });
  }, "PopoverContent")
), kO = /* @__PURE__ */ Tn("PopoverContent.RemoveScroll"), SO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _r(function(t, r) {
    const i = ls(Sa, t.__scopePopover), s = x.useRef(null), a = $e(r, s), c = x.useRef(!1), { nodes: u, registry: p } = xu();
    return x.useEffect(() => {
      const f = s.current;
      if (f) return ku(f);
    }, []), /* @__PURE__ */ y.jsx(
      za,
      {
        as: kO,
        allowPinchZoom: !0,
        shards: x.useMemo(
          () => [s, ...u.map((f) => ({ current: f }))],
          [s, u]
        ),
        children: /* @__PURE__ */ y.jsx(
          iS,
          {
            ...t,
            ref: a,
            branchNodes: u,
            branchRegistry: p,
            trapFocus: i.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Ne(t.onCloseAutoFocus, (f) => {
              var m;
              f.preventDefault(), c.current || (m = i.triggerRef.current) == null || m.focus();
            }),
            onPointerDownOutside: Ne(
              t.onPointerDownOutside,
              (f) => {
                const m = f.detail.originalEvent, h = m.button === 0 && m.ctrlKey === !0, g = m.button === 2 || h;
                c.current = g;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: Ne(
              t.onFocusOutside,
              (f) => f.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), _O = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _r(function(t, r) {
    const i = ls(Sa, t.__scopePopover), s = x.useRef(!1), a = x.useRef(!1);
    return /* @__PURE__ */ y.jsx(
      iS,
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
), iS = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _r(function(t, r) {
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
      ..._
    } = t, S = ls(Sa, i), C = dm(i), [P, E] = x.useState(null), N = $e(r, E);
    return wu(P), is(), /* @__PURE__ */ y.jsx(yu, { registry: k, children: /* @__PURE__ */ y.jsx(
      vu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: w,
        onMountAutoFocus: a,
        onUnmountAutoFocus: c,
        children: /* @__PURE__ */ y.jsx(
          Da,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: h,
            onEscapeKeyDown: p,
            onPointerDownOutside: f,
            onFocusOutside: m,
            onDismiss: () => S.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ y.jsx(
              Tu,
              {
                "data-state": fm(S.open),
                role: "dialog",
                id: S.contentId,
                "aria-labelledby": S.titlePresent ? S.titleId : void 0,
                "aria-describedby": S.descriptionPresent ? sS(g, S.descriptionId) : g,
                ...C,
                ..._,
                ref: N,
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
function fm(e) {
  return e ? "open" : "closed";
}
_r(fm, "getState");
function sS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
_r(sS, "concatAriaDescribedby");
var CO = Object.defineProperty, EO = (e, t) => CO(e, "name", { value: t, configurable: !0 });
function oh(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
EO(oh, "clamp");
var NO = Object.defineProperty, PO = (e, t) => NO(e, "name", { value: t, configurable: !0 }), aS = Object.freeze({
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
}), MO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ PO(function(t, r) {
    return /* @__PURE__ */ y.jsx(
      Fe.span,
      {
        ...t,
        ref: r,
        style: { ...aS, ...t.style }
      }
    );
  }, "VisuallyHidden")
), RO = Object.defineProperty, Xe = (e, t) => RO(e, "name", { value: t, configurable: !0 }), ex = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, IO = {
  RTL: "rtl"
}, TO = [" ", "Enter", "ArrowUp", "ArrowDown"], jO = [" ", "Enter"], Ji = "Select", [Ou, pm, AO] = /* @__PURE__ */ Su(Ji), [Qo, o3] = /* @__PURE__ */ vn(Ji, [
  AO,
  so
]), hm = so(), [DO, ao] = Qo(Ji), [OO, zO] = Qo(Ji);
function lS(e) {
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
    internal_do_not_use_render: _
  } = e, S = hm(t), [C, P] = x.useState(null), [E, N] = x.useState(null), [D, R] = x.useState(!1), j = _u(f), [z, B] = yr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Ji
  }), [Z, X] = yr({
    prop: c,
    defaultProp: u,
    onChange: p,
    caller: Ji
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
  const $ = C ? !!k || !!C.closest("form") : !0, [F, A] = x.useState(/* @__PURE__ */ new Set()), T = kt(), O = Array.from(F).map((Q) => Q.props.value).join(";"), ee = x.useCallback((Q) => {
    A((se) => new Set(se).add(Q));
  }, []), oe = x.useCallback((Q) => {
    A((se) => {
      const q = new Set(se);
      return q.delete(Q), q;
    });
  }, []), J = {
    required: w,
    trigger: C,
    onTriggerChange: P,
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
    open: z,
    onOpenChange: B,
    dir: j,
    triggerPointerDownPosRef: U,
    disabled: g,
    name: m,
    autoComplete: h,
    form: k,
    nativeOptions: F,
    nativeSelectKey: O,
    isFormControl: $
  };
  return /* @__PURE__ */ y.jsx(Ru, { ...S, children: /* @__PURE__ */ y.jsx(DO, { scope: t, ...J, children: /* @__PURE__ */ y.jsx(Ou.Provider, { scope: t, children: /* @__PURE__ */ y.jsx(
    OO,
    {
      scope: t,
      onNativeOptionAdd: ee,
      onNativeOptionRemove: oe,
      children: dS(_) ? _(J) : r
    }
  ) }) }) });
}
Xe(lS, "SelectProvider");
var LO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ y.jsx(
    lS,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ y.jsx(
          lz,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), $O = "SelectTrigger", FO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, c = hm(i), u = ao($O, i), p = u.disabled || s, f = $e(r, u.onTriggerChange), m = pm(i), h = x.useRef("touch"), [g, w, k] = mm((S) => {
      const C = m().filter((N) => !N.disabled), P = C.find((N) => N.value === u.value), E = gm(C, S, P);
      E !== void 0 && u.onUserSelect(E.value);
    }), _ = /* @__PURE__ */ Xe((S) => {
      p || (u.onOpenChange(!0), k()), S && (u.triggerPointerDownPosRef.current = {
        x: Math.round(S.pageX),
        y: Math.round(S.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ y.jsx(Iu, { asChild: !0, ...c, children: /* @__PURE__ */ y.jsx(
      Fe.button,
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
        "data-placeholder": Ha(u.value) ? "" : void 0,
        ...a,
        ref: f,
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
          !(S.ctrlKey || S.altKey || S.metaKey) && S.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = S.isPropagationStopped(), w(S.key)), !(C && S.key === " ") && TO.includes(S.key) && (_(), S.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), HO = "SelectValue", VO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: c, placeholder: u = "", ...p } = t, f = ao(HO, i), { onValueNodeHasChildrenChange: m } = f, h = c !== void 0, g = $e(r, f.onValueNodeChange);
    dt(() => {
      m(h);
    }, [m, h]);
    const w = Ha(f.value);
    return /* @__PURE__ */ y.jsx(
      Fe.span,
      {
        ...p,
        asChild: w ? !1 : p.asChild,
        ref: g,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ y.jsx(x.Fragment, { children: w ? u : c }, w ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), BO = "SelectPortal", [WO, UO] = Qo(BO, {
  forceMount: void 0
}), YO = /* @__PURE__ */ Xe((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ y.jsx(WO, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ y.jsx(Oa, { asChild: !0, ...i }) });
}, "SelectPortal"), Yo = "SelectContent", GO = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const i = UO(Yo, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, c = ao(Yo, t.__scopeSelect), [u, p] = x.useState();
    return dt(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ y.jsx(qn, { present: s || c.open, children: ({ present: f }) => f ? /* @__PURE__ */ y.jsx(qO, { ...a, ref: r }) : /* @__PURE__ */ y.jsx(XO, { ...a, fragment: u }) });
  }, "SelectContent")
), XO = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? ja.createPortal(
    /* @__PURE__ */ y.jsx(cS, { scope: i, children: /* @__PURE__ */ y.jsx(Ou.Slot, { scope: i, children: /* @__PURE__ */ y.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), Cn = 10, [cS, zu] = Qo(Yo), KO = /* @__PURE__ */ Tn("SelectContent.RemoveScroll"), qO = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = ex.ItemAligned,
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
      sticky: _,
      hideWhenDetached: S,
      avoidCollisions: C,
      //
      ...P
    } = t, E = ao(Yo, i), [N, D] = x.useState(null), [R, j] = x.useState(null), z = $e(r, D), [B, Z] = x.useState(null), [X, U] = x.useState(
      null
    ), Y = pm(i), [I, W] = x.useState(!1), L = x.useRef(!1), H = x.useRef(!1), $ = x.useRef(!1);
    x.useEffect(() => {
      if (N) return ku(N);
    }, [N]), is();
    const F = x.useCallback(
      (ae) => {
        const [he, ...me] = Y().map((ye) => ye.ref.current), [ce] = me.slice(-1), fe = document.activeElement;
        for (const ye of ae)
          if (ye === fe || (ye == null || ye.scrollIntoView({ block: "nearest" }), ye === he && R && (R.scrollTop = 0), ye === ce && R && (R.scrollTop = R.scrollHeight), ye == null || ye.focus(), document.activeElement !== fe)) return;
      },
      [Y, R]
    ), A = x.useCallback(
      () => F([B, N]),
      [F, B, N]
    );
    x.useEffect(() => {
      I && A();
    }, [I, A]);
    const { onOpenChange: T, triggerPointerDownPosRef: O } = E;
    x.useEffect(() => {
      if (N) {
        let ae = { x: 0, y: 0 };
        const he = /* @__PURE__ */ Xe((ce) => {
          var fe, ye;
          ae = {
            x: Math.abs(Math.round(ce.pageX) - (((fe = O.current) == null ? void 0 : fe.x) ?? 0)),
            y: Math.abs(Math.round(ce.pageY) - (((ye = O.current) == null ? void 0 : ye.y) ?? 0))
          };
        }, "handlePointerMove"), me = /* @__PURE__ */ Xe((ce) => {
          ae.x <= 10 && ae.y <= 10 ? ce.preventDefault() : ce.composedPath().includes(N) || T(!1), document.removeEventListener("pointermove", he), O.current = null;
        }, "handlePointerUp");
        return O.current !== null && (document.addEventListener("pointermove", he), document.addEventListener("pointerup", me, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", he), document.removeEventListener("pointerup", me, { capture: !0 });
        };
      }
    }, [N, T, O]), x.useEffect(() => {
      const ae = /* @__PURE__ */ Xe(() => T(!1), "close");
      return window.addEventListener("blur", ae), window.addEventListener("resize", ae), () => {
        window.removeEventListener("blur", ae), window.removeEventListener("resize", ae);
      };
    }, [T]);
    const [ee, oe] = mm((ae) => {
      const he = Y().filter((fe) => !fe.disabled), me = he.find((fe) => fe.ref.current === document.activeElement), ce = gm(he, ae, me);
      ce && setTimeout(() => {
        var fe;
        return (fe = ce.ref.current) == null ? void 0 : fe.focus();
      });
    }), J = x.useCallback(
      (ae, he, me) => {
        const ce = !H.current;
        ce && (H.current = !0);
        const fe = !L.current && !me;
        E.value !== void 0 && E.value === he || fe ? (Z(ae), fe && (L.current = !0)) : ce && Z(ae);
      },
      [E.value]
    ), Q = x.useCallback(() => N == null ? void 0 : N.focus(), [N]), se = x.useCallback(
      (ae, he, me) => {
        if (!ae) return;
        const ce = !$.current;
        ce && ($.current = !0);
        const fe = !L.current && !me;
        (E.value !== void 0 && E.value === he || fe || ce) && U(ae);
      },
      [E.value]
    ), q = s === ex.Popper ? tx : QO, re = q === tx ? {
      side: p,
      sideOffset: f,
      align: m,
      alignOffset: h,
      arrowPadding: g,
      collisionBoundary: w,
      collisionPadding: k,
      sticky: _,
      hideWhenDetached: S,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ y.jsx(
      cS,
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
        children: /* @__PURE__ */ y.jsx(za, { as: KO, allowPinchZoom: !0, children: /* @__PURE__ */ y.jsx(
          vu,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (ae) => {
              ae.preventDefault();
            },
            onUnmountAutoFocus: Ne(a, (ae) => {
              var he;
              (he = E.trigger) == null || he.focus({ preventScroll: !0 }), ae.preventDefault();
            }),
            children: /* @__PURE__ */ y.jsx(
              Da,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: c,
                onPointerDownOutside: u,
                onFocusOutside: (ae) => ae.preventDefault(),
                onDismiss: () => E.onOpenChange(!1),
                children: /* @__PURE__ */ y.jsx(
                  q,
                  {
                    role: "listbox",
                    id: E.contentId,
                    "data-state": E.open ? "open" : "closed",
                    dir: E.dir,
                    onContextMenu: (ae) => ae.preventDefault(),
                    ...P,
                    ...re,
                    onPlaced: () => W(!0),
                    ref: z,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...P.style
                    },
                    onKeyDown: Ne(P.onKeyDown, (ae) => {
                      const he = ae.ctrlKey || ae.altKey || ae.metaKey;
                      if (ae.key === "Tab" && ae.preventDefault(), !he && ae.key.length === 1 && oe(ae.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ae.key)) {
                        let ce = Y().filter((fe) => !fe.disabled).map((fe) => fe.ref.current);
                        if (["ArrowUp", "End"].includes(ae.key) && (ce = ce.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ae.key)) {
                          const fe = ae.target, ye = ce.indexOf(fe);
                          ce = ce.slice(ye + 1);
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
), QO = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, c = ao(Yo, i), u = zu(Yo, i), [p, f] = x.useState(null), [m, h] = x.useState(null), g = $e(r, h), w = pm(i), k = x.useRef(!1), _ = x.useRef(!0), { viewport: S, selectedItem: C, selectedItemText: P, focusSelectedItem: E } = u, N = x.useCallback(() => {
    if (c.trigger && c.valueNode && p && m && S && C && P) {
      const z = c.trigger.getBoundingClientRect(), B = m.getBoundingClientRect(), Z = c.valueNode.getBoundingClientRect(), X = P.getBoundingClientRect();
      if (c.dir !== IO.RTL) {
        const me = X.left - B.left, ce = Z.left - me, fe = z.left - ce, ye = z.width + fe, Te = Math.max(ye, B.width), Me = window.innerWidth - Cn, Ke = oh(ce, [
          Cn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Cn, Me - Te)
        ]);
        p.style.minWidth = ye + "px", p.style.left = Ke + "px";
      } else {
        const me = B.right - X.right, ce = window.innerWidth - Z.right - me, fe = window.innerWidth - z.right - ce, ye = z.width + fe, Te = Math.max(ye, B.width), Me = window.innerWidth - Cn, Ke = oh(ce, [
          Cn,
          Math.max(Cn, Me - Te)
        ]);
        p.style.minWidth = ye + "px", p.style.right = Ke + "px";
      }
      const U = w(), Y = window.innerHeight - Cn * 2, I = S.scrollHeight, W = window.getComputedStyle(m), L = parseInt(W.borderTopWidth, 10), H = parseInt(W.paddingTop, 10), $ = parseInt(W.borderBottomWidth, 10), F = parseInt(W.paddingBottom, 10), A = L + H + I + F + $, T = Math.min(C.offsetHeight * 5, A), O = window.getComputedStyle(S), ee = parseInt(O.paddingTop, 10), oe = parseInt(O.paddingBottom, 10), J = z.top + z.height / 2 - Cn, Q = Y - J, se = C.offsetHeight / 2, q = C.offsetTop + se, re = L + H + q, ae = A - re;
      if (re <= J) {
        const me = U.length > 0 && C === U[U.length - 1].ref.current;
        p.style.bottom = "0px";
        const ce = m.clientHeight - S.offsetTop - S.offsetHeight, fe = Math.max(
          Q,
          se + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (me ? oe : 0) + ce + $
        ), ye = re + fe;
        p.style.height = ye + "px";
      } else {
        const me = U.length > 0 && C === U[0].ref.current;
        p.style.top = "0px";
        const fe = Math.max(
          J,
          L + S.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (me ? ee : 0) + se
        ) + ae;
        p.style.height = fe + "px", S.scrollTop = re - J + S.offsetTop;
      }
      p.style.margin = `${Cn}px 0`, p.style.minHeight = T + "px", p.style.maxHeight = Y + "px", s == null || s(), requestAnimationFrame(() => k.current = !0);
    }
  }, [
    w,
    c.trigger,
    c.valueNode,
    p,
    m,
    S,
    C,
    P,
    c.dir,
    s
  ]);
  dt(() => N(), [N]);
  const [D, R] = x.useState();
  dt(() => {
    m && R(window.getComputedStyle(m).zIndex);
  }, [m]);
  const j = x.useCallback(
    (z) => {
      z && _.current === !0 && (N(), E == null || E(), _.current = !1);
    },
    [N, E]
  );
  return /* @__PURE__ */ y.jsx(
    ZO,
    {
      scope: i,
      contentWrapper: p,
      shouldExpandOnScrollRef: k,
      onScrollButtonChange: j,
      children: /* @__PURE__ */ y.jsx(
        "div",
        {
          ref: f,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: D
          },
          children: /* @__PURE__ */ y.jsx(
            Fe.div,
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
}, "SelectItemAlignedPosition")), tx = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = Cn,
    ...c
  } = t, u = hm(i);
  return /* @__PURE__ */ y.jsx(
    Tu,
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
}, "SelectPopperPosition")), [ZO, JO] = Qo(Yo, {}), nx = "SelectViewport", ez = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, c = zu(nx, i), u = JO(nx, i), p = $e(r, c.onViewportChange), f = x.useRef(0);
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
      /* @__PURE__ */ y.jsx(Ou.Slot, { scope: i, children: /* @__PURE__ */ y.jsx(
        Fe.div,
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
          onScroll: Ne(a.onScroll, (m) => {
            const h = m.currentTarget, { contentWrapper: g, shouldExpandOnScrollRef: w } = u;
            if (w != null && w.current && g) {
              const k = Math.abs(f.current - h.scrollTop);
              if (k > 0) {
                const _ = window.innerHeight - Cn * 2, S = parseFloat(g.style.minHeight), C = parseFloat(g.style.height), P = Math.max(S, C);
                if (P < _) {
                  const E = P + k, N = Math.min(_, E), D = E - N;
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
), tz = "SelectGroup", [i3, s3] = Qo(tz), ih = "SelectItem", [nz, uS] = Qo(ih), rz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: c,
      ...u
    } = t, p = ao(ih, i), f = zu(ih, i), m = p.value === s, [h, g] = x.useState(c ?? ""), [w, k] = x.useState(!1), _ = gn(
      (N) => {
        var D;
        return (D = f.itemRefCallback) == null ? void 0 : D.call(f, N, s, a);
      }
    ), S = $e(r, _), C = kt(), P = x.useRef("touch");
    function E(N) {
      p.hasConsumerStoppedPropagationRef.current = N.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return Xe(E, "handleSelect"), /* @__PURE__ */ y.jsx(
      nz,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: m,
        onItemTextChange: x.useCallback((N) => {
          g((D) => D || ((N == null ? void 0 : N.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ y.jsx(
          Ou.ItemSlot,
          {
            scope: i,
            value: s,
            disabled: a,
            textValue: h,
            children: /* @__PURE__ */ y.jsx(
              Fe.div,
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
                ref: S,
                onFocus: Ne(u.onFocus, () => k(!0)),
                onBlur: Ne(u.onBlur, () => k(!1)),
                onClick: Ne(u.onClick, (N) => {
                  a || P.current !== "mouse" && E(N);
                }),
                onPointerUp: Ne(u.onPointerUp, (N) => {
                  a || P.current === "mouse" && E(N);
                }),
                onPointerDown: Ne(u.onPointerDown, (N) => {
                  P.current = N.pointerType;
                }),
                onPointerMove: Ne(u.onPointerMove, (N) => {
                  var D;
                  P.current = N.pointerType, a ? (D = f.onItemLeave) == null || D.call(f) : P.current === "mouse" && N.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Ne(u.onPointerLeave, (N) => {
                  var D;
                  N.currentTarget === document.activeElement && ((D = f.onItemLeave) == null || D.call(f));
                }),
                onKeyDown: Ne(u.onKeyDown, (N) => {
                  var R;
                  a || N.target !== N.currentTarget || ((R = f.searchRef) == null ? void 0 : R.current) !== "" && N.key === " " || (jO.includes(N.key) && E(N), N.key === " " && N.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Cc = "SelectItemText", oz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...c } = t, u = ao(Cc, i), p = zu(Cc, i), f = uS(Cc, i), m = zO(Cc, i), [h, g] = x.useState(null), w = gn(
      (E) => {
        var N;
        return (N = p.itemTextRefCallback) == null ? void 0 : N.call(p, E, f.value, f.disabled);
      }
    ), k = $e(
      r,
      g,
      f.onItemTextChange,
      w
    ), _ = h == null ? void 0 : h.textContent, S = x.useMemo(
      () => /* @__PURE__ */ y.jsx("option", { value: f.value, disabled: f.disabled, children: _ }, f.value),
      [f.disabled, f.value, _]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: P } = m;
    return dt(() => (C(S), () => P(S)), [C, P, S]), /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
      /* @__PURE__ */ y.jsx(Fe.span, { id: f.textId, ...c, ref: k }),
      f.isSelected && u.valueNode && !u.valueNodeHasChildren && !Ha(u.value) ? ja.createPortal(c.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), iz = "SelectItemIndicator", sz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return uS(iz, i).isSelected ? /* @__PURE__ */ y.jsx(Fe.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), az = "SelectBubbleInput", lz = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function({ __scopeSelect: t, ...r }, i) {
    const s = ao(az, t), { value: a, onValueChange: c, required: u, disabled: p, name: f, autoComplete: m, form: h, userSelection: g } = s, { nativeOptions: w, nativeSelectKey: k } = s, _ = x.useRef(null), S = $e(i, _), C = a ?? "", P = x.useRef(C), E = x.useRef(g), N = x.useRef(!1), D = Array.from(w).some(
      (R) => (R.props.value ?? "") === ""
    );
    return x.useEffect(() => {
      const R = _.current;
      if (!R) return;
      const j = window.HTMLSelectElement.prototype, B = Object.getOwnPropertyDescriptor(
        j,
        "value"
      ).set, Z = g !== null && g !== E.current;
      E.current = g;
      const X = P.current !== C;
      P.current = C;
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
    }, [C, g]), /* @__PURE__ */ y.jsxs(
      Fe.select,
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
        style: { ...aS, ...r.style },
        ref: S,
        defaultValue: C,
        children: [
          Ha(a) && !D ? /* @__PURE__ */ y.jsx("option", { value: "" }) : null,
          Array.from(w)
        ]
      },
      k
    );
  }, "SelectBubbleInput")
);
function dS(e) {
  return typeof e == "function";
}
Xe(dS, "isFunction");
function Ha(e) {
  return e === "" || e === void 0;
}
Xe(Ha, "shouldShowPlaceholder");
function mm(e) {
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
Xe(mm, "useTypeaheadSearch");
function gm(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let c = fS(e, Math.max(a, 0));
  s.length === 1 && (c = c.filter((f) => f !== r));
  const p = c.find(
    (f) => f.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
Xe(gm, "findNextItem");
function fS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Xe(fS, "wrapArray");
var cz = Object.defineProperty, to = (e, t) => cz(e, "name", { value: t, configurable: !0 }), vm = "Switch", [uz, a3] = /* @__PURE__ */ vn(vm), [dz, ym] = uz(vm);
function pS(e) {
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
  } = e, [g, w] = yr({
    prop: r,
    defaultProp: s ?? !1,
    onChange: p,
    caller: vm
  }), [k, _] = x.useState(null), [S, C] = x.useState(null), [P, E] = x.useState(null), N = k ? !!c || !!k.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), D = {
    checked: g,
    setChecked: w,
    disabled: a,
    control: k,
    setControl: _,
    name: u,
    form: c,
    value: m,
    userClick: P,
    onUserClick: E,
    required: f,
    defaultChecked: s,
    isFormControl: N,
    bubbleInput: S,
    setBubbleInput: C
  };
  return /* @__PURE__ */ y.jsx(dz, { scope: t, ...D, children: hS(h) ? h(D) : i });
}
to(pS, "SwitchProvider");
var fz = "SwitchTrigger", pz = /* @__PURE__ */ x.forwardRef(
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
      bubbleInput: _
    } = ym(fz, t), S = $e(s, h), C = x.useRef(f);
    return x.useEffect(() => {
      const P = c ? a == null ? void 0 : a.ownerDocument.getElementById(c) : a == null ? void 0 : a.form;
      if (P instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ to(() => g(C.current), "reset");
        return P.addEventListener("reset", E), () => P.removeEventListener("reset", E);
      }
    }, [a, c, g]), /* @__PURE__ */ y.jsx(
      Fe.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": f,
        "aria-required": m,
        "data-state": xm(f),
        "data-disabled": p ? "" : void 0,
        disabled: p,
        value: u,
        ...i,
        ref: S,
        onClick: Ne(r, (P) => {
          const E = P.isPropagationStopped();
          w({ requestedChecked: !f, hasConsumerStoppedPropagation: E }), g((N) => !N), _ && k && (E || P.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), hz = /* @__PURE__ */ x.forwardRef(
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
    return /* @__PURE__ */ y.jsx(
      pS,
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
        internal_do_not_use_render: ({ isFormControl: w }) => /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsx(
            pz,
            {
              ...g,
              ref: r,
              __scopeSwitch: i
            }
          ),
          w && /* @__PURE__ */ y.jsx(
            yz,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), mz = "SwitchThumb", gz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ to(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = ym(mz, i);
    return /* @__PURE__ */ y.jsx(
      Fe.span,
      {
        "data-state": xm(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), vz = "SwitchBubbleInput", yz = /* @__PURE__ */ x.forwardRef(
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
      setBubbleInput: _
    } = ym(vz, t), S = $e(s, _), C = om(a), P = x.useRef(!1), E = x.useRef(u), N = x.useRef(c), D = x.useRef(null);
    x.useEffect(() => {
      const j = k;
      if (!j) return;
      const z = window.HTMLInputElement.prototype, Z = Object.getOwnPropertyDescriptor(
        z,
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
        P.current = !0, Z.call(j, u), j.dispatchEvent(
          new Event("click", {
            bubbles: !(I && Y.hasConsumerStoppedPropagation)
          })
        ), P.current = !1;
      }
    }, [k, u, c]);
    const R = x.useRef(u);
    return /* @__PURE__ */ y.jsx(
      Fe.input,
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
        ref: S,
        onClick: Ne(r, (j) => {
          P.current && j.stopPropagation();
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
function hS(e) {
  return typeof e == "function";
}
to(hS, "isFunction");
function xm(e) {
  return e ? "checked" : "unchecked";
}
to(xm, "getState");
var xz = Object.defineProperty, bt = (e, t) => xz(e, "name", { value: t, configurable: !0 }), [wm, l3] = /* @__PURE__ */ vn("Tooltip", [
  so
]), bm = so(), wz = "TooltipProvider", bz = 700, sh = "tooltip.open", [kz, km] = wm(wz), Sz = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = bz,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, c = x.useRef(!0), u = x.useRef(!1), p = x.useRef(0);
  return x.useEffect(() => {
    const f = p.current;
    return () => window.clearTimeout(f);
  }, []), /* @__PURE__ */ y.jsx(
    kz,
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
}, "TooltipProvider"), ah = "Tooltip", [_z, Va] = wm(ah), Cz = /* @__PURE__ */ bt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: c,
    delayDuration: u
  } = e, p = km(ah, e.__scopeTooltip), f = bm(t), [m, h] = x.useState(null), [g, w] = x.useState(void 0), k = kt(), _ = x.useRef(0), S = c ?? p.disableHoverableContent, C = u ?? p.delayDuration, P = x.useRef(!1), [E, N] = yr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ bt((Z) => {
      Z ? (p.onOpen(), document.dispatchEvent(new CustomEvent(sh))) : p.onClose(), a == null || a(Z);
    }, "onChange"),
    caller: ah
  }), D = x.useMemo(() => E ? P.current ? "delayed-open" : "instant-open" : "closed", [E]), R = x.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, P.current = !1, N(!0);
  }, [N]), j = x.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, N(!1);
  }, [N]), z = x.useCallback(() => {
    window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      P.current = !0, N(!0), _.current = 0;
    }, C);
  }, [C, N]);
  x.useEffect(() => () => {
    _.current && (window.clearTimeout(_.current), _.current = 0);
  }, []);
  const B = g ?? k;
  return /* @__PURE__ */ y.jsx(Ru, { ...f, children: /* @__PURE__ */ y.jsx(
    _z,
    {
      scope: t,
      contentId: B,
      setContentId: w,
      open: E,
      stateAttribute: D,
      trigger: m,
      onTriggerChange: h,
      onTriggerEnter: x.useCallback(() => {
        p.isOpenDelayedRef.current ? z() : R();
      }, [p.isOpenDelayedRef, z, R]),
      onTriggerLeave: x.useCallback(() => {
        S ? j() : (window.clearTimeout(_.current), _.current = 0);
      }, [j, S]),
      onOpen: R,
      onClose: j,
      disableHoverableContent: S,
      children: r
    }
  ) });
}, "Tooltip"), rx = "TooltipTrigger", Ez = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, c = Va(rx, i), u = km(rx, i), p = bm(i), f = x.useRef(null), m = $e(r, f, c.onTriggerChange), h = x.useRef(!1), g = x.useRef(!1), w = x.useCallback(() => h.current = !1, []);
    return x.useEffect(() => () => document.removeEventListener("pointerup", w), [w]), /* @__PURE__ */ y.jsx(Iu, { asChild: !0, ...p, children: /* @__PURE__ */ y.jsx(
      Fe.button,
      {
        "aria-describedby": c.open ? SS(s, c.contentId) : s,
        "data-state": c.stateAttribute,
        ...a,
        ref: m,
        onPointerMove: Ne(t.onPointerMove, (k) => {
          k.pointerType !== "touch" && !g.current && !u.isPointerInTransitRef.current && (c.onTriggerEnter(), g.current = !0);
        }),
        onPointerLeave: Ne(t.onPointerLeave, () => {
          c.onTriggerLeave(), g.current = !1;
        }),
        onPointerDown: Ne(t.onPointerDown, () => {
          c.open && c.onClose(), h.current = !0, document.addEventListener("pointerup", w, { once: !0 });
        }),
        onFocus: Ne(t.onFocus, () => {
          h.current || c.onOpen();
        }),
        onBlur: Ne(t.onBlur, c.onClose),
        onClick: Ne(t.onClick, c.onClose)
      }
    ) });
  }, "TooltipTrigger")
), mS = "TooltipPortal", [Nz, Pz] = wm(mS, {
  forceMount: void 0
}), Mz = /* @__PURE__ */ bt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = Va(mS, t);
  return /* @__PURE__ */ y.jsx(Nz, { scope: t, forceMount: r, children: /* @__PURE__ */ y.jsx(qn, { present: r || a.open, children: /* @__PURE__ */ y.jsx(Oa, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), _a = "TooltipContent", Rz = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ bt(function(t, r) {
    const i = Pz(_a, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...c } = t, u = Va(_a, t.__scopeTooltip);
    return /* @__PURE__ */ y.jsx(qn, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ y.jsx(gS, { side: a, ...c, ref: r }) : /* @__PURE__ */ y.jsx(Iz, { side: a, ...c, ref: r }) });
  }, "TooltipContent")
), Iz = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ bt(function(t, r) {
  const i = Va(_a, t.__scopeTooltip), s = km(_a, t.__scopeTooltip), a = x.useRef(null), c = $e(r, a), [u, p] = x.useState(null), { trigger: f, onClose: m } = i, h = a.current, { onPointerInTransitChange: g } = s, w = x.useCallback(() => {
    p(null), g(!1);
  }, [g]), k = x.useCallback(
    (_, S) => {
      const C = _.currentTarget, P = { x: _.clientX, y: _.clientY }, E = vS(P, C.getBoundingClientRect()), N = yS(P, E), D = xS(S.getBoundingClientRect()), R = bS([...N, ...D]);
      p(R), g(!0);
    },
    [g]
  );
  return x.useEffect(() => () => w(), [w]), x.useEffect(() => {
    if (f && h) {
      const _ = /* @__PURE__ */ bt((C) => k(C, h), "handleTriggerLeave"), S = /* @__PURE__ */ bt((C) => k(C, f), "handleContentLeave");
      return f.addEventListener("pointerleave", _), h.addEventListener("pointerleave", S), () => {
        f.removeEventListener("pointerleave", _), h.removeEventListener("pointerleave", S);
      };
    }
  }, [f, h, k, w]), x.useEffect(() => {
    if (u) {
      const _ = /* @__PURE__ */ bt((S) => {
        const C = S.target, P = { x: S.clientX, y: S.clientY }, E = (f == null ? void 0 : f.contains(C)) || (h == null ? void 0 : h.contains(C)), N = !wS(P, u);
        E ? w() : N && (w(), m());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", _), () => document.removeEventListener("pointermove", _);
    }
  }, [f, h, u, m, w]), /* @__PURE__ */ y.jsx(gS, { ...t, ref: c });
}, "TooltipContentHoverable")), Tz = /* @__PURE__ */ Pb("TooltipContent"), gS = /* @__PURE__ */ x.forwardRef(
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
    } = t, m = Va(_a, i), h = bm(i), { onClose: g } = m, [w, k] = x.useState(null), _ = $e(r, k);
    wu(w), x.useEffect(() => (document.addEventListener(sh, g), () => document.removeEventListener(sh, g)), [g]), x.useEffect(() => {
      if (m.trigger) {
        const C = /* @__PURE__ */ bt((P) => {
          P.target instanceof Node && P.target.contains(m.trigger) && g();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [m.trigger, g]);
    const { setContentId: S } = m;
    return dt(() => (S(c), () => {
      S(void 0);
    }), [c, S]), /* @__PURE__ */ y.jsx(
      Da,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: p,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: g,
        children: /* @__PURE__ */ y.jsxs(
          Tu,
          {
            "data-state": m.stateAttribute,
            role: a ? void 0 : "tooltip",
            id: a ? void 0 : m.contentId,
            ...h,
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
              /* @__PURE__ */ y.jsx(Tz, { children: s }),
              a ? /* @__PURE__ */ y.jsx(MO, { id: m.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function vS(e, t) {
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
bt(vS, "getExitSideFromRect");
function yS(e, t, r = 5) {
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
bt(yS, "getPaddedExitPoints");
function xS(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
bt(xS, "getPointsFromRect");
function wS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, c = t.length - 1; a < t.length; c = a++) {
    const u = t[a], p = t[c], f = u.x, m = u.y, h = p.x, g = p.y;
    m > i != g > i && r < (h - f) * (i - m) / (g - m) + f && (s = !s);
  }
  return s;
}
bt(wS, "isPointInPolygon");
function bS(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), kS(t);
}
bt(bS, "getHull");
function kS(e) {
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
bt(kS, "getHullPresorted");
function SS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
bt(SS, "concatAriaDescribedby");
const ox = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, ix = tb, jz = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return ix(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, c = Object.keys(s).map((f) => {
    const m = r == null ? void 0 : r[f], h = a == null ? void 0 : a[f];
    if (m === null) return null;
    const g = ox(m) || ox(h);
    return s[f][g];
  }), u = r && Object.entries(r).reduce((f, m) => {
    let [h, g] = m;
    return g === void 0 || (f[h] = g), f;
  }, {}), p = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((f, m) => {
    let { class: h, className: g, ...w } = m;
    return Object.entries(w).every((k) => {
      let [_, S] = k;
      return Array.isArray(S) ? S.includes({
        ...a,
        ...u
      }[_]) : {
        ...a,
        ...u
      }[_] === S;
    }) ? [
      ...f,
      h,
      g
    ] : f;
  }, []);
  return ix(e, c, p, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var sx = 1, Az = 0.9, Dz = 0.8, Oz = 0.17, mp = 0.1, gp = 0.999, zz = 0.9999, Lz = 0.99, $z = /[\\\/_+.#"@\[\(\{&]/, Fz = /[\\\/_+.#"@\[\(\{&]/g, Hz = /[\s-]/, _S = /[\s-]/g;
function lh(e, t, r, i, s, a, c) {
  if (a === t.length) return s === e.length ? sx : Lz;
  var u = `${s},${a}`;
  if (c[u] !== void 0) return c[u];
  for (var p = i.charAt(a), f = r.indexOf(p, s), m = 0, h, g, w, k; f >= 0; ) h = lh(e, t, r, i, f + 1, a + 1, c), h > m && (f === s ? h *= sx : $z.test(e.charAt(f - 1)) ? (h *= Dz, w = e.slice(s, f - 1).match(Fz), w && s > 0 && (h *= Math.pow(gp, w.length))) : Hz.test(e.charAt(f - 1)) ? (h *= Az, k = e.slice(s, f - 1).match(_S), k && s > 0 && (h *= Math.pow(gp, k.length))) : (h *= Oz, s > 0 && (h *= Math.pow(gp, f - s))), e.charAt(f) !== t.charAt(a) && (h *= zz)), (h < mp && r.charAt(f - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(f - 1) !== i.charAt(a)) && (g = lh(e, t, r, i, f + 1, a + 2, c), g * mp > h && (h = g * mp)), h > m && (m = h), f = r.indexOf(p, f + 1);
  return c[u] = m, m;
}
function ax(e) {
  return e.toLowerCase().replace(_S, " ");
}
function Vz(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, lh(e, t, ax(e), ax(t), 0, 0, {});
}
var ta = '[cmdk-group=""]', vp = '[cmdk-group-items=""]', Bz = '[cmdk-group-heading=""]', CS = '[cmdk-item=""]', lx = `${CS}:not([aria-disabled="true"])`, ch = "cmdk-item-select", Oi = "data-value", Wz = (e, t, r) => Vz(e, t, r), ES = x.createContext(void 0), Ba = () => x.useContext(ES), NS = x.createContext(void 0), Sm = () => x.useContext(NS), PS = x.createContext(void 0), MS = x.forwardRef((e, t) => {
  let r = zi(() => {
    var O, ee;
    return { search: "", value: (ee = (O = e.value) != null ? O : e.defaultValue) != null ? ee : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = zi(() => /* @__PURE__ */ new Set()), s = zi(() => /* @__PURE__ */ new Map()), a = zi(() => /* @__PURE__ */ new Map()), c = zi(() => /* @__PURE__ */ new Set()), u = RS(e), { label: p, children: f, value: m, onValueChange: h, filter: g, shouldFilter: w, loop: k, disablePointerSelection: _ = !1, vimBindings: S = !0, ...C } = e, P = kt(), E = kt(), N = kt(), D = x.useRef(null), R = t5();
  Go(() => {
    if (m !== void 0) {
      let O = m.trim();
      r.current.value = O, j.emit();
    }
  }, [m]), Go(() => {
    R(6, Y);
  }, []);
  let j = x.useMemo(() => ({ subscribe: (O) => (c.current.add(O), () => c.current.delete(O)), snapshot: () => r.current, setState: (O, ee, oe) => {
    var J, Q, se, q;
    if (!Object.is(r.current[O], ee)) {
      if (r.current[O] = ee, O === "search") U(), Z(), R(1, X);
      else if (O === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let re = document.getElementById(N);
          re ? re.focus() : (J = document.getElementById(P)) == null || J.focus();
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
    c.current.forEach((O) => O());
  } }), []), z = x.useMemo(() => ({ value: (O, ee, oe) => {
    var J;
    ee !== ((J = a.current.get(O)) == null ? void 0 : J.value) && (a.current.set(O, { value: ee, keywords: oe }), r.current.filtered.items.set(O, B(ee, oe)), R(2, () => {
      Z(), j.emit();
    }));
  }, item: (O, ee) => (i.current.add(O), ee && (s.current.has(ee) ? s.current.get(ee).add(O) : s.current.set(ee, /* @__PURE__ */ new Set([O]))), R(3, () => {
    U(), Z(), r.current.value || X(), j.emit();
  }), () => {
    a.current.delete(O), i.current.delete(O), r.current.filtered.items.delete(O);
    let oe = I();
    R(4, () => {
      U(), (oe == null ? void 0 : oe.getAttribute("id")) === O && X(), j.emit();
    });
  }), group: (O) => (s.current.has(O) || s.current.set(O, /* @__PURE__ */ new Set()), () => {
    a.current.delete(O), s.current.delete(O);
  }), filter: () => u.current.shouldFilter, label: p || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: P, inputId: N, labelId: E, listInnerRef: D }), []);
  function B(O, ee) {
    var oe, J;
    let Q = (J = (oe = u.current) == null ? void 0 : oe.filter) != null ? J : Wz;
    return O ? Q(O, r.current.search, ee) : 0;
  }
  function Z() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let O = r.current.filtered.items, ee = [];
    r.current.filtered.groups.forEach((J) => {
      let Q = s.current.get(J), se = 0;
      Q.forEach((q) => {
        let re = O.get(q);
        se = Math.max(re, se);
      }), ee.push([J, se]);
    });
    let oe = D.current;
    W().sort((J, Q) => {
      var se, q;
      let re = J.getAttribute("id"), ae = Q.getAttribute("id");
      return ((se = O.get(ae)) != null ? se : 0) - ((q = O.get(re)) != null ? q : 0);
    }).forEach((J) => {
      let Q = J.closest(vp);
      Q ? Q.appendChild(J.parentElement === Q ? J : J.closest(`${vp} > *`)) : oe.appendChild(J.parentElement === oe ? J : J.closest(`${vp} > *`));
    }), ee.sort((J, Q) => Q[1] - J[1]).forEach((J) => {
      var Q;
      let se = (Q = D.current) == null ? void 0 : Q.querySelector(`${ta}[${Oi}="${encodeURIComponent(J[0])}"]`);
      se == null || se.parentElement.appendChild(se);
    });
  }
  function X() {
    let O = W().find((oe) => oe.getAttribute("aria-disabled") !== "true"), ee = O == null ? void 0 : O.getAttribute(Oi);
    j.setState("value", ee || void 0);
  }
  function U() {
    var O, ee, oe, J;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let Q = 0;
    for (let se of i.current) {
      let q = (ee = (O = a.current.get(se)) == null ? void 0 : O.value) != null ? ee : "", re = (J = (oe = a.current.get(se)) == null ? void 0 : oe.keywords) != null ? J : [], ae = B(q, re);
      r.current.filtered.items.set(se, ae), ae > 0 && Q++;
    }
    for (let [se, q] of s.current) for (let re of q) if (r.current.filtered.items.get(re) > 0) {
      r.current.filtered.groups.add(se);
      break;
    }
    r.current.filtered.count = Q;
  }
  function Y() {
    var O, ee, oe;
    let J = I();
    J && (((O = J.parentElement) == null ? void 0 : O.firstChild) === J && ((oe = (ee = J.closest(ta)) == null ? void 0 : ee.querySelector(Bz)) == null || oe.scrollIntoView({ block: "nearest" })), J.scrollIntoView({ block: "nearest" }));
  }
  function I() {
    var O;
    return (O = D.current) == null ? void 0 : O.querySelector(`${CS}[aria-selected="true"]`);
  }
  function W() {
    var O;
    return Array.from(((O = D.current) == null ? void 0 : O.querySelectorAll(lx)) || []);
  }
  function L(O) {
    let ee = W()[O];
    ee && j.setState("value", ee.getAttribute(Oi));
  }
  function H(O) {
    var ee;
    let oe = I(), J = W(), Q = J.findIndex((q) => q === oe), se = J[Q + O];
    (ee = u.current) != null && ee.loop && (se = Q + O < 0 ? J[J.length - 1] : Q + O === J.length ? J[0] : J[Q + O]), se && j.setState("value", se.getAttribute(Oi));
  }
  function $(O) {
    let ee = I(), oe = ee == null ? void 0 : ee.closest(ta), J;
    for (; oe && !J; ) oe = O > 0 ? Jz(oe, ta) : e5(oe, ta), J = oe == null ? void 0 : oe.querySelector(lx);
    J ? j.setState("value", J.getAttribute(Oi)) : H(O);
  }
  let F = () => L(W().length - 1), A = (O) => {
    O.preventDefault(), O.metaKey ? F() : O.altKey ? $(1) : H(1);
  }, T = (O) => {
    O.preventDefault(), O.metaKey ? L(0) : O.altKey ? $(-1) : H(-1);
  };
  return x.createElement(Fe.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (O) => {
    var ee;
    (ee = C.onKeyDown) == null || ee.call(C, O);
    let oe = O.nativeEvent.isComposing || O.keyCode === 229;
    if (!(O.defaultPrevented || oe)) switch (O.key) {
      case "n":
      case "j": {
        S && O.ctrlKey && A(O);
        break;
      }
      case "ArrowDown": {
        A(O);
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
        O.preventDefault(), L(0);
        break;
      }
      case "End": {
        O.preventDefault(), F();
        break;
      }
      case "Enter": {
        O.preventDefault();
        let J = I();
        if (J) {
          let Q = new Event(ch);
          J.dispatchEvent(Q);
        }
      }
    }
  } }, x.createElement("label", { "cmdk-label": "", htmlFor: z.inputId, id: z.labelId, style: r5 }, p), Lu(e, (O) => x.createElement(NS.Provider, { value: j }, x.createElement(ES.Provider, { value: z }, O))));
}), Uz = x.forwardRef((e, t) => {
  var r, i;
  let s = kt(), a = x.useRef(null), c = x.useContext(PS), u = Ba(), p = RS(e), f = (i = (r = p.current) == null ? void 0 : r.forceMount) != null ? i : c == null ? void 0 : c.forceMount;
  Go(() => {
    if (!f) return u.item(s, c == null ? void 0 : c.id);
  }, [f]);
  let m = IS(s, a, [e.value, e.children, a], e.keywords), h = Sm(), g = no((R) => R.value && R.value === m.current), w = no((R) => f || u.filter() === !1 ? !0 : R.search ? R.filtered.items.get(s) > 0 : !0);
  x.useEffect(() => {
    let R = a.current;
    if (!(!R || e.disabled)) return R.addEventListener(ch, k), () => R.removeEventListener(ch, k);
  }, [w, e.onSelect, e.disabled]);
  function k() {
    var R, j;
    _(), (j = (R = p.current).onSelect) == null || j.call(R, m.current);
  }
  function _() {
    h.setState("value", m.current, !0);
  }
  if (!w) return null;
  let { disabled: S, value: C, onSelect: P, forceMount: E, keywords: N, ...D } = e;
  return x.createElement(Fe.div, { ref: Bo(a, t), ...D, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!S, "aria-selected": !!g, "data-disabled": !!S, "data-selected": !!g, onPointerMove: S || u.getDisablePointerSelection() ? void 0 : _, onClick: S ? void 0 : k }, e.children);
}), Yz = x.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, c = kt(), u = x.useRef(null), p = x.useRef(null), f = kt(), m = Ba(), h = no((w) => s || m.filter() === !1 ? !0 : w.search ? w.filtered.groups.has(c) : !0);
  Go(() => m.group(c), []), IS(c, u, [e.value, e.heading, p]);
  let g = x.useMemo(() => ({ id: c, forceMount: s }), [s]);
  return x.createElement(Fe.div, { ref: Bo(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: h ? void 0 : !0 }, r && x.createElement("div", { ref: p, "cmdk-group-heading": "", "aria-hidden": !0, id: f }, r), Lu(e, (w) => x.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? f : void 0 }, x.createElement(PS.Provider, { value: g }, w))));
}), Gz = x.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = x.useRef(null), a = no((c) => !c.search);
  return !r && !a ? null : x.createElement(Fe.div, { ref: Bo(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), Xz = x.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = Sm(), c = no((f) => f.search), u = no((f) => f.selectedItemId), p = Ba();
  return x.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), x.createElement(Fe.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": p.listId, "aria-labelledby": p.labelId, "aria-activedescendant": u, id: p.inputId, type: "text", value: s ? e.value : c, onChange: (f) => {
    s || a.setState("search", f.target.value), r == null || r(f.target.value);
  } });
}), Kz = x.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = x.useRef(null), c = x.useRef(null), u = no((f) => f.selectedItemId), p = Ba();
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
  }, []), x.createElement(Fe.div, { ref: Bo(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: p.listId }, Lu(e, (f) => x.createElement("div", { ref: Bo(c, p.listInnerRef), "cmdk-list-sizer": "" }, f)));
}), qz = x.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: c, ...u } = e;
  return x.createElement(ik, { open: r, onOpenChange: i }, x.createElement(lk, { container: c }, x.createElement(ck, { "cmdk-overlay": "", className: s }), x.createElement(uk, { "aria-label": e.label, "cmdk-dialog": "", className: a }, x.createElement(MS, { ref: t, ...u }))));
}), Qz = x.forwardRef((e, t) => no((r) => r.filtered.count === 0) ? x.createElement(Fe.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), Zz = x.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return x.createElement(Fe.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, Lu(e, (c) => x.createElement("div", { "aria-hidden": !0 }, c)));
}), cs = Object.assign(MS, { List: Kz, Item: Uz, Input: Xz, Group: Yz, Separator: Gz, Dialog: qz, Empty: Qz, Loading: Zz });
function Jz(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function e5(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function RS(e) {
  let t = x.useRef(e);
  return Go(() => {
    t.current = e;
  }), t;
}
var Go = typeof window > "u" ? x.useEffect : x.useLayoutEffect;
function zi(e) {
  let t = x.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function no(e) {
  let t = Sm(), r = () => e(t.snapshot());
  return x.useSyncExternalStore(t.subscribe, r, r);
}
function IS(e, t, r, i = []) {
  let s = x.useRef(), a = Ba();
  return Go(() => {
    var c;
    let u = (() => {
      var f;
      for (let m of r) {
        if (typeof m == "string") return m.trim();
        if (typeof m == "object" && "current" in m) return m.current ? (f = m.current.textContent) == null ? void 0 : f.trim() : s.current;
      }
    })(), p = i.map((f) => f.trim());
    a.value(e, u, p), (c = t.current) == null || c.setAttribute(Oi, u), s.current = u;
  }), s;
}
var t5 = () => {
  let [e, t] = x.useState(), r = zi(() => /* @__PURE__ */ new Map());
  return Go(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function n5(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function Lu({ asChild: e, children: t }, r) {
  return e && x.isValidElement(t) ? x.cloneElement(n5(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var r5 = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const o5 = jz(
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
  const c = i ? $j : "button";
  return /* @__PURE__ */ y.jsx(c, { ref: a, type: "button", className: Ue(o5({ variant: t, size: r }), e), ...s });
}), _m = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50", Ht = x.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ y.jsx("input", { ref: r, className: Ue(_m, "h-9", e), ...t })
), TS = x.forwardRef(
  ({ className: e, ...t }, r) => /* @__PURE__ */ y.jsx("textarea", { ref: r, className: Ue(_m, "min-h-16 py-2", e), ...t })
);
function ur({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = x.useState(null);
  return /* @__PURE__ */ y.jsx(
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
  return /* @__PURE__ */ y.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ y.jsx("span", { className: "text-xs font-medium", children: e }),
    r,
    t && /* @__PURE__ */ y.jsx("span", { className: "text-xs text-muted-foreground", children: t })
  ] });
}
function uh({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(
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
function i5(e) {
  return /* @__PURE__ */ y.jsx(
    hz,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ y.jsx(gz, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Cm = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Ec = "__none__";
function la({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ y.jsxs(LO, { value: e || Ec, onValueChange: (a) => t(a === Ec ? "" : a), children: [
    /* @__PURE__ */ y.jsxs(
      FO,
      {
        className: Ue(_m, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ y.jsx(VO, { placeholder: s }),
          /* @__PURE__ */ y.jsx(YC, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ y.jsx(YO, { children: /* @__PURE__ */ y.jsx(
      GO,
      {
        position: "popper",
        sideOffset: 4,
        className: Ue(Cm, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ y.jsx(ez, { className: "p-1", children: r.map((a) => /* @__PURE__ */ y.jsxs(
          rz,
          {
            value: a.value || Ec,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ y.jsx(oz, { children: a.label }),
              /* @__PURE__ */ y.jsx(sz, { className: "absolute right-2", children: /* @__PURE__ */ y.jsx(vx, { className: "size-4" }) })
            ]
          },
          a.value || Ec
        )) })
      }
    ) })
  ] });
}
const s5 = mO, a5 = vO;
function l5({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(wO, { children: /* @__PURE__ */ y.jsx(
    bO,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Ue(Cm, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function jS({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(cs, { className: Ue("flex flex-col overflow-hidden", e), ...t });
}
function AS(e) {
  return /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ y.jsx(mh, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ y.jsx(
      cs.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function DS({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(cs.List, { className: Ue("max-h-72 overflow-y-auto p-1", e), ...t });
}
function OS(e) {
  return /* @__PURE__ */ y.jsx(cs.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function c5(e) {
  return /* @__PURE__ */ y.jsx(
    cs.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function dh({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(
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
function $u({
  open: e,
  onOpenChange: t,
  title: r,
  description: i,
  children: s,
  side: a,
  className: c
}) {
  return /* @__PURE__ */ y.jsx(ik, { open: e, onOpenChange: t, children: /* @__PURE__ */ y.jsxs(lk, { children: [
    /* @__PURE__ */ y.jsx(ck, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ y.jsxs(
      uk,
      {
        "aria-describedby": void 0,
        className: Ue(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          c
        ),
        children: [
          /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ y.jsx(QA, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ y.jsx(ZA, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ y.jsxs(eD, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ y.jsx(ts, { className: "size-4" }),
            /* @__PURE__ */ y.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const u5 = sO, d5 = lO;
function f5(e) {
  return /* @__PURE__ */ y.jsx(cO, { children: /* @__PURE__ */ y.jsx(dO, { sideOffset: 4, align: "end", className: Ue(Cm, "min-w-48 p-1"), ...e }) });
}
function na({ className: e, ...t }) {
  return /* @__PURE__ */ y.jsx(
    fO,
    {
      className: Ue(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const p5 = Sz;
function Ca({ label: e, children: t }) {
  return /* @__PURE__ */ y.jsxs(Cz, { children: [
    /* @__PURE__ */ y.jsx(Ez, { asChild: !0, children: t }),
    /* @__PURE__ */ y.jsx(Mz, { children: /* @__PURE__ */ y.jsx(
      Rz,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const h5 = {
  light: qC,
  switch: Cp,
  input_boolean: Cp,
  binary_sensor: bx,
  sensor: ph,
  number: Sp,
  input_number: Sp,
  climate: iE,
  fan: KC,
  lock: QC,
  person: cy,
  device_tracker: cy,
  select: _p,
  input_select: _p,
  text: Ep,
  input_text: Ep,
  notify: UC
}, yp = 80, cx = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function m5(e, t, r) {
  const i = cx(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = cx(r(s));
    return i.every((c) => a.includes(c));
  }) : e;
}
const Fu = (e) => String(e.attributes.friendly_name ?? e.entity_id), zS = (e) => `${e.state}${e.attributes.unit_of_measurement ? ` ${e.attributes.unit_of_measurement}` : ""}`;
function Em({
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
  const [f, m] = x.useState(!1), [h, g] = x.useState(""), w = x.useMemo(() => f ? r() : [], [f]), k = x.useMemo(() => m5(w, h, c), [w, h]), _ = p && h.trim() && !w.includes(h.trim()) ? h.trim() : null, S = (C) => {
    i(C), u || m(!1);
  };
  return /* @__PURE__ */ y.jsxs(
    s5,
    {
      open: f,
      onOpenChange: (C) => {
        m(C), g("");
      },
      children: [
        /* @__PURE__ */ y.jsx(a5, { asChild: !0, children: e }),
        /* @__PURE__ */ y.jsx(l5, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ y.jsxs(jS, { shouldFilter: !1, children: [
          /* @__PURE__ */ y.jsx(AS, { value: h, onValueChange: g, placeholder: t }),
          /* @__PURE__ */ y.jsxs(DS, { className: "nowheel", children: [
            /* @__PURE__ */ y.jsx(OS, { children: "Aucun résultat" }),
            _ && /* @__PURE__ */ y.jsxs(dh, { value: `custom:${_}`, onSelect: () => S(_), children: [
              "Utiliser « ",
              _,
              " »"
            ] }),
            k.slice(0, yp).map((C) => /* @__PURE__ */ y.jsxs(dh, { value: C, onSelect: () => S(C), children: [
              a(C),
              /* @__PURE__ */ y.jsx(vx, { className: Ue("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            k.length > yp && /* @__PURE__ */ y.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              k.length - yp,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function LS({ entityId: e }) {
  const t = In((i) => i.states[e]), r = h5[e.split(".")[0]] ?? ph;
  return /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
    /* @__PURE__ */ y.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ y.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ y.jsx("span", { className: "truncate", children: t ? Fu(t) : e }),
      /* @__PURE__ */ y.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ y.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: zS(t) })
  ] });
}
function $S() {
  const e = In((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? Fu(e.states[t]) : ""}`
  };
}
const Nm = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function g5({ value: e, onChange: t }) {
  const r = In((s) => s.states[e]), i = $S();
  return /* @__PURE__ */ y.jsx(
    Em,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ y.jsx(LS, { entityId: s }),
      trigger: /* @__PURE__ */ y.jsxs(Ge, { variant: "outline", className: Nm, children: [
        e ? /* @__PURE__ */ y.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ y.jsx("span", { className: "max-w-full truncate", children: r ? Fu(r) : e }),
          /* @__PURE__ */ y.jsx("span", { className: Ue("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${zS(r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ y.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ y.jsx(hh, { className: "opacity-50" })
      ] })
    }
  );
}
function v5({ value: e, onChange: t }) {
  const r = $S(), i = In((a) => a.states), s = (a) => t(e.includes(a) ? e.filter((c) => c !== a) : [...e, a]);
  return /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((a) => {
      var c;
      return /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
        /* @__PURE__ */ y.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: a, children: i[a] ? Fu(i[a]) : a }),
        /* @__PURE__ */ y.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: ((c = i[a]) == null ? void 0 : c.state) ?? "?" }),
        /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => s(a), children: /* @__PURE__ */ y.jsx(ts, {}) })
      ] }, a);
    }),
    /* @__PURE__ */ y.jsx(
      Em,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: s,
        isSelected: (a) => e.includes(a),
        render: (a) => /* @__PURE__ */ y.jsx(LS, { entityId: a }),
        trigger: /* @__PURE__ */ y.jsxs(Ge, { variant: "outline", className: Nm, children: [
          /* @__PURE__ */ y.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ y.jsx(hh, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function y5({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = In((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ y.jsx(
    la,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function x5({ value: e, onChange: t }) {
  const r = In((s) => s.services), i = (s) => {
    var u, p;
    const [a, c] = s.split(".");
    return ((p = (u = r[a]) == null ? void 0 : u[c]) == null ? void 0 : p.name) ?? "";
  };
  return /* @__PURE__ */ y.jsx(
    Em,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((c) => `${s}.${c}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ y.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ y.jsx(eE, { className: "text-muted-foreground" }),
        /* @__PURE__ */ y.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ y.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ y.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ y.jsxs(Ge, { variant: "outline", className: Nm, children: [
        /* @__PURE__ */ y.jsx("span", { className: Ue("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ y.jsx(hh, { className: "opacity-50" })
      ] })
    }
  );
}
const FS = x.createContext({ defs: {}, preview: null, duplicate: () => {
} }), HS = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function Hu({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ y.jsx(
    ya,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? Pe.Left : Pe.Right,
      className: Ue(t === "exec" && "exec"),
      style: { background: yb[t] }
    }
  );
}
const br = "nodrag h-7 px-2 text-xs";
function xp({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s
}) {
  const a = !t && e.default !== null && e.default !== void 0 && i;
  return /* @__PURE__ */ y.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ y.jsx(Hu, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ y.jsx("span", { className: Ue("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    a && (e.type === "number" ? /* @__PURE__ */ y.jsx(ur, { className: Ue(br, "ml-auto w-24 text-right"), value: r, onChange: i }) : /* @__PURE__ */ y.jsx(
      Ht,
      {
        className: Ue(br, "ml-auto w-28"),
        value: r ?? "",
        onChange: (c) => i(c.target.value)
      }
    ))
  ] });
}
function w5({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ y.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ y.jsx(
      "span",
      {
        className: Ue(
          "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          t == null && "italic text-muted-foreground"
        ),
        title: xa(t),
        children: xa(t)
      }
    ),
    /* @__PURE__ */ y.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ y.jsx(Hu, { id: e.id, type: e.type, side: "out" })
  ] });
}
function VS(e) {
  const { setEdges: t } = rs();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function b5({ value: e, onCommit: t }) {
  const [r, i] = x.useState(e);
  return x.useEffect(() => i(e), [e]), /* @__PURE__ */ y.jsx(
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
function k5({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = VS(e);
  return /* @__PURE__ */ y.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((c, u) => /* @__PURE__ */ y.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ y.jsx(Hu, { id: `attr:${c}`, type: "any", side: "in" }),
      /* @__PURE__ */ y.jsx(
        b5,
        {
          value: c,
          onCommit: (p) => {
            !p || p === c || s.includes(p) || (a(`attr:${c}`, `attr:${p}`), r("attributes", s.map((f, m) => m === u ? p : f)));
          }
        }
      ),
      i.has(`attr:${c}`) && /* @__PURE__ */ y.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ y.jsx(
        Ge,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            a(`attr:${c}`, null), r("attributes", s.filter((p, f) => f !== u));
          },
          children: /* @__PURE__ */ y.jsx(ts, {})
        }
      )
    ] }, `${u}-${c}`)),
    /* @__PURE__ */ y.jsxs(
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
          /* @__PURE__ */ y.jsx(es, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function S5({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, c) => t(r.id, i.map((u, p) => p === a ? { ...u, ...c } : u));
  return /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, c) => /* @__PURE__ */ y.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ y.jsx(Ht, { className: br, placeholder: "Si égal à", value: a.key, onChange: (u) => s(c, { key: u.target.value }) }),
      /* @__PURE__ */ y.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ y.jsx(Ht, { className: br, placeholder: "Alors", value: a.value, onChange: (u) => s(c, { value: u.target.value }) }),
      /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, p) => p !== c)), children: /* @__PURE__ */ y.jsx(ts, {}) })
    ] }, c)),
    /* @__PURE__ */ y.jsxs(Ge, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ y.jsx(es, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function _5({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", c = In((m) => {
    var w, k;
    const [h, g] = a.split(".");
    return (k = (w = m.services[h]) == null ? void 0 : w[g]) == null ? void 0 : k.fields;
  }), u = VS(e), p = `fields-${e}`, f = (m, h) => r("data", s.map((g, w) => w === m ? { ...g, ...h } : g));
  return /* @__PURE__ */ y.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ y.jsx("datalist", { id: p, children: Object.keys(c ?? {}).map((m) => /* @__PURE__ */ y.jsx("option", { value: m }, m)) }),
    s.map((m, h) => /* @__PURE__ */ y.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      m.key && /* @__PURE__ */ y.jsx(Hu, { id: `data:${m.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ y.jsx(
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
      i.has(`data:${m.key}`) ? /* @__PURE__ */ y.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ y.jsx(Ht, { className: br, placeholder: "valeur", value: m.value, onChange: (g) => f(h, { value: g.target.value }) }),
      /* @__PURE__ */ y.jsx(
        Ge,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${m.key}`, null), r("data", s.filter((g, w) => w !== h));
          },
          children: /* @__PURE__ */ y.jsx(ts, {})
        }
      )
    ] }, h)),
    /* @__PURE__ */ y.jsxs(Ge, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ y.jsx(es, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function C5(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (c) => i(t.id, c);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ y.jsx(
        g5,
        {
          value: s ?? "",
          onChange: (c) => {
            a(c), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ y.jsx(v5, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ y.jsx(y5, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ y.jsx(x5, { value: s ?? "", onChange: a });
    case "select":
      return /* @__PURE__ */ y.jsx(la, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ y.jsx(ur, { className: br, value: s, onChange: a });
    case "boolean":
      return /* @__PURE__ */ y.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ y.jsx(i5, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ y.jsx(
        TS,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (c) => a(c.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ y.jsx(S5, { ...e });
    case "ports":
      return /* @__PURE__ */ y.jsx(k5, { ...e });
    case "service_data":
      return /* @__PURE__ */ y.jsx(_5, { ...e });
    default:
      return /* @__PURE__ */ y.jsx(Ht, { className: br, value: s ?? "", onChange: (c) => a(c.target.value) });
  }
}
const E5 = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function N5({ id: e, data: t, selected: r }) {
  var z, B, Z, X;
  const { defs: i, preview: s, duplicate: a } = x.useContext(FS), { updateNodeData: c, deleteElements: u } = rs(), p = GI(), f = He(
    (U) => U.edges.filter((Y) => Y.target === e).map((Y) => Y.targetHandle).sort().join(`
`)
  ), m = new Set(f ? f.split(`
`) : []), h = i[t.type], g = h ? { ...HS(h), ...t.config } : t.config, w = [...m].map((U) => {
    var Y;
    return (Y = /^in(\d+)$/.exec(U)) == null ? void 0 : Y[1];
  }).filter(Boolean).map(Number), k = h != null && h.variadic ? Math.max(2, (w.length ? Math.max(...w) + 1 : 0) + 1) : 0, _ = `${k}|${JSON.stringify(g.attributes)}|${JSON.stringify((B = (z = g.data) == null ? void 0 : z.map) == null ? void 0 : B.call(z, (U) => U.key))}`, S = x.useRef(_);
  if (x.useEffect(() => {
    S.current !== _ && (S.current = _, p(e));
  }, [_]), !h)
    return /* @__PURE__ */ y.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const C = (U, Y) => c(e, (I) => ({ config: { ...I.data.config, [U]: Y } })), P = Vh[h.category], E = (s == null ? void 0 : s.errors[e]) ?? ((Z = s == null ? void 0 : s.runtime_errors) == null ? void 0 : Z[e]), N = s == null ? void 0 : s.outputs[e], D = h.inputs.filter((U) => U.kind === "exec"), R = h.inputs.filter((U) => U.kind === "value"), j = t.type === "output" && ((X = s == null ? void 0 : s.result) != null && X.has_value) ? s.result : null;
  return /* @__PURE__ */ y.jsxs(
    "div",
    {
      className: Ue(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        E && "border-destructive",
        t.type === "output" && "w-72"
      ),
      children: [
        /* @__PURE__ */ y.jsxs("div", { className: "group flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${P}14` }, children: [
          /* @__PURE__ */ y.jsx("span", { className: "size-2 shrink-0 rounded-full", style: { background: P } }),
          /* @__PURE__ */ y.jsx(Ca, { label: h.description, children: /* @__PURE__ */ y.jsx("span", { className: "min-w-0 flex-1 truncate text-sm font-semibold", children: h.label }) }),
          E && /* @__PURE__ */ y.jsx(Ca, { label: E, children: /* @__PURE__ */ y.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ y.jsx(aE, { className: "size-4" }) }) }),
          /* @__PURE__ */ y.jsxs("span", { className: Ue("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            t.type !== "output" && /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ y.jsx(Sx, {}) }),
            /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => u({ nodes: [{ id: e }] }), children: /* @__PURE__ */ y.jsx(ts, {}) })
          ] })
        ] }),
        /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          D.map((U) => /* @__PURE__ */ y.jsx(xp, { port: U, connected: !0, label: U.label || "Exécuter", value: null }, U.id)),
          R.map((U) => /* @__PURE__ */ y.jsx(
            xp,
            {
              port: U,
              connected: m.has(U.id),
              label: U.label,
              value: g[U.id],
              onChange: (Y) => C(U.id, Y)
            },
            U.id
          )),
          Array.from({ length: k }, (U, Y) => /* @__PURE__ */ y.jsx(
            xp,
            {
              port: { id: `in${Y}`, type: h.variadic, default: null, optional: !m.has(`in${Y}`) },
              connected: m.has(`in${Y}`),
              label: E5(Y),
              value: null
            },
            `in${Y}`
          )),
          h.params.length > 0 && /* @__PURE__ */ y.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: h.params.map((U) => /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ y.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: U.label }),
            /* @__PURE__ */ y.jsx(C5, { nodeId: e, param: U, config: g, set: C, connected: m }),
            U.help && /* @__PURE__ */ y.jsx("span", { className: "text-[11px] text-muted-foreground", children: U.help })
          ] }, U.id)) }),
          h.outputs.length > 0 && t.type !== "output" && /* @__PURE__ */ y.jsx("div", { className: Ue("flex flex-col gap-1", (h.params.length > 0 || R.length > 0 || k > 0) && "mt-1 border-t pt-2"), children: h.outputs.map((U) => /* @__PURE__ */ y.jsx(w5, { port: U, value: N == null ? void 0 : N[U.id], hasPreview: !!N }, U.id)) }),
          j && /* @__PURE__ */ y.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ y.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ y.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: xa(j.value), children: j.available === !1 ? "indisponible" : xa(j.value) })
          ] }),
          E && /* @__PURE__ */ y.jsx("div", { className: "px-3 text-xs text-destructive", children: E })
        ] })
      ]
    }
  );
}
const P5 = x.memo(N5), BS = "application/hanode-node", WS = ({ category: e }) => /* @__PURE__ */ y.jsx("span", { className: "size-2 shrink-0 rounded-full", style: { background: Vh[e] } }), M5 = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function R5({
  info: e,
  nodes: t,
  onAdd: r,
  className: i
}) {
  const [s, a] = x.useState("");
  return /* @__PURE__ */ y.jsxs("aside", { className: Ue("flex w-52 shrink-0 flex-col border-r bg-background", i), children: [
    /* @__PURE__ */ y.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ y.jsx(mh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ y.jsx(Ht, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: s, onChange: (c) => a(c.target.value) })
    ] }),
    /* @__PURE__ */ y.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((c) => {
      const u = t.filter((p) => p.category === c.id && M5(p, s));
      return u.length ? /* @__PURE__ */ y.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ y.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: c.label }),
        u.map((p) => /* @__PURE__ */ y.jsx(Ca, { label: p.description, children: /* @__PURE__ */ y.jsxs(
          "button",
          {
            type: "button",
            draggable: !0,
            onDragStart: (f) => {
              f.dataTransfer.setData(BS, p.type), f.dataTransfer.effectAllowed = "copy";
            },
            onClick: () => r(p.type),
            className: "flex w-full cursor-grab items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] hover:bg-accent",
            children: [
              /* @__PURE__ */ y.jsx(WS, { category: p.category }),
              /* @__PURE__ */ y.jsx("span", { className: "truncate", children: p.label })
            ]
          }
        ) }, p.type))
      ] }, c.id) : null;
    }) })
  ] });
}
function I5({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ y.jsx($u, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ y.jsxs(
    jS,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, c, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(c.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ y.jsx(AS, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ y.jsxs(DS, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ y.jsx(OS, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const c = i.filter((u) => u.category === a.id);
            return c.length ? /* @__PURE__ */ y.jsx(c5, { heading: a.label, children: c.map((u) => /* @__PURE__ */ y.jsxs(
              dh,
              {
                value: u.type,
                keywords: [u.label, u.description, a.label],
                onSelect: () => s(u.type),
                children: [
                  /* @__PURE__ */ y.jsx(WS, { category: u.category }),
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
const T5 = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "s", "min", "h"];
function j5({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: c } = r, u = (h) => s({ options: { ...c, ...h } }), p = i.device_classes[a], f = (h) => [{ value: "", label: "Aucune" }, ...h.map((g) => ({ value: g, label: g }))], m = a === "sensor" || a === "number";
  return /* @__PURE__ */ y.jsxs(
    $u,
    {
      side: !0,
      open: e,
      onOpenChange: (h) => !h && t(),
      title: "Réglages de l'entité",
      description: `${Vo[a].label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ y.jsx(Ft, { label: "Nom", children: /* @__PURE__ */ y.jsx(Ht, { value: r.name, onChange: (h) => s({ name: h.target.value }) }) }),
        /* @__PURE__ */ y.jsx(Ft, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ y.jsx(Ht, { value: c.icon ?? "", placeholder: "mdi:…", onChange: (h) => u({ icon: h.target.value }) }) }),
        p && /* @__PURE__ */ y.jsx(Ft, { label: "Classe d'appareil", children: /* @__PURE__ */ y.jsx(la, { value: c.device_class ?? "", onChange: (h) => u({ device_class: h || null }), options: f(p) }) }),
        m && /* @__PURE__ */ y.jsxs(Ft, { label: "Unité", children: [
          /* @__PURE__ */ y.jsx(Ht, { list: "hanode-units", value: c.unit_of_measurement ?? "", onChange: (h) => u({ unit_of_measurement: h.target.value }) }),
          /* @__PURE__ */ y.jsx("datalist", { id: "hanode-units", children: T5.map((h) => /* @__PURE__ */ y.jsx("option", { value: h }, h)) })
        ] }),
        a === "sensor" && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsx(Ft, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ y.jsx(la, { value: c.state_class ?? "", onChange: (h) => u({ state_class: h || null }), options: f(i.state_classes) }) }),
          /* @__PURE__ */ y.jsx(Ft, { label: "Décimales affichées", children: /* @__PURE__ */ y.jsx(ur, { value: c.precision, onChange: (h) => u({ precision: h === null ? null : Math.max(0, Math.min(10, Math.round(h))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ y.jsx(Ft, { label: "Minimum", children: /* @__PURE__ */ y.jsx(ur, { value: c.min, placeholder: "0", onChange: (h) => u({ min: h }) }) }),
            /* @__PURE__ */ y.jsx(Ft, { label: "Maximum", children: /* @__PURE__ */ y.jsx(ur, { value: c.max, placeholder: "100", onChange: (h) => u({ max: h }) }) }),
            /* @__PURE__ */ y.jsx(Ft, { label: "Pas", children: /* @__PURE__ */ y.jsx(ur, { value: c.step, placeholder: "1", onChange: (h) => u({ step: h }) }) })
          ] }),
          /* @__PURE__ */ y.jsx(Ft, { label: "Affichage", children: /* @__PURE__ */ y.jsx(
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
        a === "select" && /* @__PURE__ */ y.jsx(Ft, { label: "Options", help: "Une option par ligne.", children: /* @__PURE__ */ y.jsx(
          TS,
          {
            className: "min-h-32",
            value: (c.options ?? []).join(`
`),
            onChange: (h) => u({ options: h.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ y.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ y.jsx(Ft, { label: "Longueur min.", children: /* @__PURE__ */ y.jsx(ur, { value: c.min_length, placeholder: "0", onChange: (h) => u({ min_length: h }) }) }),
          /* @__PURE__ */ y.jsx(Ft, { label: "Longueur max.", children: /* @__PURE__ */ y.jsx(ur, { value: c.max_length, placeholder: "255", onChange: (h) => u({ max_length: h }) }) })
        ] }),
        /* @__PURE__ */ y.jsx(Ft, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ y.jsx(ur, { value: c.update_interval, placeholder: "10", onChange: (h) => u({ update_interval: h }) }) }),
        /* @__PURE__ */ y.jsx(Ge, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const A5 = { hanode: P5 }, wp = (e) => e.nodes.map((t) => ({
  id: t.id,
  type: "hanode",
  position: t.position,
  data: { type: t.type, config: t.config }
})), D5 = (e, t) => ({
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
}), Pm = (e) => JSON.stringify([e.name, e.options, e.graph]);
let bp = null;
function O5(e, t, r, i) {
  var a, c;
  const s = t.find((u) => u.id === r);
  return ((c = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : c.type) ?? "any";
}
function z5(e) {
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: c, narrow: u } = e, p = x.useMemo(() => Object.fromEntries(t.catalog.nodes.map((le) => [le.type, le])), [t]), f = x.useMemo(
    () => t.catalog.nodes.filter((le) => !le.platforms || le.platforms.includes(r.platform)),
    [t, r.platform]
  ), [m, h, g] = XI(wp(r.graph)), [w, k, _] = KI(r.graph.edges), { screenToFlowPosition: S } = rs(), C = x.useRef(null), [P, E] = x.useState(!1), [N, D] = x.useState(!1), [R, j] = x.useState(null), [z, B] = x.useState(null), [Z, X] = x.useState(null), U = x.useMemo(() => D5(m, w), [m, w]), Y = JSON.stringify(U);
  x.useEffect(() => {
    Y !== JSON.stringify(r.graph) && a({ ...r, graph: U });
  }, [Y]);
  const I = x.useRef(r);
  I.current = { ...r, graph: U };
  const W = x.useCallback(async () => {
    const { id: le, platform: ve, options: Ee, graph: Ae } = I.current;
    try {
      B(await ji({ type: "hanode/preview", flow: { id: le ?? null, platform: ve, options: Ee, graph: Ae } })), X(null);
    } catch (De) {
      B(null), X(Ai(De));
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
      ve.current !== Y && (ve.past = [...ve.past.slice(-99), ve.current], ve.future = [], ve.current = Y, $((Ee) => Ee + 1));
    }, 350);
    return () => clearTimeout(le);
  }, [Y]);
  const F = x.useCallback((le) => {
    const ve = H.current, Ae = (le === "undo" ? ve.past : ve.future).pop();
    if (Ae === void 0) return;
    (le === "undo" ? ve.future : ve.past).push(ve.current), ve.current = Ae;
    const De = JSON.parse(Ae);
    h(wp(De)), k(De.edges), $((ze) => ze + 1);
  }, []), A = () => {
    const le = C.current.getBoundingClientRect();
    return S({ x: le.x + le.width / 2, y: le.y + le.height / 2 });
  }, T = (le, ve, Ee) => {
    var qt, Ot, yn, lo;
    const Ae = p[le];
    if (le === "output" && m.some((zt) => zt.data.type === "output")) return;
    const De = ve ?? A(), ze = ve ? 0 : m.length % 6 * 24, gt = {
      id: pr(),
      type: "hanode",
      position: { x: De.x - (ve ? 0 : 128) + ze, y: De.y - (ve ? 20 : 80) + ze },
      data: { type: le, config: HS(Ae) },
      selected: !0
    };
    if (h((zt) => [...zt.map((co) => ({ ...co, selected: !1 })), gt]), !Ee) return;
    const ft = m.find((zt) => zt.id === Ee.node), Vt = Ee.handle === "exec" || ((Ot = (qt = p[(ft == null ? void 0 : ft.data.type) ?? ""]) == null ? void 0 : qt.outputs.find((zt) => zt.id === Ee.handle)) == null ? void 0 : Ot.kind) === "exec", It = Ee.side === "source" ? ((yn = Ae.inputs.find((zt) => zt.kind === "exec" === Vt)) == null ? void 0 : yn.id) ?? (!Vt && Ae.variadic ? "in0" : void 0) : (lo = Ae.outputs.find((zt) => zt.kind === "exec" === Vt)) == null ? void 0 : lo.id;
    It && ee(
      Ee.side === "source" ? { source: Ee.node, sourceHandle: Ee.handle, target: gt.id, targetHandle: It } : { source: gt.id, sourceHandle: It, target: Ee.node, targetHandle: Ee.handle },
      Vt
    );
  }, O = (le, ve) => {
    var Ee, Ae, De;
    return ((De = (Ae = p[((Ee = m.find((ze) => ze.id === le)) == null ? void 0 : Ee.data.type) ?? ""]) == null ? void 0 : Ae.outputs.find((ze) => ze.id === ve)) == null ? void 0 : De.kind) === "exec";
  }, ee = (le, ve = O(le.source, le.sourceHandle)) => k(
    (Ee) => S1(
      { ...le, id: pr() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      ve ? Ee : Ee.filter((Ae) => !(Ae.target === le.target && Ae.targetHandle === le.targetHandle))
    )
  ), oe = (le) => {
    var It, qt;
    const { source: ve, target: Ee, sourceHandle: Ae, targetHandle: De } = le;
    if (!ve || !Ee || !Ae || !De || ve === Ee) return !1;
    const ze = p[((It = m.find((Ot) => Ot.id === Ee)) == null ? void 0 : It.data.type) ?? ""], gt = ((qt = ze == null ? void 0 : ze.inputs.find((Ot) => Ot.id === De)) == null ? void 0 : qt.kind) === "exec";
    if (!!O(ve, Ae) !== gt) return !1;
    const ft = [Ee], Vt = /* @__PURE__ */ new Set();
    for (; ft.length; ) {
      const Ot = ft.pop();
      if (Ot === ve) return !1;
      Vt.has(Ot) || (Vt.add(Ot), w.filter((yn) => yn.source === Ot).forEach((yn) => ft.push(yn.target)));
    }
    return !0;
  }, J = (le, ve) => {
    if (ve.isValid || ve.toNode || !ve.fromNode || !ve.fromHandle) return;
    const Ee = "changedTouches" in le ? le.changedTouches[0] : le;
    j({
      position: S({ x: Ee.clientX, y: Ee.clientY }),
      from: { node: ve.fromNode.id, handle: ve.fromHandle.id, side: ve.fromHandle.type }
    });
  }, Q = (le) => {
    const ve = U.nodes.filter((Ae) => le.includes(Ae.id) && Ae.type !== "output"), Ee = new Set(ve.map((Ae) => Ae.id));
    return structuredClone({ nodes: ve, edges: U.edges.filter((Ae) => Ee.has(Ae.source) && Ee.has(Ae.target)) });
  }, se = (le) => {
    const ve = le.nodes.filter((De) => f.some((ze) => ze.type === De.type)), Ee = new Map(ve.map((De) => [De.id, pr()])), Ae = ve.map((De) => ({
      ...structuredClone(De),
      id: Ee.get(De.id),
      position: { x: De.position.x + 32, y: De.position.y + 32 }
    }));
    h((De) => [
      ...De.map((ze) => ({ ...ze, selected: !1 })),
      ...wp({ nodes: Ae }).map((ze) => ({ ...ze, selected: !0 }))
    ]), k((De) => [
      ...De,
      ...le.edges.filter((ze) => Ee.has(ze.source) && Ee.has(ze.target)).map((ze) => ({ ...ze, id: pr(), source: Ee.get(ze.source), target: Ee.get(ze.target) }))
    ]);
  }, q = () => m.filter((le) => le.selected).map((le) => le.id), re = x.useRef(() => {
  });
  re.current = (le) => {
    const ve = le.ctrlKey || le.metaKey, Ee = le.key.toLowerCase();
    if (ve && Ee === "s") {
      le.preventDefault(), i && c();
      return;
    }
    const Ae = le.target;
    if (!Ae.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (ve && Ee === "z") F(le.shiftKey ? "redo" : "undo");
      else if (ve && Ee === "y") F("redo");
      else if (ve && Ee === "c") bp = Q(q());
      else if (ve && Ee === "v" && bp) se(bp);
      else if (ve && Ee === "d") se(Q(q()));
      else if (le.key === "Tab" && Ae === document.body) j({});
      else return;
      le.preventDefault();
    }
  }, x.useEffect(() => {
    const le = (ve) => re.current(ve);
    return window.addEventListener("keydown", le), () => window.removeEventListener("keydown", le);
  }, []);
  const ae = (le) => {
    const ve = le.dataTransfer.getData(BS);
    ve && (le.preventDefault(), T(ve, S({ x: le.clientX, y: le.clientY })));
  }, he = x.useCallback((le) => se(Q([le])), [Y]), me = x.useMemo(() => ({ defs: p, preview: z, duplicate: he }), [p, z, he]), ce = x.useMemo(
    () => w.map((le) => {
      const ve = O5(p, m, le.source, le.sourceHandle);
      return { ...le, animated: ve === "exec", style: { stroke: yb[ve] } };
    }),
    [w, p, m.map((le) => le.id).join()]
  ), fe = In((le) => {
    var ve;
    return !!((ve = le.themes) != null && ve.darkMode);
  }), ye = In((le) => r.entity_id ? le.states[r.entity_id] : void 0), Te = Vo[r.platform].icon, Me = x.useRef(null), [Ke, st] = x.useState(null), lt = Z ?? (z == null ? void 0 : z.action_error);
  return /* @__PURE__ */ y.jsxs(FS.Provider, { value: me, children: [
    /* @__PURE__ */ y.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ y.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ y.jsx(Tx, {}) }),
        /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: "Liste des entités", children: /* @__PURE__ */ y.jsx(JC, {}) }),
        /* @__PURE__ */ y.jsx(Te, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ y.jsx(
          Ht,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (le) => a({ ...r, name: le.target.value })
          }
        ),
        /* @__PURE__ */ y.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: r.entity_id ? /* @__PURE__ */ y.jsxs(y.Fragment, { children: [
          /* @__PURE__ */ y.jsx(uh, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ y.jsx("span", { className: "truncate text-sm text-muted-foreground", children: ye ? xb(ye.state, ye.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ y.jsx(uh, { children: "brouillon" }) }),
        /* @__PURE__ */ y.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ y.jsx(Ca, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !H.current.past.length, onClick: () => F("undo"), children: /* @__PURE__ */ y.jsx(lE, {}) }) }),
          /* @__PURE__ */ y.jsx(Ca, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !H.current.future.length, onClick: () => F("redo"), children: /* @__PURE__ */ y.jsx(tE, {}) }) }),
          /* @__PURE__ */ y.jsxs(Ge, { variant: "outline", size: "sm", onClick: () => E(!0), children: [
            /* @__PURE__ */ y.jsx(oE, {}),
            /* @__PURE__ */ y.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ y.jsxs(u5, { children: [
            /* @__PURE__ */ y.jsx(d5, { asChild: !0, children: /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon", children: /* @__PURE__ */ y.jsx(XC, {}) }) }),
            /* @__PURE__ */ y.jsxs(f5, { children: [
              /* @__PURE__ */ y.jsxs(na, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ y.jsx(Sx, {}),
                " Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ y.jsxs(na, { onSelect: () => Sj(r.name, { name: r.name, platform: r.platform, options: r.options, graph: U }), children: [
                /* @__PURE__ */ y.jsx(GC, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ y.jsxs(na, { onSelect: () => {
                var le;
                return (le = Me.current) == null ? void 0 : le.click();
              }, children: [
                /* @__PURE__ */ y.jsx(cE, {}),
                " Importer un JSON"
              ] }),
              /* @__PURE__ */ y.jsxs(na, { disabled: !r.id, onSelect: () => st("reset"), children: [
                /* @__PURE__ */ y.jsx(nE, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ y.jsxs(na, { className: "text-destructive", onSelect: () => st("delete"), children: [
                /* @__PURE__ */ y.jsx(sE, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ y.jsxs(Ge, { size: "sm", disabled: !i || s, onClick: c, title: "Ctrl+S", children: [
            /* @__PURE__ */ y.jsx(rE, {}),
            /* @__PURE__ */ y.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ y.jsx(
          "input",
          {
            ref: Me,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            onChange: async (le) => {
              var Ee;
              const ve = (Ee = le.target.files) == null ? void 0 : Ee[0];
              le.target.value = "", ve && e.onImport(await ve.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ y.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ y.jsx(R5, { info: t, nodes: f, onAdd: (le) => T(le), className: Ue("hidden md:flex", N && "flex") }),
        /* @__PURE__ */ y.jsxs("div", { ref: C, className: "relative min-w-0 flex-1", onDrop: ae, onDragOver: (le) => le.preventDefault(), children: [
          /* @__PURE__ */ y.jsxs(
            YI,
            {
              nodes: m,
              edges: ce,
              nodeTypes: A5,
              onNodesChange: g,
              onEdgesChange: _,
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
                /* @__PURE__ */ y.jsx(eT, { variant: hr.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ y.jsx(aT, { showInteractive: !1 }),
                !u && /* @__PURE__ */ y.jsx(bT, { pannable: !0, zoomable: !0, nodeColor: (le) => {
                  var ve;
                  return Vh[(ve = p[le.data.type]) == null ? void 0 : ve.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ y.jsxs("div", { className: "absolute left-3 top-3 flex gap-2", children: [
            /* @__PURE__ */ y.jsxs(Ge, { variant: "outline", size: "sm", onClick: () => j({}), children: [
              /* @__PURE__ */ y.jsx(es, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ y.jsx(Ge, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => D((le) => !le), children: "Palette" })
          ] }),
          lt && /* @__PURE__ */ y.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: lt })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ y.jsx(
      I5,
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
    /* @__PURE__ */ y.jsx(j5, { open: P, onClose: () => E(!1), flow: r, info: t, onChange: (le) => a({ ...r, graph: U, ...le }) }),
    /* @__PURE__ */ y.jsx(
      $u,
      {
        open: Ke !== null,
        onOpenChange: (le) => !le && st(null),
        title: Ke === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: Ke === "delete" ? "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ y.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ y.jsx(Ge, { variant: "outline", onClick: () => st(null), children: "Annuler" }),
          /* @__PURE__ */ y.jsx(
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
function L5(e) {
  return /* @__PURE__ */ y.jsx(q1, { children: /* @__PURE__ */ y.jsx(z5, { ...e }) });
}
const Nc = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), ux = (e, t, r, i) => ({
  id: pr(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function $5(e) {
  const t = Nc("output", "output", 420, 80), r = (a, c) => {
    const u = Nc(pr(), a, 40, c), p = Nc(pr(), "call_service", 420, c);
    return { nodes: [u, p], edges: [ux(u.id, "exec", p.id, "exec")] };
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
      const a = Nc(pr(), "entity", 40, 80);
      return { nodes: [a, t], edges: [ux(a.id, "value", "output", "value")] };
    }
  }
}
const F5 = (e) => ({ key: e.id, flow: e, saved: Pm(e) }), fh = (e) => e.saved !== Pm(e.flow);
function H5({
  open: e,
  onClose: t,
  onCreate: r
}) {
  return /* @__PURE__ */ y.jsx($u, { open: e, onOpenChange: (i) => !i && t(), title: "Nouvelle entité", description: "Chaque entité possède son propre graphe.", children: /* @__PURE__ */ y.jsx(V5, { onCreate: r }) });
}
function V5({ onCreate: e }) {
  const [t, r] = x.useState(""), [i, s] = x.useState("sensor");
  return /* @__PURE__ */ y.jsxs(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (a) => {
        a.preventDefault(), t.trim() && e(t.trim(), i);
      },
      children: [
        /* @__PURE__ */ y.jsx(Ft, { label: "Nom", children: /* @__PURE__ */ y.jsx(Ht, { autoFocus: !0, value: t, onChange: (a) => r(a.target.value), placeholder: "Puissance totale" }) }),
        /* @__PURE__ */ y.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(Vo).map((a) => {
          const { label: c, description: u, icon: p } = Vo[a];
          return /* @__PURE__ */ y.jsxs(
            "button",
            {
              type: "button",
              onClick: () => s(a),
              className: Ue(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent",
                i === a && "border-primary ring-1 ring-primary"
              ),
              children: [
                /* @__PURE__ */ y.jsx(p, { className: "mt-0.5 size-4 shrink-0" }),
                /* @__PURE__ */ y.jsxs("span", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ y.jsx("span", { className: "text-sm font-medium", children: c }),
                  /* @__PURE__ */ y.jsx("span", { className: "text-xs text-muted-foreground", children: u })
                ] })
              ]
            },
            a
          );
        }) }),
        /* @__PURE__ */ y.jsx(Ge, { type: "submit", disabled: !t.trim(), children: "Continuer" })
      ]
    }
  );
}
function B5({
  drafts: e,
  selected: t,
  onSelect: r,
  onCreate: i,
  className: s,
  narrow: a,
  onMenu: c
}) {
  const [u, p] = x.useState(""), f = In((h) => h.states), m = e.filter((h) => `${h.flow.name} ${h.flow.entity_id ?? ""}`.toLowerCase().includes(u.toLowerCase())).sort((h, g) => h.flow.name.localeCompare(g.flow.name));
  return /* @__PURE__ */ y.jsxs("nav", { className: Ue("flex w-64 shrink-0 flex-col border-r bg-card", s), children: [
    /* @__PURE__ */ y.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      a && /* @__PURE__ */ y.jsx(Ge, { variant: "ghost", size: "icon", onClick: c, title: "Menu Home Assistant", children: /* @__PURE__ */ y.jsx(Tx, {}) }),
      /* @__PURE__ */ y.jsx(Qx, { className: "size-5" }),
      /* @__PURE__ */ y.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ y.jsxs(Ge, { size: "sm", className: "ml-auto", onClick: i, children: [
        /* @__PURE__ */ y.jsx(es, {}),
        " Entité"
      ] })
    ] }),
    /* @__PURE__ */ y.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ y.jsx(mh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ y.jsx(Ht, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: u, onChange: (h) => p(h.target.value) })
    ] }),
    /* @__PURE__ */ y.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      Object.keys(Vo).map((h) => {
        const g = m.filter((_) => _.flow.platform === h);
        if (!g.length) return null;
        const { label: w, icon: k } = Vo[h];
        return /* @__PURE__ */ y.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ y.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: w }),
          g.map((_) => {
            const S = _.flow.entity_id ? f[_.flow.entity_id] : void 0;
            return /* @__PURE__ */ y.jsxs(
              "button",
              {
                type: "button",
                onClick: () => r(_.key),
                className: Ue(
                  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
                  _.key === t && "bg-accent font-medium"
                ),
                children: [
                  /* @__PURE__ */ y.jsx(k, { className: "size-4 shrink-0 text-muted-foreground" }),
                  /* @__PURE__ */ y.jsx("span", { className: "min-w-0 flex-1 truncate", children: _.flow.name }),
                  _.flow.id ? fh(_) ? /* @__PURE__ */ y.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : h !== "button" && /* @__PURE__ */ y.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: S ? xb(S.state, S.attributes.unit_of_measurement) : "" }) : /* @__PURE__ */ y.jsx(uh, { children: "brouillon" })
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
function W5({ narrow: e, onMenu: t }) {
  const [r, i] = x.useState(null), [s, a] = x.useState([]), [c, u] = x.useState(null), [p, f] = x.useState(!1), [m, h] = x.useState(!1), [g, w] = x.useState(!0), [k, _] = x.useState(null), [S, C] = x.useState(null), [P, E] = x.useState(0), N = x.useRef(), D = In((L) => {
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
          ji({ type: "hanode/info" }),
          ji({ type: "hanode/flows/list" })
        ]);
        i(H), a($.map(F5)), u(((L = $[0]) == null ? void 0 : L.id) ?? null);
      } catch (H) {
        _(Ai(H));
      }
    })();
  }, []);
  const j = s.some(fh);
  x.useEffect(() => {
    if (!j) return;
    const L = (H) => H.preventDefault();
    return window.addEventListener("beforeunload", L), () => window.removeEventListener("beforeunload", L);
  }, [j]);
  const z = s.find((L) => L.key === c) ?? null, B = (L) => {
    const H = `draft-${pr()}`;
    a(($) => [...$, { key: H, flow: L, saved: null }]), u(H), e && w(!1);
  }, Z = (L, H) => {
    B({ name: L, platform: H, options: H === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: $5(H) }), f(!1);
  }, X = (L, H) => a(($) => $.map((F) => F.key === L ? { ...F, flow: H } : F)), U = async (L) => {
    h(!0);
    const { id: H, name: $, platform: F, options: A, graph: T } = L.flow, O = A.options ? { ...A, options: A.options.map((ee) => ee.trim()).filter(Boolean) } : A;
    try {
      const ee = await ji({
        type: "hanode/flows/save",
        flow: { id: H ?? null, name: $, platform: F, options: O, graph: T }
      });
      a(
        (oe) => oe.map((J) => {
          if (J.key !== L.key) return J;
          const Q = { ...J.flow, id: ee.id, entity_id: ee.entity_id, name: J.flow.name.trim() };
          return { key: J.key, flow: Q, saved: Pm({ ...L.flow, name: L.flow.name.trim() }) };
        })
      ), R(H ? "Entité mise à jour" : `Entité créée : ${ee.entity_id ?? ee.name}`);
    } catch (ee) {
      R(Ai(ee), !0);
    } finally {
      h(!1);
    }
  }, Y = async (L) => {
    var H;
    try {
      L.flow.id && await ji({ type: "hanode/flows/delete", flow_id: L.flow.id });
      const $ = s.filter((F) => F.key !== L.key);
      a($), u(((H = $[0]) == null ? void 0 : H.key) ?? null), R("Entité supprimée");
    } catch ($) {
      R(Ai($), !0);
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
      R(`Fichier invalide : ${Ai(A)}`, !0);
    }
  };
  if (k) return /* @__PURE__ */ y.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    k
  ] });
  if (!r) return /* @__PURE__ */ y.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const W = g || !z;
  return /* @__PURE__ */ y.jsxs(p5, { delayDuration: 400, children: [
    /* @__PURE__ */ y.jsxs("div", { className: "flex h-full", children: [
      W && /* @__PURE__ */ y.jsx(
        B5,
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
      e && W ? null : z ? /* @__PURE__ */ y.jsx(
        L5,
        {
          info: r,
          flow: z.flow,
          dirty: fh(z),
          saving: m,
          narrow: e,
          onMenu: t,
          onToggleList: () => w((L) => !L),
          onChange: (L) => X(z.key, L),
          onSave: () => U(z),
          onDelete: () => Y(z),
          onDuplicate: () => {
            const { name: L, platform: H, options: $, graph: F } = z.flow;
            B(structuredClone({ name: `${L} (copie)`, platform: H, options: $, graph: F }));
          },
          onImport: (L) => I(z, L),
          onReset: async () => {
            try {
              await ji({ type: "hanode/flows/reset", flow_id: z.flow.id }), R("Mémoire vidée");
            } catch (L) {
              R(Ai(L), !0);
            }
          }
        },
        `${z.key}-${P}`
      ) : /* @__PURE__ */ y.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ y.jsx(Qx, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ y.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ y.jsx("h1", { className: "text-lg font-semibold", children: "Créez votre première entité" }),
          /* @__PURE__ */ y.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ y.jsxs(Ge, { onClick: () => f(!0), children: [
          /* @__PURE__ */ y.jsx(es, {}),
          " Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ y.jsx(H5, { open: p, onClose: () => f(!1), onCreate: Z }),
    S && /* @__PURE__ */ y.jsx(
      "div",
      {
        role: "status",
        className: Ue(
          "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border bg-popover px-4 py-3 text-sm shadow-lg",
          S.error && "border-destructive text-destructive"
        ),
        children: S.text
      }
    )
  ] });
}
const U5 = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-4{right:16px}.top-1\\/2{top:50%}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-auto{margin-left:auto}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize{resize:both}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-6{padding:24px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.tracking-wide{letter-spacing:.025em}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class Y5 extends HTMLElement {
  constructor() {
    super(...arguments);
    ic(this, "root", null);
    ic(this, "ready", !1);
    ic(this, "isNarrow", !1);
  }
  set hass(r) {
    bj(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = MC + U5, document.head.appendChild(r);
    }
    this.root ?? (this.root = AC.createRoot(this)), this.render();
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
        W5,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", Y5);
