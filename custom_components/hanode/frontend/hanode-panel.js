var cM = Object.defineProperty;
var My = (e) => {
  throw TypeError(e);
};
var uM = (e, t, r) => t in e ? cM(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Ec = (e, t, r) => uM(e, typeof t != "symbol" ? t + "" : t, r), Ny = (e, t, r) => t.has(e) || My("Cannot " + r);
var Bt = (e, t, r) => (Ny(e, t, "read from private field"), r ? r.call(e) : t.get(e)), Py = (e, t, r) => t.has(e) ? My("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), ep = (e, t, r, i) => (Ny(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function dM(e, t) {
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
function Xx(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var tp = { exports: {} }, Na = {}, np = { exports: {} }, Ue = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jy;
function fM() {
  if (jy) return Ue;
  jy = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), l = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), f = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), g = Symbol.iterator;
  function y(I) {
    return I === null || typeof I != "object" ? null : (I = g && I[g] || I["@@iterator"], typeof I == "function" ? I : null);
  }
  var v = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, k = Object.assign, b = {};
  function _(I, z, ne) {
    this.props = I, this.context = z, this.refs = b, this.updater = ne || v;
  }
  _.prototype.isReactComponent = {}, _.prototype.setState = function(I, z) {
    if (typeof I != "object" && typeof I != "function" && I != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, I, z, "setState");
  }, _.prototype.forceUpdate = function(I) {
    this.updater.enqueueForceUpdate(this, I, "forceUpdate");
  };
  function C() {
  }
  C.prototype = _.prototype;
  function M(I, z, ne) {
    this.props = I, this.context = z, this.refs = b, this.updater = ne || v;
  }
  var E = M.prototype = new C();
  E.constructor = M, k(E, _.prototype), E.isPureReactComponent = !0;
  var N = Array.isArray, T = Object.prototype.hasOwnProperty, P = { current: null }, A = { key: !0, ref: !0, __self: !0, __source: !0 };
  function $(I, z, ne) {
    var G, q = {}, Q = null, ae = null;
    if (z != null) for (G in z.ref !== void 0 && (ae = z.ref), z.key !== void 0 && (Q = "" + z.key), z) T.call(z, G) && !A.hasOwnProperty(G) && (q[G] = z[G]);
    var K = arguments.length - 2;
    if (K === 1) q.children = ne;
    else if (1 < K) {
      for (var ie = Array(K), Z = 0; Z < K; Z++) ie[Z] = arguments[Z + 2];
      q.children = ie;
    }
    if (I && I.defaultProps) for (G in K = I.defaultProps, K) q[G] === void 0 && (q[G] = K[G]);
    return { $$typeof: e, type: I, key: Q, ref: ae, props: q, _owner: P.current };
  }
  function H(I, z) {
    return { $$typeof: e, type: I.type, key: z, ref: I.ref, props: I.props, _owner: I._owner };
  }
  function J(I) {
    return typeof I == "object" && I !== null && I.$$typeof === e;
  }
  function Y(I) {
    var z = { "=": "=0", ":": "=2" };
    return "$" + I.replace(/[=:]/g, function(ne) {
      return z[ne];
    });
  }
  var ee = /\/+/g;
  function W(I, z) {
    return typeof I == "object" && I !== null && I.key != null ? Y("" + I.key) : z.toString(36);
  }
  function R(I, z, ne, G, q) {
    var Q = typeof I;
    (Q === "undefined" || Q === "boolean") && (I = null);
    var ae = !1;
    if (I === null) ae = !0;
    else switch (Q) {
      case "string":
      case "number":
        ae = !0;
        break;
      case "object":
        switch (I.$$typeof) {
          case e:
          case t:
            ae = !0;
        }
    }
    if (ae) return ae = I, q = q(ae), I = G === "" ? "." + W(ae, 0) : G, N(q) ? (ne = "", I != null && (ne = I.replace(ee, "$&/") + "/"), R(q, z, ne, "", function(Z) {
      return Z;
    })) : q != null && (J(q) && (q = H(q, ne + (!q.key || ae && ae.key === q.key ? "" : ("" + q.key).replace(ee, "$&/") + "/") + I)), z.push(q)), 1;
    if (ae = 0, G = G === "" ? "." : G + ":", N(I)) for (var K = 0; K < I.length; K++) {
      Q = I[K];
      var ie = G + W(Q, K);
      ae += R(Q, z, ne, ie, q);
    }
    else if (ie = y(I), typeof ie == "function") for (I = ie.call(I), K = 0; !(Q = I.next()).done; ) Q = Q.value, ie = G + W(Q, K++), ae += R(Q, z, ne, ie, q);
    else if (Q === "object") throw z = String(I), Error("Objects are not valid as a React child (found: " + (z === "[object Object]" ? "object with keys {" + Object.keys(I).join(", ") + "}" : z) + "). If you meant to render a collection of children, use an array instead.");
    return ae;
  }
  function B(I, z, ne) {
    if (I == null) return I;
    var G = [], q = 0;
    return R(I, G, "", "", function(Q) {
      return z.call(ne, Q, q++);
    }), G;
  }
  function F(I) {
    if (I._status === -1) {
      var z = I._result;
      z = z(), z.then(function(ne) {
        (I._status === 0 || I._status === -1) && (I._status = 1, I._result = ne);
      }, function(ne) {
        (I._status === 0 || I._status === -1) && (I._status = 2, I._result = ne);
      }), I._status === -1 && (I._status = 0, I._result = z);
    }
    if (I._status === 1) return I._result.default;
    throw I._result;
  }
  var U = { current: null }, L = { transition: null }, D = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: L, ReactCurrentOwner: P };
  function O() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: B, forEach: function(I, z, ne) {
    B(I, function() {
      z.apply(this, arguments);
    }, ne);
  }, count: function(I) {
    var z = 0;
    return B(I, function() {
      z++;
    }), z;
  }, toArray: function(I) {
    return B(I, function(z) {
      return z;
    }) || [];
  }, only: function(I) {
    if (!J(I)) throw Error("React.Children.only expected to receive a single React element child.");
    return I;
  } }, Ue.Component = _, Ue.Fragment = r, Ue.Profiler = s, Ue.PureComponent = M, Ue.StrictMode = i, Ue.Suspense = p, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = D, Ue.act = O, Ue.cloneElement = function(I, z, ne) {
    if (I == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + I + ".");
    var G = k({}, I.props), q = I.key, Q = I.ref, ae = I._owner;
    if (z != null) {
      if (z.ref !== void 0 && (Q = z.ref, ae = P.current), z.key !== void 0 && (q = "" + z.key), I.type && I.type.defaultProps) var K = I.type.defaultProps;
      for (ie in z) T.call(z, ie) && !A.hasOwnProperty(ie) && (G[ie] = z[ie] === void 0 && K !== void 0 ? K[ie] : z[ie]);
    }
    var ie = arguments.length - 2;
    if (ie === 1) G.children = ne;
    else if (1 < ie) {
      K = Array(ie);
      for (var Z = 0; Z < ie; Z++) K[Z] = arguments[Z + 2];
      G.children = K;
    }
    return { $$typeof: e, type: I.type, key: q, ref: Q, props: G, _owner: ae };
  }, Ue.createContext = function(I) {
    return I = { $$typeof: l, _currentValue: I, _currentValue2: I, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, I.Provider = { $$typeof: a, _context: I }, I.Consumer = I;
  }, Ue.createElement = $, Ue.createFactory = function(I) {
    var z = $.bind(null, I);
    return z.type = I, z;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(I) {
    return { $$typeof: u, render: I };
  }, Ue.isValidElement = J, Ue.lazy = function(I) {
    return { $$typeof: m, _payload: { _status: -1, _result: I }, _init: F };
  }, Ue.memo = function(I, z) {
    return { $$typeof: f, type: I, compare: z === void 0 ? null : z };
  }, Ue.startTransition = function(I) {
    var z = L.transition;
    L.transition = {};
    try {
      I();
    } finally {
      L.transition = z;
    }
  }, Ue.unstable_act = O, Ue.useCallback = function(I, z) {
    return U.current.useCallback(I, z);
  }, Ue.useContext = function(I) {
    return U.current.useContext(I);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(I) {
    return U.current.useDeferredValue(I);
  }, Ue.useEffect = function(I, z) {
    return U.current.useEffect(I, z);
  }, Ue.useId = function() {
    return U.current.useId();
  }, Ue.useImperativeHandle = function(I, z, ne) {
    return U.current.useImperativeHandle(I, z, ne);
  }, Ue.useInsertionEffect = function(I, z) {
    return U.current.useInsertionEffect(I, z);
  }, Ue.useLayoutEffect = function(I, z) {
    return U.current.useLayoutEffect(I, z);
  }, Ue.useMemo = function(I, z) {
    return U.current.useMemo(I, z);
  }, Ue.useReducer = function(I, z, ne) {
    return U.current.useReducer(I, z, ne);
  }, Ue.useRef = function(I) {
    return U.current.useRef(I);
  }, Ue.useState = function(I) {
    return U.current.useState(I);
  }, Ue.useSyncExternalStore = function(I, z, ne) {
    return U.current.useSyncExternalStore(I, z, ne);
  }, Ue.useTransition = function() {
    return U.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var Ry;
function ol() {
  return Ry || (Ry = 1, np.exports = fM()), np.exports;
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
var Iy;
function pM() {
  if (Iy) return Na;
  Iy = 1;
  var e = ol(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function l(u, p, f) {
    var m, g = {}, y = null, v = null;
    f !== void 0 && (y = "" + f), p.key !== void 0 && (y = "" + p.key), p.ref !== void 0 && (v = p.ref);
    for (m in p) i.call(p, m) && !a.hasOwnProperty(m) && (g[m] = p[m]);
    if (u && u.defaultProps) for (m in p = u.defaultProps, p) g[m] === void 0 && (g[m] = p[m]);
    return { $$typeof: t, type: u, key: y, ref: v, props: g, _owner: s.current };
  }
  return Na.Fragment = r, Na.jsx = l, Na.jsxs = l, Na;
}
var Ty;
function hM() {
  return Ty || (Ty = 1, tp.exports = pM()), tp.exports;
}
var h = hM();
const mM = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var Mc = {}, rp = { exports: {} }, pn = {}, op = { exports: {} }, ip = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Dy;
function gM() {
  return Dy || (Dy = 1, (function(e) {
    function t(L, D) {
      var O = L.length;
      L.push(D);
      e: for (; 0 < O; ) {
        var I = O - 1 >>> 1, z = L[I];
        if (0 < s(z, D)) L[I] = D, L[O] = z, O = I;
        else break e;
      }
    }
    function r(L) {
      return L.length === 0 ? null : L[0];
    }
    function i(L) {
      if (L.length === 0) return null;
      var D = L[0], O = L.pop();
      if (O !== D) {
        L[0] = O;
        e: for (var I = 0, z = L.length, ne = z >>> 1; I < ne; ) {
          var G = 2 * (I + 1) - 1, q = L[G], Q = G + 1, ae = L[Q];
          if (0 > s(q, O)) Q < z && 0 > s(ae, q) ? (L[I] = ae, L[Q] = O, I = Q) : (L[I] = q, L[G] = O, I = G);
          else if (Q < z && 0 > s(ae, O)) L[I] = ae, L[Q] = O, I = Q;
          else break e;
        }
      }
      return D;
    }
    function s(L, D) {
      var O = L.sortIndex - D.sortIndex;
      return O !== 0 ? O : L.id - D.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var a = performance;
      e.unstable_now = function() {
        return a.now();
      };
    } else {
      var l = Date, u = l.now();
      e.unstable_now = function() {
        return l.now() - u;
      };
    }
    var p = [], f = [], m = 1, g = null, y = 3, v = !1, k = !1, b = !1, _ = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, M = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(L) {
      for (var D = r(f); D !== null; ) {
        if (D.callback === null) i(f);
        else if (D.startTime <= L) i(f), D.sortIndex = D.expirationTime, t(p, D);
        else break;
        D = r(f);
      }
    }
    function N(L) {
      if (b = !1, E(L), !k) if (r(p) !== null) k = !0, F(T);
      else {
        var D = r(f);
        D !== null && U(N, D.startTime - L);
      }
    }
    function T(L, D) {
      k = !1, b && (b = !1, C($), $ = -1), v = !0;
      var O = y;
      try {
        for (E(D), g = r(p); g !== null && (!(g.expirationTime > D) || L && !Y()); ) {
          var I = g.callback;
          if (typeof I == "function") {
            g.callback = null, y = g.priorityLevel;
            var z = I(g.expirationTime <= D);
            D = e.unstable_now(), typeof z == "function" ? g.callback = z : g === r(p) && i(p), E(D);
          } else i(p);
          g = r(p);
        }
        if (g !== null) var ne = !0;
        else {
          var G = r(f);
          G !== null && U(N, G.startTime - D), ne = !1;
        }
        return ne;
      } finally {
        g = null, y = O, v = !1;
      }
    }
    var P = !1, A = null, $ = -1, H = 5, J = -1;
    function Y() {
      return !(e.unstable_now() - J < H);
    }
    function ee() {
      if (A !== null) {
        var L = e.unstable_now();
        J = L;
        var D = !0;
        try {
          D = A(!0, L);
        } finally {
          D ? W() : (P = !1, A = null);
        }
      } else P = !1;
    }
    var W;
    if (typeof M == "function") W = function() {
      M(ee);
    };
    else if (typeof MessageChannel < "u") {
      var R = new MessageChannel(), B = R.port2;
      R.port1.onmessage = ee, W = function() {
        B.postMessage(null);
      };
    } else W = function() {
      _(ee, 0);
    };
    function F(L) {
      A = L, P || (P = !0, W());
    }
    function U(L, D) {
      $ = _(function() {
        L(e.unstable_now());
      }, D);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(L) {
      L.callback = null;
    }, e.unstable_continueExecution = function() {
      k || v || (k = !0, F(T));
    }, e.unstable_forceFrameRate = function(L) {
      0 > L || 125 < L ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < L ? Math.floor(1e3 / L) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(p);
    }, e.unstable_next = function(L) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var D = 3;
          break;
        default:
          D = y;
      }
      var O = y;
      y = D;
      try {
        return L();
      } finally {
        y = O;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(L, D) {
      switch (L) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          L = 3;
      }
      var O = y;
      y = L;
      try {
        return D();
      } finally {
        y = O;
      }
    }, e.unstable_scheduleCallback = function(L, D, O) {
      var I = e.unstable_now();
      switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? I + O : I) : O = I, L) {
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
      return z = O + z, L = { id: m++, callback: D, priorityLevel: L, startTime: O, expirationTime: z, sortIndex: -1 }, O > I ? (L.sortIndex = O, t(f, L), r(p) === null && L === r(f) && (b ? (C($), $ = -1) : b = !0, U(N, O - I))) : (L.sortIndex = z, t(p, L), k || v || (k = !0, F(T))), L;
    }, e.unstable_shouldYield = Y, e.unstable_wrapCallback = function(L) {
      var D = y;
      return function() {
        var O = y;
        y = D;
        try {
          return L.apply(this, arguments);
        } finally {
          y = O;
        }
      };
    };
  })(ip)), ip;
}
var zy;
function yM() {
  return zy || (zy = 1, op.exports = gM()), op.exports;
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
var Ay;
function vM() {
  if (Ay) return pn;
  Ay = 1;
  var e = ol(), t = yM();
  function r(n) {
    for (var o = "https://reactjs.org/docs/error-decoder.html?invariant=" + n, c = 1; c < arguments.length; c++) o += "&args[]=" + encodeURIComponent(arguments[c]);
    return "Minified React error #" + n + "; visit " + o + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var i = /* @__PURE__ */ new Set(), s = {};
  function a(n, o) {
    l(n, o), l(n + "Capture", o);
  }
  function l(n, o) {
    for (s[n] = o, n = 0; n < o.length; n++) i.add(o[n]);
  }
  var u = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), p = Object.prototype.hasOwnProperty, f = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, m = {}, g = {};
  function y(n) {
    return p.call(g, n) ? !0 : p.call(m, n) ? !1 : f.test(n) ? g[n] = !0 : (m[n] = !0, !1);
  }
  function v(n, o, c, d) {
    if (c !== null && c.type === 0) return !1;
    switch (typeof o) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return d ? !1 : c !== null ? !c.acceptsBooleans : (n = n.toLowerCase().slice(0, 5), n !== "data-" && n !== "aria-");
      default:
        return !1;
    }
  }
  function k(n, o, c, d) {
    if (o === null || typeof o > "u" || v(n, o, c, d)) return !0;
    if (d) return !1;
    if (c !== null) switch (c.type) {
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
  function b(n, o, c, d, x, S, j) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = x, this.mustUseProperty = c, this.propertyName = n, this.type = o, this.sanitizeURL = S, this.removeEmptyString = j;
  }
  var _ = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n) {
    _[n] = new b(n, 0, !1, n, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(n) {
    var o = n[0];
    _[o] = new b(o, 1, !1, n[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(n) {
    _[n] = new b(n, 2, !1, n.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(n) {
    _[n] = new b(n, 2, !1, n, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n) {
    _[n] = new b(n, 3, !1, n.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(n) {
    _[n] = new b(n, 3, !0, n, null, !1, !1);
  }), ["capture", "download"].forEach(function(n) {
    _[n] = new b(n, 4, !1, n, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(n) {
    _[n] = new b(n, 6, !1, n, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(n) {
    _[n] = new b(n, 5, !1, n.toLowerCase(), null, !1, !1);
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
    _[o] = new b(o, 1, !1, n, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n) {
    var o = n.replace(C, M);
    _[o] = new b(o, 1, !1, n, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(n) {
    var o = n.replace(C, M);
    _[o] = new b(o, 1, !1, n, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(n) {
    _[n] = new b(n, 1, !1, n.toLowerCase(), null, !1, !1);
  }), _.xlinkHref = new b("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(n) {
    _[n] = new b(n, 1, !1, n.toLowerCase(), null, !0, !0);
  });
  function E(n, o, c, d) {
    var x = _.hasOwnProperty(o) ? _[o] : null;
    (x !== null ? x.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (k(o, c, x, d) && (c = null), d || x === null ? y(o) && (c === null ? n.removeAttribute(o) : n.setAttribute(o, "" + c)) : x.mustUseProperty ? n[x.propertyName] = c === null ? x.type === 3 ? !1 : "" : c : (o = x.attributeName, d = x.attributeNamespace, c === null ? n.removeAttribute(o) : (x = x.type, c = x === 3 || x === 4 && c === !0 ? "" : "" + c, d ? n.setAttributeNS(d, o, c) : n.setAttribute(o, c))));
  }
  var N = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, T = Symbol.for("react.element"), P = Symbol.for("react.portal"), A = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), H = Symbol.for("react.profiler"), J = Symbol.for("react.provider"), Y = Symbol.for("react.context"), ee = Symbol.for("react.forward_ref"), W = Symbol.for("react.suspense"), R = Symbol.for("react.suspense_list"), B = Symbol.for("react.memo"), F = Symbol.for("react.lazy"), U = Symbol.for("react.offscreen"), L = Symbol.iterator;
  function D(n) {
    return n === null || typeof n != "object" ? null : (n = L && n[L] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var O = Object.assign, I;
  function z(n) {
    if (I === void 0) try {
      throw Error();
    } catch (c) {
      var o = c.stack.trim().match(/\n( *(at )?)/);
      I = o && o[1] || "";
    }
    return `
` + I + n;
  }
  var ne = !1;
  function G(n, o) {
    if (!n || ne) return "";
    ne = !0;
    var c = Error.prepareStackTrace;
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
`), j = x.length - 1, V = S.length - 1; 1 <= j && 0 <= V && x[j] !== S[V]; ) V--;
        for (; 1 <= j && 0 <= V; j--, V--) if (x[j] !== S[V]) {
          if (j !== 1 || V !== 1)
            do
              if (j--, V--, 0 > V || x[j] !== S[V]) {
                var X = `
` + x[j].replace(" at new ", " at ");
                return n.displayName && X.includes("<anonymous>") && (X = X.replace("<anonymous>", n.displayName)), X;
              }
            while (1 <= j && 0 <= V);
          break;
        }
      }
    } finally {
      ne = !1, Error.prepareStackTrace = c;
    }
    return (n = n ? n.displayName || n.name : "") ? z(n) : "";
  }
  function q(n) {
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
        return n = G(n.type, !1), n;
      case 11:
        return n = G(n.type.render, !1), n;
      case 1:
        return n = G(n.type, !0), n;
      default:
        return "";
    }
  }
  function Q(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case A:
        return "Fragment";
      case P:
        return "Portal";
      case H:
        return "Profiler";
      case $:
        return "StrictMode";
      case W:
        return "Suspense";
      case R:
        return "SuspenseList";
    }
    if (typeof n == "object") switch (n.$$typeof) {
      case Y:
        return (n.displayName || "Context") + ".Consumer";
      case J:
        return (n._context.displayName || "Context") + ".Provider";
      case ee:
        var o = n.render;
        return n = n.displayName, n || (n = o.displayName || o.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case B:
        return o = n.displayName || null, o !== null ? o : Q(n.type) || "Memo";
      case F:
        o = n._payload, n = n._init;
        try {
          return Q(n(o));
        } catch {
        }
    }
    return null;
  }
  function ae(n) {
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
        return o === $ ? "StrictMode" : "Mode";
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
  function K(n) {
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
  function Z(n) {
    var o = ie(n) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(n.constructor.prototype, o), d = "" + n[o];
    if (!n.hasOwnProperty(o) && typeof c < "u" && typeof c.get == "function" && typeof c.set == "function") {
      var x = c.get, S = c.set;
      return Object.defineProperty(n, o, { configurable: !0, get: function() {
        return x.call(this);
      }, set: function(j) {
        d = "" + j, S.call(this, j);
      } }), Object.defineProperty(n, o, { enumerable: c.enumerable }), { getValue: function() {
        return d;
      }, setValue: function(j) {
        d = "" + j;
      }, stopTracking: function() {
        n._valueTracker = null, delete n[o];
      } };
    }
  }
  function ue(n) {
    n._valueTracker || (n._valueTracker = Z(n));
  }
  function le(n) {
    if (!n) return !1;
    var o = n._valueTracker;
    if (!o) return !0;
    var c = o.getValue(), d = "";
    return n && (d = ie(n) ? n.checked ? "true" : "false" : n.value), n = d, n !== c ? (o.setValue(n), !0) : !1;
  }
  function fe(n) {
    if (n = n || (typeof document < "u" ? document : void 0), typeof n > "u") return null;
    try {
      return n.activeElement || n.body;
    } catch {
      return n.body;
    }
  }
  function ce(n, o) {
    var c = o.checked;
    return O({}, o, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: c ?? n._wrapperState.initialChecked });
  }
  function ye(n, o) {
    var c = o.defaultValue == null ? "" : o.defaultValue, d = o.checked != null ? o.checked : o.defaultChecked;
    c = K(o.value != null ? o.value : c), n._wrapperState = { initialChecked: d, initialValue: c, controlled: o.type === "checkbox" || o.type === "radio" ? o.checked != null : o.value != null };
  }
  function Ie(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function Ae(n, o) {
    Ie(n, o);
    var c = K(o.value), d = o.type;
    if (c != null) d === "number" ? (c === 0 && n.value === "" || n.value != c) && (n.value = "" + c) : n.value !== "" + c && (n.value = "" + c);
    else if (d === "submit" || d === "reset") {
      n.removeAttribute("value");
      return;
    }
    o.hasOwnProperty("value") ? Qe(n, o.type, c) : o.hasOwnProperty("defaultValue") && Qe(n, o.type, K(o.defaultValue)), o.checked == null && o.defaultChecked != null && (n.defaultChecked = !!o.defaultChecked);
  }
  function Je(n, o, c) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var d = o.type;
      if (!(d !== "submit" && d !== "reset" || o.value !== void 0 && o.value !== null)) return;
      o = "" + n._wrapperState.initialValue, c || o === n.value || (n.value = o), n.defaultValue = o;
    }
    c = n.name, c !== "" && (n.name = ""), n.defaultChecked = !!n._wrapperState.initialChecked, c !== "" && (n.name = c);
  }
  function Qe(n, o, c) {
    (o !== "number" || fe(n.ownerDocument) !== n) && (c == null ? n.defaultValue = "" + n._wrapperState.initialValue : n.defaultValue !== "" + c && (n.defaultValue = "" + c));
  }
  var ot = Array.isArray;
  function tt(n, o, c, d) {
    if (n = n.options, o) {
      o = {};
      for (var x = 0; x < c.length; x++) o["$" + c[x]] = !0;
      for (c = 0; c < n.length; c++) x = o.hasOwnProperty("$" + n[c].value), n[c].selected !== x && (n[c].selected = x), x && d && (n[c].defaultSelected = !0);
    } else {
      for (c = "" + K(c), o = null, x = 0; x < n.length; x++) {
        if (n[x].value === c) {
          n[x].selected = !0, d && (n[x].defaultSelected = !0);
          return;
        }
        o !== null || n[x].disabled || (o = n[x]);
      }
      o !== null && (o.selected = !0);
    }
  }
  function mt(n, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return O({}, o, { value: void 0, defaultValue: void 0, children: "" + n._wrapperState.initialValue });
  }
  function gn(n, o) {
    var c = o.value;
    if (c == null) {
      if (c = o.children, o = o.defaultValue, c != null) {
        if (o != null) throw Error(r(92));
        if (ot(c)) {
          if (1 < c.length) throw Error(r(93));
          c = c[0];
        }
        o = c;
      }
      o == null && (o = ""), c = o;
    }
    n._wrapperState = { initialValue: K(c) };
  }
  function on(n, o) {
    var c = K(o.value), d = K(o.defaultValue);
    c != null && (c = "" + c, c !== n.value && (n.value = c), o.defaultValue == null && n.defaultValue !== c && (n.defaultValue = c)), d != null && (n.defaultValue = "" + d);
  }
  function Wt(n) {
    var o = n.textContent;
    o === n._wrapperState.initialValue && o !== "" && o !== null && (n.value = o);
  }
  function kt(n) {
    switch (n) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Zt(n, o) {
    return n == null || n === "http://www.w3.org/1999/xhtml" ? kt(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
  }
  var sn, Jr = (function(n) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(o, c, d, x) {
      MSApp.execUnsafeLocalFunction(function() {
        return n(o, c, d, x);
      });
    } : n;
  })(function(n, o) {
    if (n.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in n) n.innerHTML = o;
    else {
      for (sn = sn || document.createElement("div"), sn.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>", o = sn.firstChild; n.firstChild; ) n.removeChild(n.firstChild);
      for (; o.firstChild; ) n.appendChild(o.firstChild);
    }
  });
  function yn(n, o) {
    if (o) {
      var c = n.firstChild;
      if (c && c === n.lastChild && c.nodeType === 3) {
        c.nodeValue = o;
        return;
      }
    }
    n.textContent = o;
  }
  var Hn = {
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
  }, Gs = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Hn).forEach(function(n) {
    Gs.forEach(function(o) {
      o = o + n.charAt(0).toUpperCase() + n.substring(1), Hn[o] = Hn[n];
    });
  });
  function Ho(n, o, c) {
    return o == null || typeof o == "boolean" || o === "" ? "" : c || typeof o != "number" || o === 0 || Hn.hasOwnProperty(n) && Hn[n] ? ("" + o).trim() : o + "px";
  }
  function Vo(n, o) {
    n = n.style;
    for (var c in o) if (o.hasOwnProperty(c)) {
      var d = c.indexOf("--") === 0, x = Ho(c, o[c], d);
      c === "float" && (c = "cssFloat"), d ? n.setProperty(c, x) : n[c] = x;
    }
  }
  var Xs = O({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Jt(n, o) {
    if (o) {
      if (Xs[n] && (o.children != null || o.dangerouslySetInnerHTML != null)) throw Error(r(137, n));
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
  var Uo = null;
  function Wo(n) {
    return n = n.target || n.srcElement || window, n.correspondingUseElement && (n = n.correspondingUseElement), n.nodeType === 3 ? n.parentNode : n;
  }
  var eo = null, Vn = null, Bn = null;
  function Ii(n) {
    if (n = pa(n)) {
      if (typeof eo != "function") throw Error(r(280));
      var o = n.stateNode;
      o && (o = Hl(o), eo(n.stateNode, n.type, o));
    }
  }
  function Ti(n) {
    Vn ? Bn ? Bn.push(n) : Bn = [n] : Vn = n;
  }
  function Di() {
    if (Vn) {
      var n = Vn, o = Bn;
      if (Bn = Vn = null, Ii(n), o) for (n = 0; n < o.length; n++) Ii(o[n]);
    }
  }
  function to(n, o) {
    return n(o);
  }
  function zi() {
  }
  var no = !1;
  function ar(n, o, c) {
    if (no) return n(o, c);
    no = !0;
    try {
      return to(n, o, c);
    } finally {
      no = !1, (Vn !== null || Bn !== null) && (zi(), Di());
    }
  }
  function vn(n, o) {
    var c = n.stateNode;
    if (c === null) return null;
    var d = Hl(c);
    if (d === null) return null;
    c = d[o];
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
    if (c && typeof c != "function") throw Error(r(231, o, typeof c));
    return c;
  }
  var ro = !1;
  if (u) try {
    var lr = {};
    Object.defineProperty(lr, "passive", { get: function() {
      ro = !0;
    } }), window.addEventListener("test", lr, lr), window.removeEventListener("test", lr, lr);
  } catch {
    ro = !1;
  }
  function Ai(n, o, c, d, x, S, j, V, X) {
    var de = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(c, de);
    } catch (ge) {
      this.onError(ge);
    }
  }
  var oe = !1, he = null, ve = !1, we = null, je = { onError: function(n) {
    oe = !0, he = n;
  } };
  function Fe(n, o, c, d, x, S, j, V, X) {
    oe = !1, he = null, Ai.apply(je, arguments);
  }
  function lt(n, o, c, d, x, S, j, V, X) {
    if (Fe.apply(this, arguments), oe) {
      if (oe) {
        var de = he;
        oe = !1, he = null;
      } else throw Error(r(198));
      ve || (ve = !0, we = de);
    }
  }
  function Xe(n) {
    var o = n, c = n;
    if (n.alternate) for (; o.return; ) o = o.return;
    else {
      n = o;
      do
        o = n, (o.flags & 4098) !== 0 && (c = o.return), n = o.return;
      while (n);
    }
    return o.tag === 3 ? c : null;
  }
  function Tt(n) {
    if (n.tag === 13) {
      var o = n.memoizedState;
      if (o === null && (n = n.alternate, n !== null && (o = n.memoizedState)), o !== null) return o.dehydrated;
    }
    return null;
  }
  function Et(n) {
    if (Xe(n) !== n) throw Error(r(188));
  }
  function Yt(n) {
    var o = n.alternate;
    if (!o) {
      if (o = Xe(n), o === null) throw Error(r(188));
      return o !== n ? null : n;
    }
    for (var c = n, d = o; ; ) {
      var x = c.return;
      if (x === null) break;
      var S = x.alternate;
      if (S === null) {
        if (d = x.return, d !== null) {
          c = d;
          continue;
        }
        break;
      }
      if (x.child === S.child) {
        for (S = x.child; S; ) {
          if (S === c) return Et(x), n;
          if (S === d) return Et(x), o;
          S = S.sibling;
        }
        throw Error(r(188));
      }
      if (c.return !== d.return) c = x, d = S;
      else {
        for (var j = !1, V = x.child; V; ) {
          if (V === c) {
            j = !0, c = x, d = S;
            break;
          }
          if (V === d) {
            j = !0, d = x, c = S;
            break;
          }
          V = V.sibling;
        }
        if (!j) {
          for (V = S.child; V; ) {
            if (V === c) {
              j = !0, c = S, d = x;
              break;
            }
            if (V === d) {
              j = !0, d = S, c = x;
              break;
            }
            V = V.sibling;
          }
          if (!j) throw Error(r(189));
        }
      }
      if (c.alternate !== d) throw Error(r(190));
    }
    if (c.tag !== 3) throw Error(r(188));
    return c.stateNode.current === c ? n : o;
  }
  function gt(n) {
    return n = Yt(n), n !== null ? Ft(n) : null;
  }
  function Ft(n) {
    if (n.tag === 5 || n.tag === 6) return n;
    for (n = n.child; n !== null; ) {
      var o = Ft(n);
      if (o !== null) return o;
      n = n.sibling;
    }
    return null;
  }
  var Gt = t.unstable_scheduleCallback, en = t.unstable_cancelCallback, Me = t.unstable_shouldYield, Te = t.unstable_requestPaint, Ne = t.unstable_now, tn = t.unstable_getCurrentPriorityLevel, an = t.unstable_ImmediatePriority, yt = t.unstable_UserBlockingPriority, Er = t.unstable_NormalPriority, qs = t.unstable_LowPriority, _l = t.unstable_IdlePriority, Oi = null, xn = null;
  function yd(n) {
    if (xn && typeof xn.onCommitFiberRoot == "function") try {
      xn.onCommitFiberRoot(Oi, n, void 0, (n.current.flags & 128) === 128);
    } catch {
    }
  }
  var wn = Math.clz32 ? Math.clz32 : wd, vd = Math.log, xd = Math.LN2;
  function wd(n) {
    return n >>>= 0, n === 0 ? 32 : 31 - (vd(n) / xd | 0) | 0;
  }
  var $i = 64, Li = 4194304;
  function Yo(n) {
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
    var c = n.pendingLanes;
    if (c === 0) return 0;
    var d = 0, x = n.suspendedLanes, S = n.pingedLanes, j = c & 268435455;
    if (j !== 0) {
      var V = j & ~x;
      V !== 0 ? d = Yo(V) : (S &= j, S !== 0 && (d = Yo(S)));
    } else j = c & ~x, j !== 0 ? d = Yo(j) : S !== 0 && (d = Yo(S));
    if (d === 0) return 0;
    if (o !== 0 && o !== d && (o & x) === 0 && (x = d & -d, S = o & -o, x >= S || x === 16 && (S & 4194240) !== 0)) return o;
    if ((d & 4) !== 0 && (d |= c & 16), o = n.entangledLanes, o !== 0) for (n = n.entanglements, o &= d; 0 < o; ) c = 31 - wn(o), x = 1 << c, d |= n[c], o &= ~x;
    return d;
  }
  function bd(n, o) {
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
  function Sl(n, o) {
    for (var c = n.suspendedLanes, d = n.pingedLanes, x = n.expirationTimes, S = n.pendingLanes; 0 < S; ) {
      var j = 31 - wn(S), V = 1 << j, X = x[j];
      X === -1 ? ((V & c) === 0 || (V & d) !== 0) && (x[j] = bd(V, o)) : X <= o && (n.expiredLanes |= V), S &= ~V;
    }
  }
  function Ks(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function Cl() {
    var n = $i;
    return $i <<= 1, ($i & 4194240) === 0 && ($i = 64), n;
  }
  function Go(n) {
    for (var o = [], c = 0; 31 > c; c++) o.push(n);
    return o;
  }
  function Xo(n, o, c) {
    n.pendingLanes |= o, o !== 536870912 && (n.suspendedLanes = 0, n.pingedLanes = 0), n = n.eventTimes, o = 31 - wn(o), n[o] = c;
  }
  function kd(n, o) {
    var c = n.pendingLanes & ~o;
    n.pendingLanes = o, n.suspendedLanes = 0, n.pingedLanes = 0, n.expiredLanes &= o, n.mutableReadLanes &= o, n.entangledLanes &= o, o = n.entanglements;
    var d = n.eventTimes;
    for (n = n.expirationTimes; 0 < c; ) {
      var x = 31 - wn(c), S = 1 << x;
      o[x] = 0, d[x] = -1, n[x] = -1, c &= ~S;
    }
  }
  function Fi(n, o) {
    var c = n.entangledLanes |= o;
    for (n = n.entanglements; c; ) {
      var d = 31 - wn(c), x = 1 << d;
      x & o | n[d] & o && (n[d] |= o), c &= ~x;
    }
  }
  var Ze = 0;
  function ig(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var sg, _d, ag, lg, cg, Sd = !1, El = [], oo = null, io = null, so = null, Qs = /* @__PURE__ */ new Map(), Zs = /* @__PURE__ */ new Map(), ao = [], RC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ug(n, o) {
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
        Qs.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Zs.delete(o.pointerId);
    }
  }
  function Js(n, o, c, d, x, S) {
    return n === null || n.nativeEvent !== S ? (n = { blockedOn: o, domEventName: c, eventSystemFlags: d, nativeEvent: S, targetContainers: [x] }, o !== null && (o = pa(o), o !== null && _d(o)), n) : (n.eventSystemFlags |= d, o = n.targetContainers, x !== null && o.indexOf(x) === -1 && o.push(x), n);
  }
  function IC(n, o, c, d, x) {
    switch (o) {
      case "focusin":
        return oo = Js(oo, n, o, c, d, x), !0;
      case "dragenter":
        return io = Js(io, n, o, c, d, x), !0;
      case "mouseover":
        return so = Js(so, n, o, c, d, x), !0;
      case "pointerover":
        var S = x.pointerId;
        return Qs.set(S, Js(Qs.get(S) || null, n, o, c, d, x)), !0;
      case "gotpointercapture":
        return S = x.pointerId, Zs.set(S, Js(Zs.get(S) || null, n, o, c, d, x)), !0;
    }
    return !1;
  }
  function dg(n) {
    var o = qo(n.target);
    if (o !== null) {
      var c = Xe(o);
      if (c !== null) {
        if (o = c.tag, o === 13) {
          if (o = Tt(c), o !== null) {
            n.blockedOn = o, cg(n.priority, function() {
              ag(c);
            });
            return;
          }
        } else if (o === 3 && c.stateNode.current.memoizedState.isDehydrated) {
          n.blockedOn = c.tag === 3 ? c.stateNode.containerInfo : null;
          return;
        }
      }
    }
    n.blockedOn = null;
  }
  function Ml(n) {
    if (n.blockedOn !== null) return !1;
    for (var o = n.targetContainers; 0 < o.length; ) {
      var c = Ed(n.domEventName, n.eventSystemFlags, o[0], n.nativeEvent);
      if (c === null) {
        c = n.nativeEvent;
        var d = new c.constructor(c.type, c);
        Uo = d, c.target.dispatchEvent(d), Uo = null;
      } else return o = pa(c), o !== null && _d(o), n.blockedOn = c, !1;
      o.shift();
    }
    return !0;
  }
  function fg(n, o, c) {
    Ml(n) && c.delete(o);
  }
  function TC() {
    Sd = !1, oo !== null && Ml(oo) && (oo = null), io !== null && Ml(io) && (io = null), so !== null && Ml(so) && (so = null), Qs.forEach(fg), Zs.forEach(fg);
  }
  function ea(n, o) {
    n.blockedOn === o && (n.blockedOn = null, Sd || (Sd = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, TC)));
  }
  function ta(n) {
    function o(x) {
      return ea(x, n);
    }
    if (0 < El.length) {
      ea(El[0], n);
      for (var c = 1; c < El.length; c++) {
        var d = El[c];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (oo !== null && ea(oo, n), io !== null && ea(io, n), so !== null && ea(so, n), Qs.forEach(o), Zs.forEach(o), c = 0; c < ao.length; c++) d = ao[c], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < ao.length && (c = ao[0], c.blockedOn === null); ) dg(c), c.blockedOn === null && ao.shift();
  }
  var Hi = N.ReactCurrentBatchConfig, Nl = !0;
  function DC(n, o, c, d) {
    var x = Ze, S = Hi.transition;
    Hi.transition = null;
    try {
      Ze = 1, Cd(n, o, c, d);
    } finally {
      Ze = x, Hi.transition = S;
    }
  }
  function zC(n, o, c, d) {
    var x = Ze, S = Hi.transition;
    Hi.transition = null;
    try {
      Ze = 4, Cd(n, o, c, d);
    } finally {
      Ze = x, Hi.transition = S;
    }
  }
  function Cd(n, o, c, d) {
    if (Nl) {
      var x = Ed(n, o, c, d);
      if (x === null) Bd(n, o, d, Pl, c), ug(n, d);
      else if (IC(x, n, o, c, d)) d.stopPropagation();
      else if (ug(n, d), o & 4 && -1 < RC.indexOf(n)) {
        for (; x !== null; ) {
          var S = pa(x);
          if (S !== null && sg(S), S = Ed(n, o, c, d), S === null && Bd(n, o, d, Pl, c), S === x) break;
          x = S;
        }
        x !== null && d.stopPropagation();
      } else Bd(n, o, d, null, c);
    }
  }
  var Pl = null;
  function Ed(n, o, c, d) {
    if (Pl = null, n = Wo(d), n = qo(n), n !== null) if (o = Xe(n), o === null) n = null;
    else if (c = o.tag, c === 13) {
      if (n = Tt(o), n !== null) return n;
      n = null;
    } else if (c === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return Pl = n, null;
  }
  function pg(n) {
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
        switch (tn()) {
          case an:
            return 1;
          case yt:
            return 4;
          case Er:
          case qs:
            return 16;
          case _l:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var lo = null, Md = null, jl = null;
  function hg() {
    if (jl) return jl;
    var n, o = Md, c = o.length, d, x = "value" in lo ? lo.value : lo.textContent, S = x.length;
    for (n = 0; n < c && o[n] === x[n]; n++) ;
    var j = c - n;
    for (d = 1; d <= j && o[c - d] === x[S - d]; d++) ;
    return jl = x.slice(n, 1 < d ? 1 - d : void 0);
  }
  function Rl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function Il() {
    return !0;
  }
  function mg() {
    return !1;
  }
  function bn(n) {
    function o(c, d, x, S, j) {
      this._reactName = c, this._targetInst = x, this.type = d, this.nativeEvent = S, this.target = j, this.currentTarget = null;
      for (var V in n) n.hasOwnProperty(V) && (c = n[V], this[V] = c ? c(S) : S[V]);
      return this.isDefaultPrevented = (S.defaultPrevented != null ? S.defaultPrevented : S.returnValue === !1) ? Il : mg, this.isPropagationStopped = mg, this;
    }
    return O(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var c = this.nativeEvent;
      c && (c.preventDefault ? c.preventDefault() : typeof c.returnValue != "unknown" && (c.returnValue = !1), this.isDefaultPrevented = Il);
    }, stopPropagation: function() {
      var c = this.nativeEvent;
      c && (c.stopPropagation ? c.stopPropagation() : typeof c.cancelBubble != "unknown" && (c.cancelBubble = !0), this.isPropagationStopped = Il);
    }, persist: function() {
    }, isPersistent: Il }), o;
  }
  var Vi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Nd = bn(Vi), na = O({}, Vi, { view: 0, detail: 0 }), AC = bn(na), Pd, jd, ra, Tl = O({}, na, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Id, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== ra && (ra && n.type === "mousemove" ? (Pd = n.screenX - ra.screenX, jd = n.screenY - ra.screenY) : jd = Pd = 0, ra = n), Pd);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : jd;
  } }), gg = bn(Tl), OC = O({}, Tl, { dataTransfer: 0 }), $C = bn(OC), LC = O({}, na, { relatedTarget: 0 }), Rd = bn(LC), FC = O({}, Vi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), HC = bn(FC), VC = O({}, Vi, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), BC = bn(VC), UC = O({}, Vi, { data: 0 }), yg = bn(UC), WC = {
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
  }, YC = {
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
  }, GC = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function XC(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = GC[n]) ? !!o[n] : !1;
  }
  function Id() {
    return XC;
  }
  var qC = O({}, na, { key: function(n) {
    if (n.key) {
      var o = WC[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = Rl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? YC[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Id, charCode: function(n) {
    return n.type === "keypress" ? Rl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? Rl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), KC = bn(qC), QC = O({}, Tl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), vg = bn(QC), ZC = O({}, na, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Id }), JC = bn(ZC), eE = O({}, Vi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), tE = bn(eE), nE = O({}, Tl, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), rE = bn(nE), oE = [9, 13, 27, 32], Td = u && "CompositionEvent" in window, oa = null;
  u && "documentMode" in document && (oa = document.documentMode);
  var iE = u && "TextEvent" in window && !oa, xg = u && (!Td || oa && 8 < oa && 11 >= oa), wg = " ", bg = !1;
  function kg(n, o) {
    switch (n) {
      case "keyup":
        return oE.indexOf(o.keyCode) !== -1;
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
  function _g(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Bi = !1;
  function sE(n, o) {
    switch (n) {
      case "compositionend":
        return _g(o);
      case "keypress":
        return o.which !== 32 ? null : (bg = !0, wg);
      case "textInput":
        return n = o.data, n === wg && bg ? null : n;
      default:
        return null;
    }
  }
  function aE(n, o) {
    if (Bi) return n === "compositionend" || !Td && kg(n, o) ? (n = hg(), jl = Md = lo = null, Bi = !1, n) : null;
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
        return xg && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var lE = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Sg(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!lE[n.type] : o === "textarea";
  }
  function Cg(n, o, c, d) {
    Ti(d), o = $l(o, "onChange"), 0 < o.length && (c = new Nd("onChange", "change", null, c, d), n.push({ event: c, listeners: o }));
  }
  var ia = null, sa = null;
  function cE(n) {
    Bg(n, 0);
  }
  function Dl(n) {
    var o = Xi(n);
    if (le(o)) return n;
  }
  function uE(n, o) {
    if (n === "change") return o;
  }
  var Eg = !1;
  if (u) {
    var Dd;
    if (u) {
      var zd = "oninput" in document;
      if (!zd) {
        var Mg = document.createElement("div");
        Mg.setAttribute("oninput", "return;"), zd = typeof Mg.oninput == "function";
      }
      Dd = zd;
    } else Dd = !1;
    Eg = Dd && (!document.documentMode || 9 < document.documentMode);
  }
  function Ng() {
    ia && (ia.detachEvent("onpropertychange", Pg), sa = ia = null);
  }
  function Pg(n) {
    if (n.propertyName === "value" && Dl(sa)) {
      var o = [];
      Cg(o, sa, n, Wo(n)), ar(cE, o);
    }
  }
  function dE(n, o, c) {
    n === "focusin" ? (Ng(), ia = o, sa = c, ia.attachEvent("onpropertychange", Pg)) : n === "focusout" && Ng();
  }
  function fE(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return Dl(sa);
  }
  function pE(n, o) {
    if (n === "click") return Dl(o);
  }
  function hE(n, o) {
    if (n === "input" || n === "change") return Dl(o);
  }
  function mE(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var Un = typeof Object.is == "function" ? Object.is : mE;
  function aa(n, o) {
    if (Un(n, o)) return !0;
    if (typeof n != "object" || n === null || typeof o != "object" || o === null) return !1;
    var c = Object.keys(n), d = Object.keys(o);
    if (c.length !== d.length) return !1;
    for (d = 0; d < c.length; d++) {
      var x = c[d];
      if (!p.call(o, x) || !Un(n[x], o[x])) return !1;
    }
    return !0;
  }
  function jg(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function Rg(n, o) {
    var c = jg(n);
    n = 0;
    for (var d; c; ) {
      if (c.nodeType === 3) {
        if (d = n + c.textContent.length, n <= o && d >= o) return { node: c, offset: o - n };
        n = d;
      }
      e: {
        for (; c; ) {
          if (c.nextSibling) {
            c = c.nextSibling;
            break e;
          }
          c = c.parentNode;
        }
        c = void 0;
      }
      c = jg(c);
    }
  }
  function Ig(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? Ig(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function Tg() {
    for (var n = window, o = fe(); o instanceof n.HTMLIFrameElement; ) {
      try {
        var c = typeof o.contentWindow.location.href == "string";
      } catch {
        c = !1;
      }
      if (c) n = o.contentWindow;
      else break;
      o = fe(n.document);
    }
    return o;
  }
  function Ad(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o && (o === "input" && (n.type === "text" || n.type === "search" || n.type === "tel" || n.type === "url" || n.type === "password") || o === "textarea" || n.contentEditable === "true");
  }
  function gE(n) {
    var o = Tg(), c = n.focusedElem, d = n.selectionRange;
    if (o !== c && c && c.ownerDocument && Ig(c.ownerDocument.documentElement, c)) {
      if (d !== null && Ad(c)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in c) c.selectionStart = o, c.selectionEnd = Math.min(n, c.value.length);
        else if (n = (o = c.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var x = c.textContent.length, S = Math.min(d.start, x);
          d = d.end === void 0 ? S : Math.min(d.end, x), !n.extend && S > d && (x = d, d = S, S = x), x = Rg(c, S);
          var j = Rg(
            c,
            d
          );
          x && j && (n.rangeCount !== 1 || n.anchorNode !== x.node || n.anchorOffset !== x.offset || n.focusNode !== j.node || n.focusOffset !== j.offset) && (o = o.createRange(), o.setStart(x.node, x.offset), n.removeAllRanges(), S > d ? (n.addRange(o), n.extend(j.node, j.offset)) : (o.setEnd(j.node, j.offset), n.addRange(o)));
        }
      }
      for (o = [], n = c; n = n.parentNode; ) n.nodeType === 1 && o.push({ element: n, left: n.scrollLeft, top: n.scrollTop });
      for (typeof c.focus == "function" && c.focus(), c = 0; c < o.length; c++) n = o[c], n.element.scrollLeft = n.left, n.element.scrollTop = n.top;
    }
  }
  var yE = u && "documentMode" in document && 11 >= document.documentMode, Ui = null, Od = null, la = null, $d = !1;
  function Dg(n, o, c) {
    var d = c.window === c ? c.document : c.nodeType === 9 ? c : c.ownerDocument;
    $d || Ui == null || Ui !== fe(d) || (d = Ui, "selectionStart" in d && Ad(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), la && aa(la, d) || (la = d, d = $l(Od, "onSelect"), 0 < d.length && (o = new Nd("onSelect", "select", null, o, c), n.push({ event: o, listeners: d }), o.target = Ui)));
  }
  function zl(n, o) {
    var c = {};
    return c[n.toLowerCase()] = o.toLowerCase(), c["Webkit" + n] = "webkit" + o, c["Moz" + n] = "moz" + o, c;
  }
  var Wi = { animationend: zl("Animation", "AnimationEnd"), animationiteration: zl("Animation", "AnimationIteration"), animationstart: zl("Animation", "AnimationStart"), transitionend: zl("Transition", "TransitionEnd") }, Ld = {}, zg = {};
  u && (zg = document.createElement("div").style, "AnimationEvent" in window || (delete Wi.animationend.animation, delete Wi.animationiteration.animation, delete Wi.animationstart.animation), "TransitionEvent" in window || delete Wi.transitionend.transition);
  function Al(n) {
    if (Ld[n]) return Ld[n];
    if (!Wi[n]) return n;
    var o = Wi[n], c;
    for (c in o) if (o.hasOwnProperty(c) && c in zg) return Ld[n] = o[c];
    return n;
  }
  var Ag = Al("animationend"), Og = Al("animationiteration"), $g = Al("animationstart"), Lg = Al("transitionend"), Fg = /* @__PURE__ */ new Map(), Hg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function co(n, o) {
    Fg.set(n, o), a(o, [n]);
  }
  for (var Fd = 0; Fd < Hg.length; Fd++) {
    var Hd = Hg[Fd], vE = Hd.toLowerCase(), xE = Hd[0].toUpperCase() + Hd.slice(1);
    co(vE, "on" + xE);
  }
  co(Ag, "onAnimationEnd"), co(Og, "onAnimationIteration"), co($g, "onAnimationStart"), co("dblclick", "onDoubleClick"), co("focusin", "onFocus"), co("focusout", "onBlur"), co(Lg, "onTransitionEnd"), l("onMouseEnter", ["mouseout", "mouseover"]), l("onMouseLeave", ["mouseout", "mouseover"]), l("onPointerEnter", ["pointerout", "pointerover"]), l("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ca = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), wE = new Set("cancel close invalid load scroll toggle".split(" ").concat(ca));
  function Vg(n, o, c) {
    var d = n.type || "unknown-event";
    n.currentTarget = c, lt(d, o, void 0, n), n.currentTarget = null;
  }
  function Bg(n, o) {
    o = (o & 4) !== 0;
    for (var c = 0; c < n.length; c++) {
      var d = n[c], x = d.event;
      d = d.listeners;
      e: {
        var S = void 0;
        if (o) for (var j = d.length - 1; 0 <= j; j--) {
          var V = d[j], X = V.instance, de = V.currentTarget;
          if (V = V.listener, X !== S && x.isPropagationStopped()) break e;
          Vg(x, V, de), S = X;
        }
        else for (j = 0; j < d.length; j++) {
          if (V = d[j], X = V.instance, de = V.currentTarget, V = V.listener, X !== S && x.isPropagationStopped()) break e;
          Vg(x, V, de), S = X;
        }
      }
    }
    if (ve) throw n = we, ve = !1, we = null, n;
  }
  function it(n, o) {
    var c = o[qd];
    c === void 0 && (c = o[qd] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    c.has(d) || (Ug(o, n, 2, !1), c.add(d));
  }
  function Vd(n, o, c) {
    var d = 0;
    o && (d |= 4), Ug(c, n, d, o);
  }
  var Ol = "_reactListening" + Math.random().toString(36).slice(2);
  function ua(n) {
    if (!n[Ol]) {
      n[Ol] = !0, i.forEach(function(c) {
        c !== "selectionchange" && (wE.has(c) || Vd(c, !1, n), Vd(c, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[Ol] || (o[Ol] = !0, Vd("selectionchange", !1, o));
    }
  }
  function Ug(n, o, c, d) {
    switch (pg(o)) {
      case 1:
        var x = DC;
        break;
      case 4:
        x = zC;
        break;
      default:
        x = Cd;
    }
    c = x.bind(null, o, c, n), x = void 0, !ro || o !== "touchstart" && o !== "touchmove" && o !== "wheel" || (x = !0), d ? x !== void 0 ? n.addEventListener(o, c, { capture: !0, passive: x }) : n.addEventListener(o, c, !0) : x !== void 0 ? n.addEventListener(o, c, { passive: x }) : n.addEventListener(o, c, !1);
  }
  function Bd(n, o, c, d, x) {
    var S = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null) e: for (; ; ) {
      if (d === null) return;
      var j = d.tag;
      if (j === 3 || j === 4) {
        var V = d.stateNode.containerInfo;
        if (V === x || V.nodeType === 8 && V.parentNode === x) break;
        if (j === 4) for (j = d.return; j !== null; ) {
          var X = j.tag;
          if ((X === 3 || X === 4) && (X = j.stateNode.containerInfo, X === x || X.nodeType === 8 && X.parentNode === x)) return;
          j = j.return;
        }
        for (; V !== null; ) {
          if (j = qo(V), j === null) return;
          if (X = j.tag, X === 5 || X === 6) {
            d = S = j;
            continue e;
          }
          V = V.parentNode;
        }
      }
      d = d.return;
    }
    ar(function() {
      var de = S, ge = Wo(c), xe = [];
      e: {
        var me = Fg.get(n);
        if (me !== void 0) {
          var ke = Nd, Ee = n;
          switch (n) {
            case "keypress":
              if (Rl(c) === 0) break e;
            case "keydown":
            case "keyup":
              ke = KC;
              break;
            case "focusin":
              Ee = "focus", ke = Rd;
              break;
            case "focusout":
              Ee = "blur", ke = Rd;
              break;
            case "beforeblur":
            case "afterblur":
              ke = Rd;
              break;
            case "click":
              if (c.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ke = gg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ke = $C;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ke = JC;
              break;
            case Ag:
            case Og:
            case $g:
              ke = HC;
              break;
            case Lg:
              ke = tE;
              break;
            case "scroll":
              ke = AC;
              break;
            case "wheel":
              ke = rE;
              break;
            case "copy":
            case "cut":
            case "paste":
              ke = BC;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ke = vg;
          }
          var Pe = (o & 4) !== 0, vt = !Pe && n === "scroll", re = Pe ? me !== null ? me + "Capture" : null : me;
          Pe = [];
          for (var te = de, se; te !== null; ) {
            se = te;
            var be = se.stateNode;
            if (se.tag === 5 && be !== null && (se = be, re !== null && (be = vn(te, re), be != null && Pe.push(da(te, be, se)))), vt) break;
            te = te.return;
          }
          0 < Pe.length && (me = new ke(me, Ee, null, c, ge), xe.push({ event: me, listeners: Pe }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (me = n === "mouseover" || n === "pointerover", ke = n === "mouseout" || n === "pointerout", me && c !== Uo && (Ee = c.relatedTarget || c.fromElement) && (qo(Ee) || Ee[Nr])) break e;
          if ((ke || me) && (me = ge.window === ge ? ge : (me = ge.ownerDocument) ? me.defaultView || me.parentWindow : window, ke ? (Ee = c.relatedTarget || c.toElement, ke = de, Ee = Ee ? qo(Ee) : null, Ee !== null && (vt = Xe(Ee), Ee !== vt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (ke = null, Ee = de), ke !== Ee)) {
            if (Pe = gg, be = "onMouseLeave", re = "onMouseEnter", te = "mouse", (n === "pointerout" || n === "pointerover") && (Pe = vg, be = "onPointerLeave", re = "onPointerEnter", te = "pointer"), vt = ke == null ? me : Xi(ke), se = Ee == null ? me : Xi(Ee), me = new Pe(be, te + "leave", ke, c, ge), me.target = vt, me.relatedTarget = se, be = null, qo(ge) === de && (Pe = new Pe(re, te + "enter", Ee, c, ge), Pe.target = se, Pe.relatedTarget = vt, be = Pe), vt = be, ke && Ee) t: {
              for (Pe = ke, re = Ee, te = 0, se = Pe; se; se = Yi(se)) te++;
              for (se = 0, be = re; be; be = Yi(be)) se++;
              for (; 0 < te - se; ) Pe = Yi(Pe), te--;
              for (; 0 < se - te; ) re = Yi(re), se--;
              for (; te--; ) {
                if (Pe === re || re !== null && Pe === re.alternate) break t;
                Pe = Yi(Pe), re = Yi(re);
              }
              Pe = null;
            }
            else Pe = null;
            ke !== null && Wg(xe, me, ke, Pe, !1), Ee !== null && vt !== null && Wg(xe, vt, Ee, Pe, !0);
          }
        }
        e: {
          if (me = de ? Xi(de) : window, ke = me.nodeName && me.nodeName.toLowerCase(), ke === "select" || ke === "input" && me.type === "file") var Re = uE;
          else if (Sg(me)) if (Eg) Re = hE;
          else {
            Re = fE;
            var Oe = dE;
          }
          else (ke = me.nodeName) && ke.toLowerCase() === "input" && (me.type === "checkbox" || me.type === "radio") && (Re = pE);
          if (Re && (Re = Re(n, de))) {
            Cg(xe, Re, c, ge);
            break e;
          }
          Oe && Oe(n, me, de), n === "focusout" && (Oe = me._wrapperState) && Oe.controlled && me.type === "number" && Qe(me, "number", me.value);
        }
        switch (Oe = de ? Xi(de) : window, n) {
          case "focusin":
            (Sg(Oe) || Oe.contentEditable === "true") && (Ui = Oe, Od = de, la = null);
            break;
          case "focusout":
            la = Od = Ui = null;
            break;
          case "mousedown":
            $d = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            $d = !1, Dg(xe, c, ge);
            break;
          case "selectionchange":
            if (yE) break;
          case "keydown":
          case "keyup":
            Dg(xe, c, ge);
        }
        var $e;
        if (Td) e: {
          switch (n) {
            case "compositionstart":
              var Le = "onCompositionStart";
              break e;
            case "compositionend":
              Le = "onCompositionEnd";
              break e;
            case "compositionupdate":
              Le = "onCompositionUpdate";
              break e;
          }
          Le = void 0;
        }
        else Bi ? kg(n, c) && (Le = "onCompositionEnd") : n === "keydown" && c.keyCode === 229 && (Le = "onCompositionStart");
        Le && (xg && c.locale !== "ko" && (Bi || Le !== "onCompositionStart" ? Le === "onCompositionEnd" && Bi && ($e = hg()) : (lo = ge, Md = "value" in lo ? lo.value : lo.textContent, Bi = !0)), Oe = $l(de, Le), 0 < Oe.length && (Le = new yg(Le, n, null, c, ge), xe.push({ event: Le, listeners: Oe }), $e ? Le.data = $e : ($e = _g(c), $e !== null && (Le.data = $e)))), ($e = iE ? sE(n, c) : aE(n, c)) && (de = $l(de, "onBeforeInput"), 0 < de.length && (ge = new yg("onBeforeInput", "beforeinput", null, c, ge), xe.push({ event: ge, listeners: de }), ge.data = $e));
      }
      Bg(xe, o);
    });
  }
  function da(n, o, c) {
    return { instance: n, listener: o, currentTarget: c };
  }
  function $l(n, o) {
    for (var c = o + "Capture", d = []; n !== null; ) {
      var x = n, S = x.stateNode;
      x.tag === 5 && S !== null && (x = S, S = vn(n, c), S != null && d.unshift(da(n, S, x)), S = vn(n, o), S != null && d.push(da(n, S, x))), n = n.return;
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
  function Wg(n, o, c, d, x) {
    for (var S = o._reactName, j = []; c !== null && c !== d; ) {
      var V = c, X = V.alternate, de = V.stateNode;
      if (X !== null && X === d) break;
      V.tag === 5 && de !== null && (V = de, x ? (X = vn(c, S), X != null && j.unshift(da(c, X, V))) : x || (X = vn(c, S), X != null && j.push(da(c, X, V)))), c = c.return;
    }
    j.length !== 0 && n.push({ event: o, listeners: j });
  }
  var bE = /\r\n?/g, kE = /\u0000|\uFFFD/g;
  function Yg(n) {
    return (typeof n == "string" ? n : "" + n).replace(bE, `
`).replace(kE, "");
  }
  function Ll(n, o, c) {
    if (o = Yg(o), Yg(n) !== o && c) throw Error(r(425));
  }
  function Fl() {
  }
  var Ud = null, Wd = null;
  function Yd(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Gd = typeof setTimeout == "function" ? setTimeout : void 0, _E = typeof clearTimeout == "function" ? clearTimeout : void 0, Gg = typeof Promise == "function" ? Promise : void 0, SE = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gg < "u" ? function(n) {
    return Gg.resolve(null).then(n).catch(CE);
  } : Gd;
  function CE(n) {
    setTimeout(function() {
      throw n;
    });
  }
  function Xd(n, o) {
    var c = o, d = 0;
    do {
      var x = c.nextSibling;
      if (n.removeChild(c), x && x.nodeType === 8) if (c = x.data, c === "/$") {
        if (d === 0) {
          n.removeChild(x), ta(o);
          return;
        }
        d--;
      } else c !== "$" && c !== "$?" && c !== "$!" || d++;
      c = x;
    } while (c);
    ta(o);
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
  function Xg(n) {
    n = n.previousSibling;
    for (var o = 0; n; ) {
      if (n.nodeType === 8) {
        var c = n.data;
        if (c === "$" || c === "$!" || c === "$?") {
          if (o === 0) return n;
          o--;
        } else c === "/$" && o++;
      }
      n = n.previousSibling;
    }
    return null;
  }
  var Gi = Math.random().toString(36).slice(2), cr = "__reactFiber$" + Gi, fa = "__reactProps$" + Gi, Nr = "__reactContainer$" + Gi, qd = "__reactEvents$" + Gi, EE = "__reactListeners$" + Gi, ME = "__reactHandles$" + Gi;
  function qo(n) {
    var o = n[cr];
    if (o) return o;
    for (var c = n.parentNode; c; ) {
      if (o = c[Nr] || c[cr]) {
        if (c = o.alternate, o.child !== null || c !== null && c.child !== null) for (n = Xg(n); n !== null; ) {
          if (c = n[cr]) return c;
          n = Xg(n);
        }
        return o;
      }
      n = c, c = n.parentNode;
    }
    return null;
  }
  function pa(n) {
    return n = n[cr] || n[Nr], !n || n.tag !== 5 && n.tag !== 6 && n.tag !== 13 && n.tag !== 3 ? null : n;
  }
  function Xi(n) {
    if (n.tag === 5 || n.tag === 6) return n.stateNode;
    throw Error(r(33));
  }
  function Hl(n) {
    return n[fa] || null;
  }
  var Kd = [], qi = -1;
  function fo(n) {
    return { current: n };
  }
  function st(n) {
    0 > qi || (n.current = Kd[qi], Kd[qi] = null, qi--);
  }
  function nt(n, o) {
    qi++, Kd[qi] = n.current, n.current = o;
  }
  var po = {}, Xt = fo(po), ln = fo(!1), Ko = po;
  function Ki(n, o) {
    var c = n.type.contextTypes;
    if (!c) return po;
    var d = n.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o) return d.__reactInternalMemoizedMaskedChildContext;
    var x = {}, S;
    for (S in c) x[S] = o[S];
    return d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = o, n.__reactInternalMemoizedMaskedChildContext = x), x;
  }
  function cn(n) {
    return n = n.childContextTypes, n != null;
  }
  function Vl() {
    st(ln), st(Xt);
  }
  function qg(n, o, c) {
    if (Xt.current !== po) throw Error(r(168));
    nt(Xt, o), nt(ln, c);
  }
  function Kg(n, o, c) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return c;
    d = d.getChildContext();
    for (var x in d) if (!(x in o)) throw Error(r(108, ae(n) || "Unknown", x));
    return O({}, c, d);
  }
  function Bl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || po, Ko = Xt.current, nt(Xt, n), nt(ln, ln.current), !0;
  }
  function Qg(n, o, c) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    c ? (n = Kg(n, o, Ko), d.__reactInternalMemoizedMergedChildContext = n, st(ln), st(Xt), nt(Xt, n)) : st(ln), nt(ln, c);
  }
  var Pr = null, Ul = !1, Qd = !1;
  function Zg(n) {
    Pr === null ? Pr = [n] : Pr.push(n);
  }
  function NE(n) {
    Ul = !0, Zg(n);
  }
  function ho() {
    if (!Qd && Pr !== null) {
      Qd = !0;
      var n = 0, o = Ze;
      try {
        var c = Pr;
        for (Ze = 1; n < c.length; n++) {
          var d = c[n];
          do
            d = d(!0);
          while (d !== null);
        }
        Pr = null, Ul = !1;
      } catch (x) {
        throw Pr !== null && (Pr = Pr.slice(n + 1)), Gt(an, ho), x;
      } finally {
        Ze = o, Qd = !1;
      }
    }
    return null;
  }
  var Qi = [], Zi = 0, Wl = null, Yl = 0, Rn = [], In = 0, Qo = null, jr = 1, Rr = "";
  function Zo(n, o) {
    Qi[Zi++] = Yl, Qi[Zi++] = Wl, Wl = n, Yl = o;
  }
  function Jg(n, o, c) {
    Rn[In++] = jr, Rn[In++] = Rr, Rn[In++] = Qo, Qo = n;
    var d = jr;
    n = Rr;
    var x = 32 - wn(d) - 1;
    d &= ~(1 << x), c += 1;
    var S = 32 - wn(o) + x;
    if (30 < S) {
      var j = x - x % 5;
      S = (d & (1 << j) - 1).toString(32), d >>= j, x -= j, jr = 1 << 32 - wn(o) + x | c << x | d, Rr = S + n;
    } else jr = 1 << S | c << x | d, Rr = n;
  }
  function Zd(n) {
    n.return !== null && (Zo(n, 1), Jg(n, 1, 0));
  }
  function Jd(n) {
    for (; n === Wl; ) Wl = Qi[--Zi], Qi[Zi] = null, Yl = Qi[--Zi], Qi[Zi] = null;
    for (; n === Qo; ) Qo = Rn[--In], Rn[In] = null, Rr = Rn[--In], Rn[In] = null, jr = Rn[--In], Rn[In] = null;
  }
  var kn = null, _n = null, ct = !1, Wn = null;
  function e0(n, o) {
    var c = An(5, null, null, 0);
    c.elementType = "DELETED", c.stateNode = o, c.return = n, o = n.deletions, o === null ? (n.deletions = [c], n.flags |= 16) : o.push(c);
  }
  function t0(n, o) {
    switch (n.tag) {
      case 5:
        var c = n.type;
        return o = o.nodeType !== 1 || c.toLowerCase() !== o.nodeName.toLowerCase() ? null : o, o !== null ? (n.stateNode = o, kn = n, _n = uo(o.firstChild), !0) : !1;
      case 6:
        return o = n.pendingProps === "" || o.nodeType !== 3 ? null : o, o !== null ? (n.stateNode = o, kn = n, _n = null, !0) : !1;
      case 13:
        return o = o.nodeType !== 8 ? null : o, o !== null ? (c = Qo !== null ? { id: jr, overflow: Rr } : null, n.memoizedState = { dehydrated: o, treeContext: c, retryLane: 1073741824 }, c = An(18, null, null, 0), c.stateNode = o, c.return = n, n.child = c, kn = n, _n = null, !0) : !1;
      default:
        return !1;
    }
  }
  function ef(n) {
    return (n.mode & 1) !== 0 && (n.flags & 128) === 0;
  }
  function tf(n) {
    if (ct) {
      var o = _n;
      if (o) {
        var c = o;
        if (!t0(n, o)) {
          if (ef(n)) throw Error(r(418));
          o = uo(c.nextSibling);
          var d = kn;
          o && t0(n, o) ? e0(d, c) : (n.flags = n.flags & -4097 | 2, ct = !1, kn = n);
        }
      } else {
        if (ef(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, ct = !1, kn = n;
      }
    }
  }
  function n0(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    kn = n;
  }
  function Gl(n) {
    if (n !== kn) return !1;
    if (!ct) return n0(n), ct = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !Yd(n.type, n.memoizedProps)), o && (o = _n)) {
      if (ef(n)) throw r0(), Error(r(418));
      for (; o; ) e0(n, o), o = uo(o.nextSibling);
    }
    if (n0(n), n.tag === 13) {
      if (n = n.memoizedState, n = n !== null ? n.dehydrated : null, !n) throw Error(r(317));
      e: {
        for (n = n.nextSibling, o = 0; n; ) {
          if (n.nodeType === 8) {
            var c = n.data;
            if (c === "/$") {
              if (o === 0) {
                _n = uo(n.nextSibling);
                break e;
              }
              o--;
            } else c !== "$" && c !== "$!" && c !== "$?" || o++;
          }
          n = n.nextSibling;
        }
        _n = null;
      }
    } else _n = kn ? uo(n.stateNode.nextSibling) : null;
    return !0;
  }
  function r0() {
    for (var n = _n; n; ) n = uo(n.nextSibling);
  }
  function Ji() {
    _n = kn = null, ct = !1;
  }
  function nf(n) {
    Wn === null ? Wn = [n] : Wn.push(n);
  }
  var PE = N.ReactCurrentBatchConfig;
  function ha(n, o, c) {
    if (n = c.ref, n !== null && typeof n != "function" && typeof n != "object") {
      if (c._owner) {
        if (c = c._owner, c) {
          if (c.tag !== 1) throw Error(r(309));
          var d = c.stateNode;
        }
        if (!d) throw Error(r(147, n));
        var x = d, S = "" + n;
        return o !== null && o.ref !== null && typeof o.ref == "function" && o.ref._stringRef === S ? o.ref : (o = function(j) {
          var V = x.refs;
          j === null ? delete V[S] : V[S] = j;
        }, o._stringRef = S, o);
      }
      if (typeof n != "string") throw Error(r(284));
      if (!c._owner) throw Error(r(290, n));
    }
    return n;
  }
  function Xl(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function o0(n) {
    var o = n._init;
    return o(n._payload);
  }
  function i0(n) {
    function o(re, te) {
      if (n) {
        var se = re.deletions;
        se === null ? (re.deletions = [te], re.flags |= 16) : se.push(te);
      }
    }
    function c(re, te) {
      if (!n) return null;
      for (; te !== null; ) o(re, te), te = te.sibling;
      return null;
    }
    function d(re, te) {
      for (re = /* @__PURE__ */ new Map(); te !== null; ) te.key !== null ? re.set(te.key, te) : re.set(te.index, te), te = te.sibling;
      return re;
    }
    function x(re, te) {
      return re = ko(re, te), re.index = 0, re.sibling = null, re;
    }
    function S(re, te, se) {
      return re.index = se, n ? (se = re.alternate, se !== null ? (se = se.index, se < te ? (re.flags |= 2, te) : se) : (re.flags |= 2, te)) : (re.flags |= 1048576, te);
    }
    function j(re) {
      return n && re.alternate === null && (re.flags |= 2), re;
    }
    function V(re, te, se, be) {
      return te === null || te.tag !== 6 ? (te = Xf(se, re.mode, be), te.return = re, te) : (te = x(te, se), te.return = re, te);
    }
    function X(re, te, se, be) {
      var Re = se.type;
      return Re === A ? ge(re, te, se.props.children, be, se.key) : te !== null && (te.elementType === Re || typeof Re == "object" && Re !== null && Re.$$typeof === F && o0(Re) === te.type) ? (be = x(te, se.props), be.ref = ha(re, te, se), be.return = re, be) : (be = vc(se.type, se.key, se.props, null, re.mode, be), be.ref = ha(re, te, se), be.return = re, be);
    }
    function de(re, te, se, be) {
      return te === null || te.tag !== 4 || te.stateNode.containerInfo !== se.containerInfo || te.stateNode.implementation !== se.implementation ? (te = qf(se, re.mode, be), te.return = re, te) : (te = x(te, se.children || []), te.return = re, te);
    }
    function ge(re, te, se, be, Re) {
      return te === null || te.tag !== 7 ? (te = si(se, re.mode, be, Re), te.return = re, te) : (te = x(te, se), te.return = re, te);
    }
    function xe(re, te, se) {
      if (typeof te == "string" && te !== "" || typeof te == "number") return te = Xf("" + te, re.mode, se), te.return = re, te;
      if (typeof te == "object" && te !== null) {
        switch (te.$$typeof) {
          case T:
            return se = vc(te.type, te.key, te.props, null, re.mode, se), se.ref = ha(re, null, te), se.return = re, se;
          case P:
            return te = qf(te, re.mode, se), te.return = re, te;
          case F:
            var be = te._init;
            return xe(re, be(te._payload), se);
        }
        if (ot(te) || D(te)) return te = si(te, re.mode, se, null), te.return = re, te;
        Xl(re, te);
      }
      return null;
    }
    function me(re, te, se, be) {
      var Re = te !== null ? te.key : null;
      if (typeof se == "string" && se !== "" || typeof se == "number") return Re !== null ? null : V(re, te, "" + se, be);
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case T:
            return se.key === Re ? X(re, te, se, be) : null;
          case P:
            return se.key === Re ? de(re, te, se, be) : null;
          case F:
            return Re = se._init, me(
              re,
              te,
              Re(se._payload),
              be
            );
        }
        if (ot(se) || D(se)) return Re !== null ? null : ge(re, te, se, be, null);
        Xl(re, se);
      }
      return null;
    }
    function ke(re, te, se, be, Re) {
      if (typeof be == "string" && be !== "" || typeof be == "number") return re = re.get(se) || null, V(te, re, "" + be, Re);
      if (typeof be == "object" && be !== null) {
        switch (be.$$typeof) {
          case T:
            return re = re.get(be.key === null ? se : be.key) || null, X(te, re, be, Re);
          case P:
            return re = re.get(be.key === null ? se : be.key) || null, de(te, re, be, Re);
          case F:
            var Oe = be._init;
            return ke(re, te, se, Oe(be._payload), Re);
        }
        if (ot(be) || D(be)) return re = re.get(se) || null, ge(te, re, be, Re, null);
        Xl(te, be);
      }
      return null;
    }
    function Ee(re, te, se, be) {
      for (var Re = null, Oe = null, $e = te, Le = te = 0, At = null; $e !== null && Le < se.length; Le++) {
        $e.index > Le ? (At = $e, $e = null) : At = $e.sibling;
        var Ke = me(re, $e, se[Le], be);
        if (Ke === null) {
          $e === null && ($e = At);
          break;
        }
        n && $e && Ke.alternate === null && o(re, $e), te = S(Ke, te, Le), Oe === null ? Re = Ke : Oe.sibling = Ke, Oe = Ke, $e = At;
      }
      if (Le === se.length) return c(re, $e), ct && Zo(re, Le), Re;
      if ($e === null) {
        for (; Le < se.length; Le++) $e = xe(re, se[Le], be), $e !== null && (te = S($e, te, Le), Oe === null ? Re = $e : Oe.sibling = $e, Oe = $e);
        return ct && Zo(re, Le), Re;
      }
      for ($e = d(re, $e); Le < se.length; Le++) At = ke($e, re, Le, se[Le], be), At !== null && (n && At.alternate !== null && $e.delete(At.key === null ? Le : At.key), te = S(At, te, Le), Oe === null ? Re = At : Oe.sibling = At, Oe = At);
      return n && $e.forEach(function(_o) {
        return o(re, _o);
      }), ct && Zo(re, Le), Re;
    }
    function Pe(re, te, se, be) {
      var Re = D(se);
      if (typeof Re != "function") throw Error(r(150));
      if (se = Re.call(se), se == null) throw Error(r(151));
      for (var Oe = Re = null, $e = te, Le = te = 0, At = null, Ke = se.next(); $e !== null && !Ke.done; Le++, Ke = se.next()) {
        $e.index > Le ? (At = $e, $e = null) : At = $e.sibling;
        var _o = me(re, $e, Ke.value, be);
        if (_o === null) {
          $e === null && ($e = At);
          break;
        }
        n && $e && _o.alternate === null && o(re, $e), te = S(_o, te, Le), Oe === null ? Re = _o : Oe.sibling = _o, Oe = _o, $e = At;
      }
      if (Ke.done) return c(
        re,
        $e
      ), ct && Zo(re, Le), Re;
      if ($e === null) {
        for (; !Ke.done; Le++, Ke = se.next()) Ke = xe(re, Ke.value, be), Ke !== null && (te = S(Ke, te, Le), Oe === null ? Re = Ke : Oe.sibling = Ke, Oe = Ke);
        return ct && Zo(re, Le), Re;
      }
      for ($e = d(re, $e); !Ke.done; Le++, Ke = se.next()) Ke = ke($e, re, Le, Ke.value, be), Ke !== null && (n && Ke.alternate !== null && $e.delete(Ke.key === null ? Le : Ke.key), te = S(Ke, te, Le), Oe === null ? Re = Ke : Oe.sibling = Ke, Oe = Ke);
      return n && $e.forEach(function(lM) {
        return o(re, lM);
      }), ct && Zo(re, Le), Re;
    }
    function vt(re, te, se, be) {
      if (typeof se == "object" && se !== null && se.type === A && se.key === null && (se = se.props.children), typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case T:
            e: {
              for (var Re = se.key, Oe = te; Oe !== null; ) {
                if (Oe.key === Re) {
                  if (Re = se.type, Re === A) {
                    if (Oe.tag === 7) {
                      c(re, Oe.sibling), te = x(Oe, se.props.children), te.return = re, re = te;
                      break e;
                    }
                  } else if (Oe.elementType === Re || typeof Re == "object" && Re !== null && Re.$$typeof === F && o0(Re) === Oe.type) {
                    c(re, Oe.sibling), te = x(Oe, se.props), te.ref = ha(re, Oe, se), te.return = re, re = te;
                    break e;
                  }
                  c(re, Oe);
                  break;
                } else o(re, Oe);
                Oe = Oe.sibling;
              }
              se.type === A ? (te = si(se.props.children, re.mode, be, se.key), te.return = re, re = te) : (be = vc(se.type, se.key, se.props, null, re.mode, be), be.ref = ha(re, te, se), be.return = re, re = be);
            }
            return j(re);
          case P:
            e: {
              for (Oe = se.key; te !== null; ) {
                if (te.key === Oe) if (te.tag === 4 && te.stateNode.containerInfo === se.containerInfo && te.stateNode.implementation === se.implementation) {
                  c(re, te.sibling), te = x(te, se.children || []), te.return = re, re = te;
                  break e;
                } else {
                  c(re, te);
                  break;
                }
                else o(re, te);
                te = te.sibling;
              }
              te = qf(se, re.mode, be), te.return = re, re = te;
            }
            return j(re);
          case F:
            return Oe = se._init, vt(re, te, Oe(se._payload), be);
        }
        if (ot(se)) return Ee(re, te, se, be);
        if (D(se)) return Pe(re, te, se, be);
        Xl(re, se);
      }
      return typeof se == "string" && se !== "" || typeof se == "number" ? (se = "" + se, te !== null && te.tag === 6 ? (c(re, te.sibling), te = x(te, se), te.return = re, re = te) : (c(re, te), te = Xf(se, re.mode, be), te.return = re, re = te), j(re)) : c(re, te);
    }
    return vt;
  }
  var es = i0(!0), s0 = i0(!1), ql = fo(null), Kl = null, ts = null, rf = null;
  function of() {
    rf = ts = Kl = null;
  }
  function sf(n) {
    var o = ql.current;
    st(ql), n._currentValue = o;
  }
  function af(n, o, c) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === c) break;
      n = n.return;
    }
  }
  function ns(n, o) {
    Kl = n, rf = ts = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (un = !0), n.firstContext = null);
  }
  function Tn(n) {
    var o = n._currentValue;
    if (rf !== n) if (n = { context: n, memoizedValue: o, next: null }, ts === null) {
      if (Kl === null) throw Error(r(308));
      ts = n, Kl.dependencies = { lanes: 0, firstContext: n };
    } else ts = ts.next = n;
    return o;
  }
  var Jo = null;
  function lf(n) {
    Jo === null ? Jo = [n] : Jo.push(n);
  }
  function a0(n, o, c, d) {
    var x = o.interleaved;
    return x === null ? (c.next = c, lf(o)) : (c.next = x.next, x.next = c), o.interleaved = c, Ir(n, d);
  }
  function Ir(n, o) {
    n.lanes |= o;
    var c = n.alternate;
    for (c !== null && (c.lanes |= o), c = n, n = n.return; n !== null; ) n.childLanes |= o, c = n.alternate, c !== null && (c.childLanes |= o), c = n, n = n.return;
    return c.tag === 3 ? c.stateNode : null;
  }
  var mo = !1;
  function cf(n) {
    n.updateQueue = { baseState: n.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function l0(n, o) {
    n = n.updateQueue, o.updateQueue === n && (o.updateQueue = { baseState: n.baseState, firstBaseUpdate: n.firstBaseUpdate, lastBaseUpdate: n.lastBaseUpdate, shared: n.shared, effects: n.effects });
  }
  function Tr(n, o) {
    return { eventTime: n, lane: o, tag: 0, payload: null, callback: null, next: null };
  }
  function go(n, o, c) {
    var d = n.updateQueue;
    if (d === null) return null;
    if (d = d.shared, (qe & 2) !== 0) {
      var x = d.pending;
      return x === null ? o.next = o : (o.next = x.next, x.next = o), d.pending = o, Ir(n, c);
    }
    return x = d.interleaved, x === null ? (o.next = o, lf(d)) : (o.next = x.next, x.next = o), d.interleaved = o, Ir(n, c);
  }
  function Ql(n, o, c) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (c & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, c |= d, o.lanes = c, Fi(n, c);
    }
  }
  function c0(n, o) {
    var c = n.updateQueue, d = n.alternate;
    if (d !== null && (d = d.updateQueue, c === d)) {
      var x = null, S = null;
      if (c = c.firstBaseUpdate, c !== null) {
        do {
          var j = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
          S === null ? x = S = j : S = S.next = j, c = c.next;
        } while (c !== null);
        S === null ? x = S = o : S = S.next = o;
      } else x = S = o;
      c = { baseState: d.baseState, firstBaseUpdate: x, lastBaseUpdate: S, shared: d.shared, effects: d.effects }, n.updateQueue = c;
      return;
    }
    n = c.lastBaseUpdate, n === null ? c.firstBaseUpdate = o : n.next = o, c.lastBaseUpdate = o;
  }
  function Zl(n, o, c, d) {
    var x = n.updateQueue;
    mo = !1;
    var S = x.firstBaseUpdate, j = x.lastBaseUpdate, V = x.shared.pending;
    if (V !== null) {
      x.shared.pending = null;
      var X = V, de = X.next;
      X.next = null, j === null ? S = de : j.next = de, j = X;
      var ge = n.alternate;
      ge !== null && (ge = ge.updateQueue, V = ge.lastBaseUpdate, V !== j && (V === null ? ge.firstBaseUpdate = de : V.next = de, ge.lastBaseUpdate = X));
    }
    if (S !== null) {
      var xe = x.baseState;
      j = 0, ge = de = X = null, V = S;
      do {
        var me = V.lane, ke = V.eventTime;
        if ((d & me) === me) {
          ge !== null && (ge = ge.next = {
            eventTime: ke,
            lane: 0,
            tag: V.tag,
            payload: V.payload,
            callback: V.callback,
            next: null
          });
          e: {
            var Ee = n, Pe = V;
            switch (me = o, ke = c, Pe.tag) {
              case 1:
                if (Ee = Pe.payload, typeof Ee == "function") {
                  xe = Ee.call(ke, xe, me);
                  break e;
                }
                xe = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Pe.payload, me = typeof Ee == "function" ? Ee.call(ke, xe, me) : Ee, me == null) break e;
                xe = O({}, xe, me);
                break e;
              case 2:
                mo = !0;
            }
          }
          V.callback !== null && V.lane !== 0 && (n.flags |= 64, me = x.effects, me === null ? x.effects = [V] : me.push(V));
        } else ke = { eventTime: ke, lane: me, tag: V.tag, payload: V.payload, callback: V.callback, next: null }, ge === null ? (de = ge = ke, X = xe) : ge = ge.next = ke, j |= me;
        if (V = V.next, V === null) {
          if (V = x.shared.pending, V === null) break;
          me = V, V = me.next, me.next = null, x.lastBaseUpdate = me, x.shared.pending = null;
        }
      } while (!0);
      if (ge === null && (X = xe), x.baseState = X, x.firstBaseUpdate = de, x.lastBaseUpdate = ge, o = x.shared.interleaved, o !== null) {
        x = o;
        do
          j |= x.lane, x = x.next;
        while (x !== o);
      } else S === null && (x.shared.lanes = 0);
      ni |= j, n.lanes = j, n.memoizedState = xe;
    }
  }
  function u0(n, o, c) {
    if (n = o.effects, o.effects = null, n !== null) for (o = 0; o < n.length; o++) {
      var d = n[o], x = d.callback;
      if (x !== null) {
        if (d.callback = null, d = c, typeof x != "function") throw Error(r(191, x));
        x.call(d);
      }
    }
  }
  var ma = {}, ur = fo(ma), ga = fo(ma), ya = fo(ma);
  function ei(n) {
    if (n === ma) throw Error(r(174));
    return n;
  }
  function uf(n, o) {
    switch (nt(ya, o), nt(ga, n), nt(ur, ma), n = o.nodeType, n) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : Zt(null, "");
        break;
      default:
        n = n === 8 ? o.parentNode : o, o = n.namespaceURI || null, n = n.tagName, o = Zt(o, n);
    }
    st(ur), nt(ur, o);
  }
  function rs() {
    st(ur), st(ga), st(ya);
  }
  function d0(n) {
    ei(ya.current);
    var o = ei(ur.current), c = Zt(o, n.type);
    o !== c && (nt(ga, n), nt(ur, c));
  }
  function df(n) {
    ga.current === n && (st(ur), st(ga));
  }
  var dt = fo(0);
  function Jl(n) {
    for (var o = n; o !== null; ) {
      if (o.tag === 13) {
        var c = o.memoizedState;
        if (c !== null && (c = c.dehydrated, c === null || c.data === "$?" || c.data === "$!")) return o;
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
  var ff = [];
  function pf() {
    for (var n = 0; n < ff.length; n++) ff[n]._workInProgressVersionPrimary = null;
    ff.length = 0;
  }
  var ec = N.ReactCurrentDispatcher, hf = N.ReactCurrentBatchConfig, ti = 0, ft = null, Mt = null, Dt = null, tc = !1, va = !1, xa = 0, jE = 0;
  function qt() {
    throw Error(r(321));
  }
  function mf(n, o) {
    if (o === null) return !1;
    for (var c = 0; c < o.length && c < n.length; c++) if (!Un(n[c], o[c])) return !1;
    return !0;
  }
  function gf(n, o, c, d, x, S) {
    if (ti = S, ft = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, ec.current = n === null || n.memoizedState === null ? DE : zE, n = c(d, x), va) {
      S = 0;
      do {
        if (va = !1, xa = 0, 25 <= S) throw Error(r(301));
        S += 1, Dt = Mt = null, o.updateQueue = null, ec.current = AE, n = c(d, x);
      } while (va);
    }
    if (ec.current = oc, o = Mt !== null && Mt.next !== null, ti = 0, Dt = Mt = ft = null, tc = !1, o) throw Error(r(300));
    return n;
  }
  function yf() {
    var n = xa !== 0;
    return xa = 0, n;
  }
  function dr() {
    var n = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Dt === null ? ft.memoizedState = Dt = n : Dt = Dt.next = n, Dt;
  }
  function Dn() {
    if (Mt === null) {
      var n = ft.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = Mt.next;
    var o = Dt === null ? ft.memoizedState : Dt.next;
    if (o !== null) Dt = o, Mt = n;
    else {
      if (n === null) throw Error(r(310));
      Mt = n, n = { memoizedState: Mt.memoizedState, baseState: Mt.baseState, baseQueue: Mt.baseQueue, queue: Mt.queue, next: null }, Dt === null ? ft.memoizedState = Dt = n : Dt = Dt.next = n;
    }
    return Dt;
  }
  function wa(n, o) {
    return typeof o == "function" ? o(n) : o;
  }
  function vf(n) {
    var o = Dn(), c = o.queue;
    if (c === null) throw Error(r(311));
    c.lastRenderedReducer = n;
    var d = Mt, x = d.baseQueue, S = c.pending;
    if (S !== null) {
      if (x !== null) {
        var j = x.next;
        x.next = S.next, S.next = j;
      }
      d.baseQueue = x = S, c.pending = null;
    }
    if (x !== null) {
      S = x.next, d = d.baseState;
      var V = j = null, X = null, de = S;
      do {
        var ge = de.lane;
        if ((ti & ge) === ge) X !== null && (X = X.next = { lane: 0, action: de.action, hasEagerState: de.hasEagerState, eagerState: de.eagerState, next: null }), d = de.hasEagerState ? de.eagerState : n(d, de.action);
        else {
          var xe = {
            lane: ge,
            action: de.action,
            hasEagerState: de.hasEagerState,
            eagerState: de.eagerState,
            next: null
          };
          X === null ? (V = X = xe, j = d) : X = X.next = xe, ft.lanes |= ge, ni |= ge;
        }
        de = de.next;
      } while (de !== null && de !== S);
      X === null ? j = d : X.next = V, Un(d, o.memoizedState) || (un = !0), o.memoizedState = d, o.baseState = j, o.baseQueue = X, c.lastRenderedState = d;
    }
    if (n = c.interleaved, n !== null) {
      x = n;
      do
        S = x.lane, ft.lanes |= S, ni |= S, x = x.next;
      while (x !== n);
    } else x === null && (c.lanes = 0);
    return [o.memoizedState, c.dispatch];
  }
  function xf(n) {
    var o = Dn(), c = o.queue;
    if (c === null) throw Error(r(311));
    c.lastRenderedReducer = n;
    var d = c.dispatch, x = c.pending, S = o.memoizedState;
    if (x !== null) {
      c.pending = null;
      var j = x = x.next;
      do
        S = n(S, j.action), j = j.next;
      while (j !== x);
      Un(S, o.memoizedState) || (un = !0), o.memoizedState = S, o.baseQueue === null && (o.baseState = S), c.lastRenderedState = S;
    }
    return [S, d];
  }
  function f0() {
  }
  function p0(n, o) {
    var c = ft, d = Dn(), x = o(), S = !Un(d.memoizedState, x);
    if (S && (d.memoizedState = x, un = !0), d = d.queue, wf(g0.bind(null, c, d, n), [n]), d.getSnapshot !== o || S || Dt !== null && Dt.memoizedState.tag & 1) {
      if (c.flags |= 2048, ba(9, m0.bind(null, c, d, x, o), void 0, null), zt === null) throw Error(r(349));
      (ti & 30) !== 0 || h0(c, o, x);
    }
    return x;
  }
  function h0(n, o, c) {
    n.flags |= 16384, n = { getSnapshot: o, value: c }, o = ft.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ft.updateQueue = o, o.stores = [n]) : (c = o.stores, c === null ? o.stores = [n] : c.push(n));
  }
  function m0(n, o, c, d) {
    o.value = c, o.getSnapshot = d, y0(o) && v0(n);
  }
  function g0(n, o, c) {
    return c(function() {
      y0(o) && v0(n);
    });
  }
  function y0(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var c = o();
      return !Un(n, c);
    } catch {
      return !0;
    }
  }
  function v0(n) {
    var o = Ir(n, 1);
    o !== null && qn(o, n, 1, -1);
  }
  function x0(n) {
    var o = dr();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: wa, lastRenderedState: n }, o.queue = n, n = n.dispatch = TE.bind(null, ft, n), [o.memoizedState, n];
  }
  function ba(n, o, c, d) {
    return n = { tag: n, create: o, destroy: c, deps: d, next: null }, o = ft.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ft.updateQueue = o, o.lastEffect = n.next = n) : (c = o.lastEffect, c === null ? o.lastEffect = n.next = n : (d = c.next, c.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function w0() {
    return Dn().memoizedState;
  }
  function nc(n, o, c, d) {
    var x = dr();
    ft.flags |= n, x.memoizedState = ba(1 | o, c, void 0, d === void 0 ? null : d);
  }
  function rc(n, o, c, d) {
    var x = Dn();
    d = d === void 0 ? null : d;
    var S = void 0;
    if (Mt !== null) {
      var j = Mt.memoizedState;
      if (S = j.destroy, d !== null && mf(d, j.deps)) {
        x.memoizedState = ba(o, c, S, d);
        return;
      }
    }
    ft.flags |= n, x.memoizedState = ba(1 | o, c, S, d);
  }
  function b0(n, o) {
    return nc(8390656, 8, n, o);
  }
  function wf(n, o) {
    return rc(2048, 8, n, o);
  }
  function k0(n, o) {
    return rc(4, 2, n, o);
  }
  function _0(n, o) {
    return rc(4, 4, n, o);
  }
  function S0(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function C0(n, o, c) {
    return c = c != null ? c.concat([n]) : null, rc(4, 4, S0.bind(null, o, n), c);
  }
  function bf() {
  }
  function E0(n, o) {
    var c = Dn();
    o = o === void 0 ? null : o;
    var d = c.memoizedState;
    return d !== null && o !== null && mf(o, d[1]) ? d[0] : (c.memoizedState = [n, o], n);
  }
  function M0(n, o) {
    var c = Dn();
    o = o === void 0 ? null : o;
    var d = c.memoizedState;
    return d !== null && o !== null && mf(o, d[1]) ? d[0] : (n = n(), c.memoizedState = [n, o], n);
  }
  function N0(n, o, c) {
    return (ti & 21) === 0 ? (n.baseState && (n.baseState = !1, un = !0), n.memoizedState = c) : (Un(c, o) || (c = Cl(), ft.lanes |= c, ni |= c, n.baseState = !0), o);
  }
  function RE(n, o) {
    var c = Ze;
    Ze = c !== 0 && 4 > c ? c : 4, n(!0);
    var d = hf.transition;
    hf.transition = {};
    try {
      n(!1), o();
    } finally {
      Ze = c, hf.transition = d;
    }
  }
  function P0() {
    return Dn().memoizedState;
  }
  function IE(n, o, c) {
    var d = wo(n);
    if (c = { lane: d, action: c, hasEagerState: !1, eagerState: null, next: null }, j0(n)) R0(o, c);
    else if (c = a0(n, o, c, d), c !== null) {
      var x = rn();
      qn(c, n, d, x), I0(c, o, d);
    }
  }
  function TE(n, o, c) {
    var d = wo(n), x = { lane: d, action: c, hasEagerState: !1, eagerState: null, next: null };
    if (j0(n)) R0(o, x);
    else {
      var S = n.alternate;
      if (n.lanes === 0 && (S === null || S.lanes === 0) && (S = o.lastRenderedReducer, S !== null)) try {
        var j = o.lastRenderedState, V = S(j, c);
        if (x.hasEagerState = !0, x.eagerState = V, Un(V, j)) {
          var X = o.interleaved;
          X === null ? (x.next = x, lf(o)) : (x.next = X.next, X.next = x), o.interleaved = x;
          return;
        }
      } catch {
      } finally {
      }
      c = a0(n, o, x, d), c !== null && (x = rn(), qn(c, n, d, x), I0(c, o, d));
    }
  }
  function j0(n) {
    var o = n.alternate;
    return n === ft || o !== null && o === ft;
  }
  function R0(n, o) {
    va = tc = !0;
    var c = n.pending;
    c === null ? o.next = o : (o.next = c.next, c.next = o), n.pending = o;
  }
  function I0(n, o, c) {
    if ((c & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, c |= d, o.lanes = c, Fi(n, c);
    }
  }
  var oc = { readContext: Tn, useCallback: qt, useContext: qt, useEffect: qt, useImperativeHandle: qt, useInsertionEffect: qt, useLayoutEffect: qt, useMemo: qt, useReducer: qt, useRef: qt, useState: qt, useDebugValue: qt, useDeferredValue: qt, useTransition: qt, useMutableSource: qt, useSyncExternalStore: qt, useId: qt, unstable_isNewReconciler: !1 }, DE = { readContext: Tn, useCallback: function(n, o) {
    return dr().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: Tn, useEffect: b0, useImperativeHandle: function(n, o, c) {
    return c = c != null ? c.concat([n]) : null, nc(
      4194308,
      4,
      S0.bind(null, o, n),
      c
    );
  }, useLayoutEffect: function(n, o) {
    return nc(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return nc(4, 2, n, o);
  }, useMemo: function(n, o) {
    var c = dr();
    return o = o === void 0 ? null : o, n = n(), c.memoizedState = [n, o], n;
  }, useReducer: function(n, o, c) {
    var d = dr();
    return o = c !== void 0 ? c(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = IE.bind(null, ft, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = dr();
    return n = { current: n }, o.memoizedState = n;
  }, useState: x0, useDebugValue: bf, useDeferredValue: function(n) {
    return dr().memoizedState = n;
  }, useTransition: function() {
    var n = x0(!1), o = n[0];
    return n = RE.bind(null, n[1]), dr().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, c) {
    var d = ft, x = dr();
    if (ct) {
      if (c === void 0) throw Error(r(407));
      c = c();
    } else {
      if (c = o(), zt === null) throw Error(r(349));
      (ti & 30) !== 0 || h0(d, o, c);
    }
    x.memoizedState = c;
    var S = { value: c, getSnapshot: o };
    return x.queue = S, b0(g0.bind(
      null,
      d,
      S,
      n
    ), [n]), d.flags |= 2048, ba(9, m0.bind(null, d, S, c, o), void 0, null), c;
  }, useId: function() {
    var n = dr(), o = zt.identifierPrefix;
    if (ct) {
      var c = Rr, d = jr;
      c = (d & ~(1 << 32 - wn(d) - 1)).toString(32) + c, o = ":" + o + "R" + c, c = xa++, 0 < c && (o += "H" + c.toString(32)), o += ":";
    } else c = jE++, o = ":" + o + "r" + c.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, zE = {
    readContext: Tn,
    useCallback: E0,
    useContext: Tn,
    useEffect: wf,
    useImperativeHandle: C0,
    useInsertionEffect: k0,
    useLayoutEffect: _0,
    useMemo: M0,
    useReducer: vf,
    useRef: w0,
    useState: function() {
      return vf(wa);
    },
    useDebugValue: bf,
    useDeferredValue: function(n) {
      var o = Dn();
      return N0(o, Mt.memoizedState, n);
    },
    useTransition: function() {
      var n = vf(wa)[0], o = Dn().memoizedState;
      return [n, o];
    },
    useMutableSource: f0,
    useSyncExternalStore: p0,
    useId: P0,
    unstable_isNewReconciler: !1
  }, AE = { readContext: Tn, useCallback: E0, useContext: Tn, useEffect: wf, useImperativeHandle: C0, useInsertionEffect: k0, useLayoutEffect: _0, useMemo: M0, useReducer: xf, useRef: w0, useState: function() {
    return xf(wa);
  }, useDebugValue: bf, useDeferredValue: function(n) {
    var o = Dn();
    return Mt === null ? o.memoizedState = n : N0(o, Mt.memoizedState, n);
  }, useTransition: function() {
    var n = xf(wa)[0], o = Dn().memoizedState;
    return [n, o];
  }, useMutableSource: f0, useSyncExternalStore: p0, useId: P0, unstable_isNewReconciler: !1 };
  function Yn(n, o) {
    if (n && n.defaultProps) {
      o = O({}, o), n = n.defaultProps;
      for (var c in n) o[c] === void 0 && (o[c] = n[c]);
      return o;
    }
    return o;
  }
  function kf(n, o, c, d) {
    o = n.memoizedState, c = c(d, o), c = c == null ? o : O({}, o, c), n.memoizedState = c, n.lanes === 0 && (n.updateQueue.baseState = c);
  }
  var ic = { isMounted: function(n) {
    return (n = n._reactInternals) ? Xe(n) === n : !1;
  }, enqueueSetState: function(n, o, c) {
    n = n._reactInternals;
    var d = rn(), x = wo(n), S = Tr(d, x);
    S.payload = o, c != null && (S.callback = c), o = go(n, S, x), o !== null && (qn(o, n, x, d), Ql(o, n, x));
  }, enqueueReplaceState: function(n, o, c) {
    n = n._reactInternals;
    var d = rn(), x = wo(n), S = Tr(d, x);
    S.tag = 1, S.payload = o, c != null && (S.callback = c), o = go(n, S, x), o !== null && (qn(o, n, x, d), Ql(o, n, x));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var c = rn(), d = wo(n), x = Tr(c, d);
    x.tag = 2, o != null && (x.callback = o), o = go(n, x, d), o !== null && (qn(o, n, d, c), Ql(o, n, d));
  } };
  function T0(n, o, c, d, x, S, j) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, S, j) : o.prototype && o.prototype.isPureReactComponent ? !aa(c, d) || !aa(x, S) : !0;
  }
  function D0(n, o, c) {
    var d = !1, x = po, S = o.contextType;
    return typeof S == "object" && S !== null ? S = Tn(S) : (x = cn(o) ? Ko : Xt.current, d = o.contextTypes, S = (d = d != null) ? Ki(n, x) : po), o = new o(c, S), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = ic, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = x, n.__reactInternalMemoizedMaskedChildContext = S), o;
  }
  function z0(n, o, c, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(c, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(c, d), o.state !== n && ic.enqueueReplaceState(o, o.state, null);
  }
  function _f(n, o, c, d) {
    var x = n.stateNode;
    x.props = c, x.state = n.memoizedState, x.refs = {}, cf(n);
    var S = o.contextType;
    typeof S == "object" && S !== null ? x.context = Tn(S) : (S = cn(o) ? Ko : Xt.current, x.context = Ki(n, S)), x.state = n.memoizedState, S = o.getDerivedStateFromProps, typeof S == "function" && (kf(n, o, S, c), x.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof x.getSnapshotBeforeUpdate == "function" || typeof x.UNSAFE_componentWillMount != "function" && typeof x.componentWillMount != "function" || (o = x.state, typeof x.componentWillMount == "function" && x.componentWillMount(), typeof x.UNSAFE_componentWillMount == "function" && x.UNSAFE_componentWillMount(), o !== x.state && ic.enqueueReplaceState(x, x.state, null), Zl(n, c, x, d), x.state = n.memoizedState), typeof x.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function os(n, o) {
    try {
      var c = "", d = o;
      do
        c += q(d), d = d.return;
      while (d);
      var x = c;
    } catch (S) {
      x = `
Error generating stack: ` + S.message + `
` + S.stack;
    }
    return { value: n, source: o, stack: x, digest: null };
  }
  function Sf(n, o, c) {
    return { value: n, source: null, stack: c ?? null, digest: o ?? null };
  }
  function Cf(n, o) {
    try {
      console.error(o.value);
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  var OE = typeof WeakMap == "function" ? WeakMap : Map;
  function A0(n, o, c) {
    c = Tr(-1, c), c.tag = 3, c.payload = { element: null };
    var d = o.value;
    return c.callback = function() {
      fc || (fc = !0, Ff = d), Cf(n, o);
    }, c;
  }
  function O0(n, o, c) {
    c = Tr(-1, c), c.tag = 3;
    var d = n.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var x = o.value;
      c.payload = function() {
        return d(x);
      }, c.callback = function() {
        Cf(n, o);
      };
    }
    var S = n.stateNode;
    return S !== null && typeof S.componentDidCatch == "function" && (c.callback = function() {
      Cf(n, o), typeof d != "function" && (vo === null ? vo = /* @__PURE__ */ new Set([this]) : vo.add(this));
      var j = o.stack;
      this.componentDidCatch(o.value, { componentStack: j !== null ? j : "" });
    }), c;
  }
  function $0(n, o, c) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new OE();
      var x = /* @__PURE__ */ new Set();
      d.set(o, x);
    } else x = d.get(o), x === void 0 && (x = /* @__PURE__ */ new Set(), d.set(o, x));
    x.has(c) || (x.add(c), n = QE.bind(null, n, o, c), o.then(n, n));
  }
  function L0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function F0(n, o, c, d, x) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, c.flags |= 131072, c.flags &= -52805, c.tag === 1 && (c.alternate === null ? c.tag = 17 : (o = Tr(-1, 1), o.tag = 2, go(c, o, 1))), c.lanes |= 1), n) : (n.flags |= 65536, n.lanes = x, n);
  }
  var $E = N.ReactCurrentOwner, un = !1;
  function nn(n, o, c, d) {
    o.child = n === null ? s0(o, null, c, d) : es(o, n.child, c, d);
  }
  function H0(n, o, c, d, x) {
    c = c.render;
    var S = o.ref;
    return ns(o, x), d = gf(n, o, c, d, S, x), c = yf(), n !== null && !un ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, Dr(n, o, x)) : (ct && c && Zd(o), o.flags |= 1, nn(n, o, d, x), o.child);
  }
  function V0(n, o, c, d, x) {
    if (n === null) {
      var S = c.type;
      return typeof S == "function" && !Gf(S) && S.defaultProps === void 0 && c.compare === null && c.defaultProps === void 0 ? (o.tag = 15, o.type = S, B0(n, o, S, d, x)) : (n = vc(c.type, null, d, o, o.mode, x), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (S = n.child, (n.lanes & x) === 0) {
      var j = S.memoizedProps;
      if (c = c.compare, c = c !== null ? c : aa, c(j, d) && n.ref === o.ref) return Dr(n, o, x);
    }
    return o.flags |= 1, n = ko(S, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function B0(n, o, c, d, x) {
    if (n !== null) {
      var S = n.memoizedProps;
      if (aa(S, d) && n.ref === o.ref) if (un = !1, o.pendingProps = d = S, (n.lanes & x) !== 0) (n.flags & 131072) !== 0 && (un = !0);
      else return o.lanes = n.lanes, Dr(n, o, x);
    }
    return Ef(n, o, c, d, x);
  }
  function U0(n, o, c) {
    var d = o.pendingProps, x = d.children, S = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, nt(ss, Sn), Sn |= c;
    else {
      if ((c & 1073741824) === 0) return n = S !== null ? S.baseLanes | c : c, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, nt(ss, Sn), Sn |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = S !== null ? S.baseLanes : c, nt(ss, Sn), Sn |= d;
    }
    else S !== null ? (d = S.baseLanes | c, o.memoizedState = null) : d = c, nt(ss, Sn), Sn |= d;
    return nn(n, o, x, c), o.child;
  }
  function W0(n, o) {
    var c = o.ref;
    (n === null && c !== null || n !== null && n.ref !== c) && (o.flags |= 512, o.flags |= 2097152);
  }
  function Ef(n, o, c, d, x) {
    var S = cn(c) ? Ko : Xt.current;
    return S = Ki(o, S), ns(o, x), c = gf(n, o, c, d, S, x), d = yf(), n !== null && !un ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, Dr(n, o, x)) : (ct && d && Zd(o), o.flags |= 1, nn(n, o, c, x), o.child);
  }
  function Y0(n, o, c, d, x) {
    if (cn(c)) {
      var S = !0;
      Bl(o);
    } else S = !1;
    if (ns(o, x), o.stateNode === null) ac(n, o), D0(o, c, d), _f(o, c, d, x), d = !0;
    else if (n === null) {
      var j = o.stateNode, V = o.memoizedProps;
      j.props = V;
      var X = j.context, de = c.contextType;
      typeof de == "object" && de !== null ? de = Tn(de) : (de = cn(c) ? Ko : Xt.current, de = Ki(o, de));
      var ge = c.getDerivedStateFromProps, xe = typeof ge == "function" || typeof j.getSnapshotBeforeUpdate == "function";
      xe || typeof j.UNSAFE_componentWillReceiveProps != "function" && typeof j.componentWillReceiveProps != "function" || (V !== d || X !== de) && z0(o, j, d, de), mo = !1;
      var me = o.memoizedState;
      j.state = me, Zl(o, d, j, x), X = o.memoizedState, V !== d || me !== X || ln.current || mo ? (typeof ge == "function" && (kf(o, c, ge, d), X = o.memoizedState), (V = mo || T0(o, c, V, d, me, X, de)) ? (xe || typeof j.UNSAFE_componentWillMount != "function" && typeof j.componentWillMount != "function" || (typeof j.componentWillMount == "function" && j.componentWillMount(), typeof j.UNSAFE_componentWillMount == "function" && j.UNSAFE_componentWillMount()), typeof j.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof j.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = X), j.props = d, j.state = X, j.context = de, d = V) : (typeof j.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      j = o.stateNode, l0(n, o), V = o.memoizedProps, de = o.type === o.elementType ? V : Yn(o.type, V), j.props = de, xe = o.pendingProps, me = j.context, X = c.contextType, typeof X == "object" && X !== null ? X = Tn(X) : (X = cn(c) ? Ko : Xt.current, X = Ki(o, X));
      var ke = c.getDerivedStateFromProps;
      (ge = typeof ke == "function" || typeof j.getSnapshotBeforeUpdate == "function") || typeof j.UNSAFE_componentWillReceiveProps != "function" && typeof j.componentWillReceiveProps != "function" || (V !== xe || me !== X) && z0(o, j, d, X), mo = !1, me = o.memoizedState, j.state = me, Zl(o, d, j, x);
      var Ee = o.memoizedState;
      V !== xe || me !== Ee || ln.current || mo ? (typeof ke == "function" && (kf(o, c, ke, d), Ee = o.memoizedState), (de = mo || T0(o, c, de, d, me, Ee, X) || !1) ? (ge || typeof j.UNSAFE_componentWillUpdate != "function" && typeof j.componentWillUpdate != "function" || (typeof j.componentWillUpdate == "function" && j.componentWillUpdate(d, Ee, X), typeof j.UNSAFE_componentWillUpdate == "function" && j.UNSAFE_componentWillUpdate(d, Ee, X)), typeof j.componentDidUpdate == "function" && (o.flags |= 4), typeof j.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof j.componentDidUpdate != "function" || V === n.memoizedProps && me === n.memoizedState || (o.flags |= 4), typeof j.getSnapshotBeforeUpdate != "function" || V === n.memoizedProps && me === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Ee), j.props = d, j.state = Ee, j.context = X, d = de) : (typeof j.componentDidUpdate != "function" || V === n.memoizedProps && me === n.memoizedState || (o.flags |= 4), typeof j.getSnapshotBeforeUpdate != "function" || V === n.memoizedProps && me === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return Mf(n, o, c, d, S, x);
  }
  function Mf(n, o, c, d, x, S) {
    W0(n, o);
    var j = (o.flags & 128) !== 0;
    if (!d && !j) return x && Qg(o, c, !1), Dr(n, o, S);
    d = o.stateNode, $E.current = o;
    var V = j && typeof c.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && j ? (o.child = es(o, n.child, null, S), o.child = es(o, null, V, S)) : nn(n, o, V, S), o.memoizedState = d.state, x && Qg(o, c, !0), o.child;
  }
  function G0(n) {
    var o = n.stateNode;
    o.pendingContext ? qg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && qg(n, o.context, !1), uf(n, o.containerInfo);
  }
  function X0(n, o, c, d, x) {
    return Ji(), nf(x), o.flags |= 256, nn(n, o, c, d), o.child;
  }
  var Nf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Pf(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function q0(n, o, c) {
    var d = o.pendingProps, x = dt.current, S = !1, j = (o.flags & 128) !== 0, V;
    if ((V = j) || (V = n !== null && n.memoizedState === null ? !1 : (x & 2) !== 0), V ? (S = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (x |= 1), nt(dt, x & 1), n === null)
      return tf(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (j = d.children, n = d.fallback, S ? (d = o.mode, S = o.child, j = { mode: "hidden", children: j }, (d & 1) === 0 && S !== null ? (S.childLanes = 0, S.pendingProps = j) : S = xc(j, d, 0, null), n = si(n, d, c, null), S.return = o, n.return = o, S.sibling = n, o.child = S, o.child.memoizedState = Pf(c), o.memoizedState = Nf, n) : jf(o, j));
    if (x = n.memoizedState, x !== null && (V = x.dehydrated, V !== null)) return LE(n, o, j, d, V, x, c);
    if (S) {
      S = d.fallback, j = o.mode, x = n.child, V = x.sibling;
      var X = { mode: "hidden", children: d.children };
      return (j & 1) === 0 && o.child !== x ? (d = o.child, d.childLanes = 0, d.pendingProps = X, o.deletions = null) : (d = ko(x, X), d.subtreeFlags = x.subtreeFlags & 14680064), V !== null ? S = ko(V, S) : (S = si(S, j, c, null), S.flags |= 2), S.return = o, d.return = o, d.sibling = S, o.child = d, d = S, S = o.child, j = n.child.memoizedState, j = j === null ? Pf(c) : { baseLanes: j.baseLanes | c, cachePool: null, transitions: j.transitions }, S.memoizedState = j, S.childLanes = n.childLanes & ~c, o.memoizedState = Nf, d;
    }
    return S = n.child, n = S.sibling, d = ko(S, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = c), d.return = o, d.sibling = null, n !== null && (c = o.deletions, c === null ? (o.deletions = [n], o.flags |= 16) : c.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function jf(n, o) {
    return o = xc({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function sc(n, o, c, d) {
    return d !== null && nf(d), es(o, n.child, null, c), n = jf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function LE(n, o, c, d, x, S, j) {
    if (c)
      return o.flags & 256 ? (o.flags &= -257, d = Sf(Error(r(422))), sc(n, o, j, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (S = d.fallback, x = o.mode, d = xc({ mode: "visible", children: d.children }, x, 0, null), S = si(S, x, j, null), S.flags |= 2, d.return = o, S.return = o, d.sibling = S, o.child = d, (o.mode & 1) !== 0 && es(o, n.child, null, j), o.child.memoizedState = Pf(j), o.memoizedState = Nf, S);
    if ((o.mode & 1) === 0) return sc(n, o, j, null);
    if (x.data === "$!") {
      if (d = x.nextSibling && x.nextSibling.dataset, d) var V = d.dgst;
      return d = V, S = Error(r(419)), d = Sf(S, d, void 0), sc(n, o, j, d);
    }
    if (V = (j & n.childLanes) !== 0, un || V) {
      if (d = zt, d !== null) {
        switch (j & -j) {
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
        x = (x & (d.suspendedLanes | j)) !== 0 ? 0 : x, x !== 0 && x !== S.retryLane && (S.retryLane = x, Ir(n, x), qn(d, n, x, -1));
      }
      return Yf(), d = Sf(Error(r(421))), sc(n, o, j, d);
    }
    return x.data === "$?" ? (o.flags |= 128, o.child = n.child, o = ZE.bind(null, n), x._reactRetry = o, null) : (n = S.treeContext, _n = uo(x.nextSibling), kn = o, ct = !0, Wn = null, n !== null && (Rn[In++] = jr, Rn[In++] = Rr, Rn[In++] = Qo, jr = n.id, Rr = n.overflow, Qo = o), o = jf(o, d.children), o.flags |= 4096, o);
  }
  function K0(n, o, c) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), af(n.return, o, c);
  }
  function Rf(n, o, c, d, x) {
    var S = n.memoizedState;
    S === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: x } : (S.isBackwards = o, S.rendering = null, S.renderingStartTime = 0, S.last = d, S.tail = c, S.tailMode = x);
  }
  function Q0(n, o, c) {
    var d = o.pendingProps, x = d.revealOrder, S = d.tail;
    if (nn(n, o, d.children, c), d = dt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && K0(n, c, o);
        else if (n.tag === 19) K0(n, c, o);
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
    if (nt(dt, d), (o.mode & 1) === 0) o.memoizedState = null;
    else switch (x) {
      case "forwards":
        for (c = o.child, x = null; c !== null; ) n = c.alternate, n !== null && Jl(n) === null && (x = c), c = c.sibling;
        c = x, c === null ? (x = o.child, o.child = null) : (x = c.sibling, c.sibling = null), Rf(o, !1, x, c, S);
        break;
      case "backwards":
        for (c = null, x = o.child, o.child = null; x !== null; ) {
          if (n = x.alternate, n !== null && Jl(n) === null) {
            o.child = x;
            break;
          }
          n = x.sibling, x.sibling = c, c = x, x = n;
        }
        Rf(o, !0, c, null, S);
        break;
      case "together":
        Rf(o, !1, null, null, void 0);
        break;
      default:
        o.memoizedState = null;
    }
    return o.child;
  }
  function ac(n, o) {
    (o.mode & 1) === 0 && n !== null && (n.alternate = null, o.alternate = null, o.flags |= 2);
  }
  function Dr(n, o, c) {
    if (n !== null && (o.dependencies = n.dependencies), ni |= o.lanes, (c & o.childLanes) === 0) return null;
    if (n !== null && o.child !== n.child) throw Error(r(153));
    if (o.child !== null) {
      for (n = o.child, c = ko(n, n.pendingProps), o.child = c, c.return = o; n.sibling !== null; ) n = n.sibling, c = c.sibling = ko(n, n.pendingProps), c.return = o;
      c.sibling = null;
    }
    return o.child;
  }
  function FE(n, o, c) {
    switch (o.tag) {
      case 3:
        G0(o), Ji();
        break;
      case 5:
        d0(o);
        break;
      case 1:
        cn(o.type) && Bl(o);
        break;
      case 4:
        uf(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, x = o.memoizedProps.value;
        nt(ql, d._currentValue), d._currentValue = x;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (nt(dt, dt.current & 1), o.flags |= 128, null) : (c & o.child.childLanes) !== 0 ? q0(n, o, c) : (nt(dt, dt.current & 1), n = Dr(n, o, c), n !== null ? n.sibling : null);
        nt(dt, dt.current & 1);
        break;
      case 19:
        if (d = (c & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return Q0(n, o, c);
          o.flags |= 128;
        }
        if (x = o.memoizedState, x !== null && (x.rendering = null, x.tail = null, x.lastEffect = null), nt(dt, dt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, U0(n, o, c);
    }
    return Dr(n, o, c);
  }
  var Z0, If, J0, ey;
  Z0 = function(n, o) {
    for (var c = o.child; c !== null; ) {
      if (c.tag === 5 || c.tag === 6) n.appendChild(c.stateNode);
      else if (c.tag !== 4 && c.child !== null) {
        c.child.return = c, c = c.child;
        continue;
      }
      if (c === o) break;
      for (; c.sibling === null; ) {
        if (c.return === null || c.return === o) return;
        c = c.return;
      }
      c.sibling.return = c.return, c = c.sibling;
    }
  }, If = function() {
  }, J0 = function(n, o, c, d) {
    var x = n.memoizedProps;
    if (x !== d) {
      n = o.stateNode, ei(ur.current);
      var S = null;
      switch (c) {
        case "input":
          x = ce(n, x), d = ce(n, d), S = [];
          break;
        case "select":
          x = O({}, x, { value: void 0 }), d = O({}, d, { value: void 0 }), S = [];
          break;
        case "textarea":
          x = mt(n, x), d = mt(n, d), S = [];
          break;
        default:
          typeof x.onClick != "function" && typeof d.onClick == "function" && (n.onclick = Fl);
      }
      Jt(c, d);
      var j;
      c = null;
      for (de in x) if (!d.hasOwnProperty(de) && x.hasOwnProperty(de) && x[de] != null) if (de === "style") {
        var V = x[de];
        for (j in V) V.hasOwnProperty(j) && (c || (c = {}), c[j] = "");
      } else de !== "dangerouslySetInnerHTML" && de !== "children" && de !== "suppressContentEditableWarning" && de !== "suppressHydrationWarning" && de !== "autoFocus" && (s.hasOwnProperty(de) ? S || (S = []) : (S = S || []).push(de, null));
      for (de in d) {
        var X = d[de];
        if (V = x != null ? x[de] : void 0, d.hasOwnProperty(de) && X !== V && (X != null || V != null)) if (de === "style") if (V) {
          for (j in V) !V.hasOwnProperty(j) || X && X.hasOwnProperty(j) || (c || (c = {}), c[j] = "");
          for (j in X) X.hasOwnProperty(j) && V[j] !== X[j] && (c || (c = {}), c[j] = X[j]);
        } else c || (S || (S = []), S.push(
          de,
          c
        )), c = X;
        else de === "dangerouslySetInnerHTML" ? (X = X ? X.__html : void 0, V = V ? V.__html : void 0, X != null && V !== X && (S = S || []).push(de, X)) : de === "children" ? typeof X != "string" && typeof X != "number" || (S = S || []).push(de, "" + X) : de !== "suppressContentEditableWarning" && de !== "suppressHydrationWarning" && (s.hasOwnProperty(de) ? (X != null && de === "onScroll" && it("scroll", n), S || V === X || (S = [])) : (S = S || []).push(de, X));
      }
      c && (S = S || []).push("style", c);
      var de = S;
      (o.updateQueue = de) && (o.flags |= 4);
    }
  }, ey = function(n, o, c, d) {
    c !== d && (o.flags |= 4);
  };
  function ka(n, o) {
    if (!ct) switch (n.tailMode) {
      case "hidden":
        o = n.tail;
        for (var c = null; o !== null; ) o.alternate !== null && (c = o), o = o.sibling;
        c === null ? n.tail = null : c.sibling = null;
        break;
      case "collapsed":
        c = n.tail;
        for (var d = null; c !== null; ) c.alternate !== null && (d = c), c = c.sibling;
        d === null ? o || n.tail === null ? n.tail = null : n.tail.sibling = null : d.sibling = null;
    }
  }
  function Kt(n) {
    var o = n.alternate !== null && n.alternate.child === n.child, c = 0, d = 0;
    if (o) for (var x = n.child; x !== null; ) c |= x.lanes | x.childLanes, d |= x.subtreeFlags & 14680064, d |= x.flags & 14680064, x.return = n, x = x.sibling;
    else for (x = n.child; x !== null; ) c |= x.lanes | x.childLanes, d |= x.subtreeFlags, d |= x.flags, x.return = n, x = x.sibling;
    return n.subtreeFlags |= d, n.childLanes = c, o;
  }
  function HE(n, o, c) {
    var d = o.pendingProps;
    switch (Jd(o), o.tag) {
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
        return Kt(o), null;
      case 1:
        return cn(o.type) && Vl(), Kt(o), null;
      case 3:
        return d = o.stateNode, rs(), st(ln), st(Xt), pf(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Gl(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, Wn !== null && (Bf(Wn), Wn = null))), If(n, o), Kt(o), null;
      case 5:
        df(o);
        var x = ei(ya.current);
        if (c = o.type, n !== null && o.stateNode != null) J0(n, o, c, d, x), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return Kt(o), null;
          }
          if (n = ei(ur.current), Gl(o)) {
            d = o.stateNode, c = o.type;
            var S = o.memoizedProps;
            switch (d[cr] = o, d[fa] = S, n = (o.mode & 1) !== 0, c) {
              case "dialog":
                it("cancel", d), it("close", d);
                break;
              case "iframe":
              case "object":
              case "embed":
                it("load", d);
                break;
              case "video":
              case "audio":
                for (x = 0; x < ca.length; x++) it(ca[x], d);
                break;
              case "source":
                it("error", d);
                break;
              case "img":
              case "image":
              case "link":
                it(
                  "error",
                  d
                ), it("load", d);
                break;
              case "details":
                it("toggle", d);
                break;
              case "input":
                ye(d, S), it("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!S.multiple }, it("invalid", d);
                break;
              case "textarea":
                gn(d, S), it("invalid", d);
            }
            Jt(c, S), x = null;
            for (var j in S) if (S.hasOwnProperty(j)) {
              var V = S[j];
              j === "children" ? typeof V == "string" ? d.textContent !== V && (S.suppressHydrationWarning !== !0 && Ll(d.textContent, V, n), x = ["children", V]) : typeof V == "number" && d.textContent !== "" + V && (S.suppressHydrationWarning !== !0 && Ll(
                d.textContent,
                V,
                n
              ), x = ["children", "" + V]) : s.hasOwnProperty(j) && V != null && j === "onScroll" && it("scroll", d);
            }
            switch (c) {
              case "input":
                ue(d), Je(d, S, !0);
                break;
              case "textarea":
                ue(d), Wt(d);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof S.onClick == "function" && (d.onclick = Fl);
            }
            d = x, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            j = x.nodeType === 9 ? x : x.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = kt(c)), n === "http://www.w3.org/1999/xhtml" ? c === "script" ? (n = j.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = j.createElement(c, { is: d.is }) : (n = j.createElement(c), c === "select" && (j = n, d.multiple ? j.multiple = !0 : d.size && (j.size = d.size))) : n = j.createElementNS(n, c), n[cr] = o, n[fa] = d, Z0(n, o, !1, !1), o.stateNode = n;
            e: {
              switch (j = Bo(c, d), c) {
                case "dialog":
                  it("cancel", n), it("close", n), x = d;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  it("load", n), x = d;
                  break;
                case "video":
                case "audio":
                  for (x = 0; x < ca.length; x++) it(ca[x], n);
                  x = d;
                  break;
                case "source":
                  it("error", n), x = d;
                  break;
                case "img":
                case "image":
                case "link":
                  it(
                    "error",
                    n
                  ), it("load", n), x = d;
                  break;
                case "details":
                  it("toggle", n), x = d;
                  break;
                case "input":
                  ye(n, d), x = ce(n, d), it("invalid", n);
                  break;
                case "option":
                  x = d;
                  break;
                case "select":
                  n._wrapperState = { wasMultiple: !!d.multiple }, x = O({}, d, { value: void 0 }), it("invalid", n);
                  break;
                case "textarea":
                  gn(n, d), x = mt(n, d), it("invalid", n);
                  break;
                default:
                  x = d;
              }
              Jt(c, x), V = x;
              for (S in V) if (V.hasOwnProperty(S)) {
                var X = V[S];
                S === "style" ? Vo(n, X) : S === "dangerouslySetInnerHTML" ? (X = X ? X.__html : void 0, X != null && Jr(n, X)) : S === "children" ? typeof X == "string" ? (c !== "textarea" || X !== "") && yn(n, X) : typeof X == "number" && yn(n, "" + X) : S !== "suppressContentEditableWarning" && S !== "suppressHydrationWarning" && S !== "autoFocus" && (s.hasOwnProperty(S) ? X != null && S === "onScroll" && it("scroll", n) : X != null && E(n, S, X, j));
              }
              switch (c) {
                case "input":
                  ue(n), Je(n, d, !1);
                  break;
                case "textarea":
                  ue(n), Wt(n);
                  break;
                case "option":
                  d.value != null && n.setAttribute("value", "" + K(d.value));
                  break;
                case "select":
                  n.multiple = !!d.multiple, S = d.value, S != null ? tt(n, !!d.multiple, S, !1) : d.defaultValue != null && tt(
                    n,
                    !!d.multiple,
                    d.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof x.onClick == "function" && (n.onclick = Fl);
              }
              switch (c) {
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
        return Kt(o), null;
      case 6:
        if (n && o.stateNode != null) ey(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (c = ei(ya.current), ei(ur.current), Gl(o)) {
            if (d = o.stateNode, c = o.memoizedProps, d[cr] = o, (S = d.nodeValue !== c) && (n = kn, n !== null)) switch (n.tag) {
              case 3:
                Ll(d.nodeValue, c, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && Ll(d.nodeValue, c, (n.mode & 1) !== 0);
            }
            S && (o.flags |= 4);
          } else d = (c.nodeType === 9 ? c : c.ownerDocument).createTextNode(d), d[cr] = o, o.stateNode = d;
        }
        return Kt(o), null;
      case 13:
        if (st(dt), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (ct && _n !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) r0(), Ji(), o.flags |= 98560, S = !1;
          else if (S = Gl(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!S) throw Error(r(318));
              if (S = o.memoizedState, S = S !== null ? S.dehydrated : null, !S) throw Error(r(317));
              S[cr] = o;
            } else Ji(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            Kt(o), S = !1;
          } else Wn !== null && (Bf(Wn), Wn = null), S = !0;
          if (!S) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = c, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (dt.current & 1) !== 0 ? Nt === 0 && (Nt = 3) : Yf())), o.updateQueue !== null && (o.flags |= 4), Kt(o), null);
      case 4:
        return rs(), If(n, o), n === null && ua(o.stateNode.containerInfo), Kt(o), null;
      case 10:
        return sf(o.type._context), Kt(o), null;
      case 17:
        return cn(o.type) && Vl(), Kt(o), null;
      case 19:
        if (st(dt), S = o.memoizedState, S === null) return Kt(o), null;
        if (d = (o.flags & 128) !== 0, j = S.rendering, j === null) if (d) ka(S, !1);
        else {
          if (Nt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (j = Jl(n), j !== null) {
              for (o.flags |= 128, ka(S, !1), d = j.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = c, c = o.child; c !== null; ) S = c, n = d, S.flags &= 14680066, j = S.alternate, j === null ? (S.childLanes = 0, S.lanes = n, S.child = null, S.subtreeFlags = 0, S.memoizedProps = null, S.memoizedState = null, S.updateQueue = null, S.dependencies = null, S.stateNode = null) : (S.childLanes = j.childLanes, S.lanes = j.lanes, S.child = j.child, S.subtreeFlags = 0, S.deletions = null, S.memoizedProps = j.memoizedProps, S.memoizedState = j.memoizedState, S.updateQueue = j.updateQueue, S.type = j.type, n = j.dependencies, S.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), c = c.sibling;
              return nt(dt, dt.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          S.tail !== null && Ne() > as && (o.flags |= 128, d = !0, ka(S, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = Jl(j), n !== null) {
            if (o.flags |= 128, d = !0, c = n.updateQueue, c !== null && (o.updateQueue = c, o.flags |= 4), ka(S, !0), S.tail === null && S.tailMode === "hidden" && !j.alternate && !ct) return Kt(o), null;
          } else 2 * Ne() - S.renderingStartTime > as && c !== 1073741824 && (o.flags |= 128, d = !0, ka(S, !1), o.lanes = 4194304);
          S.isBackwards ? (j.sibling = o.child, o.child = j) : (c = S.last, c !== null ? c.sibling = j : o.child = j, S.last = j);
        }
        return S.tail !== null ? (o = S.tail, S.rendering = o, S.tail = o.sibling, S.renderingStartTime = Ne(), o.sibling = null, c = dt.current, nt(dt, d ? c & 1 | 2 : c & 1), o) : (Kt(o), null);
      case 22:
      case 23:
        return Wf(), d = o.memoizedState !== null, n !== null && n.memoizedState !== null !== d && (o.flags |= 8192), d && (o.mode & 1) !== 0 ? (Sn & 1073741824) !== 0 && (Kt(o), o.subtreeFlags & 6 && (o.flags |= 8192)) : Kt(o), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function VE(n, o) {
    switch (Jd(o), o.tag) {
      case 1:
        return cn(o.type) && Vl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 3:
        return rs(), st(ln), st(Xt), pf(), n = o.flags, (n & 65536) !== 0 && (n & 128) === 0 ? (o.flags = n & -65537 | 128, o) : null;
      case 5:
        return df(o), null;
      case 13:
        if (st(dt), n = o.memoizedState, n !== null && n.dehydrated !== null) {
          if (o.alternate === null) throw Error(r(340));
          Ji();
        }
        return n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
      case 19:
        return st(dt), null;
      case 4:
        return rs(), null;
      case 10:
        return sf(o.type._context), null;
      case 22:
      case 23:
        return Wf(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var lc = !1, Qt = !1, BE = typeof WeakSet == "function" ? WeakSet : Set, Se = null;
  function is(n, o) {
    var c = n.ref;
    if (c !== null) if (typeof c == "function") try {
      c(null);
    } catch (d) {
      ht(n, o, d);
    }
    else c.current = null;
  }
  function Tf(n, o, c) {
    try {
      c();
    } catch (d) {
      ht(n, o, d);
    }
  }
  var ty = !1;
  function UE(n, o) {
    if (Ud = Nl, n = Tg(), Ad(n)) {
      if ("selectionStart" in n) var c = { start: n.selectionStart, end: n.selectionEnd };
      else e: {
        c = (c = n.ownerDocument) && c.defaultView || window;
        var d = c.getSelection && c.getSelection();
        if (d && d.rangeCount !== 0) {
          c = d.anchorNode;
          var x = d.anchorOffset, S = d.focusNode;
          d = d.focusOffset;
          try {
            c.nodeType, S.nodeType;
          } catch {
            c = null;
            break e;
          }
          var j = 0, V = -1, X = -1, de = 0, ge = 0, xe = n, me = null;
          t: for (; ; ) {
            for (var ke; xe !== c || x !== 0 && xe.nodeType !== 3 || (V = j + x), xe !== S || d !== 0 && xe.nodeType !== 3 || (X = j + d), xe.nodeType === 3 && (j += xe.nodeValue.length), (ke = xe.firstChild) !== null; )
              me = xe, xe = ke;
            for (; ; ) {
              if (xe === n) break t;
              if (me === c && ++de === x && (V = j), me === S && ++ge === d && (X = j), (ke = xe.nextSibling) !== null) break;
              xe = me, me = xe.parentNode;
            }
            xe = ke;
          }
          c = V === -1 || X === -1 ? null : { start: V, end: X };
        } else c = null;
      }
      c = c || { start: 0, end: 0 };
    } else c = null;
    for (Wd = { focusedElem: n, selectionRange: c }, Nl = !1, Se = o; Se !== null; ) if (o = Se, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, Se = n;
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
              var Pe = Ee.memoizedProps, vt = Ee.memoizedState, re = o.stateNode, te = re.getSnapshotBeforeUpdate(o.elementType === o.type ? Pe : Yn(o.type, Pe), vt);
              re.__reactInternalSnapshotBeforeUpdate = te;
            }
            break;
          case 3:
            var se = o.stateNode.containerInfo;
            se.nodeType === 1 ? se.textContent = "" : se.nodeType === 9 && se.documentElement && se.removeChild(se.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(r(163));
        }
      } catch (be) {
        ht(o, o.return, be);
      }
      if (n = o.sibling, n !== null) {
        n.return = o.return, Se = n;
        break;
      }
      Se = o.return;
    }
    return Ee = ty, ty = !1, Ee;
  }
  function _a(n, o, c) {
    var d = o.updateQueue;
    if (d = d !== null ? d.lastEffect : null, d !== null) {
      var x = d = d.next;
      do {
        if ((x.tag & n) === n) {
          var S = x.destroy;
          x.destroy = void 0, S !== void 0 && Tf(o, c, S);
        }
        x = x.next;
      } while (x !== d);
    }
  }
  function cc(n, o) {
    if (o = o.updateQueue, o = o !== null ? o.lastEffect : null, o !== null) {
      var c = o = o.next;
      do {
        if ((c.tag & n) === n) {
          var d = c.create;
          c.destroy = d();
        }
        c = c.next;
      } while (c !== o);
    }
  }
  function Df(n) {
    var o = n.ref;
    if (o !== null) {
      var c = n.stateNode;
      switch (n.tag) {
        case 5:
          n = c;
          break;
        default:
          n = c;
      }
      typeof o == "function" ? o(n) : o.current = n;
    }
  }
  function ny(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, ny(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[cr], delete o[fa], delete o[qd], delete o[EE], delete o[ME])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function ry(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function oy(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || ry(n.return)) return null;
        n = n.return;
      }
      for (n.sibling.return = n.return, n = n.sibling; n.tag !== 5 && n.tag !== 6 && n.tag !== 18; ) {
        if (n.flags & 2 || n.child === null || n.tag === 4) continue e;
        n.child.return = n, n = n.child;
      }
      if (!(n.flags & 2)) return n.stateNode;
    }
  }
  function zf(n, o, c) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? c.nodeType === 8 ? c.parentNode.insertBefore(n, o) : c.insertBefore(n, o) : (c.nodeType === 8 ? (o = c.parentNode, o.insertBefore(n, c)) : (o = c, o.appendChild(n)), c = c._reactRootContainer, c != null || o.onclick !== null || (o.onclick = Fl));
    else if (d !== 4 && (n = n.child, n !== null)) for (zf(n, o, c), n = n.sibling; n !== null; ) zf(n, o, c), n = n.sibling;
  }
  function Af(n, o, c) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? c.insertBefore(n, o) : c.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (Af(n, o, c), n = n.sibling; n !== null; ) Af(n, o, c), n = n.sibling;
  }
  var Ht = null, Gn = !1;
  function yo(n, o, c) {
    for (c = c.child; c !== null; ) iy(n, o, c), c = c.sibling;
  }
  function iy(n, o, c) {
    if (xn && typeof xn.onCommitFiberUnmount == "function") try {
      xn.onCommitFiberUnmount(Oi, c);
    } catch {
    }
    switch (c.tag) {
      case 5:
        Qt || is(c, o);
      case 6:
        var d = Ht, x = Gn;
        Ht = null, yo(n, o, c), Ht = d, Gn = x, Ht !== null && (Gn ? (n = Ht, c = c.stateNode, n.nodeType === 8 ? n.parentNode.removeChild(c) : n.removeChild(c)) : Ht.removeChild(c.stateNode));
        break;
      case 18:
        Ht !== null && (Gn ? (n = Ht, c = c.stateNode, n.nodeType === 8 ? Xd(n.parentNode, c) : n.nodeType === 1 && Xd(n, c), ta(n)) : Xd(Ht, c.stateNode));
        break;
      case 4:
        d = Ht, x = Gn, Ht = c.stateNode.containerInfo, Gn = !0, yo(n, o, c), Ht = d, Gn = x;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Qt && (d = c.updateQueue, d !== null && (d = d.lastEffect, d !== null))) {
          x = d = d.next;
          do {
            var S = x, j = S.destroy;
            S = S.tag, j !== void 0 && ((S & 2) !== 0 || (S & 4) !== 0) && Tf(c, o, j), x = x.next;
          } while (x !== d);
        }
        yo(n, o, c);
        break;
      case 1:
        if (!Qt && (is(c, o), d = c.stateNode, typeof d.componentWillUnmount == "function")) try {
          d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
        } catch (V) {
          ht(c, o, V);
        }
        yo(n, o, c);
        break;
      case 21:
        yo(n, o, c);
        break;
      case 22:
        c.mode & 1 ? (Qt = (d = Qt) || c.memoizedState !== null, yo(n, o, c), Qt = d) : yo(n, o, c);
        break;
      default:
        yo(n, o, c);
    }
  }
  function sy(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var c = n.stateNode;
      c === null && (c = n.stateNode = new BE()), o.forEach(function(d) {
        var x = JE.bind(null, n, d);
        c.has(d) || (c.add(d), d.then(x, x));
      });
    }
  }
  function Xn(n, o) {
    var c = o.deletions;
    if (c !== null) for (var d = 0; d < c.length; d++) {
      var x = c[d];
      try {
        var S = n, j = o, V = j;
        e: for (; V !== null; ) {
          switch (V.tag) {
            case 5:
              Ht = V.stateNode, Gn = !1;
              break e;
            case 3:
              Ht = V.stateNode.containerInfo, Gn = !0;
              break e;
            case 4:
              Ht = V.stateNode.containerInfo, Gn = !0;
              break e;
          }
          V = V.return;
        }
        if (Ht === null) throw Error(r(160));
        iy(S, j, x), Ht = null, Gn = !1;
        var X = x.alternate;
        X !== null && (X.return = null), x.return = null;
      } catch (de) {
        ht(x, o, de);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) ay(o, n), o = o.sibling;
  }
  function ay(n, o) {
    var c = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Xn(o, n), fr(n), d & 4) {
          try {
            _a(3, n, n.return), cc(3, n);
          } catch (Pe) {
            ht(n, n.return, Pe);
          }
          try {
            _a(5, n, n.return);
          } catch (Pe) {
            ht(n, n.return, Pe);
          }
        }
        break;
      case 1:
        Xn(o, n), fr(n), d & 512 && c !== null && is(c, c.return);
        break;
      case 5:
        if (Xn(o, n), fr(n), d & 512 && c !== null && is(c, c.return), n.flags & 32) {
          var x = n.stateNode;
          try {
            yn(x, "");
          } catch (Pe) {
            ht(n, n.return, Pe);
          }
        }
        if (d & 4 && (x = n.stateNode, x != null)) {
          var S = n.memoizedProps, j = c !== null ? c.memoizedProps : S, V = n.type, X = n.updateQueue;
          if (n.updateQueue = null, X !== null) try {
            V === "input" && S.type === "radio" && S.name != null && Ie(x, S), Bo(V, j);
            var de = Bo(V, S);
            for (j = 0; j < X.length; j += 2) {
              var ge = X[j], xe = X[j + 1];
              ge === "style" ? Vo(x, xe) : ge === "dangerouslySetInnerHTML" ? Jr(x, xe) : ge === "children" ? yn(x, xe) : E(x, ge, xe, de);
            }
            switch (V) {
              case "input":
                Ae(x, S);
                break;
              case "textarea":
                on(x, S);
                break;
              case "select":
                var me = x._wrapperState.wasMultiple;
                x._wrapperState.wasMultiple = !!S.multiple;
                var ke = S.value;
                ke != null ? tt(x, !!S.multiple, ke, !1) : me !== !!S.multiple && (S.defaultValue != null ? tt(
                  x,
                  !!S.multiple,
                  S.defaultValue,
                  !0
                ) : tt(x, !!S.multiple, S.multiple ? [] : "", !1));
            }
            x[fa] = S;
          } catch (Pe) {
            ht(n, n.return, Pe);
          }
        }
        break;
      case 6:
        if (Xn(o, n), fr(n), d & 4) {
          if (n.stateNode === null) throw Error(r(162));
          x = n.stateNode, S = n.memoizedProps;
          try {
            x.nodeValue = S;
          } catch (Pe) {
            ht(n, n.return, Pe);
          }
        }
        break;
      case 3:
        if (Xn(o, n), fr(n), d & 4 && c !== null && c.memoizedState.isDehydrated) try {
          ta(o.containerInfo);
        } catch (Pe) {
          ht(n, n.return, Pe);
        }
        break;
      case 4:
        Xn(o, n), fr(n);
        break;
      case 13:
        Xn(o, n), fr(n), x = n.child, x.flags & 8192 && (S = x.memoizedState !== null, x.stateNode.isHidden = S, !S || x.alternate !== null && x.alternate.memoizedState !== null || (Lf = Ne())), d & 4 && sy(n);
        break;
      case 22:
        if (ge = c !== null && c.memoizedState !== null, n.mode & 1 ? (Qt = (de = Qt) || ge, Xn(o, n), Qt = de) : Xn(o, n), fr(n), d & 8192) {
          if (de = n.memoizedState !== null, (n.stateNode.isHidden = de) && !ge && (n.mode & 1) !== 0) for (Se = n, ge = n.child; ge !== null; ) {
            for (xe = Se = ge; Se !== null; ) {
              switch (me = Se, ke = me.child, me.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  _a(4, me, me.return);
                  break;
                case 1:
                  is(me, me.return);
                  var Ee = me.stateNode;
                  if (typeof Ee.componentWillUnmount == "function") {
                    d = me, c = me.return;
                    try {
                      o = d, Ee.props = o.memoizedProps, Ee.state = o.memoizedState, Ee.componentWillUnmount();
                    } catch (Pe) {
                      ht(d, c, Pe);
                    }
                  }
                  break;
                case 5:
                  is(me, me.return);
                  break;
                case 22:
                  if (me.memoizedState !== null) {
                    uy(xe);
                    continue;
                  }
              }
              ke !== null ? (ke.return = me, Se = ke) : uy(xe);
            }
            ge = ge.sibling;
          }
          e: for (ge = null, xe = n; ; ) {
            if (xe.tag === 5) {
              if (ge === null) {
                ge = xe;
                try {
                  x = xe.stateNode, de ? (S = x.style, typeof S.setProperty == "function" ? S.setProperty("display", "none", "important") : S.display = "none") : (V = xe.stateNode, X = xe.memoizedProps.style, j = X != null && X.hasOwnProperty("display") ? X.display : null, V.style.display = Ho("display", j));
                } catch (Pe) {
                  ht(n, n.return, Pe);
                }
              }
            } else if (xe.tag === 6) {
              if (ge === null) try {
                xe.stateNode.nodeValue = de ? "" : xe.memoizedProps;
              } catch (Pe) {
                ht(n, n.return, Pe);
              }
            } else if ((xe.tag !== 22 && xe.tag !== 23 || xe.memoizedState === null || xe === n) && xe.child !== null) {
              xe.child.return = xe, xe = xe.child;
              continue;
            }
            if (xe === n) break e;
            for (; xe.sibling === null; ) {
              if (xe.return === null || xe.return === n) break e;
              ge === xe && (ge = null), xe = xe.return;
            }
            ge === xe && (ge = null), xe.sibling.return = xe.return, xe = xe.sibling;
          }
        }
        break;
      case 19:
        Xn(o, n), fr(n), d & 4 && sy(n);
        break;
      case 21:
        break;
      default:
        Xn(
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
          for (var c = n.return; c !== null; ) {
            if (ry(c)) {
              var d = c;
              break e;
            }
            c = c.return;
          }
          throw Error(r(160));
        }
        switch (d.tag) {
          case 5:
            var x = d.stateNode;
            d.flags & 32 && (yn(x, ""), d.flags &= -33);
            var S = oy(n);
            Af(n, S, x);
            break;
          case 3:
          case 4:
            var j = d.stateNode.containerInfo, V = oy(n);
            zf(n, V, j);
            break;
          default:
            throw Error(r(161));
        }
      } catch (X) {
        ht(n, n.return, X);
      }
      n.flags &= -3;
    }
    o & 4096 && (n.flags &= -4097);
  }
  function WE(n, o, c) {
    Se = n, ly(n);
  }
  function ly(n, o, c) {
    for (var d = (n.mode & 1) !== 0; Se !== null; ) {
      var x = Se, S = x.child;
      if (x.tag === 22 && d) {
        var j = x.memoizedState !== null || lc;
        if (!j) {
          var V = x.alternate, X = V !== null && V.memoizedState !== null || Qt;
          V = lc;
          var de = Qt;
          if (lc = j, (Qt = X) && !de) for (Se = x; Se !== null; ) j = Se, X = j.child, j.tag === 22 && j.memoizedState !== null ? dy(x) : X !== null ? (X.return = j, Se = X) : dy(x);
          for (; S !== null; ) Se = S, ly(S), S = S.sibling;
          Se = x, lc = V, Qt = de;
        }
        cy(n);
      } else (x.subtreeFlags & 8772) !== 0 && S !== null ? (S.return = x, Se = S) : cy(n);
    }
  }
  function cy(n) {
    for (; Se !== null; ) {
      var o = Se;
      if ((o.flags & 8772) !== 0) {
        var c = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              Qt || cc(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !Qt) if (c === null) d.componentDidMount();
              else {
                var x = o.elementType === o.type ? c.memoizedProps : Yn(o.type, c.memoizedProps);
                d.componentDidUpdate(x, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var S = o.updateQueue;
              S !== null && u0(o, S, d);
              break;
            case 3:
              var j = o.updateQueue;
              if (j !== null) {
                if (c = null, o.child !== null) switch (o.child.tag) {
                  case 5:
                    c = o.child.stateNode;
                    break;
                  case 1:
                    c = o.child.stateNode;
                }
                u0(o, j, c);
              }
              break;
            case 5:
              var V = o.stateNode;
              if (c === null && o.flags & 4) {
                c = V;
                var X = o.memoizedProps;
                switch (o.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    X.autoFocus && c.focus();
                    break;
                  case "img":
                    X.src && (c.src = X.src);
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
                    var xe = ge.dehydrated;
                    xe !== null && ta(xe);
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
          Qt || o.flags & 512 && Df(o);
        } catch (me) {
          ht(o, o.return, me);
        }
      }
      if (o === n) {
        Se = null;
        break;
      }
      if (c = o.sibling, c !== null) {
        c.return = o.return, Se = c;
        break;
      }
      Se = o.return;
    }
  }
  function uy(n) {
    for (; Se !== null; ) {
      var o = Se;
      if (o === n) {
        Se = null;
        break;
      }
      var c = o.sibling;
      if (c !== null) {
        c.return = o.return, Se = c;
        break;
      }
      Se = o.return;
    }
  }
  function dy(n) {
    for (; Se !== null; ) {
      var o = Se;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var c = o.return;
            try {
              cc(4, o);
            } catch (X) {
              ht(o, c, X);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var x = o.return;
              try {
                d.componentDidMount();
              } catch (X) {
                ht(o, x, X);
              }
            }
            var S = o.return;
            try {
              Df(o);
            } catch (X) {
              ht(o, S, X);
            }
            break;
          case 5:
            var j = o.return;
            try {
              Df(o);
            } catch (X) {
              ht(o, j, X);
            }
        }
      } catch (X) {
        ht(o, o.return, X);
      }
      if (o === n) {
        Se = null;
        break;
      }
      var V = o.sibling;
      if (V !== null) {
        V.return = o.return, Se = V;
        break;
      }
      Se = o.return;
    }
  }
  var YE = Math.ceil, uc = N.ReactCurrentDispatcher, Of = N.ReactCurrentOwner, zn = N.ReactCurrentBatchConfig, qe = 0, zt = null, _t = null, Vt = 0, Sn = 0, ss = fo(0), Nt = 0, Sa = null, ni = 0, dc = 0, $f = 0, Ca = null, dn = null, Lf = 0, as = 1 / 0, zr = null, fc = !1, Ff = null, vo = null, pc = !1, xo = null, hc = 0, Ea = 0, Hf = null, mc = -1, gc = 0;
  function rn() {
    return (qe & 6) !== 0 ? Ne() : mc !== -1 ? mc : mc = Ne();
  }
  function wo(n) {
    return (n.mode & 1) === 0 ? 1 : (qe & 2) !== 0 && Vt !== 0 ? Vt & -Vt : PE.transition !== null ? (gc === 0 && (gc = Cl()), gc) : (n = Ze, n !== 0 || (n = window.event, n = n === void 0 ? 16 : pg(n.type)), n);
  }
  function qn(n, o, c, d) {
    if (50 < Ea) throw Ea = 0, Hf = null, Error(r(185));
    Xo(n, c, d), ((qe & 2) === 0 || n !== zt) && (n === zt && ((qe & 2) === 0 && (dc |= c), Nt === 4 && bo(n, Vt)), fn(n, d), c === 1 && qe === 0 && (o.mode & 1) === 0 && (as = Ne() + 500, Ul && ho()));
  }
  function fn(n, o) {
    var c = n.callbackNode;
    Sl(n, o);
    var d = Mr(n, n === zt ? Vt : 0);
    if (d === 0) c !== null && en(c), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (c != null && en(c), o === 1) n.tag === 0 ? NE(py.bind(null, n)) : Zg(py.bind(null, n)), SE(function() {
        (qe & 6) === 0 && ho();
      }), c = null;
      else {
        switch (ig(d)) {
          case 1:
            c = an;
            break;
          case 4:
            c = yt;
            break;
          case 16:
            c = Er;
            break;
          case 536870912:
            c = _l;
            break;
          default:
            c = Er;
        }
        c = by(c, fy.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = c;
    }
  }
  function fy(n, o) {
    if (mc = -1, gc = 0, (qe & 6) !== 0) throw Error(r(327));
    var c = n.callbackNode;
    if (ls() && n.callbackNode !== c) return null;
    var d = Mr(n, n === zt ? Vt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = yc(n, d);
    else {
      o = d;
      var x = qe;
      qe |= 2;
      var S = my();
      (zt !== n || Vt !== o) && (zr = null, as = Ne() + 500, oi(n, o));
      do
        try {
          qE();
          break;
        } catch (V) {
          hy(n, V);
        }
      while (!0);
      of(), uc.current = S, qe = x, _t !== null ? o = 0 : (zt = null, Vt = 0, o = Nt);
    }
    if (o !== 0) {
      if (o === 2 && (x = Ks(n), x !== 0 && (d = x, o = Vf(n, x))), o === 1) throw c = Sa, oi(n, 0), bo(n, d), fn(n, Ne()), c;
      if (o === 6) bo(n, d);
      else {
        if (x = n.current.alternate, (d & 30) === 0 && !GE(x) && (o = yc(n, d), o === 2 && (S = Ks(n), S !== 0 && (d = S, o = Vf(n, S))), o === 1)) throw c = Sa, oi(n, 0), bo(n, d), fn(n, Ne()), c;
        switch (n.finishedWork = x, n.finishedLanes = d, o) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            ii(n, dn, zr);
            break;
          case 3:
            if (bo(n, d), (d & 130023424) === d && (o = Lf + 500 - Ne(), 10 < o)) {
              if (Mr(n, 0) !== 0) break;
              if (x = n.suspendedLanes, (x & d) !== d) {
                rn(), n.pingedLanes |= n.suspendedLanes & x;
                break;
              }
              n.timeoutHandle = Gd(ii.bind(null, n, dn, zr), o);
              break;
            }
            ii(n, dn, zr);
            break;
          case 4:
            if (bo(n, d), (d & 4194240) === d) break;
            for (o = n.eventTimes, x = -1; 0 < d; ) {
              var j = 31 - wn(d);
              S = 1 << j, j = o[j], j > x && (x = j), d &= ~S;
            }
            if (d = x, d = Ne() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * YE(d / 1960)) - d, 10 < d) {
              n.timeoutHandle = Gd(ii.bind(null, n, dn, zr), d);
              break;
            }
            ii(n, dn, zr);
            break;
          case 5:
            ii(n, dn, zr);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return fn(n, Ne()), n.callbackNode === c ? fy.bind(null, n) : null;
  }
  function Vf(n, o) {
    var c = Ca;
    return n.current.memoizedState.isDehydrated && (oi(n, o).flags |= 256), n = yc(n, o), n !== 2 && (o = dn, dn = c, o !== null && Bf(o)), n;
  }
  function Bf(n) {
    dn === null ? dn = n : dn.push.apply(dn, n);
  }
  function GE(n) {
    for (var o = n; ; ) {
      if (o.flags & 16384) {
        var c = o.updateQueue;
        if (c !== null && (c = c.stores, c !== null)) for (var d = 0; d < c.length; d++) {
          var x = c[d], S = x.getSnapshot;
          x = x.value;
          try {
            if (!Un(S(), x)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (c = o.child, o.subtreeFlags & 16384 && c !== null) c.return = o, o = c;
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
    for (o &= ~$f, o &= ~dc, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var c = 31 - wn(o), d = 1 << c;
      n[c] = -1, o &= ~d;
    }
  }
  function py(n) {
    if ((qe & 6) !== 0) throw Error(r(327));
    ls();
    var o = Mr(n, 0);
    if ((o & 1) === 0) return fn(n, Ne()), null;
    var c = yc(n, o);
    if (n.tag !== 0 && c === 2) {
      var d = Ks(n);
      d !== 0 && (o = d, c = Vf(n, d));
    }
    if (c === 1) throw c = Sa, oi(n, 0), bo(n, o), fn(n, Ne()), c;
    if (c === 6) throw Error(r(345));
    return n.finishedWork = n.current.alternate, n.finishedLanes = o, ii(n, dn, zr), fn(n, Ne()), null;
  }
  function Uf(n, o) {
    var c = qe;
    qe |= 1;
    try {
      return n(o);
    } finally {
      qe = c, qe === 0 && (as = Ne() + 500, Ul && ho());
    }
  }
  function ri(n) {
    xo !== null && xo.tag === 0 && (qe & 6) === 0 && ls();
    var o = qe;
    qe |= 1;
    var c = zn.transition, d = Ze;
    try {
      if (zn.transition = null, Ze = 1, n) return n();
    } finally {
      Ze = d, zn.transition = c, qe = o, (qe & 6) === 0 && ho();
    }
  }
  function Wf() {
    Sn = ss.current, st(ss);
  }
  function oi(n, o) {
    n.finishedWork = null, n.finishedLanes = 0;
    var c = n.timeoutHandle;
    if (c !== -1 && (n.timeoutHandle = -1, _E(c)), _t !== null) for (c = _t.return; c !== null; ) {
      var d = c;
      switch (Jd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && Vl();
          break;
        case 3:
          rs(), st(ln), st(Xt), pf();
          break;
        case 5:
          df(d);
          break;
        case 4:
          rs();
          break;
        case 13:
          st(dt);
          break;
        case 19:
          st(dt);
          break;
        case 10:
          sf(d.type._context);
          break;
        case 22:
        case 23:
          Wf();
      }
      c = c.return;
    }
    if (zt = n, _t = n = ko(n.current, null), Vt = Sn = o, Nt = 0, Sa = null, $f = dc = ni = 0, dn = Ca = null, Jo !== null) {
      for (o = 0; o < Jo.length; o++) if (c = Jo[o], d = c.interleaved, d !== null) {
        c.interleaved = null;
        var x = d.next, S = c.pending;
        if (S !== null) {
          var j = S.next;
          S.next = x, d.next = j;
        }
        c.pending = d;
      }
      Jo = null;
    }
    return n;
  }
  function hy(n, o) {
    do {
      var c = _t;
      try {
        if (of(), ec.current = oc, tc) {
          for (var d = ft.memoizedState; d !== null; ) {
            var x = d.queue;
            x !== null && (x.pending = null), d = d.next;
          }
          tc = !1;
        }
        if (ti = 0, Dt = Mt = ft = null, va = !1, xa = 0, Of.current = null, c === null || c.return === null) {
          Nt = 1, Sa = o, _t = null;
          break;
        }
        e: {
          var S = n, j = c.return, V = c, X = o;
          if (o = Vt, V.flags |= 32768, X !== null && typeof X == "object" && typeof X.then == "function") {
            var de = X, ge = V, xe = ge.tag;
            if ((ge.mode & 1) === 0 && (xe === 0 || xe === 11 || xe === 15)) {
              var me = ge.alternate;
              me ? (ge.updateQueue = me.updateQueue, ge.memoizedState = me.memoizedState, ge.lanes = me.lanes) : (ge.updateQueue = null, ge.memoizedState = null);
            }
            var ke = L0(j);
            if (ke !== null) {
              ke.flags &= -257, F0(ke, j, V, S, o), ke.mode & 1 && $0(S, de, o), o = ke, X = de;
              var Ee = o.updateQueue;
              if (Ee === null) {
                var Pe = /* @__PURE__ */ new Set();
                Pe.add(X), o.updateQueue = Pe;
              } else Ee.add(X);
              break e;
            } else {
              if ((o & 1) === 0) {
                $0(S, de, o), Yf();
                break e;
              }
              X = Error(r(426));
            }
          } else if (ct && V.mode & 1) {
            var vt = L0(j);
            if (vt !== null) {
              (vt.flags & 65536) === 0 && (vt.flags |= 256), F0(vt, j, V, S, o), nf(os(X, V));
              break e;
            }
          }
          S = X = os(X, V), Nt !== 4 && (Nt = 2), Ca === null ? Ca = [S] : Ca.push(S), S = j;
          do {
            switch (S.tag) {
              case 3:
                S.flags |= 65536, o &= -o, S.lanes |= o;
                var re = A0(S, X, o);
                c0(S, re);
                break e;
              case 1:
                V = X;
                var te = S.type, se = S.stateNode;
                if ((S.flags & 128) === 0 && (typeof te.getDerivedStateFromError == "function" || se !== null && typeof se.componentDidCatch == "function" && (vo === null || !vo.has(se)))) {
                  S.flags |= 65536, o &= -o, S.lanes |= o;
                  var be = O0(S, V, o);
                  c0(S, be);
                  break e;
                }
            }
            S = S.return;
          } while (S !== null);
        }
        yy(c);
      } catch (Re) {
        o = Re, _t === c && c !== null && (_t = c = c.return);
        continue;
      }
      break;
    } while (!0);
  }
  function my() {
    var n = uc.current;
    return uc.current = oc, n === null ? oc : n;
  }
  function Yf() {
    (Nt === 0 || Nt === 3 || Nt === 2) && (Nt = 4), zt === null || (ni & 268435455) === 0 && (dc & 268435455) === 0 || bo(zt, Vt);
  }
  function yc(n, o) {
    var c = qe;
    qe |= 2;
    var d = my();
    (zt !== n || Vt !== o) && (zr = null, oi(n, o));
    do
      try {
        XE();
        break;
      } catch (x) {
        hy(n, x);
      }
    while (!0);
    if (of(), qe = c, uc.current = d, _t !== null) throw Error(r(261));
    return zt = null, Vt = 0, Nt;
  }
  function XE() {
    for (; _t !== null; ) gy(_t);
  }
  function qE() {
    for (; _t !== null && !Me(); ) gy(_t);
  }
  function gy(n) {
    var o = wy(n.alternate, n, Sn);
    n.memoizedProps = n.pendingProps, o === null ? yy(n) : _t = o, Of.current = null;
  }
  function yy(n) {
    var o = n;
    do {
      var c = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (c = HE(c, o, Sn), c !== null) {
          _t = c;
          return;
        }
      } else {
        if (c = VE(c, o), c !== null) {
          c.flags &= 32767, _t = c;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          Nt = 6, _t = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        _t = o;
        return;
      }
      _t = o = n;
    } while (o !== null);
    Nt === 0 && (Nt = 5);
  }
  function ii(n, o, c) {
    var d = Ze, x = zn.transition;
    try {
      zn.transition = null, Ze = 1, KE(n, o, c, d);
    } finally {
      zn.transition = x, Ze = d;
    }
    return null;
  }
  function KE(n, o, c, d) {
    do
      ls();
    while (xo !== null);
    if ((qe & 6) !== 0) throw Error(r(327));
    c = n.finishedWork;
    var x = n.finishedLanes;
    if (c === null) return null;
    if (n.finishedWork = null, n.finishedLanes = 0, c === n.current) throw Error(r(177));
    n.callbackNode = null, n.callbackPriority = 0;
    var S = c.lanes | c.childLanes;
    if (kd(n, S), n === zt && (_t = zt = null, Vt = 0), (c.subtreeFlags & 2064) === 0 && (c.flags & 2064) === 0 || pc || (pc = !0, by(Er, function() {
      return ls(), null;
    })), S = (c.flags & 15990) !== 0, (c.subtreeFlags & 15990) !== 0 || S) {
      S = zn.transition, zn.transition = null;
      var j = Ze;
      Ze = 1;
      var V = qe;
      qe |= 4, Of.current = null, UE(n, c), ay(c, n), gE(Wd), Nl = !!Ud, Wd = Ud = null, n.current = c, WE(c), Te(), qe = V, Ze = j, zn.transition = S;
    } else n.current = c;
    if (pc && (pc = !1, xo = n, hc = x), S = n.pendingLanes, S === 0 && (vo = null), yd(c.stateNode), fn(n, Ne()), o !== null) for (d = n.onRecoverableError, c = 0; c < o.length; c++) x = o[c], d(x.value, { componentStack: x.stack, digest: x.digest });
    if (fc) throw fc = !1, n = Ff, Ff = null, n;
    return (hc & 1) !== 0 && n.tag !== 0 && ls(), S = n.pendingLanes, (S & 1) !== 0 ? n === Hf ? Ea++ : (Ea = 0, Hf = n) : Ea = 0, ho(), null;
  }
  function ls() {
    if (xo !== null) {
      var n = ig(hc), o = zn.transition, c = Ze;
      try {
        if (zn.transition = null, Ze = 16 > n ? 16 : n, xo === null) var d = !1;
        else {
          if (n = xo, xo = null, hc = 0, (qe & 6) !== 0) throw Error(r(331));
          var x = qe;
          for (qe |= 4, Se = n.current; Se !== null; ) {
            var S = Se, j = S.child;
            if ((Se.flags & 16) !== 0) {
              var V = S.deletions;
              if (V !== null) {
                for (var X = 0; X < V.length; X++) {
                  var de = V[X];
                  for (Se = de; Se !== null; ) {
                    var ge = Se;
                    switch (ge.tag) {
                      case 0:
                      case 11:
                      case 15:
                        _a(8, ge, S);
                    }
                    var xe = ge.child;
                    if (xe !== null) xe.return = ge, Se = xe;
                    else for (; Se !== null; ) {
                      ge = Se;
                      var me = ge.sibling, ke = ge.return;
                      if (ny(ge), ge === de) {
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
                  var Pe = Ee.child;
                  if (Pe !== null) {
                    Ee.child = null;
                    do {
                      var vt = Pe.sibling;
                      Pe.sibling = null, Pe = vt;
                    } while (Pe !== null);
                  }
                }
                Se = S;
              }
            }
            if ((S.subtreeFlags & 2064) !== 0 && j !== null) j.return = S, Se = j;
            else e: for (; Se !== null; ) {
              if (S = Se, (S.flags & 2048) !== 0) switch (S.tag) {
                case 0:
                case 11:
                case 15:
                  _a(9, S, S.return);
              }
              var re = S.sibling;
              if (re !== null) {
                re.return = S.return, Se = re;
                break e;
              }
              Se = S.return;
            }
          }
          var te = n.current;
          for (Se = te; Se !== null; ) {
            j = Se;
            var se = j.child;
            if ((j.subtreeFlags & 2064) !== 0 && se !== null) se.return = j, Se = se;
            else e: for (j = te; Se !== null; ) {
              if (V = Se, (V.flags & 2048) !== 0) try {
                switch (V.tag) {
                  case 0:
                  case 11:
                  case 15:
                    cc(9, V);
                }
              } catch (Re) {
                ht(V, V.return, Re);
              }
              if (V === j) {
                Se = null;
                break e;
              }
              var be = V.sibling;
              if (be !== null) {
                be.return = V.return, Se = be;
                break e;
              }
              Se = V.return;
            }
          }
          if (qe = x, ho(), xn && typeof xn.onPostCommitFiberRoot == "function") try {
            xn.onPostCommitFiberRoot(Oi, n);
          } catch {
          }
          d = !0;
        }
        return d;
      } finally {
        Ze = c, zn.transition = o;
      }
    }
    return !1;
  }
  function vy(n, o, c) {
    o = os(c, o), o = A0(n, o, 1), n = go(n, o, 1), o = rn(), n !== null && (Xo(n, 1, o), fn(n, o));
  }
  function ht(n, o, c) {
    if (n.tag === 3) vy(n, n, c);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        vy(o, n, c);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (vo === null || !vo.has(d))) {
          n = os(c, n), n = O0(o, n, 1), o = go(o, n, 1), n = rn(), o !== null && (Xo(o, 1, n), fn(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function QE(n, o, c) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = rn(), n.pingedLanes |= n.suspendedLanes & c, zt === n && (Vt & c) === c && (Nt === 4 || Nt === 3 && (Vt & 130023424) === Vt && 500 > Ne() - Lf ? oi(n, 0) : $f |= c), fn(n, o);
  }
  function xy(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = Li, Li <<= 1, (Li & 130023424) === 0 && (Li = 4194304)));
    var c = rn();
    n = Ir(n, o), n !== null && (Xo(n, o, c), fn(n, c));
  }
  function ZE(n) {
    var o = n.memoizedState, c = 0;
    o !== null && (c = o.retryLane), xy(n, c);
  }
  function JE(n, o) {
    var c = 0;
    switch (n.tag) {
      case 13:
        var d = n.stateNode, x = n.memoizedState;
        x !== null && (c = x.retryLane);
        break;
      case 19:
        d = n.stateNode;
        break;
      default:
        throw Error(r(314));
    }
    d !== null && d.delete(o), xy(n, c);
  }
  var wy;
  wy = function(n, o, c) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || ln.current) un = !0;
    else {
      if ((n.lanes & c) === 0 && (o.flags & 128) === 0) return un = !1, FE(n, o, c);
      un = (n.flags & 131072) !== 0;
    }
    else un = !1, ct && (o.flags & 1048576) !== 0 && Jg(o, Yl, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        ac(n, o), n = o.pendingProps;
        var x = Ki(o, Xt.current);
        ns(o, c), x = gf(null, o, d, n, x, c);
        var S = yf();
        return o.flags |= 1, typeof x == "object" && x !== null && typeof x.render == "function" && x.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, cn(d) ? (S = !0, Bl(o)) : S = !1, o.memoizedState = x.state !== null && x.state !== void 0 ? x.state : null, cf(o), x.updater = ic, o.stateNode = x, x._reactInternals = o, _f(o, d, n, c), o = Mf(null, o, d, !0, S, c)) : (o.tag = 0, ct && S && Zd(o), nn(null, o, x, c), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (ac(n, o), n = o.pendingProps, x = d._init, d = x(d._payload), o.type = d, x = o.tag = tM(d), n = Yn(d, n), x) {
            case 0:
              o = Ef(null, o, d, n, c);
              break e;
            case 1:
              o = Y0(null, o, d, n, c);
              break e;
            case 11:
              o = H0(null, o, d, n, c);
              break e;
            case 14:
              o = V0(null, o, d, Yn(d.type, n), c);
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
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Yn(d, x), Ef(n, o, d, x, c);
      case 1:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Yn(d, x), Y0(n, o, d, x, c);
      case 3:
        e: {
          if (G0(o), n === null) throw Error(r(387));
          d = o.pendingProps, S = o.memoizedState, x = S.element, l0(n, o), Zl(o, d, null, c);
          var j = o.memoizedState;
          if (d = j.element, S.isDehydrated) if (S = { element: d, isDehydrated: !1, cache: j.cache, pendingSuspenseBoundaries: j.pendingSuspenseBoundaries, transitions: j.transitions }, o.updateQueue.baseState = S, o.memoizedState = S, o.flags & 256) {
            x = os(Error(r(423)), o), o = X0(n, o, d, c, x);
            break e;
          } else if (d !== x) {
            x = os(Error(r(424)), o), o = X0(n, o, d, c, x);
            break e;
          } else for (_n = uo(o.stateNode.containerInfo.firstChild), kn = o, ct = !0, Wn = null, c = s0(o, null, d, c), o.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
          else {
            if (Ji(), d === x) {
              o = Dr(n, o, c);
              break e;
            }
            nn(n, o, d, c);
          }
          o = o.child;
        }
        return o;
      case 5:
        return d0(o), n === null && tf(o), d = o.type, x = o.pendingProps, S = n !== null ? n.memoizedProps : null, j = x.children, Yd(d, x) ? j = null : S !== null && Yd(d, S) && (o.flags |= 32), W0(n, o), nn(n, o, j, c), o.child;
      case 6:
        return n === null && tf(o), null;
      case 13:
        return q0(n, o, c);
      case 4:
        return uf(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = es(o, null, d, c) : nn(n, o, d, c), o.child;
      case 11:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Yn(d, x), H0(n, o, d, x, c);
      case 7:
        return nn(n, o, o.pendingProps, c), o.child;
      case 8:
        return nn(n, o, o.pendingProps.children, c), o.child;
      case 12:
        return nn(n, o, o.pendingProps.children, c), o.child;
      case 10:
        e: {
          if (d = o.type._context, x = o.pendingProps, S = o.memoizedProps, j = x.value, nt(ql, d._currentValue), d._currentValue = j, S !== null) if (Un(S.value, j)) {
            if (S.children === x.children && !ln.current) {
              o = Dr(n, o, c);
              break e;
            }
          } else for (S = o.child, S !== null && (S.return = o); S !== null; ) {
            var V = S.dependencies;
            if (V !== null) {
              j = S.child;
              for (var X = V.firstContext; X !== null; ) {
                if (X.context === d) {
                  if (S.tag === 1) {
                    X = Tr(-1, c & -c), X.tag = 2;
                    var de = S.updateQueue;
                    if (de !== null) {
                      de = de.shared;
                      var ge = de.pending;
                      ge === null ? X.next = X : (X.next = ge.next, ge.next = X), de.pending = X;
                    }
                  }
                  S.lanes |= c, X = S.alternate, X !== null && (X.lanes |= c), af(
                    S.return,
                    c,
                    o
                  ), V.lanes |= c;
                  break;
                }
                X = X.next;
              }
            } else if (S.tag === 10) j = S.type === o.type ? null : S.child;
            else if (S.tag === 18) {
              if (j = S.return, j === null) throw Error(r(341));
              j.lanes |= c, V = j.alternate, V !== null && (V.lanes |= c), af(j, c, o), j = S.sibling;
            } else j = S.child;
            if (j !== null) j.return = S;
            else for (j = S; j !== null; ) {
              if (j === o) {
                j = null;
                break;
              }
              if (S = j.sibling, S !== null) {
                S.return = j.return, j = S;
                break;
              }
              j = j.return;
            }
            S = j;
          }
          nn(n, o, x.children, c), o = o.child;
        }
        return o;
      case 9:
        return x = o.type, d = o.pendingProps.children, ns(o, c), x = Tn(x), d = d(x), o.flags |= 1, nn(n, o, d, c), o.child;
      case 14:
        return d = o.type, x = Yn(d, o.pendingProps), x = Yn(d.type, x), V0(n, o, d, x, c);
      case 15:
        return B0(n, o, o.type, o.pendingProps, c);
      case 17:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Yn(d, x), ac(n, o), o.tag = 1, cn(d) ? (n = !0, Bl(o)) : n = !1, ns(o, c), D0(o, d, x), _f(o, d, x, c), Mf(null, o, d, !0, n, c);
      case 19:
        return Q0(n, o, c);
      case 22:
        return U0(n, o, c);
    }
    throw Error(r(156, o.tag));
  };
  function by(n, o) {
    return Gt(n, o);
  }
  function eM(n, o, c, d) {
    this.tag = n, this.key = c, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function An(n, o, c, d) {
    return new eM(n, o, c, d);
  }
  function Gf(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function tM(n) {
    if (typeof n == "function") return Gf(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === ee) return 11;
      if (n === B) return 14;
    }
    return 2;
  }
  function ko(n, o) {
    var c = n.alternate;
    return c === null ? (c = An(n.tag, o, n.key, n.mode), c.elementType = n.elementType, c.type = n.type, c.stateNode = n.stateNode, c.alternate = n, n.alternate = c) : (c.pendingProps = o, c.type = n.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null), c.flags = n.flags & 14680064, c.childLanes = n.childLanes, c.lanes = n.lanes, c.child = n.child, c.memoizedProps = n.memoizedProps, c.memoizedState = n.memoizedState, c.updateQueue = n.updateQueue, o = n.dependencies, c.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, c.sibling = n.sibling, c.index = n.index, c.ref = n.ref, c;
  }
  function vc(n, o, c, d, x, S) {
    var j = 2;
    if (d = n, typeof n == "function") Gf(n) && (j = 1);
    else if (typeof n == "string") j = 5;
    else e: switch (n) {
      case A:
        return si(c.children, x, S, o);
      case $:
        j = 8, x |= 8;
        break;
      case H:
        return n = An(12, c, o, x | 2), n.elementType = H, n.lanes = S, n;
      case W:
        return n = An(13, c, o, x), n.elementType = W, n.lanes = S, n;
      case R:
        return n = An(19, c, o, x), n.elementType = R, n.lanes = S, n;
      case U:
        return xc(c, x, S, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case J:
            j = 10;
            break e;
          case Y:
            j = 9;
            break e;
          case ee:
            j = 11;
            break e;
          case B:
            j = 14;
            break e;
          case F:
            j = 16, d = null;
            break e;
        }
        throw Error(r(130, n == null ? n : typeof n, ""));
    }
    return o = An(j, c, o, x), o.elementType = n, o.type = d, o.lanes = S, o;
  }
  function si(n, o, c, d) {
    return n = An(7, n, d, o), n.lanes = c, n;
  }
  function xc(n, o, c, d) {
    return n = An(22, n, d, o), n.elementType = U, n.lanes = c, n.stateNode = { isHidden: !1 }, n;
  }
  function Xf(n, o, c) {
    return n = An(6, n, null, o), n.lanes = c, n;
  }
  function qf(n, o, c) {
    return o = An(4, n.children !== null ? n.children : [], n.key, o), o.lanes = c, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function nM(n, o, c, d, x) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Go(0), this.expirationTimes = Go(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Go(0), this.identifierPrefix = d, this.onRecoverableError = x, this.mutableSourceEagerHydrationData = null;
  }
  function Kf(n, o, c, d, x, S, j, V, X) {
    return n = new nM(n, o, c, V, X), o === 1 ? (o = 1, S === !0 && (o |= 8)) : o = 0, S = An(3, null, null, o), n.current = S, S.stateNode = n, S.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null }, cf(S), n;
  }
  function rM(n, o, c) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: P, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: c };
  }
  function ky(n) {
    if (!n) return po;
    n = n._reactInternals;
    e: {
      if (Xe(n) !== n || n.tag !== 1) throw Error(r(170));
      var o = n;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if (cn(o.type)) {
              o = o.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        o = o.return;
      } while (o !== null);
      throw Error(r(171));
    }
    if (n.tag === 1) {
      var c = n.type;
      if (cn(c)) return Kg(n, c, o);
    }
    return o;
  }
  function _y(n, o, c, d, x, S, j, V, X) {
    return n = Kf(c, d, !0, n, x, S, j, V, X), n.context = ky(null), c = n.current, d = rn(), x = wo(c), S = Tr(d, x), S.callback = o ?? null, go(c, S, x), n.current.lanes = x, Xo(n, x, d), fn(n, d), n;
  }
  function wc(n, o, c, d) {
    var x = o.current, S = rn(), j = wo(x);
    return c = ky(c), o.context === null ? o.context = c : o.pendingContext = c, o = Tr(S, j), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = go(x, o, j), n !== null && (qn(n, x, j, S), Ql(n, x, j)), j;
  }
  function bc(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function Sy(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var c = n.retryLane;
      n.retryLane = c !== 0 && c < o ? c : o;
    }
  }
  function Qf(n, o) {
    Sy(n, o), (n = n.alternate) && Sy(n, o);
  }
  function oM() {
    return null;
  }
  var Cy = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Zf(n) {
    this._internalRoot = n;
  }
  kc.prototype.render = Zf.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    wc(n, o, null, null);
  }, kc.prototype.unmount = Zf.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      ri(function() {
        wc(null, n, null, null);
      }), o[Nr] = null;
    }
  };
  function kc(n) {
    this._internalRoot = n;
  }
  kc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = lg();
      n = { blockedOn: null, target: n, priority: o };
      for (var c = 0; c < ao.length && o !== 0 && o < ao[c].priority; c++) ;
      ao.splice(c, 0, n), c === 0 && dg(n);
    }
  };
  function Jf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function _c(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function Ey() {
  }
  function iM(n, o, c, d, x) {
    if (x) {
      if (typeof d == "function") {
        var S = d;
        d = function() {
          var de = bc(j);
          S.call(de);
        };
      }
      var j = _y(o, d, n, 0, null, !1, !1, "", Ey);
      return n._reactRootContainer = j, n[Nr] = j.current, ua(n.nodeType === 8 ? n.parentNode : n), ri(), j;
    }
    for (; x = n.lastChild; ) n.removeChild(x);
    if (typeof d == "function") {
      var V = d;
      d = function() {
        var de = bc(X);
        V.call(de);
      };
    }
    var X = Kf(n, 0, !1, null, null, !1, !1, "", Ey);
    return n._reactRootContainer = X, n[Nr] = X.current, ua(n.nodeType === 8 ? n.parentNode : n), ri(function() {
      wc(o, X, c, d);
    }), X;
  }
  function Sc(n, o, c, d, x) {
    var S = c._reactRootContainer;
    if (S) {
      var j = S;
      if (typeof x == "function") {
        var V = x;
        x = function() {
          var X = bc(j);
          V.call(X);
        };
      }
      wc(o, j, n, x);
    } else j = iM(c, o, n, x, d);
    return bc(j);
  }
  sg = function(n) {
    switch (n.tag) {
      case 3:
        var o = n.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var c = Yo(o.pendingLanes);
          c !== 0 && (Fi(o, c | 1), fn(o, Ne()), (qe & 6) === 0 && (as = Ne() + 500, ho()));
        }
        break;
      case 13:
        ri(function() {
          var d = Ir(n, 1);
          if (d !== null) {
            var x = rn();
            qn(d, n, 1, x);
          }
        }), Qf(n, 1);
    }
  }, _d = function(n) {
    if (n.tag === 13) {
      var o = Ir(n, 134217728);
      if (o !== null) {
        var c = rn();
        qn(o, n, 134217728, c);
      }
      Qf(n, 134217728);
    }
  }, ag = function(n) {
    if (n.tag === 13) {
      var o = wo(n), c = Ir(n, o);
      if (c !== null) {
        var d = rn();
        qn(c, n, o, d);
      }
      Qf(n, o);
    }
  }, lg = function() {
    return Ze;
  }, cg = function(n, o) {
    var c = Ze;
    try {
      return Ze = n, o();
    } finally {
      Ze = c;
    }
  }, eo = function(n, o, c) {
    switch (o) {
      case "input":
        if (Ae(n, c), o = c.name, c.type === "radio" && o != null) {
          for (c = n; c.parentNode; ) c = c.parentNode;
          for (c = c.querySelectorAll("input[name=" + JSON.stringify("" + o) + '][type="radio"]'), o = 0; o < c.length; o++) {
            var d = c[o];
            if (d !== n && d.form === n.form) {
              var x = Hl(d);
              if (!x) throw Error(r(90));
              le(d), Ae(d, x);
            }
          }
        }
        break;
      case "textarea":
        on(n, c);
        break;
      case "select":
        o = c.value, o != null && tt(n, !!c.multiple, o, !1);
    }
  }, to = Uf, zi = ri;
  var sM = { usingClientEntryPoint: !1, Events: [pa, Xi, Hl, Ti, Di, Uf] }, Ma = { findFiberByHostInstance: qo, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, aM = { bundleType: Ma.bundleType, version: Ma.version, rendererPackageName: Ma.rendererPackageName, rendererConfig: Ma.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: N.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = gt(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: Ma.findFiberByHostInstance || oM, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cc.isDisabled && Cc.supportsFiber) try {
      Oi = Cc.inject(aM), xn = Cc;
    } catch {
    }
  }
  return pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sM, pn.createPortal = function(n, o) {
    var c = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Jf(o)) throw Error(r(200));
    return rM(n, o, null, c);
  }, pn.createRoot = function(n, o) {
    if (!Jf(n)) throw Error(r(299));
    var c = !1, d = "", x = Cy;
    return o != null && (o.unstable_strictMode === !0 && (c = !0), o.identifierPrefix !== void 0 && (d = o.identifierPrefix), o.onRecoverableError !== void 0 && (x = o.onRecoverableError)), o = Kf(n, 1, !1, null, null, c, !1, d, x), n[Nr] = o.current, ua(n.nodeType === 8 ? n.parentNode : n), new Zf(o);
  }, pn.findDOMNode = function(n) {
    if (n == null) return null;
    if (n.nodeType === 1) return n;
    var o = n._reactInternals;
    if (o === void 0)
      throw typeof n.render == "function" ? Error(r(188)) : (n = Object.keys(n).join(","), Error(r(268, n)));
    return n = gt(o), n = n === null ? null : n.stateNode, n;
  }, pn.flushSync = function(n) {
    return ri(n);
  }, pn.hydrate = function(n, o, c) {
    if (!_c(o)) throw Error(r(200));
    return Sc(null, n, o, !0, c);
  }, pn.hydrateRoot = function(n, o, c) {
    if (!Jf(n)) throw Error(r(405));
    var d = c != null && c.hydratedSources || null, x = !1, S = "", j = Cy;
    if (c != null && (c.unstable_strictMode === !0 && (x = !0), c.identifierPrefix !== void 0 && (S = c.identifierPrefix), c.onRecoverableError !== void 0 && (j = c.onRecoverableError)), o = _y(o, null, n, 1, c ?? null, x, !1, S, j), n[Nr] = o.current, ua(n), d) for (n = 0; n < d.length; n++) c = d[n], x = c._getVersion, x = x(c._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [c, x] : o.mutableSourceEagerHydrationData.push(
      c,
      x
    );
    return new kc(o);
  }, pn.render = function(n, o, c) {
    if (!_c(o)) throw Error(r(200));
    return Sc(null, n, o, !1, c);
  }, pn.unmountComponentAtNode = function(n) {
    if (!_c(n)) throw Error(r(40));
    return n._reactRootContainer ? (ri(function() {
      Sc(null, null, n, !1, function() {
        n._reactRootContainer = null, n[Nr] = null;
      });
    }), !0) : !1;
  }, pn.unstable_batchedUpdates = Uf, pn.unstable_renderSubtreeIntoContainer = function(n, o, c, d) {
    if (!_c(c)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return Sc(n, o, c, !1, d);
  }, pn.version = "18.3.1-next-f1338f8080-20240426", pn;
}
var Oy;
function qx() {
  if (Oy) return rp.exports;
  Oy = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), rp.exports = vM(), rp.exports;
}
var $y;
function xM() {
  if ($y) return Mc;
  $y = 1;
  var e = qx();
  return Mc.createRoot = e.createRoot, Mc.hydrateRoot = e.hydrateRoot, Mc;
}
var wM = xM(), w = ol();
const Kx = /* @__PURE__ */ Xx(w), Mi = /* @__PURE__ */ dM({
  __proto__: null,
  default: Kx
}, [w]), bM = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function kM(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: bM(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const _M = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, SM = (e) => {
  const t = _M(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, Bp = (...e) => {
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
function sp(e) {
  return e != null;
}
function CM(e, t = {}) {
  var y, v;
  const r = t.attributeNames ?? {}, i = (k) => r[k] ?? k, s = e.size ?? e.width ?? cs.width, a = e.size ?? e.height ?? cs.height, l = ((y = e.aliases) == null ? void 0 : y.filter((k) => typeof k == "string" && k.trim() !== "").map((k) => `lucide-${k}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...l], p = ((v = t.className) == null ? void 0 : v.split(" ").filter(Boolean)) ?? [], f = t.includeDefaultClasses === !1 ? Bp(...p) : Bp("lucide", ...u, ...p);
  let m = t.strokeWidth ?? cs["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const k = Number(m) * Number(e.size ?? e.width ?? cs.width) / Number(t.size ?? t.width ?? cs.width);
    Number.isFinite(k) && (m = k);
  }
  return [
    "svg",
    {
      ...Object.entries(cs).reduce((k, [b, _]) => (k[i(b)] = _, k), {}),
      ..."color" in t && t.color && {
        [i("stroke")]: t.color
      },
      ..."size" in t && sp(t.size) && {
        [i("width")]: t.size,
        [i("height")]: t.size
      },
      ..."width" in t && sp(t.width) && {
        [i("width")]: t.width
      },
      ..."height" in t && sp(t.height) && {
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
      const [b, _, C] = k, M = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ..._ } : _;
      return C ? [b, M, C] : [b, M];
    })
  ];
}
function EM(e, t = {}) {
  return CM(e, {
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
const MM = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, NM = w.createContext({}), PM = () => w.useContext(NM), jM = w.forwardRef(
  ({
    color: e,
    size: t,
    width: r,
    height: i,
    strokeWidth: s,
    absoluteStrokeWidth: a,
    nonScalingStroke: l,
    className: u = "",
    children: p,
    iconNode: f = [],
    icon: m = {
      node: f,
      aliases: [],
      size: 24
    },
    ...g
  }, y) => {
    const {
      size: v = 24,
      strokeWidth: k = 2,
      absoluteStrokeWidth: b = !1,
      nonScalingStroke: _ = !1,
      color: C = "currentColor",
      className: M = ""
    } = PM() ?? {}, E = !!p || MM(g), [N, T, P = []] = EM(m, {
      color: e ?? C,
      width: r ?? t ?? v,
      height: i ?? t ?? v,
      strokeWidth: s ?? k,
      absoluteStrokeWidth: a ?? b,
      nonScalingStroke: l ?? _,
      className: Bp(M, u),
      hasA11yProp: E,
      attributes: g
    });
    return w.createElement(
      N,
      {
        ref: y,
        ...T
      },
      [
        ...P.map(([A, $]) => w.createElement(A, $)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function pe(e, t = [], r = []) {
  const i = typeof e == "string" ? kM(e, t, r) : e, s = w.forwardRef(
    ({ className: a, ...l }, u) => w.createElement(jM, {
      ref: u,
      icon: i,
      className: a,
      ...l
    })
  );
  return i.name && (s.displayName = SM(i.name)), s;
}
const Qx = {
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
Qx.node;
const Iu = pe(Qx), Zx = {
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
Zx.node;
const RM = pe(Zx), Jx = {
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
Jx.node;
const IM = pe(Jx), e1 = {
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
e1.node;
const TM = pe(e1), t1 = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
t1.node;
const DM = pe(t1), n1 = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
n1.node;
const zM = pe(n1), r1 = {
  name: "arrow-right-from-line",
  size: 24,
  node: [
    ["path", { d: "M3 5v14", key: "1nt18q" }],
    ["path", { d: "M21 12H7", key: "13ipq5" }],
    ["path", { d: "m15 18 6-6-6-6", key: "6tx3qv" }]
  ]
};
r1.node;
const AM = pe(r1), o1 = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
o1.node;
const OM = pe(o1), i1 = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
i1.node;
const $M = pe(i1), s1 = {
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
s1.node;
const LM = pe(s1), a1 = {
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
a1.node;
const FM = pe(a1), l1 = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
l1.node;
const HM = pe(l1), c1 = {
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
c1.node;
const VM = pe(c1), u1 = {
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
u1.node;
const d1 = pe(u1), f1 = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
f1.node;
const BM = pe(f1), p1 = {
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
p1.node;
const UM = pe(p1), h1 = {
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
h1.node;
const m1 = pe(h1), g1 = {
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
g1.node;
const WM = pe(g1), y1 = {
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
y1.node;
const Tu = pe(y1), v1 = {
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
v1.node;
const YM = pe(v1), x1 = {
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
x1.node;
const GM = pe(x1), w1 = {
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
w1.node;
const XM = pe(w1), b1 = {
  name: "calendar-check",
  size: 24,
  node: [
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" }],
    ["path", { d: "M3 9h18", key: "1pudct" }],
    ["path", { d: "m9 15 2 2 4-4", key: "1grp1n" }]
  ]
};
b1.node;
const qM = pe(b1), k1 = {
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
k1.node;
const _1 = pe(k1), S1 = {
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
S1.node;
const KM = pe(S1), C1 = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
C1.node;
const QM = pe(C1), E1 = {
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
E1.node;
const ZM = pe(E1), M1 = {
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
M1.node;
const JM = pe(M1), N1 = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
N1.node;
const eN = pe(N1), P1 = {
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
P1.node;
const tN = pe(P1), j1 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
j1.node;
const R1 = pe(j1), I1 = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
I1.node;
const T1 = pe(I1), D1 = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
D1.node;
const nN = pe(D1), z1 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
z1.node;
const A1 = pe(z1), O1 = {
  name: "chevron-up",
  size: 24,
  node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
};
O1.node;
const rN = pe(O1), $1 = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
$1.node;
const oN = pe($1), L1 = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
L1.node;
const zh = pe(L1), F1 = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
F1.node;
const H1 = pe(F1), V1 = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
V1.node;
const Ah = pe(V1), B1 = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
B1.node;
const iN = pe(B1), U1 = {
  name: "circle-slash",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }]
  ]
};
U1.node;
const sN = pe(U1), W1 = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
W1.node;
const aN = pe(W1), Y1 = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
Y1.node;
const lN = pe(Y1), G1 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
G1.node;
const Oh = pe(G1), X1 = {
  name: "corner-down-right",
  size: 24,
  node: [
    ["path", { d: "m15 10 5 5-5 5", key: "qqa56n" }],
    ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12", key: "z08zvw" }]
  ]
};
X1.node;
const cN = pe(X1), q1 = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
q1.node;
const uN = pe(q1), K1 = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
K1.node;
const dN = pe(K1), Q1 = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
Q1.node;
const fN = pe(Q1), Z1 = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
Z1.node;
const pN = pe(Z1), J1 = {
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
J1.node;
const hN = pe(J1), ew = {
  name: "eye-off",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
        key: "ct8e1f"
      }
    ],
    ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
    [
      "path",
      {
        d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
        key: "13bj9a"
      }
    ],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
ew.node;
const mN = pe(ew), tw = {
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
const gN = pe(tw), nw = {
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
nw.node;
const yN = pe(nw), rw = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
rw.node;
const vN = pe(rw), ow = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
ow.node;
const xN = pe(ow), iw = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
iw.node;
const wN = pe(iw), sw = {
  name: "hash",
  size: 24,
  node: [
    ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
    ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
    ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
    ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
  ]
};
sw.node;
const cu = pe(sw), aw = {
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
aw.node;
const bN = pe(aw), lw = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
lw.node;
const kN = pe(lw), cw = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
cw.node;
const _N = pe(cw), uw = {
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
uw.node;
const SN = pe(uw), dw = {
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
dw.node;
const CN = pe(dw), fw = {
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
fw.node;
const EN = pe(fw), pw = {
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
pw.node;
const MN = pe(pw), hw = {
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
hw.node;
const Up = pe(hw), mw = {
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
mw.node;
const NN = pe(mw), gw = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
gw.node;
const PN = pe(gw), yw = {
  name: "log-in",
  size: 24,
  node: [
    ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
    ["path", { d: "M15 12H3", key: "6jk70r" }],
    ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
  ]
};
yw.node;
const jN = pe(yw), vw = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
vw.node;
const xw = pe(vw), ww = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
ww.node;
const bw = pe(ww), kw = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
kw.node;
const RN = pe(kw), _w = {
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
_w.node;
const Sw = pe(_w), Cw = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
Cw.node;
const IN = pe(Cw), Ew = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
Ew.node;
const TN = pe(Ew), Mw = {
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
Mw.node;
const DN = pe(Mw), Nw = {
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
Nw.node;
const zN = pe(Nw), Pw = {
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
Pw.node;
const jw = pe(Pw), Rw = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Rw.node;
const Ni = pe(Rw), Iw = {
  name: "power-off",
  size: 24,
  node: [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
Iw.node;
const AN = pe(Iw), Tw = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
Tw.node;
const ON = pe(Tw), Dw = {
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
Dw.node;
const $N = pe(Dw), zw = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
zw.node;
const LN = pe(zw), Aw = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
Aw.node;
const FN = pe(Aw), Ow = {
  name: "rotate-ccw-clock",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ],
  aliases: ["history"]
};
Ow.node;
const $w = pe(Ow), Lw = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
Lw.node;
const Fw = pe(Lw), Hw = {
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
Hw.node;
const HN = pe(Hw), Vw = {
  name: "scaling",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]
};
Vw.node;
const VN = pe(Vw), Bw = {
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
Bw.node;
const BN = pe(Bw), Uw = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
Uw.node;
const $h = pe(Uw), Ww = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
Ww.node;
const UN = pe(Ww), Yw = {
  name: "share-2",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
    ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
    ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
    ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
    ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
  ]
};
Yw.node;
const WN = pe(Yw), Gw = {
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
Gw.node;
const YN = pe(Gw), Xw = {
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
Xw.node;
const qw = pe(Xw), Kw = {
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
Kw.node;
const GN = pe(Kw), Qw = {
  name: "split",
  size: 24,
  node: [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]
};
Qw.node;
const XN = pe(Qw), Zw = {
  name: "square-function",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ],
  aliases: ["function-square"]
};
Zw.node;
const qN = pe(Zw), Jw = {
  name: "square",
  size: 24,
  node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
};
Jw.node;
const KN = pe(Jw), eb = {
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
eb.node;
const Lh = pe(eb), tb = {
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
tb.node;
const QN = pe(tb), nb = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
nb.node;
const ZN = pe(nb), rb = {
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
rb.node;
const JN = pe(rb), ob = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
ob.node;
const e4 = pe(ob), ib = {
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
ib.node;
const t4 = pe(ib), sb = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
sb.node;
const n4 = pe(sb), ab = {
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
ab.node;
const r4 = pe(ab), lb = {
  name: "timer-reset",
  size: 24,
  node: [
    ["path", { d: "M10 2h4", key: "n1abiw" }],
    ["path", { d: "M12 14v-4", key: "1evpnu" }],
    ["path", { d: "M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6", key: "1ts96g" }],
    ["path", { d: "M9 17H4v5", key: "8t5av" }]
  ]
};
lb.node;
const o4 = pe(lb), cb = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
cb.node;
const i4 = pe(cb), ub = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
ub.node;
const s4 = pe(ub), db = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
db.node;
const uu = pe(db), fb = {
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
fb.node;
const a4 = pe(fb), pb = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
pb.node;
const l4 = pe(pb), hb = {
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
hb.node;
const mb = pe(hb), gb = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
gb.node;
const c4 = pe(gb), yb = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
yb.node;
const Va = pe(yb), vb = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
vb.node;
const u4 = pe(vb), xb = {
  name: "unlink",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71",
        key: "yqzxt4"
      }
    ],
    [
      "path",
      {
        d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71",
        key: "4qinb0"
      }
    ],
    ["line", { x1: "8", x2: "8", y1: "2", y2: "5", key: "1041cp" }],
    ["line", { x1: "2", x2: "5", y1: "8", y2: "8", key: "14m1p5" }],
    ["line", { x1: "16", x2: "16", y1: "19", y2: "22", key: "rzdirn" }],
    ["line", { x1: "19", x2: "22", y1: "16", y2: "16", key: "ox905f" }]
  ]
};
xb.node;
const d4 = pe(xb), wb = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
wb.node;
const f4 = pe(wb), bb = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
bb.node;
const Ly = pe(bb), kb = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
kb.node;
const p4 = pe(kb), _b = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
_b.node;
const Sb = pe(_b), Cb = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
Cb.node;
const kr = pe(Cb), Eb = {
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
Eb.node;
const Wp = pe(Eb);
function Ct(e) {
  if (typeof e == "string" || typeof e == "number") return "" + e;
  let t = "";
  if (Array.isArray(e))
    for (let r = 0, i; r < e.length; r++)
      (i = Ct(e[r])) !== "" && (t += (t && " ") + i);
  else
    for (let r in e)
      e[r] && (t += (t && " ") + r);
  return t;
}
var h4 = { value: () => {
} };
function Du() {
  for (var e = 0, t = arguments.length, r = {}, i; e < t; ++e) {
    if (!(i = arguments[e] + "") || i in r || /[\s.]/.test(i)) throw new Error("illegal type: " + i);
    r[i] = [];
  }
  return new Zc(r);
}
function Zc(e) {
  this._ = e;
}
function m4(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Zc.prototype = Du.prototype = {
  constructor: Zc,
  on: function(e, t) {
    var r = this._, i = m4(e + "", r), s, a = -1, l = i.length;
    if (arguments.length < 2) {
      for (; ++a < l; ) if ((s = (e = i[a]).type) && (s = g4(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < l; )
      if (s = (e = i[a]).type) r[s] = Fy(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = Fy(r[s], e.name, null);
    return this;
  },
  copy: function() {
    var e = {}, t = this._;
    for (var r in t) e[r] = t[r].slice();
    return new Zc(e);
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
function g4(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function Fy(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = h4, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Yp = "http://www.w3.org/1999/xhtml", Hy = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Yp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function zu(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), Hy.hasOwnProperty(t) ? { space: Hy[t], local: e } : e;
}
function y4(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Yp && t.documentElement.namespaceURI === Yp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function v4(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Mb(e) {
  var t = zu(e);
  return (t.local ? v4 : y4)(t);
}
function x4() {
}
function Fh(e) {
  return e == null ? x4 : function() {
    return this.querySelector(e);
  };
}
function w4(e) {
  typeof e != "function" && (e = Fh(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], l = a.length, u = i[s] = new Array(l), p, f, m = 0; m < l; ++m)
      (p = a[m]) && (f = e.call(p, p.__data__, m, a)) && ("__data__" in p && (f.__data__ = p.__data__), u[m] = f);
  return new Nn(i, this._parents);
}
function b4(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function k4() {
  return [];
}
function Nb(e) {
  return e == null ? k4 : function() {
    return this.querySelectorAll(e);
  };
}
function _4(e) {
  return function() {
    return b4(e.apply(this, arguments));
  };
}
function S4(e) {
  typeof e == "function" ? e = _4(e) : e = Nb(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var l = t[a], u = l.length, p, f = 0; f < u; ++f)
      (p = l[f]) && (i.push(e.call(p, p.__data__, f, l)), s.push(p));
  return new Nn(i, s);
}
function Pb(e) {
  return function() {
    return this.matches(e);
  };
}
function jb(e) {
  return function(t) {
    return t.matches(e);
  };
}
var C4 = Array.prototype.find;
function E4(e) {
  return function() {
    return C4.call(this.children, e);
  };
}
function M4() {
  return this.firstElementChild;
}
function N4(e) {
  return this.select(e == null ? M4 : E4(typeof e == "function" ? e : jb(e)));
}
var P4 = Array.prototype.filter;
function j4() {
  return Array.from(this.children);
}
function R4(e) {
  return function() {
    return P4.call(this.children, e);
  };
}
function I4(e) {
  return this.selectAll(e == null ? j4 : R4(typeof e == "function" ? e : jb(e)));
}
function T4(e) {
  typeof e != "function" && (e = Pb(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], l = a.length, u = i[s] = [], p, f = 0; f < l; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new Nn(i, this._parents);
}
function Rb(e) {
  return new Array(e.length);
}
function D4() {
  return new Nn(this._enter || this._groups.map(Rb), this._parents);
}
function du(e, t) {
  this.ownerDocument = e.ownerDocument, this.namespaceURI = e.namespaceURI, this._next = null, this._parent = e, this.__data__ = t;
}
du.prototype = {
  constructor: du,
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
function z4(e) {
  return function() {
    return e;
  };
}
function A4(e, t, r, i, s, a) {
  for (var l = 0, u, p = t.length, f = a.length; l < f; ++l)
    (u = t[l]) ? (u.__data__ = a[l], i[l] = u) : r[l] = new du(e, a[l]);
  for (; l < p; ++l)
    (u = t[l]) && (s[l] = u);
}
function O4(e, t, r, i, s, a, l) {
  var u, p, f = /* @__PURE__ */ new Map(), m = t.length, g = a.length, y = new Array(m), v;
  for (u = 0; u < m; ++u)
    (p = t[u]) && (y[u] = v = l.call(p, p.__data__, u, t) + "", f.has(v) ? s[u] = p : f.set(v, p));
  for (u = 0; u < g; ++u)
    v = l.call(e, a[u], u, a) + "", (p = f.get(v)) ? (i[u] = p, p.__data__ = a[u], f.delete(v)) : r[u] = new du(e, a[u]);
  for (u = 0; u < m; ++u)
    (p = t[u]) && f.get(y[u]) === p && (s[u] = p);
}
function $4(e) {
  return e.__data__;
}
function L4(e, t) {
  if (!arguments.length) return Array.from(this, $4);
  var r = t ? O4 : A4, i = this._parents, s = this._groups;
  typeof e != "function" && (e = z4(e));
  for (var a = s.length, l = new Array(a), u = new Array(a), p = new Array(a), f = 0; f < a; ++f) {
    var m = i[f], g = s[f], y = g.length, v = F4(e.call(m, m && m.__data__, f, i)), k = v.length, b = u[f] = new Array(k), _ = l[f] = new Array(k), C = p[f] = new Array(y);
    r(m, g, b, _, C, v, t);
    for (var M = 0, E = 0, N, T; M < k; ++M)
      if (N = b[M]) {
        for (M >= E && (E = M + 1); !(T = _[E]) && ++E < k; ) ;
        N._next = T || null;
      }
  }
  return l = new Nn(l, i), l._enter = u, l._exit = p, l;
}
function F4(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function H4() {
  return new Nn(this._exit || this._groups.map(Rb), this._parents);
}
function V4(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function B4(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, l = Math.min(s, a), u = new Array(s), p = 0; p < l; ++p)
    for (var f = r[p], m = i[p], g = f.length, y = u[p] = new Array(g), v, k = 0; k < g; ++k)
      (v = f[k] || m[k]) && (y[k] = v);
  for (; p < s; ++p)
    u[p] = r[p];
  return new Nn(u, this._parents);
}
function U4() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], l; --s >= 0; )
      (l = i[s]) && (a && l.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(l, a), a = l);
  return this;
}
function W4(e) {
  e || (e = Y4);
  function t(g, y) {
    return g && y ? e(g.__data__, y.__data__) : !g - !y;
  }
  for (var r = this._groups, i = r.length, s = new Array(i), a = 0; a < i; ++a) {
    for (var l = r[a], u = l.length, p = s[a] = new Array(u), f, m = 0; m < u; ++m)
      (f = l[m]) && (p[m] = f);
    p.sort(t);
  }
  return new Nn(s, this._parents).order();
}
function Y4(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function G4() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function X4() {
  return Array.from(this);
}
function q4() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var l = i[s];
      if (l) return l;
    }
  return null;
}
function K4() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function Q4() {
  return !this.node();
}
function Z4(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, l = s.length, u; a < l; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function J4(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function eP(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function tP(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function nP(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function rP(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function oP(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function iP(e, t) {
  var r = zu(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? eP : J4 : typeof t == "function" ? r.local ? oP : rP : r.local ? nP : tP)(r, t));
}
function Ib(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function sP(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function aP(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function lP(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function cP(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? sP : typeof t == "function" ? lP : aP)(e, t, r ?? "")) : Ns(this.node(), e);
}
function Ns(e, t) {
  return e.style.getPropertyValue(t) || Ib(e).getComputedStyle(e, null).getPropertyValue(t);
}
function uP(e) {
  return function() {
    delete this[e];
  };
}
function dP(e, t) {
  return function() {
    this[e] = t;
  };
}
function fP(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function pP(e, t) {
  return arguments.length > 1 ? this.each((t == null ? uP : typeof t == "function" ? fP : dP)(e, t)) : this.node()[e];
}
function Tb(e) {
  return e.trim().split(/^|\s+/);
}
function Hh(e) {
  return e.classList || new Db(e);
}
function Db(e) {
  this._node = e, this._names = Tb(e.getAttribute("class") || "");
}
Db.prototype = {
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
function zb(e, t) {
  for (var r = Hh(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function Ab(e, t) {
  for (var r = Hh(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function hP(e) {
  return function() {
    zb(this, e);
  };
}
function mP(e) {
  return function() {
    Ab(this, e);
  };
}
function gP(e, t) {
  return function() {
    (t.apply(this, arguments) ? zb : Ab)(this, e);
  };
}
function yP(e, t) {
  var r = Tb(e + "");
  if (arguments.length < 2) {
    for (var i = Hh(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? gP : t ? hP : mP)(r, t));
}
function vP() {
  this.textContent = "";
}
function xP(e) {
  return function() {
    this.textContent = e;
  };
}
function wP(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function bP(e) {
  return arguments.length ? this.each(e == null ? vP : (typeof e == "function" ? wP : xP)(e)) : this.node().textContent;
}
function kP() {
  this.innerHTML = "";
}
function _P(e) {
  return function() {
    this.innerHTML = e;
  };
}
function SP(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function CP(e) {
  return arguments.length ? this.each(e == null ? kP : (typeof e == "function" ? SP : _P)(e)) : this.node().innerHTML;
}
function EP() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function MP() {
  return this.each(EP);
}
function NP() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function PP() {
  return this.each(NP);
}
function jP(e) {
  var t = typeof e == "function" ? e : Mb(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function RP() {
  return null;
}
function IP(e, t) {
  var r = typeof e == "function" ? e : Mb(e), i = t == null ? RP : typeof t == "function" ? t : Fh(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function TP() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function DP() {
  return this.each(TP);
}
function zP() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function AP() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function OP(e) {
  return this.select(e ? AP : zP);
}
function $P(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function LP(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function FP(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function HP(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function VP(e, t, r) {
  return function() {
    var i = this.__on, s, a = LP(t);
    if (i) {
      for (var l = 0, u = i.length; l < u; ++l)
        if ((s = i[l]).type === e.type && s.name === e.name) {
          this.removeEventListener(s.type, s.listener, s.options), this.addEventListener(s.type, s.listener = a, s.options = r), s.value = t;
          return;
        }
    }
    this.addEventListener(e.type, a, r), s = { type: e.type, name: e.name, value: t, listener: a, options: r }, i ? i.push(s) : this.__on = [s];
  };
}
function BP(e, t, r) {
  var i = FP(e + ""), s, a = i.length, l;
  if (arguments.length < 2) {
    var u = this.node().__on;
    if (u) {
      for (var p = 0, f = u.length, m; p < f; ++p)
        for (s = 0, m = u[p]; s < a; ++s)
          if ((l = i[s]).type === m.type && l.name === m.name)
            return m.value;
    }
    return;
  }
  for (u = t ? VP : HP, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function Ob(e, t, r) {
  var i = Ib(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function UP(e, t) {
  return function() {
    return Ob(this, e, t);
  };
}
function WP(e, t) {
  return function() {
    return Ob(this, e, t.apply(this, arguments));
  };
}
function YP(e, t) {
  return this.each((typeof t == "function" ? WP : UP)(e, t));
}
function* GP() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, l; s < a; ++s)
      (l = i[s]) && (yield l);
}
var $b = [null];
function Nn(e, t) {
  this._groups = e, this._parents = t;
}
function il() {
  return new Nn([[document.documentElement]], $b);
}
function XP() {
  return this;
}
Nn.prototype = il.prototype = {
  constructor: Nn,
  select: w4,
  selectAll: S4,
  selectChild: N4,
  selectChildren: I4,
  filter: T4,
  data: L4,
  enter: D4,
  exit: H4,
  join: V4,
  merge: B4,
  selection: XP,
  order: U4,
  sort: W4,
  call: G4,
  nodes: X4,
  node: q4,
  size: K4,
  empty: Q4,
  each: Z4,
  attr: iP,
  style: cP,
  property: pP,
  classed: yP,
  text: bP,
  html: CP,
  raise: MP,
  lower: PP,
  append: jP,
  insert: IP,
  remove: DP,
  clone: OP,
  datum: $P,
  on: BP,
  dispatch: YP,
  [Symbol.iterator]: GP
};
function Mn(e) {
  return typeof e == "string" ? new Nn([[document.querySelector(e)]], [document.documentElement]) : new Nn([[e]], $b);
}
var qP = 0;
function Vy() {
  this._ = "@" + (++qP).toString(36);
}
Vy.prototype = {
  constructor: Vy,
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
function KP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Zn(e, t) {
  if (e = KP(e), t === void 0 && (t = e.currentTarget), t) {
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
const QP = { passive: !1 }, Ba = { capture: !0, passive: !1 };
function ap(e) {
  e.stopImmediatePropagation();
}
function ks(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Lb(e) {
  var t = e.document.documentElement, r = Mn(e).on("dragstart.drag", ks, Ba);
  "onselectstart" in t ? r.on("selectstart.drag", ks, Ba) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Fb(e, t) {
  var r = e.document.documentElement, i = Mn(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ks, Ba), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var Nc = (e) => () => e;
function Gp(e, {
  sourceEvent: t,
  subject: r,
  target: i,
  identifier: s,
  active: a,
  x: l,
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
    x: { value: l, enumerable: !0, configurable: !0 },
    y: { value: u, enumerable: !0, configurable: !0 },
    dx: { value: p, enumerable: !0, configurable: !0 },
    dy: { value: f, enumerable: !0, configurable: !0 },
    _: { value: m }
  });
}
Gp.prototype.on = function() {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function ZP(e) {
  return !e.ctrlKey && !e.button;
}
function JP() {
  return this.parentNode;
}
function e5(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function t5() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Hb() {
  var e = ZP, t = JP, r = e5, i = t5, s = {}, a = Du("start", "drag", "end"), l = 0, u, p, f, m, g = 0;
  function y(N) {
    N.on("mousedown.drag", v).filter(i).on("touchstart.drag", _).on("touchmove.drag", C, QP).on("touchend.drag touchcancel.drag", M).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function v(N, T) {
    if (!(m || !e.call(this, N, T))) {
      var P = E(this, t.call(this, N, T), N, T, "mouse");
      P && (Mn(N.view).on("mousemove.drag", k, Ba).on("mouseup.drag", b, Ba), Lb(N.view), ap(N), f = !1, u = N.clientX, p = N.clientY, P("start", N));
    }
  }
  function k(N) {
    if (ks(N), !f) {
      var T = N.clientX - u, P = N.clientY - p;
      f = T * T + P * P > g;
    }
    s.mouse("drag", N);
  }
  function b(N) {
    Mn(N.view).on("mousemove.drag mouseup.drag", null), Fb(N.view, f), ks(N), s.mouse("end", N);
  }
  function _(N, T) {
    if (e.call(this, N, T)) {
      var P = N.changedTouches, A = t.call(this, N, T), $ = P.length, H, J;
      for (H = 0; H < $; ++H)
        (J = E(this, A, N, T, P[H].identifier, P[H])) && (ap(N), J("start", N, P[H]));
    }
  }
  function C(N) {
    var T = N.changedTouches, P = T.length, A, $;
    for (A = 0; A < P; ++A)
      ($ = s[T[A].identifier]) && (ks(N), $("drag", N, T[A]));
  }
  function M(N) {
    var T = N.changedTouches, P = T.length, A, $;
    for (m && clearTimeout(m), m = setTimeout(function() {
      m = null;
    }, 500), A = 0; A < P; ++A)
      ($ = s[T[A].identifier]) && (ap(N), $("end", N, T[A]));
  }
  function E(N, T, P, A, $, H) {
    var J = a.copy(), Y = Zn(H || P, T), ee, W, R;
    if ((R = r.call(N, new Gp("beforestart", {
      sourceEvent: P,
      target: y,
      identifier: $,
      active: l,
      x: Y[0],
      y: Y[1],
      dx: 0,
      dy: 0,
      dispatch: J
    }), A)) != null)
      return ee = R.x - Y[0] || 0, W = R.y - Y[1] || 0, function B(F, U, L) {
        var D = Y, O;
        switch (F) {
          case "start":
            s[$] = B, O = l++;
            break;
          case "end":
            delete s[$], --l;
          // falls through
          case "drag":
            Y = Zn(L || U, T), O = l;
            break;
        }
        J.call(
          F,
          N,
          new Gp(F, {
            sourceEvent: U,
            subject: R,
            target: y,
            identifier: $,
            active: O,
            x: Y[0] + ee,
            y: Y[1] + W,
            dx: Y[0] - D[0],
            dy: Y[1] - D[1],
            dispatch: J
          }),
          A
        );
      };
  }
  return y.filter = function(N) {
    return arguments.length ? (e = typeof N == "function" ? N : Nc(!!N), y) : e;
  }, y.container = function(N) {
    return arguments.length ? (t = typeof N == "function" ? N : Nc(N), y) : t;
  }, y.subject = function(N) {
    return arguments.length ? (r = typeof N == "function" ? N : Nc(N), y) : r;
  }, y.touchable = function(N) {
    return arguments.length ? (i = typeof N == "function" ? N : Nc(!!N), y) : i;
  }, y.on = function() {
    var N = a.on.apply(a, arguments);
    return N === a ? y : N;
  }, y.clickDistance = function(N) {
    return arguments.length ? (g = (N = +N) * N, y) : Math.sqrt(g);
  }, y;
}
function Ls(e, t, r) {
  e.prototype = t.prototype = r, r.constructor = e;
}
function sl(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function zo() {
}
var mi = 0.7, Ps = 1 / mi, _s = "\\s*([+-]?\\d+)\\s*", Ua = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", vr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", n5 = /^#([0-9a-f]{3,8})$/, r5 = new RegExp(`^rgb\\(${_s},${_s},${_s}\\)$`), o5 = new RegExp(`^rgb\\(${vr},${vr},${vr}\\)$`), i5 = new RegExp(`^rgba\\(${_s},${_s},${_s},${Ua}\\)$`), s5 = new RegExp(`^rgba\\(${vr},${vr},${vr},${Ua}\\)$`), a5 = new RegExp(`^hsl\\(${Ua},${vr},${vr}\\)$`), l5 = new RegExp(`^hsla\\(${Ua},${vr},${vr},${Ua}\\)$`), By = {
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
Ls(zo, gi, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Uy,
  // Deprecated! Use color.formatHex.
  formatHex: Uy,
  formatHex8: c5,
  formatHsl: u5,
  formatRgb: Wy,
  toString: Wy
});
function Uy() {
  return this.rgb().formatHex();
}
function c5() {
  return this.rgb().formatHex8();
}
function u5() {
  return Vb(this).formatHsl();
}
function Wy() {
  return this.rgb().formatRgb();
}
function gi(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = n5.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Yy(t) : r === 3 ? new $t(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? Pc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? Pc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = r5.exec(e)) ? new $t(t[1], t[2], t[3], 1) : (t = o5.exec(e)) ? new $t(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = i5.exec(e)) ? Pc(t[1], t[2], t[3], t[4]) : (t = s5.exec(e)) ? Pc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = a5.exec(e)) ? qy(t[1], t[2] / 100, t[3] / 100, 1) : (t = l5.exec(e)) ? qy(t[1], t[2] / 100, t[3] / 100, t[4]) : By.hasOwnProperty(e) ? Yy(By[e]) : e === "transparent" ? new $t(NaN, NaN, NaN, 0) : null;
}
function Yy(e) {
  return new $t(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Pc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new $t(e, t, r, i);
}
function Vh(e) {
  return e instanceof zo || (e = gi(e)), e ? (e = e.rgb(), new $t(e.r, e.g, e.b, e.opacity)) : new $t();
}
function Xp(e, t, r, i) {
  return arguments.length === 1 ? Vh(e) : new $t(e, t, r, i ?? 1);
}
function $t(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
Ls($t, Xp, sl(zo, {
  brighter(e) {
    return e = e == null ? Ps : Math.pow(Ps, e), new $t(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? mi : Math.pow(mi, e), new $t(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new $t(di(this.r), di(this.g), di(this.b), fu(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Gy,
  // Deprecated! Use color.formatHex.
  formatHex: Gy,
  formatHex8: d5,
  formatRgb: Xy,
  toString: Xy
}));
function Gy() {
  return `#${ui(this.r)}${ui(this.g)}${ui(this.b)}`;
}
function d5() {
  return `#${ui(this.r)}${ui(this.g)}${ui(this.b)}${ui((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Xy() {
  const e = fu(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${di(this.r)}, ${di(this.g)}, ${di(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function fu(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function di(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function ui(e) {
  return e = di(e), (e < 16 ? "0" : "") + e.toString(16);
}
function qy(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Jn(e, t, r, i);
}
function Vb(e) {
  if (e instanceof Jn) return new Jn(e.h, e.s, e.l, e.opacity);
  if (e instanceof zo || (e = gi(e)), !e) return new Jn();
  if (e instanceof Jn) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), l = NaN, u = a - s, p = (a + s) / 2;
  return u ? (t === a ? l = (r - i) / u + (r < i) * 6 : r === a ? l = (i - t) / u + 2 : l = (t - r) / u + 4, u /= p < 0.5 ? a + s : 2 - a - s, l *= 60) : u = p > 0 && p < 1 ? 0 : l, new Jn(l, u, p, e.opacity);
}
function f5(e, t, r, i) {
  return arguments.length === 1 ? Vb(e) : new Jn(e, t, r, i ?? 1);
}
function Jn(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
Ls(Jn, f5, sl(zo, {
  brighter(e) {
    return e = e == null ? Ps : Math.pow(Ps, e), new Jn(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? mi : Math.pow(mi, e), new Jn(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, r = this.l, i = r + (r < 0.5 ? r : 1 - r) * t, s = 2 * r - i;
    return new $t(
      lp(e >= 240 ? e - 240 : e + 120, s, i),
      lp(e, s, i),
      lp(e < 120 ? e + 240 : e - 120, s, i),
      this.opacity
    );
  },
  clamp() {
    return new Jn(Ky(this.h), jc(this.s), jc(this.l), fu(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = fu(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ky(this.h)}, ${jc(this.s) * 100}%, ${jc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ky(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function jc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function lp(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const Bb = Math.PI / 180, Ub = 180 / Math.PI, pu = 18, Wb = 0.96422, Yb = 1, Gb = 0.82521, Xb = 4 / 29, Ss = 6 / 29, qb = 3 * Ss * Ss, p5 = Ss * Ss * Ss;
function Kb(e) {
  if (e instanceof xr) return new xr(e.l, e.a, e.b, e.opacity);
  if (e instanceof Fr) return Qb(e);
  e instanceof $t || (e = Vh(e));
  var t = fp(e.r), r = fp(e.g), i = fp(e.b), s = cp((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / Yb), a, l;
  return t === r && r === i ? a = l = s : (a = cp((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / Wb), l = cp((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / Gb)), new xr(116 * s - 16, 500 * (a - s), 200 * (s - l), e.opacity);
}
function h5(e, t, r, i) {
  return arguments.length === 1 ? Kb(e) : new xr(e, t, r, i ?? 1);
}
function xr(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
Ls(xr, h5, sl(zo, {
  brighter(e) {
    return new xr(this.l + pu * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new xr(this.l - pu * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = Wb * up(t), e = Yb * up(e), r = Gb * up(r), new $t(
      dp(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      dp(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      dp(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function cp(e) {
  return e > p5 ? Math.pow(e, 1 / 3) : e / qb + Xb;
}
function up(e) {
  return e > Ss ? e * e * e : qb * (e - Xb);
}
function dp(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function fp(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function m5(e) {
  if (e instanceof Fr) return new Fr(e.h, e.c, e.l, e.opacity);
  if (e instanceof xr || (e = Kb(e)), e.a === 0 && e.b === 0) return new Fr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * Ub;
  return new Fr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function g5(e, t, r, i) {
  return arguments.length === 1 ? m5(e) : new Fr(e, t, r, i ?? 1);
}
function Fr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function Qb(e) {
  if (isNaN(e.h)) return new xr(e.l, 0, 0, e.opacity);
  var t = e.h * Bb;
  return new xr(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Ls(Fr, g5, sl(zo, {
  brighter(e) {
    return new Fr(this.h, this.c, this.l + pu * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new Fr(this.h, this.c, this.l - pu * (e ?? 1), this.opacity);
  },
  rgb() {
    return Qb(this).rgb();
  }
}));
var Zb = -0.14861, Bh = 1.78277, Uh = -0.29227, Au = -0.90649, Wa = 1.97294, Qy = Wa * Au, Zy = Wa * Bh, Jy = Bh * Uh - Au * Zb;
function y5(e) {
  if (e instanceof fi) return new fi(e.h, e.s, e.l, e.opacity);
  e instanceof $t || (e = Vh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Jy * i + Qy * t - Zy * r) / (Jy + Qy - Zy), a = i - s, l = (Wa * (r - s) - Uh * a) / Au, u = Math.sqrt(l * l + a * a) / (Wa * s * (1 - s)), p = u ? Math.atan2(l, a) * Ub - 120 : NaN;
  return new fi(p < 0 ? p + 360 : p, u, s, e.opacity);
}
function qp(e, t, r, i) {
  return arguments.length === 1 ? y5(e) : new fi(e, t, r, i ?? 1);
}
function fi(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
Ls(fi, qp, sl(zo, {
  brighter(e) {
    return e = e == null ? Ps : Math.pow(Ps, e), new fi(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? mi : Math.pow(mi, e), new fi(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * Bb, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new $t(
      255 * (t + r * (Zb * i + Bh * s)),
      255 * (t + r * (Uh * i + Au * s)),
      255 * (t + r * (Wa * i)),
      this.opacity
    );
  }
}));
var Ou = (e) => () => e;
function Jb(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function v5(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function x5(e, t) {
  var r = t - e;
  return r ? Jb(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : Ou(isNaN(e) ? t : e);
}
function w5(e) {
  return (e = +e) == 1 ? Cs : function(t, r) {
    return r - t ? v5(t, r, e) : Ou(isNaN(t) ? r : t);
  };
}
function Cs(e, t) {
  var r = t - e;
  return r ? Jb(e, r) : Ou(isNaN(e) ? t : e);
}
var hu = (function e(t) {
  var r = w5(t);
  function i(s, a) {
    var l = r((s = Xp(s)).r, (a = Xp(a)).r), u = r(s.g, a.g), p = r(s.b, a.b), f = Cs(s.opacity, a.opacity);
    return function(m) {
      return s.r = l(m), s.g = u(m), s.b = p(m), s.opacity = f(m), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function b5(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function k5(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function _5(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), l;
  for (l = 0; l < i; ++l) s[l] = La(e[l], t[l]);
  for (; l < r; ++l) a[l] = t[l];
  return function(u) {
    for (l = 0; l < i; ++l) a[l] = s[l](u);
    return a;
  };
}
function S5(e, t) {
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
function C5(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = La(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Kp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, pp = new RegExp(Kp.source, "g");
function E5(e) {
  return function() {
    return e;
  };
}
function M5(e) {
  return function(t) {
    return e(t) + "";
  };
}
function e2(e, t) {
  var r = Kp.lastIndex = pp.lastIndex = 0, i, s, a, l = -1, u = [], p = [];
  for (e = e + "", t = t + ""; (i = Kp.exec(e)) && (s = pp.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[l] ? u[l] += a : u[++l] = a), (i = i[0]) === (s = s[0]) ? u[l] ? u[l] += s : u[++l] = s : (u[++l] = null, p.push({ i: l, x: mr(i, s) })), r = pp.lastIndex;
  return r < t.length && (a = t.slice(r), u[l] ? u[l] += a : u[++l] = a), u.length < 2 ? p[0] ? M5(p[0].x) : E5(t) : (t = p.length, function(f) {
    for (var m = 0, g; m < t; ++m) u[(g = p[m]).i] = g.x(f);
    return u.join("");
  });
}
function La(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? Ou(t) : (r === "number" ? mr : r === "string" ? (i = gi(t)) ? (t = i, hu) : e2 : t instanceof gi ? hu : t instanceof Date ? S5 : k5(t) ? b5 : Array.isArray(t) ? _5 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? C5 : mr)(e, t);
}
var ev = 180 / Math.PI, Qp = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function t2(e, t, r, i, s, a) {
  var l, u, p;
  return (l = Math.sqrt(e * e + t * t)) && (e /= l, t /= l), (p = e * r + t * i) && (r -= e * p, i -= t * p), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, p /= u), e * i < t * r && (e = -e, t = -t, p = -p, l = -l), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * ev,
    skewX: Math.atan(p) * ev,
    scaleX: l,
    scaleY: u
  };
}
var Rc;
function N5(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Qp : t2(t.a, t.b, t.c, t.d, t.e, t.f);
}
function P5(e) {
  return e == null || (Rc || (Rc = document.createElementNS("http://www.w3.org/2000/svg", "g")), Rc.setAttribute("transform", e), !(e = Rc.transform.baseVal.consolidate())) ? Qp : (e = e.matrix, t2(e.a, e.b, e.c, e.d, e.e, e.f));
}
function n2(e, t, r, i) {
  function s(f) {
    return f.length ? f.pop() + " " : "";
  }
  function a(f, m, g, y, v, k) {
    if (f !== g || m !== y) {
      var b = v.push("translate(", null, t, null, r);
      k.push({ i: b - 4, x: mr(f, g) }, { i: b - 2, x: mr(m, y) });
    } else (g || y) && v.push("translate(" + g + t + y + r);
  }
  function l(f, m, g, y) {
    f !== m ? (f - m > 180 ? m += 360 : m - f > 180 && (f += 360), y.push({ i: g.push(s(g) + "rotate(", null, i) - 2, x: mr(f, m) })) : m && g.push(s(g) + "rotate(" + m + i);
  }
  function u(f, m, g, y) {
    f !== m ? y.push({ i: g.push(s(g) + "skewX(", null, i) - 2, x: mr(f, m) }) : m && g.push(s(g) + "skewX(" + m + i);
  }
  function p(f, m, g, y, v, k) {
    if (f !== g || m !== y) {
      var b = v.push(s(v) + "scale(", null, ",", null, ")");
      k.push({ i: b - 4, x: mr(f, g) }, { i: b - 2, x: mr(m, y) });
    } else (g !== 1 || y !== 1) && v.push(s(v) + "scale(" + g + "," + y + ")");
  }
  return function(f, m) {
    var g = [], y = [];
    return f = e(f), m = e(m), a(f.translateX, f.translateY, m.translateX, m.translateY, g, y), l(f.rotate, m.rotate, g, y), u(f.skewX, m.skewX, g, y), p(f.scaleX, f.scaleY, m.scaleX, m.scaleY, g, y), f = m = null, function(v) {
      for (var k = -1, b = y.length, _; ++k < b; ) g[(_ = y[k]).i] = _.x(v);
      return g.join("");
    };
  };
}
var j5 = n2(N5, "px, ", "px)", "deg)"), R5 = n2(P5, ", ", ")", ")"), I5 = 1e-12;
function tv(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function T5(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function D5(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Jc = (function e(t, r, i) {
  function s(a, l) {
    var u = a[0], p = a[1], f = a[2], m = l[0], g = l[1], y = l[2], v = m - u, k = g - p, b = v * v + k * k, _, C;
    if (b < I5)
      C = Math.log(y / f) / t, _ = function(A) {
        return [
          u + A * v,
          p + A * k,
          f * Math.exp(t * A * C)
        ];
      };
    else {
      var M = Math.sqrt(b), E = (y * y - f * f + i * b) / (2 * f * r * M), N = (y * y - f * f - i * b) / (2 * y * r * M), T = Math.log(Math.sqrt(E * E + 1) - E), P = Math.log(Math.sqrt(N * N + 1) - N);
      C = (P - T) / t, _ = function(A) {
        var $ = A * C, H = tv(T), J = f / (r * M) * (H * D5(t * $ + T) - T5(T));
        return [
          u + J * v,
          p + J * k,
          f * H / tv(t * $ + T)
        ];
      };
    }
    return _.duration = Math.abs(C) * 1e3 * t / Math.SQRT2, _;
  }
  return s.rho = function(a) {
    var l = Math.max(1e-3, +a), u = l * l, p = u * u;
    return e(l, u, p);
  }, s;
})(Math.SQRT2, 2, 4);
function r2(e) {
  return (function t(r) {
    r = +r;
    function i(s, a) {
      var l = e((s = qp(s)).h, (a = qp(a)).h), u = Cs(s.s, a.s), p = Cs(s.l, a.l), f = Cs(s.opacity, a.opacity);
      return function(m) {
        return s.h = l(m), s.s = u(m), s.l = p(Math.pow(m, r)), s.opacity = f(m), s + "";
      };
    }
    return i.gamma = t, i;
  })(1);
}
r2(x5);
r2(Cs);
var js = 0, Aa = 0, Pa = 0, o2 = 1e3, mu, Oa, gu = 0, yi = 0, $u = 0, Ya = typeof performance == "object" && performance.now ? performance : Date, i2 = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Wh() {
  return yi || (i2(z5), yi = Ya.now() + $u);
}
function z5() {
  yi = 0;
}
function yu() {
  this._call = this._time = this._next = null;
}
yu.prototype = s2.prototype = {
  constructor: yu,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Wh() : +r) + (t == null ? 0 : +t), !this._next && Oa !== this && (Oa ? Oa._next = this : mu = this, Oa = this), this._call = e, this._time = r, Zp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Zp());
  }
};
function s2(e, t, r) {
  var i = new yu();
  return i.restart(e, t, r), i;
}
function A5() {
  Wh(), ++js;
  for (var e = mu, t; e; )
    (t = yi - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --js;
}
function nv() {
  yi = (gu = Ya.now()) + $u, js = Aa = 0;
  try {
    A5();
  } finally {
    js = 0, $5(), yi = 0;
  }
}
function O5() {
  var e = Ya.now(), t = e - gu;
  t > o2 && ($u -= t, gu = e);
}
function $5() {
  for (var e, t = mu, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : mu = r);
  Oa = e, Zp(i);
}
function Zp(e) {
  if (!js) {
    Aa && (Aa = clearTimeout(Aa));
    var t = e - yi;
    t > 24 ? (e < 1 / 0 && (Aa = setTimeout(nv, Math.ceil(e - Ya.now() - $u) + 1)), Pa && (Pa = clearInterval(Pa))) : (Pa || (gu = Ya.now(), Pa = setInterval(O5, o2)), js = 1, i2(nv));
  }
}
function rv(e, t, r) {
  var i = new yu();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function L5(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var Yh = 3;
(function e(t) {
  t = +t;
  function r(i) {
    return Math.pow(i, t);
  }
  return r.exponent = e, r;
})(Yh);
(function e(t) {
  t = +t;
  function r(i) {
    return 1 - Math.pow(1 - i, t);
  }
  return r.exponent = e, r;
})(Yh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, t) : 2 - Math.pow(2 - i, t)) / 2;
  }
  return r.exponent = e, r;
})(Yh);
function vu(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var Gh = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(Gh);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(Gh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(Gh);
var Rs = 2 * Math.PI, Xh = 1, qh = 0.3;
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Rs);
  function s(a) {
    return t * vu(- --a) * Math.sin((i - a) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * Rs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Xh, qh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Rs);
  function s(a) {
    return 1 - t * vu(a = +a) * Math.sin((a + i) / r);
  }
  return s.amplitude = function(a) {
    return e(a, r * Rs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Xh, qh);
(function e(t, r) {
  var i = Math.asin(1 / (t = Math.max(1, t))) * (r /= Rs);
  function s(a) {
    return ((a = a * 2 - 1) < 0 ? t * vu(-a) * Math.sin((i - a) / r) : 2 - t * vu(a) * Math.sin((i + a) / r)) / 2;
  }
  return s.amplitude = function(a) {
    return e(a, r * Rs);
  }, s.period = function(a) {
    return e(t, a);
  }, s;
})(Xh, qh);
var F5 = Du("start", "end", "cancel", "interrupt"), H5 = [], a2 = 0, ov = 1, Jp = 2, eu = 3, iv = 4, eh = 5, tu = 6;
function Lu(e, t, r, i, s, a) {
  var l = e.__transition;
  if (!l) e.__transition = {};
  else if (r in l) return;
  V5(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: F5,
    tween: H5,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: a2
  });
}
function Kh(e, t) {
  var r = ir(e, t);
  if (r.state > a2) throw new Error("too late; already scheduled");
  return r;
}
function _r(e, t) {
  var r = ir(e, t);
  if (r.state > eu) throw new Error("too late; already running");
  return r;
}
function ir(e, t) {
  var r = e.__transition;
  if (!r || !(r = r[t])) throw new Error("transition not found");
  return r;
}
function V5(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = s2(a, 0, r.time);
  function a(f) {
    r.state = ov, r.timer.restart(l, r.delay, r.time), r.delay <= f && l(f - r.delay);
  }
  function l(f) {
    var m, g, y, v;
    if (r.state !== ov) return p();
    for (m in i)
      if (v = i[m], v.name === r.name) {
        if (v.state === eu) return rv(l);
        v.state === iv ? (v.state = tu, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete i[m]) : +m < t && (v.state = tu, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete i[m]);
      }
    if (rv(function() {
      r.state === eu && (r.state = iv, r.timer.restart(u, r.delay, r.time), u(f));
    }), r.state = Jp, r.on.call("start", e, e.__data__, r.index, r.group), r.state === Jp) {
      for (r.state = eu, s = new Array(y = r.tween.length), m = 0, g = -1; m < y; ++m)
        (v = r.tween[m].value.call(e, e.__data__, r.index, r.group)) && (s[++g] = v);
      s.length = g + 1;
    }
  }
  function u(f) {
    for (var m = f < r.duration ? r.ease.call(null, f / r.duration) : (r.timer.restart(p), r.state = eh, 1), g = -1, y = s.length; ++g < y; )
      s[g].call(e, m);
    r.state === eh && (r.on.call("end", e, e.__data__, r.index, r.group), p());
  }
  function p() {
    r.state = tu, r.timer.stop(), delete i[t];
    for (var f in i) return;
    delete e.__transition;
  }
}
function nu(e, t) {
  var r = e.__transition, i, s, a = !0, l;
  if (r) {
    t = t == null ? null : t + "";
    for (l in r) {
      if ((i = r[l]).name !== t) {
        a = !1;
        continue;
      }
      s = i.state > Jp && i.state < eh, i.state = tu, i.timer.stop(), i.on.call(s ? "interrupt" : "cancel", e, e.__data__, i.index, i.group), delete r[l];
    }
    a && delete e.__transition;
  }
}
function B5(e) {
  return this.each(function() {
    nu(this, e);
  });
}
function U5(e, t) {
  var r, i;
  return function() {
    var s = _r(this, e), a = s.tween;
    if (a !== r) {
      i = r = a;
      for (var l = 0, u = i.length; l < u; ++l)
        if (i[l].name === t) {
          i = i.slice(), i.splice(l, 1);
          break;
        }
    }
    s.tween = i;
  };
}
function W5(e, t, r) {
  var i, s;
  if (typeof r != "function") throw new Error();
  return function() {
    var a = _r(this, e), l = a.tween;
    if (l !== i) {
      s = (i = l).slice();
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
function Y5(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = ir(this.node(), r).tween, s = 0, a = i.length, l; s < a; ++s)
      if ((l = i[s]).name === e)
        return l.value;
    return null;
  }
  return this.each((t == null ? U5 : W5)(r, e, t));
}
function Qh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = _r(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return ir(s, i).value[t];
  };
}
function l2(e, t) {
  var r;
  return (typeof t == "number" ? mr : t instanceof gi ? hu : (r = gi(t)) ? (t = r, hu) : e2)(e, t);
}
function G5(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function X5(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function q5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var l = this.getAttribute(e);
    return l === s ? null : l === i ? a : a = t(i = l, r);
  };
}
function K5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var l = this.getAttributeNS(e.space, e.local);
    return l === s ? null : l === i ? a : a = t(i = l, r);
  };
}
function Q5(e, t, r) {
  var i, s, a;
  return function() {
    var l, u = r(this), p;
    return u == null ? void this.removeAttribute(e) : (l = this.getAttribute(e), p = u + "", l === p ? null : l === i && p === s ? a : (s = p, a = t(i = l, u)));
  };
}
function Z5(e, t, r) {
  var i, s, a;
  return function() {
    var l, u = r(this), p;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (l = this.getAttributeNS(e.space, e.local), p = u + "", l === p ? null : l === i && p === s ? a : (s = p, a = t(i = l, u)));
  };
}
function J5(e, t) {
  var r = zu(e), i = r === "transform" ? R5 : l2;
  return this.attrTween(e, typeof t == "function" ? (r.local ? Z5 : Q5)(r, i, Qh(this, "attr." + e, t)) : t == null ? (r.local ? X5 : G5)(r) : (r.local ? K5 : q5)(r, i, t));
}
function ej(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function tj(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function nj(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && tj(e, a)), r;
  }
  return s._value = t, s;
}
function rj(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && ej(e, a)), r;
  }
  return s._value = t, s;
}
function oj(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = zu(e);
  return this.tween(r, (i.local ? nj : rj)(i, t));
}
function ij(e, t) {
  return function() {
    Kh(this, e).delay = +t.apply(this, arguments);
  };
}
function sj(e, t) {
  return t = +t, function() {
    Kh(this, e).delay = t;
  };
}
function aj(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? ij : sj)(t, e)) : ir(this.node(), t).delay;
}
function lj(e, t) {
  return function() {
    _r(this, e).duration = +t.apply(this, arguments);
  };
}
function cj(e, t) {
  return t = +t, function() {
    _r(this, e).duration = t;
  };
}
function uj(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? lj : cj)(t, e)) : ir(this.node(), t).duration;
}
function dj(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    _r(this, e).ease = t;
  };
}
function fj(e) {
  var t = this._id;
  return arguments.length ? this.each(dj(t, e)) : ir(this.node(), t).ease;
}
function pj(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    _r(this, e).ease = r;
  };
}
function hj(e) {
  if (typeof e != "function") throw new Error();
  return this.each(pj(this._id, e));
}
function mj(e) {
  typeof e != "function" && (e = Pb(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], l = a.length, u = i[s] = [], p, f = 0; f < l; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new Yr(i, this._parents, this._name, this._id);
}
function gj(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), l = new Array(i), u = 0; u < a; ++u)
    for (var p = t[u], f = r[u], m = p.length, g = l[u] = new Array(m), y, v = 0; v < m; ++v)
      (y = p[v] || f[v]) && (g[v] = y);
  for (; u < i; ++u)
    l[u] = t[u];
  return new Yr(l, this._parents, this._name, this._id);
}
function yj(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function vj(e, t, r) {
  var i, s, a = yj(t) ? Kh : _r;
  return function() {
    var l = a(this, e), u = l.on;
    u !== i && (s = (i = u).copy()).on(t, r), l.on = s;
  };
}
function xj(e, t) {
  var r = this._id;
  return arguments.length < 2 ? ir(this.node(), r).on.on(e) : this.each(vj(r, e, t));
}
function wj(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function bj() {
  return this.on("end.remove", wj(this._id));
}
function kj(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Fh(e));
  for (var i = this._groups, s = i.length, a = new Array(s), l = 0; l < s; ++l)
    for (var u = i[l], p = u.length, f = a[l] = new Array(p), m, g, y = 0; y < p; ++y)
      (m = u[y]) && (g = e.call(m, m.__data__, y, u)) && ("__data__" in m && (g.__data__ = m.__data__), f[y] = g, Lu(f[y], t, r, y, f, ir(m, r)));
  return new Yr(a, this._parents, t, r);
}
function _j(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Nb(e));
  for (var i = this._groups, s = i.length, a = [], l = [], u = 0; u < s; ++u)
    for (var p = i[u], f = p.length, m, g = 0; g < f; ++g)
      if (m = p[g]) {
        for (var y = e.call(m, m.__data__, g, p), v, k = ir(m, r), b = 0, _ = y.length; b < _; ++b)
          (v = y[b]) && Lu(v, t, r, b, y, k);
        a.push(y), l.push(m);
      }
  return new Yr(a, l, t, r);
}
var Sj = il.prototype.constructor;
function Cj() {
  return new Sj(this._groups, this._parents);
}
function Ej(e, t) {
  var r, i, s;
  return function() {
    var a = Ns(this, e), l = (this.style.removeProperty(e), Ns(this, e));
    return a === l ? null : a === r && l === i ? s : s = t(r = a, i = l);
  };
}
function c2(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function Mj(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var l = Ns(this, e);
    return l === s ? null : l === i ? a : a = t(i = l, r);
  };
}
function Nj(e, t, r) {
  var i, s, a;
  return function() {
    var l = Ns(this, e), u = r(this), p = u + "";
    return u == null && (p = u = (this.style.removeProperty(e), Ns(this, e))), l === p ? null : l === i && p === s ? a : (s = p, a = t(i = l, u));
  };
}
function Pj(e, t) {
  var r, i, s, a = "style." + t, l = "end." + a, u;
  return function() {
    var p = _r(this, e), f = p.on, m = p.value[a] == null ? u || (u = c2(t)) : void 0;
    (f !== r || s !== m) && (i = (r = f).copy()).on(l, s = m), p.on = i;
  };
}
function jj(e, t, r) {
  var i = (e += "") == "transform" ? j5 : l2;
  return t == null ? this.styleTween(e, Ej(e, i)).on("end.style." + e, c2(e)) : typeof t == "function" ? this.styleTween(e, Nj(e, i, Qh(this, "style." + e, t))).each(Pj(this._id, e)) : this.styleTween(e, Mj(e, i, t), r).on("end.style." + e, null);
}
function Rj(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function Ij(e, t, r) {
  var i, s;
  function a() {
    var l = t.apply(this, arguments);
    return l !== s && (i = (s = l) && Rj(e, l, r)), i;
  }
  return a._value = t, a;
}
function Tj(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, Ij(e, t, r ?? ""));
}
function Dj(e) {
  return function() {
    this.textContent = e;
  };
}
function zj(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Aj(e) {
  return this.tween("text", typeof e == "function" ? zj(Qh(this, "text", e)) : Dj(e == null ? "" : e + ""));
}
function Oj(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function $j(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && Oj(s)), t;
  }
  return i._value = e, i;
}
function Lj(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, $j(e));
}
function Fj() {
  for (var e = this._name, t = this._id, r = u2(), i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var l = i[a], u = l.length, p, f = 0; f < u; ++f)
      if (p = l[f]) {
        var m = ir(p, t);
        Lu(p, e, r, f, l, {
          time: m.time + m.delay + m.duration,
          delay: 0,
          duration: m.duration,
          ease: m.ease
        });
      }
  return new Yr(i, this._parents, e, r);
}
function Hj() {
  var e, t, r = this, i = r._id, s = r.size();
  return new Promise(function(a, l) {
    var u = { value: l }, p = { value: function() {
      --s === 0 && a();
    } };
    r.each(function() {
      var f = _r(this, i), m = f.on;
      m !== e && (t = (e = m).copy(), t._.cancel.push(u), t._.interrupt.push(u), t._.end.push(p)), f.on = t;
    }), s === 0 && a();
  });
}
var Vj = 0;
function Yr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function u2() {
  return ++Vj;
}
var Ar = il.prototype;
Yr.prototype = {
  constructor: Yr,
  select: kj,
  selectAll: _j,
  selectChild: Ar.selectChild,
  selectChildren: Ar.selectChildren,
  filter: mj,
  merge: gj,
  selection: Cj,
  transition: Fj,
  call: Ar.call,
  nodes: Ar.nodes,
  node: Ar.node,
  size: Ar.size,
  empty: Ar.empty,
  each: Ar.each,
  on: xj,
  attr: J5,
  attrTween: oj,
  style: jj,
  styleTween: Tj,
  text: Aj,
  textTween: Lj,
  remove: bj,
  tween: Y5,
  delay: aj,
  duration: uj,
  ease: fj,
  easeVarying: hj,
  end: Hj,
  [Symbol.iterator]: Ar[Symbol.iterator]
};
var Bj = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: L5
};
function Uj(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function Wj(e) {
  var t, r;
  e instanceof Yr ? (t = e._id, e = e._name) : (t = u2(), (r = Bj).time = Wh(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var l = i[a], u = l.length, p, f = 0; f < u; ++f)
      (p = l[f]) && Lu(p, e, t, f, l, r || Uj(p, t));
  return new Yr(i, this._parents, e, t);
}
il.prototype.interrupt = B5;
il.prototype.transition = Wj;
var Ic = (e) => () => e;
function Yj(e, {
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
var Fu = new Hr(1, 0, 0);
d2.prototype = Hr.prototype;
function d2(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return Fu;
  return e.__zoom;
}
function hp(e) {
  e.stopImmediatePropagation();
}
function ja(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Gj(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Xj() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function sv() {
  return this.__zoom || Fu;
}
function qj(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Kj() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Qj(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], l = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    l > a ? (a + l) / 2 : Math.min(0, a) || Math.max(0, l)
  );
}
function f2() {
  var e = Gj, t = Xj, r = Qj, i = qj, s = Kj, a = [0, 1 / 0], l = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, p = Jc, f = Du("start", "zoom", "end"), m, g, y, v = 500, k = 150, b = 0, _ = 10;
  function C(R) {
    R.property("__zoom", sv).on("wheel.zoom", $, { passive: !1 }).on("mousedown.zoom", H).on("dblclick.zoom", J).filter(s).on("touchstart.zoom", Y).on("touchmove.zoom", ee).on("touchend.zoom touchcancel.zoom", W).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(R, B, F, U) {
    var L = R.selection ? R.selection() : R;
    L.property("__zoom", sv), R !== L ? T(R, B, F, U) : L.interrupt().each(function() {
      P(this, arguments).event(U).start().zoom(null, typeof B == "function" ? B.apply(this, arguments) : B).end();
    });
  }, C.scaleBy = function(R, B, F, U) {
    C.scaleTo(R, function() {
      var L = this.__zoom.k, D = typeof B == "function" ? B.apply(this, arguments) : B;
      return L * D;
    }, F, U);
  }, C.scaleTo = function(R, B, F, U) {
    C.transform(R, function() {
      var L = t.apply(this, arguments), D = this.__zoom, O = F == null ? N(L) : typeof F == "function" ? F.apply(this, arguments) : F, I = D.invert(O), z = typeof B == "function" ? B.apply(this, arguments) : B;
      return r(E(M(D, z), O, I), L, l);
    }, F, U);
  }, C.translateBy = function(R, B, F, U) {
    C.transform(R, function() {
      return r(this.__zoom.translate(
        typeof B == "function" ? B.apply(this, arguments) : B,
        typeof F == "function" ? F.apply(this, arguments) : F
      ), t.apply(this, arguments), l);
    }, null, U);
  }, C.translateTo = function(R, B, F, U, L) {
    C.transform(R, function() {
      var D = t.apply(this, arguments), O = this.__zoom, I = U == null ? N(D) : typeof U == "function" ? U.apply(this, arguments) : U;
      return r(Fu.translate(I[0], I[1]).scale(O.k).translate(
        typeof B == "function" ? -B.apply(this, arguments) : -B,
        typeof F == "function" ? -F.apply(this, arguments) : -F
      ), D, l);
    }, U, L);
  };
  function M(R, B) {
    return B = Math.max(a[0], Math.min(a[1], B)), B === R.k ? R : new Hr(B, R.x, R.y);
  }
  function E(R, B, F) {
    var U = B[0] - F[0] * R.k, L = B[1] - F[1] * R.k;
    return U === R.x && L === R.y ? R : new Hr(R.k, U, L);
  }
  function N(R) {
    return [(+R[0][0] + +R[1][0]) / 2, (+R[0][1] + +R[1][1]) / 2];
  }
  function T(R, B, F, U) {
    R.on("start.zoom", function() {
      P(this, arguments).event(U).start();
    }).on("interrupt.zoom end.zoom", function() {
      P(this, arguments).event(U).end();
    }).tween("zoom", function() {
      var L = this, D = arguments, O = P(L, D).event(U), I = t.apply(L, D), z = F == null ? N(I) : typeof F == "function" ? F.apply(L, D) : F, ne = Math.max(I[1][0] - I[0][0], I[1][1] - I[0][1]), G = L.__zoom, q = typeof B == "function" ? B.apply(L, D) : B, Q = p(G.invert(z).concat(ne / G.k), q.invert(z).concat(ne / q.k));
      return function(ae) {
        if (ae === 1) ae = q;
        else {
          var K = Q(ae), ie = ne / K[2];
          ae = new Hr(ie, z[0] - K[0] * ie, z[1] - K[1] * ie);
        }
        O.zoom(null, ae);
      };
    });
  }
  function P(R, B, F) {
    return !F && R.__zooming || new A(R, B);
  }
  function A(R, B) {
    this.that = R, this.args = B, this.active = 0, this.sourceEvent = null, this.extent = t.apply(R, B), this.taps = 0;
  }
  A.prototype = {
    event: function(R) {
      return R && (this.sourceEvent = R), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(R, B) {
      return this.mouse && R !== "mouse" && (this.mouse[1] = B.invert(this.mouse[0])), this.touch0 && R !== "touch" && (this.touch0[1] = B.invert(this.touch0[0])), this.touch1 && R !== "touch" && (this.touch1[1] = B.invert(this.touch1[0])), this.that.__zoom = B, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(R) {
      var B = Mn(this.that).datum();
      f.call(
        R,
        this.that,
        new Yj(R, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: f
        }),
        B
      );
    }
  };
  function $(R, ...B) {
    if (!e.apply(this, arguments)) return;
    var F = P(this, B).event(R), U = this.__zoom, L = Math.max(a[0], Math.min(a[1], U.k * Math.pow(2, i.apply(this, arguments)))), D = Zn(R);
    if (F.wheel)
      (F.mouse[0][0] !== D[0] || F.mouse[0][1] !== D[1]) && (F.mouse[1] = U.invert(F.mouse[0] = D)), clearTimeout(F.wheel);
    else {
      if (U.k === L) return;
      F.mouse = [D, U.invert(D)], nu(this), F.start();
    }
    ja(R), F.wheel = setTimeout(O, k), F.zoom("mouse", r(E(M(U, L), F.mouse[0], F.mouse[1]), F.extent, l));
    function O() {
      F.wheel = null, F.end();
    }
  }
  function H(R, ...B) {
    if (y || !e.apply(this, arguments)) return;
    var F = R.currentTarget, U = P(this, B, !0).event(R), L = Mn(R.view).on("mousemove.zoom", z, !0).on("mouseup.zoom", ne, !0), D = Zn(R, F), O = R.clientX, I = R.clientY;
    Lb(R.view), hp(R), U.mouse = [D, this.__zoom.invert(D)], nu(this), U.start();
    function z(G) {
      if (ja(G), !U.moved) {
        var q = G.clientX - O, Q = G.clientY - I;
        U.moved = q * q + Q * Q > b;
      }
      U.event(G).zoom("mouse", r(E(U.that.__zoom, U.mouse[0] = Zn(G, F), U.mouse[1]), U.extent, l));
    }
    function ne(G) {
      L.on("mousemove.zoom mouseup.zoom", null), Fb(G.view, U.moved), ja(G), U.event(G).end();
    }
  }
  function J(R, ...B) {
    if (e.apply(this, arguments)) {
      var F = this.__zoom, U = Zn(R.changedTouches ? R.changedTouches[0] : R, this), L = F.invert(U), D = F.k * (R.shiftKey ? 0.5 : 2), O = r(E(M(F, D), U, L), t.apply(this, B), l);
      ja(R), u > 0 ? Mn(this).transition().duration(u).call(T, O, U, R) : Mn(this).call(C.transform, O, U, R);
    }
  }
  function Y(R, ...B) {
    if (e.apply(this, arguments)) {
      var F = R.touches, U = F.length, L = P(this, B, R.changedTouches.length === U).event(R), D, O, I, z;
      for (hp(R), O = 0; O < U; ++O)
        I = F[O], z = Zn(I, this), z = [z, this.__zoom.invert(z), I.identifier], L.touch0 ? !L.touch1 && L.touch0[2] !== z[2] && (L.touch1 = z, L.taps = 0) : (L.touch0 = z, D = !0, L.taps = 1 + !!m);
      m && (m = clearTimeout(m)), D && (L.taps < 2 && (g = z[0], m = setTimeout(function() {
        m = null;
      }, v)), nu(this), L.start());
    }
  }
  function ee(R, ...B) {
    if (this.__zooming) {
      var F = P(this, B).event(R), U = R.changedTouches, L = U.length, D, O, I, z;
      for (ja(R), D = 0; D < L; ++D)
        O = U[D], I = Zn(O, this), F.touch0 && F.touch0[2] === O.identifier ? F.touch0[0] = I : F.touch1 && F.touch1[2] === O.identifier && (F.touch1[0] = I);
      if (O = F.that.__zoom, F.touch1) {
        var ne = F.touch0[0], G = F.touch0[1], q = F.touch1[0], Q = F.touch1[1], ae = (ae = q[0] - ne[0]) * ae + (ae = q[1] - ne[1]) * ae, K = (K = Q[0] - G[0]) * K + (K = Q[1] - G[1]) * K;
        O = M(O, Math.sqrt(ae / K)), I = [(ne[0] + q[0]) / 2, (ne[1] + q[1]) / 2], z = [(G[0] + Q[0]) / 2, (G[1] + Q[1]) / 2];
      } else if (F.touch0) I = F.touch0[0], z = F.touch0[1];
      else return;
      F.zoom("touch", r(E(O, I, z), F.extent, l));
    }
  }
  function W(R, ...B) {
    if (this.__zooming) {
      var F = P(this, B).event(R), U = R.changedTouches, L = U.length, D, O;
      for (hp(R), y && clearTimeout(y), y = setTimeout(function() {
        y = null;
      }, v), D = 0; D < L; ++D)
        O = U[D], F.touch0 && F.touch0[2] === O.identifier ? delete F.touch0 : F.touch1 && F.touch1[2] === O.identifier && delete F.touch1;
      if (F.touch1 && !F.touch0 && (F.touch0 = F.touch1, delete F.touch1), F.touch0) F.touch0[1] = this.__zoom.invert(F.touch0[0]);
      else if (F.end(), F.taps === 2 && (O = Zn(O, this), Math.hypot(g[0] - O[0], g[1] - O[1]) < _)) {
        var I = Mn(this).on("dblclick.zoom");
        I && I.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(R) {
    return arguments.length ? (i = typeof R == "function" ? R : Ic(+R), C) : i;
  }, C.filter = function(R) {
    return arguments.length ? (e = typeof R == "function" ? R : Ic(!!R), C) : e;
  }, C.touchable = function(R) {
    return arguments.length ? (s = typeof R == "function" ? R : Ic(!!R), C) : s;
  }, C.extent = function(R) {
    return arguments.length ? (t = typeof R == "function" ? R : Ic([[+R[0][0], +R[0][1]], [+R[1][0], +R[1][1]]]), C) : t;
  }, C.scaleExtent = function(R) {
    return arguments.length ? (a[0] = +R[0], a[1] = +R[1], C) : [a[0], a[1]];
  }, C.translateExtent = function(R) {
    return arguments.length ? (l[0][0] = +R[0][0], l[1][0] = +R[1][0], l[0][1] = +R[0][1], l[1][1] = +R[1][1], C) : [[l[0][0], l[0][1]], [l[1][0], l[1][1]]];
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
    return arguments.length ? (b = (R = +R) * R, C) : Math.sqrt(b);
  }, C.tapDistance = function(R) {
    return arguments.length ? (_ = +R, C) : _;
  }, C;
}
const rr = {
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
}, Ga = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], p2 = ["Enter", " ", "Escape"], h2 = {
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
var pi;
(function(e) {
  e.Free = "free", e.Vertical = "vertical", e.Horizontal = "horizontal";
})(pi || (pi = {}));
var Xa;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(Xa || (Xa = {}));
const m2 = {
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
var xu;
(function(e) {
  e.Arrow = "arrow", e.ArrowClosed = "arrowclosed";
})(xu || (xu = {}));
var ze;
(function(e) {
  e.Left = "left", e.Top = "top", e.Right = "right", e.Bottom = "bottom";
})(ze || (ze = {}));
const av = {
  [ze.Left]: ze.Right,
  [ze.Right]: ze.Left,
  [ze.Top]: ze.Bottom,
  [ze.Bottom]: ze.Top
}, g2 = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, Zj = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Zh = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), al = (e, t = [0, 0]) => {
  const { width: r, height: i } = sr(e), s = e.origin ?? t, a = r * s[0], l = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - l
  };
}, Jj = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const l = typeof a == "string";
    let u = !t.nodeLookup && !l ? a : void 0;
    return t.nodeLookup && (u = l ? t.nodeLookup.get(a) : Zh(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, Hu(s, wu(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? Vu(i) : { x: 0, y: 0, width: 0, height: 0 };
}, ll = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = Hu(r, wu(s)), i = !0);
  }), i ? Vu(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Jh = (e, t, [r, i, s] = [0, 0, 1], a = !1, l = !1) => {
  const u = (t.x - r) / s, p = (t.y - i) / s, f = t.width / s, m = t.height / s, g = [];
  for (const y of e.values()) {
    const { measured: v, selectable: k = !0, hidden: b = !1 } = y;
    if (l && !k || b)
      continue;
    const _ = v.width ?? y.width ?? y.initialWidth ?? 0, C = v.height ?? y.height ?? y.initialHeight ?? 0, { x: M, y: E } = y.internals.positionAbsolute, N = w2(u, p, f, m, M, E, _, C), T = _ * C, P = a && N > 0;
    (!y.internals.handleBounds || P || N >= T || y.dragging) && g.push(y);
  }
  return g;
}, eR = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function tR(e, t) {
  const r = /* @__PURE__ */ new Map(), i = t != null && t.nodes ? new Set(t.nodes.map((s) => s.id)) : null;
  return e.forEach((s) => {
    let a;
    if (t != null && t.includeHiddenNodes) {
      const { width: l, height: u } = sr(s);
      a = l > 0 && u > 0;
    } else
      a = !!(s.measured.width && s.measured.height && !s.hidden);
    a && (!i || i.has(s.id)) && r.set(s.id, s);
  }), r;
}
async function nR({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, l) {
  if (e.size === 0)
    return !0;
  const u = tR(e, l), p = ll(u), f = tm(p, t, r, (l == null ? void 0 : l.minZoom) ?? s, (l == null ? void 0 : l.maxZoom) ?? a, (l == null ? void 0 : l.padding) ?? 0.1);
  return await i.setViewport(f, {
    duration: l == null ? void 0 : l.duration,
    ease: l == null ? void 0 : l.ease,
    interpolate: l == null ? void 0 : l.interpolate
  }), !0;
}
function y2({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
  const l = r.get(e), u = l.parentId ? r.get(l.parentId) : void 0, { x: p, y: f } = u ? u.internals.positionAbsolute : { x: 0, y: 0 }, m = l.origin ?? i;
  let g = l.extent || s;
  if (l.extent === "parent" && !l.expandParent)
    if (!u)
      a == null || a("005", rr.error005());
    else {
      const { width: v, height: k } = sr(u);
      v && k && (g = [
        [p, f],
        [p + v, f + k]
      ]);
    }
  else u && xi(l.extent) && (g = [
    [l.extent[0][0] + p, l.extent[0][1] + f],
    [l.extent[1][0] + p, l.extent[1][1] + f]
  ]);
  const y = xi(g) ? vi(t, g, l.measured) : t;
  return (l.measured.width === void 0 || l.measured.height === void 0) && (a == null || a("015", rr.error015())), {
    position: {
      x: y.x - p + (l.measured.width ?? 0) * m[0],
      y: y.y - f + (l.measured.height ?? 0) * m[1]
    },
    positionAbsolute: y
  };
}
async function rR({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((y) => y.id)), l = [];
  for (const y of r) {
    if (y.deletable === !1)
      continue;
    const v = a.has(y.id), k = !v && y.parentId && l.find((b) => b.id === y.parentId);
    (v || k) && l.push(y);
  }
  const u = new Set(t.map((y) => y.id)), p = i.filter((y) => y.deletable !== !1), m = eR(l, p);
  for (const y of p)
    u.has(y.id) && !m.find((k) => k.id === y.id) && m.push(y);
  if (!s)
    return {
      edges: m,
      nodes: l
    };
  const g = await s({
    nodes: l,
    edges: m
  });
  return typeof g == "boolean" ? g ? { edges: m, nodes: l } : { edges: [], nodes: [] } : g;
}
const Ts = (e, t = 0, r = 1) => Math.min(Math.max(e, t), r), vi = (e = { x: 0, y: 0 }, t, r) => ({
  x: Ts(e.x, t[0][0], t[1][0] - ((r == null ? void 0 : r.width) ?? 0)),
  y: Ts(e.y, t[0][1], t[1][1] - ((r == null ? void 0 : r.height) ?? 0))
});
function v2(e, t, r) {
  const { width: i, height: s } = sr(r), { x: a, y: l } = r.internals.positionAbsolute;
  return vi(e, [
    [a, l],
    [a + i, l + s]
  ], t);
}
const lv = (e, t, r) => e < t ? Ts(Math.abs(e - t), 1, t) / t : e > r ? -Ts(Math.abs(e - r), 1, t) / t : 0, em = (e, t, r = 15, i = 40) => {
  const s = lv(e.x, i, t.width - i) * r, a = lv(e.y, i, t.height - i) * r;
  return [s, a];
}, Hu = (e, t) => ({
  x: Math.min(e.x, t.x),
  y: Math.min(e.y, t.y),
  x2: Math.max(e.x2, t.x2),
  y2: Math.max(e.y2, t.y2)
}), th = ({ x: e, y: t, width: r, height: i }) => ({
  x: e,
  y: t,
  x2: e + r,
  y2: t + i
}), Vu = ({ x: e, y: t, x2: r, y2: i }) => ({
  x: e,
  y: t,
  width: r - e,
  height: i - t
}), qa = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Zh(e) ? e.internals.positionAbsolute : al(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, wu = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Zh(e) ? e.internals.positionAbsolute : al(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, x2 = (e, t) => Vu(Hu(th(e), th(t))), w2 = (e, t, r, i, s, a, l, u) => {
  const p = Math.max(0, Math.min(e + r, s + l) - Math.max(e, s)), f = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(p * f);
}, bu = (e, t) => w2(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), cv = (e) => er(e.width) && er(e.height) && er(e.x) && er(e.y), er = (e) => !isNaN(e) && isFinite(e), b2 = (e, t) => (r, i) => {
}, cl = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), ul = ({ x: e, y: t }, [r, i, s], a = !1, l = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? cl(u, l) : u;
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
function oR(e, t, r) {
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
    const i = us(e.top ?? e.y ?? 0, r), s = us(e.bottom ?? e.y ?? 0, r), a = us(e.left ?? e.x ?? 0, t), l = us(e.right ?? e.x ?? 0, t);
    return { top: i, right: l, bottom: s, left: a, x: a + l, y: i + s };
  }
  return { top: 0, right: 0, bottom: 0, left: 0, x: 0, y: 0 };
}
function iR(e, t, r, i, s, a) {
  const { x: l, y: u } = Ds(e, [t, r, i]), { x: p, y: f } = Ds({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), m = s - p, g = a - f;
  return {
    left: Math.floor(l),
    top: Math.floor(u),
    right: Math.floor(m),
    bottom: Math.floor(g)
  };
}
const tm = (e, t, r, i, s, a) => {
  const l = oR(a, t, r), u = (t - l.x) / e.width, p = (r - l.y) / e.height, f = Math.min(u, p), m = Ts(f, i, s), g = e.x + e.width / 2, y = e.y + e.height / 2, v = t / 2 - g * m, k = r / 2 - y * m, b = iR(e, v, k, m, t, r), _ = {
    left: Math.min(b.left - l.left, 0),
    top: Math.min(b.top - l.top, 0),
    right: Math.min(b.right - l.right, 0),
    bottom: Math.min(b.bottom - l.bottom, 0)
  };
  return {
    x: v - _.left + _.right,
    y: k - _.top + _.bottom,
    zoom: m
  };
}, Ka = () => {
  var e;
  return typeof navigator < "u" && ((e = navigator == null ? void 0 : navigator.userAgent) == null ? void 0 : e.indexOf("Mac")) >= 0;
};
function xi(e) {
  return e != null && e !== "parent";
}
function sr(e) {
  var t, r;
  return {
    width: ((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight ?? 0
  };
}
function k2(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function _2(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, l = i.get(r);
  if (l) {
    const u = l.origin || s;
    a.x += l.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += l.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function uv(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function sR() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function aR(e) {
  return { ...h2, ...e || {} };
}
function S2(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function Fa(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: l } = tr(e), u = ul({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: l - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: p, y: f } = r ? cl(u, t) : u;
  return {
    xSnapped: p,
    ySnapped: f,
    ...u
  };
}
const nm = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), C2 = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, lR = ["INPUT", "SELECT", "TEXTAREA"];
function E2(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : lR.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const M2 = (e) => "clientX" in e, tr = (e, t) => {
  var a, l;
  const r = M2(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (l = e.touches) == null ? void 0 : l[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, dv = (e, t, r, i, s) => {
  const a = t.querySelectorAll(`.${e}`);
  return !a || !a.length ? null : Array.from(a).map((l) => {
    const u = l.getBoundingClientRect();
    return {
      id: l.getAttribute("data-handleid"),
      type: e,
      nodeId: s,
      position: l.getAttribute("data-handlepos"),
      x: (u.left - r.left) / i,
      y: (u.top - r.top) / i,
      ...nm(l)
    };
  });
};
function N2({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: l, targetControlY: u }) {
  const p = e * 0.125 + s * 0.375 + l * 0.375 + r * 0.125, f = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, m = Math.abs(p - e), g = Math.abs(f - t);
  return [p, f, m, g];
}
function Tc(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function fv({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case ze.Left:
      return [t - Tc(t - i, a), r];
    case ze.Right:
      return [t + Tc(i - t, a), r];
    case ze.Top:
      return [t, r - Tc(r - s, a)];
    case ze.Bottom:
      return [t, r + Tc(s - r, a)];
  }
}
function rm({ sourceX: e, sourceY: t, sourcePosition: r = ze.Bottom, targetX: i, targetY: s, targetPosition: a = ze.Top, curvature: l = 0.25 }) {
  const [u, p] = fv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c: l
  }), [f, m] = fv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c: l
  }), [g, y, v, k] = N2({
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
    g,
    y,
    v,
    k
  ];
}
function P2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, l = Math.abs(i - t) / 2, u = i < t ? i + l : i - l;
  return [a, u, s, l];
}
function cR({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const l = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return l + u;
}
function uR({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
  const a = Hu(wu(e), wu(t));
  a.x === a.x2 && (a.x2 += 1), a.y === a.y2 && (a.y2 += 1);
  const l = {
    x: -s[0] / s[2],
    y: -s[1] / s[2],
    width: r / s[2],
    height: i / s[2]
  };
  return bu(l, Vu(a)) > 0;
}
const dR = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, fR = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), pR = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", rr.error006()), t;
  const i = r.getEdgeId || dR;
  let s;
  return g2(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, fR(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function j2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, l, u] = P2({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, l, u];
}
const pv = {
  [ze.Left]: { x: -1, y: 0 },
  [ze.Right]: { x: 1, y: 0 },
  [ze.Top]: { x: 0, y: -1 },
  [ze.Bottom]: { x: 0, y: 1 }
}, hR = ({ source: e, sourcePosition: t = ze.Bottom, target: r }) => t === ze.Left || t === ze.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, hv = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), mR = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function gR({ source: e, sourcePosition: t = ze.Bottom, target: r, targetPosition: i = ze.Top, center: s, offset: a, stepPosition: l }) {
  const u = pv[t], p = pv[i], f = { x: e.x + u.x * a, y: e.y + u.y * a }, m = { x: r.x + p.x * a, y: r.y + p.y * a }, g = hR({
    source: f,
    sourcePosition: t,
    target: m
  }), y = g.x !== 0 ? "x" : "y", v = g[y];
  let k = [], b, _;
  const C = { x: 0, y: 0 }, M = { x: 0, y: 0 }, [, , E, N] = P2({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[y] * p[y] === -1) {
    y === "x" ? (b = s.x ?? f.x + (m.x - f.x) * l, _ = s.y ?? (f.y + m.y) / 2) : (b = s.x ?? (f.x + m.x) / 2, _ = s.y ?? f.y + (m.y - f.y) * l);
    const $ = [
      { x: b, y: f.y },
      { x: b, y: m.y }
    ], H = [
      { x: f.x, y: _ },
      { x: m.x, y: _ }
    ];
    u[y] === v ? k = y === "x" ? $ : H : k = y === "x" ? H : $;
  } else {
    const $ = [{ x: f.x, y: m.y }], H = [{ x: m.x, y: f.y }];
    if (y === "x" ? k = u.x === v ? H : $ : k = u.y === v ? $ : H, t === i) {
      const R = Math.abs(e[y] - r[y]);
      if (R <= a) {
        const B = Math.min(a - 1, a - R);
        u[y] === v ? C[y] = (f[y] > e[y] ? -1 : 1) * B : M[y] = (m[y] > r[y] ? -1 : 1) * B;
      }
    }
    if (t !== i) {
      const R = y === "x" ? "y" : "x", B = u[y] === p[R], F = f[R] > m[R], U = f[R] < m[R];
      (u[y] === 1 && (!B && F || B && U) || u[y] !== 1 && (!B && U || B && F)) && (k = y === "x" ? $ : H);
    }
    const J = { x: f.x + C.x, y: f.y + C.y }, Y = { x: m.x + M.x, y: m.y + M.y }, ee = Math.max(Math.abs(J.x - k[0].x), Math.abs(Y.x - k[0].x)), W = Math.max(Math.abs(J.y - k[0].y), Math.abs(Y.y - k[0].y));
    ee >= W ? (b = (J.x + Y.x) / 2, _ = k[0].y) : (b = k[0].x, _ = (J.y + Y.y) / 2);
  }
  const T = { x: f.x + C.x, y: f.y + C.y }, P = { x: m.x + M.x, y: m.y + M.y }, A = [];
  for (const $ of [e, T, ...k, P, r]) {
    const [H, J] = A.slice(-2);
    J && mR(H, J, $) && A.pop(), A.push($);
  }
  return [A, b, _, E, N];
}
function yR(e, t, r, i) {
  const s = Math.min(hv(e, t) / 2, hv(t, r) / 2, i), { x: a, y: l } = t;
  if (e.x === a && a === r.x || e.y === l && l === r.y)
    return `L${a} ${l}`;
  if (e.y === l) {
    const f = e.x < r.x ? -1 : 1, m = e.y < r.y ? 1 : -1;
    return `L ${a + s * f},${l}Q ${a},${l} ${a},${l + s * m}`;
  }
  const u = e.x < r.x ? 1 : -1, p = e.y < r.y ? -1 : 1;
  return `L ${a},${l + s * p}Q ${a},${l} ${a + s * u},${l}`;
}
function nh({ sourceX: e, sourceY: t, sourcePosition: r = ze.Bottom, targetX: i, targetY: s, targetPosition: a = ze.Top, borderRadius: l = 5, centerX: u, centerY: p, offset: f = 20, stepPosition: m = 0.5 }) {
  const [g, y, v, k, b] = gR({
    source: { x: e, y: t },
    sourcePosition: r,
    target: { x: i, y: s },
    targetPosition: a,
    center: { x: u, y: p },
    offset: f,
    stepPosition: m
  });
  let _ = `M${g[0].x} ${g[0].y}`;
  for (let C = 1; C < g.length - 1; C++)
    _ += yR(g[C - 1], g[C], g[C + 1], l);
  return _ += `L${g[g.length - 1].x} ${g[g.length - 1].y}`, [_, y, v, k, b];
}
function mv(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function vR(e) {
  var g;
  const { sourceNode: t, targetNode: r } = e;
  if (!mv(t) || !mv(r))
    return null;
  const i = t.internals.handleBounds || gv(t.handles), s = r.internals.handleBounds || gv(r.handles), a = yv((i == null ? void 0 : i.source) ?? [], e.sourceHandle), l = yv(
    // when connection type is loose we can define all handles as sources and connect source -> source
    e.connectionMode === Is.Strict ? (s == null ? void 0 : s.target) ?? [] : ((s == null ? void 0 : s.target) ?? []).concat((s == null ? void 0 : s.source) ?? []),
    e.targetHandle
  );
  if (!a || !l)
    return (g = e.onError) == null || g.call(e, "008", rr.error008(a ? "target" : "source", {
      id: e.id,
      sourceHandle: e.sourceHandle,
      targetHandle: e.targetHandle
    })), null;
  const u = (a == null ? void 0 : a.position) || ze.Bottom, p = (l == null ? void 0 : l.position) || ze.Top, f = wi(t, a, u), m = wi(r, l, p);
  return {
    sourceX: f.x,
    sourceY: f.y,
    targetX: m.x,
    targetY: m.y,
    sourcePosition: u,
    targetPosition: p
  };
}
function gv(e) {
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
function wi(e, t, r = ze.Left, i = !1) {
  const s = ((t == null ? void 0 : t.x) ?? 0) + e.internals.positionAbsolute.x, a = ((t == null ? void 0 : t.y) ?? 0) + e.internals.positionAbsolute.y, { width: l, height: u } = t ?? sr(e);
  if (i)
    return { x: s + l / 2, y: a + u / 2 };
  switch ((t == null ? void 0 : t.position) ?? r) {
    case ze.Top:
      return { x: s + l / 2, y: a };
    case ze.Right:
      return { x: s + l, y: a + u / 2 };
    case ze.Bottom:
      return { x: s + l / 2, y: a + u };
    case ze.Left:
      return { x: s, y: a + u / 2 };
  }
}
function yv(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function rh(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function xR(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((l, u) => ([u.markerStart || i, u.markerEnd || s].forEach((p) => {
    if (p && typeof p == "object") {
      const f = rh(p, t);
      a.has(f) || (l.push({ id: f, color: p.color || r, ...p }), a.add(f));
    }
  }), l), []).sort((l, u) => l.id.localeCompare(u.id));
}
const R2 = 1e3, wR = 10, om = {
  nodeOrigin: [0, 0],
  nodeExtent: Ga,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, bR = {
  ...om,
  checkEquality: !0
};
function im(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function kR(e, t, r) {
  const i = im(om, r);
  for (const s of e.values())
    if (s.parentId)
      am(s, e, t, i);
    else {
      const a = al(s, i.nodeOrigin), l = xi(s.extent) ? s.extent : i.nodeExtent, u = vi(a, l, sr(s));
      s.internals.positionAbsolute = u;
    }
}
function _R(e, t) {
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
function sm(e) {
  return e === "manual";
}
function oh(e, t, r, i = {}) {
  var m, g;
  const s = im(bR, i), a = { i: 0 }, l = new Map(t), u = s != null && s.elevateNodesOnSelect && !sm(s.zIndexMode) ? R2 : 0;
  let p = e.length > 0, f = !1;
  t.clear(), r.clear();
  for (const y of e) {
    let v = l.get(y.id);
    if (s.checkEquality && y === (v == null ? void 0 : v.internals.userNode))
      t.set(y.id, v);
    else {
      const k = al(y, s.nodeOrigin), b = xi(y.extent) ? y.extent : s.nodeExtent, _ = vi(k, b, sr(y));
      v = {
        ...s.defaults,
        ...y,
        measured: {
          width: (m = y.measured) == null ? void 0 : m.width,
          height: (g = y.measured) == null ? void 0 : g.height
        },
        internals: {
          positionAbsolute: _,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: _R(y, v),
          z: I2(y, u, s.zIndexMode),
          userNode: y
        }
      }, t.set(y.id, v);
    }
    (v.measured === void 0 || v.measured.width === void 0 || v.measured.height === void 0) && !v.hidden && (p = !1), y.parentId && am(v, t, r, i, a), f || (f = y.selected ?? !1);
  }
  return { nodesInitialized: p, hasSelectedNodes: f };
}
function SR(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function am(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: l, nodeExtent: u, zIndexMode: p } = im(om, i), f = e.parentId, m = t.get(f);
  if (!m) {
    console.warn(`Parent node ${f} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  SR(e, r), s && !m.parentId && m.internals.rootParentIndex === void 0 && p === "auto" && (m.internals.rootParentIndex = ++s.i, m.internals.z = m.internals.z + s.i * wR), s && m.internals.rootParentIndex !== void 0 && (s.i = m.internals.rootParentIndex);
  const g = a && !sm(p) ? R2 : 0, { x: y, y: v, z: k } = CR(e, m, l, u, g, p), { positionAbsolute: b } = e.internals, _ = y !== b.x || v !== b.y;
  (_ || k !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: _ ? { x: y, y: v } : b,
      z: k
    }
  });
}
function I2(e, t, r) {
  const i = er(e.zIndex) ? e.zIndex : 0;
  return sm(r) ? i : i + (e.selected ? t : 0);
}
function CR(e, t, r, i, s, a) {
  const { x: l, y: u } = t.internals.positionAbsolute, p = sr(e), f = al(e, r), m = xi(e.extent) ? vi(f, e.extent, p) : f;
  let g = vi({ x: l + m.x, y: u + m.y }, i, p);
  e.extent === "parent" && (g = v2(g, p, t));
  const y = I2(e, s, a), v = t.internals.z ?? 0;
  return {
    x: g.x,
    y: g.y,
    z: v >= y ? v + 1 : y
  };
}
function lm(e, t, r, i = [0, 0]) {
  var l;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const p = t.get(u.parentId);
    if (!p)
      continue;
    const f = ((l = a.get(u.parentId)) == null ? void 0 : l.expandedRect) ?? qa(p), m = x2(f, u.rect);
    a.set(u.parentId, { expandedRect: m, parent: p });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: p }, f) => {
    var E;
    const m = p.internals.positionAbsolute, g = sr(p), y = p.origin ?? i, v = u.x < m.x ? Math.round(Math.abs(m.x - u.x)) : 0, k = u.y < m.y ? Math.round(Math.abs(m.y - u.y)) : 0, b = Math.max(g.width, Math.round(u.width)), _ = Math.max(g.height, Math.round(u.height)), C = (b - g.width) * y[0], M = (_ - g.height) * y[1];
    (v > 0 || k > 0 || C || M) && (s.push({
      id: f,
      type: "position",
      position: {
        x: p.position.x - v + C,
        y: p.position.y - k + M
      }
    }), (E = r.get(f)) == null || E.forEach((N) => {
      e.some((T) => T.id === N.id) || s.push({
        id: N.id,
        type: "position",
        position: {
          x: N.position.x + v,
          y: N.position.y + k
        }
      });
    })), (g.width < u.width || g.height < u.height || v || k) && s.push({
      id: f,
      type: "dimensions",
      setAttributes: !0,
      dimensions: {
        width: b + (v ? y[0] * v - C : 0),
        height: _ + (k ? y[1] * k - M : 0)
      }
    });
  }), s;
}
function ER(e, t, r, i, s, a, l) {
  const u = i == null ? void 0 : i.querySelector(".xyflow__viewport");
  let p = !1;
  if (!u)
    return { changes: [], updatedInternals: p };
  const f = [], m = window.getComputedStyle(u), { m22: g } = new window.DOMMatrixReadOnly(m.transform), y = [];
  for (const v of e.values()) {
    const k = t.get(v.id);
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
    const b = nm(v.nodeElement), _ = k.measured.width !== b.width || k.measured.height !== b.height;
    if (!!(b.width && b.height && (_ || !k.internals.handleBounds || v.force))) {
      const M = v.nodeElement.getBoundingClientRect(), E = xi(k.extent) ? k.extent : a;
      let { positionAbsolute: N } = k.internals;
      if (k.parentId && k.extent === "parent") {
        const P = t.get(k.parentId);
        P && (N = v2(N, b, P));
      } else E && (N = vi(N, E, b));
      const T = {
        ...k,
        measured: b,
        internals: {
          ...k.internals,
          positionAbsolute: N,
          handleBounds: {
            source: dv("source", v.nodeElement, M, g, k.id),
            target: dv("target", v.nodeElement, M, g, k.id)
          }
        }
      };
      t.set(k.id, T), k.parentId && am(T, t, r, { nodeOrigin: s, zIndexMode: l }), p = !0, _ && (f.push({
        id: k.id,
        type: "dimensions",
        dimensions: b
      }), k.expandParent && k.parentId && y.push({
        id: k.id,
        parentId: k.parentId,
        rect: qa(T, s)
      }));
    }
  }
  if (y.length > 0) {
    const v = lm(y, t, r, s);
    f.push(...v);
  }
  return { changes: f, updatedInternals: p };
}
async function MR({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
  if (!t || !e.x && !e.y)
    return !1;
  const l = await t.setViewportConstrained({
    x: r[0] + e.x,
    y: r[1] + e.y,
    zoom: r[2]
  }, [
    [0, 0],
    [s, a]
  ], i);
  return !!l && (l.x !== r[0] || l.y !== r[1] || l.k !== r[2]);
}
function vv(e, t, r, i, s, a) {
  let l = s;
  const u = i.get(l) || /* @__PURE__ */ new Map();
  i.set(l, u.set(r, t)), l = `${s}-${e}`;
  const p = i.get(l) || /* @__PURE__ */ new Map();
  if (i.set(l, p.set(r, t)), a) {
    l = `${s}-${e}-${a}`;
    const f = i.get(l) || /* @__PURE__ */ new Map();
    i.set(l, f.set(r, t));
  }
}
function T2(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: l = null, targetHandle: u = null } = i, p = { edgeId: i.id, source: s, target: a, sourceHandle: l, targetHandle: u }, f = `${s}-${l}--${a}-${u}`, m = `${a}-${u}--${s}-${l}`;
    vv("source", p, m, e, s, l), vv("target", p, f, e, a, u), t.set(i.id, i);
  }
}
function D2(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : D2(r, t) : !1;
}
function xv(e, t, r) {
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
function NR(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [l, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !D2(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
      const f = e.get(l);
      f && a.set(l, {
        id: l,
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
function mp({ nodeId: e, dragItems: t, nodeLookup: r, dragging: i = !0 }) {
  var l, u, p;
  const s = [];
  for (const [f, m] of t) {
    const g = (l = r.get(f)) == null ? void 0 : l.internals.userNode;
    g && s.push({
      ...g,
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
function PR({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, l = cl(a, t);
  return {
    x: l.x - a.x,
    y: l.y - a.y
  };
}
function jR({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, l = 0, u = /* @__PURE__ */ new Map(), p = !1, f = { x: 0, y: 0 }, m = null, g = !1, y = null, v = !1, k = !1, b = null;
  function _({ noDragClassName: M, handleSelector: E, domNode: N, isSelectable: T, nodeId: P, nodeClickDistance: A = 0 }) {
    y = Mn(N);
    function $({ x: ee, y: W }) {
      const { nodeLookup: R, nodeExtent: B, snapGrid: F, snapToGrid: U, nodeOrigin: L, onNodeDrag: D, onSelectionDrag: O, onError: I, updateNodePositions: z } = t();
      a = { x: ee, y: W };
      let ne = !1;
      const G = u.size > 1, q = G && B ? th(ll(u)) : null, Q = G && U ? PR({
        dragItems: u,
        snapGrid: F,
        x: ee,
        y: W
      }) : null;
      for (const [ae, K] of u) {
        if (!R.has(ae))
          continue;
        let ie = { x: ee - K.distance.x, y: W - K.distance.y };
        U && (ie = Q ? {
          x: Math.round(ie.x + Q.x),
          y: Math.round(ie.y + Q.y)
        } : cl(ie, F));
        let Z = null;
        if (G && B && !K.extent && q) {
          const { positionAbsolute: fe } = K.internals, ce = fe.x - q.x + B[0][0], ye = fe.x + K.measured.width - q.x2 + B[1][0], Ie = fe.y - q.y + B[0][1], Ae = fe.y + K.measured.height - q.y2 + B[1][1];
          Z = [
            [ce, Ie],
            [ye, Ae]
          ];
        }
        const { position: ue, positionAbsolute: le } = y2({
          nodeId: ae,
          nextPosition: ie,
          nodeLookup: R,
          nodeExtent: Z || B,
          nodeOrigin: L,
          onError: I
        });
        ne = ne || K.position.x !== ue.x || K.position.y !== ue.y, K.position = ue, K.internals.positionAbsolute = le;
      }
      if (k = k || ne, !!ne && (z(u, !0), b && (i || D || !P && O))) {
        const [ae, K] = mp({
          nodeId: P,
          dragItems: u,
          nodeLookup: R
        });
        i == null || i(b, u, ae, K), D == null || D(b, ae, K), P || O == null || O(b, K);
      }
    }
    async function H() {
      if (!m)
        return;
      const { transform: ee, panBy: W, autoPanSpeed: R, autoPanOnNodeDrag: B } = t();
      if (!B) {
        p = !1, cancelAnimationFrame(l);
        return;
      }
      const [F, U] = em(f, m, R);
      (F !== 0 || U !== 0) && (a.x = (a.x ?? 0) - F / ee[2], a.y = (a.y ?? 0) - U / ee[2], await W({ x: F, y: U }) && $(a)), l = requestAnimationFrame(H);
    }
    function J(ee) {
      var q, Q;
      const { nodeLookup: W, multiSelectionActive: R, nodesDraggable: B, transform: F, snapGrid: U, snapToGrid: L, selectNodesOnDrag: D, onNodeDragStart: O, onSelectionDragStart: I, unselectNodesAndEdges: z } = t();
      g = !0;
      const ne = !!P && !R && !((q = W.get(P)) != null && q.selected);
      (!D || !T) && !R && P && ((Q = W.get(P)) != null && Q.selected || z()), T && D && P && (e == null || e(P));
      const G = Fa(ee.sourceEvent, { transform: F, snapGrid: U, snapToGrid: L, containerBounds: m });
      if (a = G, u = NR(W, B, G, P, ne), u.size > 0 && (r || O || !P && I)) {
        const [ae, K] = mp({
          nodeId: P,
          dragItems: u,
          nodeLookup: W
        });
        r == null || r(ee.sourceEvent, u, ae, K), O == null || O(ee.sourceEvent, ae, K), P || I == null || I(ee.sourceEvent, K);
      }
    }
    const Y = Hb().clickDistance(A).on("start", (ee) => {
      const { domNode: W, nodeDragThreshold: R, transform: B, snapGrid: F, snapToGrid: U } = t();
      m = (W == null ? void 0 : W.getBoundingClientRect()) || null, v = !1, k = !1, b = ee.sourceEvent, R === 0 && J(ee), a = Fa(ee.sourceEvent, { transform: B, snapGrid: F, snapToGrid: U, containerBounds: m }), f = tr(ee.sourceEvent, m);
    }).on("drag", (ee) => {
      const { autoPanOnNodeDrag: W, transform: R, snapGrid: B, snapToGrid: F, nodeDragThreshold: U, nodeLookup: L } = t(), D = Fa(ee.sourceEvent, { transform: R, snapGrid: B, snapToGrid: F, containerBounds: m });
      if (b = ee.sourceEvent, (ee.sourceEvent.type === "touchmove" && ee.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      P && !L.has(P)) && (v = !0), !v) {
        if (!p && W && g && (p = !0, H()), !g) {
          const O = tr(ee.sourceEvent, m), I = O.x - f.x, z = O.y - f.y;
          Math.sqrt(I * I + z * z) > U && J(ee);
        }
        (a.x !== D.xSnapped || a.y !== D.ySnapped) && u && g && (f = tr(ee.sourceEvent, m), $(D));
      }
    }).on("end", (ee) => {
      if (!g || v) {
        v && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (p = !1, g = !1, cancelAnimationFrame(l), u.size > 0) {
        const { nodeLookup: W, updateNodePositions: R, onNodeDragStop: B, onSelectionDragStop: F } = t();
        if (k && (R(u, !1), k = !1), s || B || !P && F) {
          const [U, L] = mp({
            nodeId: P,
            dragItems: u,
            nodeLookup: W,
            dragging: !1
          });
          s == null || s(ee.sourceEvent, u, U, L), B == null || B(ee.sourceEvent, U, L), P || F == null || F(ee.sourceEvent, L);
        }
      }
    }).filter((ee) => {
      const W = ee.target;
      return !ee.button && (!M || !xv(W, `.${M}`, N)) && (!E || xv(W, E, N));
    });
    y.call(Y);
  }
  function C() {
    y == null || y.on(".drag", null);
  }
  return {
    update: _,
    destroy: C
  };
}
function RR(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    bu(s, qa(a)) > 0 && i.push(a);
  return i;
}
const IR = 250;
function TR(e, t, r, i) {
  var u, p;
  let s = [], a = 1 / 0;
  const l = RR(e, r, t + IR);
  for (const f of l) {
    const m = [...((u = f.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((p = f.internals.handleBounds) == null ? void 0 : p.target) ?? []];
    for (const g of m) {
      if (i.nodeId === g.nodeId && i.type === g.type && i.id === g.id)
        continue;
      const { x: y, y: v } = wi(f, g, g.position, !0), k = Math.sqrt(Math.pow(y - e.x, 2) + Math.pow(v - e.y, 2));
      k > t || (k < a ? (s = [{ ...g, x: y, y: v }], a = k) : k === a && s.push({ ...g, x: y, y: v }));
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
function z2(e, t, r, i, s, a = !1) {
  var f, m, g;
  const l = i.get(e);
  if (!l)
    return null;
  const u = s === "strict" ? (f = l.internals.handleBounds) == null ? void 0 : f[t] : [...((m = l.internals.handleBounds) == null ? void 0 : m.source) ?? [], ...((g = l.internals.handleBounds) == null ? void 0 : g.target) ?? []], p = (r ? u == null ? void 0 : u.find((y) => y.id === r) : u == null ? void 0 : u[0]) ?? null;
  return p && a ? { ...p, ...wi(l, p, p.position, !0) } : p;
}
function A2(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function DR(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const O2 = () => !0;
function zR(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: l, domNode: u, nodeLookup: p, lib: f, autoPanOnConnect: m, flowId: g, panBy: y, cancelConnection: v, onConnectStart: k, onConnect: b, onConnectEnd: _, isValidConnection: C = O2, onReconnectEnd: M, updateConnection: E, getTransform: N, getFromHandle: T, autoPanSpeed: P, dragThreshold: A = 1, handleDomNode: $ }) {
  const H = C2(e.target);
  let J = 0, Y;
  const { x: ee, y: W } = tr(e), R = A2(a, $), B = u == null ? void 0 : u.getBoundingClientRect();
  let F = !1;
  if (!B || !R)
    return;
  const U = z2(s, R, i, p, t);
  if (!U)
    return;
  let L = tr(e, B), D = !1, O = null, I = !1, z = null;
  function ne() {
    if (!m || !B)
      return;
    const [ue, le] = em(L, B, P);
    y({ x: ue, y: le }), J = requestAnimationFrame(ne);
  }
  const G = {
    ...U,
    nodeId: s,
    type: R,
    position: U.position
  }, q = p.get(s);
  let ae = {
    inProgress: !0,
    isValid: null,
    from: wi(q, G, ze.Left, !0),
    fromHandle: G,
    fromPosition: G.position,
    fromNode: q,
    to: L,
    toHandle: null,
    toPosition: av[G.position],
    toNode: null,
    pointer: L
  };
  function K() {
    F = !0, E(ae), k == null || k(e, { nodeId: s, handleId: i, handleType: R });
  }
  A === 0 && K();
  function ie(ue) {
    if (!F) {
      const { x: Ae, y: Je } = tr(ue), Qe = Ae - ee, ot = Je - W;
      if (!(Qe * Qe + ot * ot > A * A))
        return;
      K();
    }
    if (!T() || !G) {
      Z(ue);
      return;
    }
    const le = N();
    L = tr(ue, B), Y = TR(ul(L, le, !1, [1, 1]), r, p, G), D || (ne(), D = !0);
    const fe = $2(ue, {
      handle: Y,
      connectionMode: t,
      fromNodeId: s,
      fromHandleId: i,
      fromType: l ? "target" : "source",
      isValidConnection: C,
      doc: H,
      lib: f,
      flowId: g,
      nodeLookup: p
    });
    z = fe.handleDomNode, O = fe.connection, I = DR(!!Y, fe.isValid);
    const ce = p.get(s), ye = ce ? wi(ce, G, ze.Left, !0) : ae.from, Ie = {
      ...ae,
      from: ye,
      isValid: I,
      to: fe.toHandle && I ? Ds({ x: fe.toHandle.x, y: fe.toHandle.y }, le) : L,
      toHandle: fe.toHandle,
      toPosition: I && fe.toHandle ? fe.toHandle.position : av[G.position],
      toNode: fe.toHandle ? p.get(fe.toHandle.nodeId) : null,
      pointer: L
    };
    E(Ie), ae = Ie;
  }
  function Z(ue) {
    if (!("touches" in ue && ue.touches.length > 0)) {
      if (F) {
        (Y || z) && O && I && (b == null || b(O));
        const { inProgress: le, ...fe } = ae, ce = {
          ...fe,
          toPosition: ae.toHandle ? ae.toPosition : null
        };
        _ == null || _(ue, ce), a && (M == null || M(ue, ce));
      }
      v(), cancelAnimationFrame(J), D = !1, I = !1, O = null, z = null, H.removeEventListener("mousemove", ie), H.removeEventListener("mouseup", Z), H.removeEventListener("touchmove", ie), H.removeEventListener("touchend", Z);
    }
  }
  H.addEventListener("mousemove", ie), H.addEventListener("mouseup", Z), H.addEventListener("touchmove", ie), H.addEventListener("touchend", Z);
}
function $2(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: l, lib: u, flowId: p, isValidConnection: f = O2, nodeLookup: m }) {
  const g = a === "target", y = t ? l.querySelector(`.${u}-flow__handle[data-id="${p}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x: v, y: k } = tr(e), b = l.elementFromPoint(v, k), _ = b != null && b.classList.contains(`${u}-flow__handle`) ? b : y, C = {
    handleDomNode: _,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (_) {
    const M = A2(void 0, _), E = _.getAttribute("data-nodeid"), N = _.getAttribute("data-handleid"), T = _.classList.contains("connectable"), P = _.classList.contains("connectableend");
    if (!E || !M)
      return C;
    const A = {
      source: g ? E : i,
      sourceHandle: g ? N : s,
      target: g ? i : E,
      targetHandle: g ? s : N
    };
    C.connection = A;
    const H = T && P && (r === Is.Strict ? g && M === "source" || !g && M === "target" : E !== i || N !== s);
    C.isValid = H && f(A), C.toHandle = z2(E, M, N, m, r, !0);
  }
  return C;
}
const ih = {
  onPointerDown: zR,
  isValid: $2
};
function AR({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = Mn(e);
  function a({ translateExtent: u, width: p, height: f, zoomStep: m = 1, pannable: g = !0, zoomable: y = !0, inversePan: v = !1 }) {
    const k = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const N = r(), T = E.sourceEvent.ctrlKey && Ka() ? 10 : 1, P = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * m, A = N[2] * Math.pow(2, P * T);
      t.scaleTo(A);
    };
    let b = [0, 0];
    const _ = (E) => {
      (E.sourceEvent.type === "mousedown" || E.sourceEvent.type === "touchstart") && (b = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ]);
    }, C = (E) => {
      const N = r();
      if (E.sourceEvent.type !== "mousemove" && E.sourceEvent.type !== "touchmove" || !t)
        return;
      const T = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ], P = [T[0] - b[0], T[1] - b[1]];
      b = T;
      const A = i() * Math.max(N[2], Math.log(N[2])) * (v ? -1 : 1), $ = {
        x: N[0] - P[0] * A,
        y: N[1] - P[1] * A
      }, H = [
        [0, 0],
        [p, f]
      ];
      t.setViewportConstrained({
        x: $.x,
        y: $.y,
        zoom: N[2]
      }, H, u);
    }, M = f2().on("start", _).on("zoom", g ? C : null).on("zoom.wheel", y ? k : null);
    s.call(M, {});
  }
  function l() {
    s.on("zoom", null);
  }
  return {
    update: a,
    destroy: l,
    pointer: Zn
  };
}
const Bu = (e) => ({
  x: e.x,
  y: e.y,
  zoom: e.k
}), gp = ({ x: e, y: t, zoom: r }) => Fu.translate(e, t).scale(r), Mo = (e, t) => e.target.closest(`.${t}`), L2 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), OR = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, yp = (e, t = 0, r = OR, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, F2 = (e) => {
  const t = e.ctrlKey && Ka() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function $R({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: l, onPanZoomStart: u, onPanZoom: p, onPanZoomEnd: f }) {
  return (m) => {
    if (Mo(m, t))
      return m.ctrlKey && m.preventDefault(), !1;
    m.preventDefault(), m.stopImmediatePropagation();
    const g = r.property("__zoom").k || 1;
    if (m.ctrlKey && l) {
      const _ = Zn(m), C = F2(m), M = g * Math.pow(2, C);
      i.scaleTo(r, M, _, m);
      return;
    }
    const y = m.deltaMode === 1 ? 20 : 1;
    let v = s === pi.Vertical ? 0 : m.deltaX * y, k = s === pi.Horizontal ? 0 : m.deltaY * y;
    !Ka() && m.shiftKey && s !== pi.Vertical && (v = m.deltaY * y, k = 0), i.translateBy(
      r,
      -(v / g) * a,
      -(k / g) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const b = Bu(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? p == null || p(m, b) : (e.isPanScrolling = !0, u == null || u(m, b)), e.panScrollTimeout = setTimeout(() => {
      f == null || f(m, b), e.isPanScrolling = !1;
    }, 150);
  };
}
function LR({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", l = !t && a && !i.ctrlKey, u = Mo(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), l || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function FR({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, l, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = Bu(i.transform);
    e.mouseButton = ((l = i.sourceEvent) == null ? void 0 : l.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function HR({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var l, u;
    e.usedRightMouseButton = !!(r && L2(t, e.mouseButton ?? 0)), (l = a.sourceEvent) != null && l.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, Bu(a.transform)));
  };
}
function VR({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (l) => {
    var u;
    if (!((u = l.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && L2(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && l.sourceEvent && a(l.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
      const p = Bu(l.transform);
      e.prevViewport = p, clearTimeout(e.timerId), e.timerId = setTimeout(
        () => {
          s == null || s(l.sourceEvent, p);
        },
        // we need a setTimeout for panOnScroll to suppress multiple end events fired during scroll
        r ? 150 : 0
      );
    }
  };
}
function BR({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: l, userSelectionActive: u, noWheelClassName: p, noPanClassName: f, lib: m, connectionInProgress: g }) {
  return (y) => {
    var C;
    const v = t || r, k = i && y.ctrlKey, b = y.type === "wheel";
    if (y.button === 1 && y.type === "mousedown" && (Mo(y, `${m}-flow__node`) || Mo(y, `${m}-flow__edge`) || Mo(y, `${m}-flow__selection`) || Mo(y, `${m}-flow__nodesselection`)))
      return !0;
    if (!s && !v && !a && !l && !i || u || g && !b || Mo(y, p) && b || Mo(y, f) && (!b || a && b && !t) || !i && y.ctrlKey && b)
      return !1;
    if (!i && y.type === "touchstart" && ((C = y.touches) == null ? void 0 : C.length) > 1)
      return y.preventDefault(), !1;
    if (!v && !a && !k && b || !s && (y.type === "mousedown" || y.type === "touchstart") || Array.isArray(s) && !s.includes(y.button) && y.type === "mousedown")
      return !1;
    const _ = Array.isArray(s) && s.includes(y.button) || !y.button || y.button <= 1;
    return (!y.ctrlKey || b || e) && _;
  };
}
function UR({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: l, onPanZoomEnd: u, onDraggingChange: p }) {
  const f = {
    isZoomingOrPanning: !1,
    usedRightMouseButton: !1,
    prevViewport: {},
    mouseButton: 0,
    timerId: void 0,
    panScrollTimeout: void 0,
    isPanScrolling: !1
  }, m = e.getBoundingClientRect();
  let g = [
    [0, 0],
    [m.width, m.height]
  ];
  const y = typeof ResizeObserver < "u" ? new ResizeObserver((W) => {
    const R = W[0];
    R != null && R.contentRect && (g = [
      [0, 0],
      [R.contentRect.width, R.contentRect.height]
    ]);
  }) : null;
  y == null || y.observe(e);
  const v = f2().extent(() => g).scaleExtent([t, r]).translateExtent(i), k = Mn(e).call(v);
  N({
    x: s.x,
    y: s.y,
    zoom: Ts(s.zoom, t, r)
  }, [
    [0, 0],
    [m.width, m.height]
  ], i);
  const b = k.on("wheel.zoom"), _ = k.on("dblclick.zoom");
  v.wheelDelta(F2);
  async function C(W, R) {
    return k ? new Promise((B) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? La : Jc).transform(yp(k, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => B(!0)), W);
    }) : !1;
  }
  function M({ noWheelClassName: W, noPanClassName: R, onPaneContextMenu: B, userSelectionActive: F, panOnScroll: U, panOnDrag: L, panOnScrollMode: D, panOnScrollSpeed: O, preventScrolling: I, zoomOnPinch: z, zoomOnScroll: ne, zoomOnDoubleClick: G, panActivationKeyPressed: q = !1, zoomActivationKeyPressed: Q, lib: ae, onTransformChange: K, connectionInProgress: ie, paneClickDistance: Z, selectionOnDrag: ue }) {
    F && !f.isZoomingOrPanning && v.on("zoom", null);
    const le = U && !Q && !F;
    v.clickDistance(ue ? 1 / 0 : !er(Z) || Z < 0 ? 0 : Z);
    const fe = le ? $R({
      zoomPanValues: f,
      noWheelClassName: W,
      d3Selection: k,
      d3Zoom: v,
      panOnScrollMode: D,
      panOnScrollSpeed: O,
      zoomOnPinch: z,
      onPanZoomStart: l,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : LR({
      noWheelClassName: W,
      preventScrolling: I,
      d3ZoomHandler: b
    });
    k.on("wheel.zoom", fe, { passive: !1 });
    const ce = FR({
      zoomPanValues: f,
      onDraggingChange: p,
      onPanZoomStart: l
    });
    v.on("start", ce);
    const ye = HR({
      zoomPanValues: f,
      panOnDrag: L,
      onPaneContextMenu: !!B,
      onPanZoom: a,
      onTransformChange: K
    });
    v.on("zoom", ye);
    const Ie = VR({
      zoomPanValues: f,
      panOnDrag: L,
      panOnScroll: U,
      onPaneContextMenu: B,
      onPanZoomEnd: u,
      onDraggingChange: p
    });
    v.on("end", Ie);
    const Ae = BR({
      panActivationKeyPressed: q,
      zoomActivationKeyPressed: Q,
      panOnDrag: L,
      zoomOnScroll: ne,
      panOnScroll: U,
      zoomOnDoubleClick: G,
      zoomOnPinch: z,
      userSelectionActive: F,
      noPanClassName: R,
      noWheelClassName: W,
      lib: ae,
      connectionInProgress: ie
    });
    v.filter(Ae), G ? k.on("dblclick.zoom", _) : k.on("dblclick.zoom", null);
  }
  function E() {
    v.on("zoom", null), y == null || y.disconnect();
  }
  async function N(W, R, B) {
    const F = gp(W), U = v == null ? void 0 : v.constrain()(F, R, B);
    return U && await C(U), U;
  }
  async function T(W, R) {
    const B = gp(W);
    return await C(B, R), B;
  }
  function P(W) {
    if (k) {
      const R = gp(W), B = k.property("__zoom");
      (B.k !== W.zoom || B.x !== W.x || B.y !== W.y) && (v == null || v.transform(k, R, null, { sync: !0 }));
    }
  }
  function A() {
    const W = k ? d2(k.node()) : { x: 0, y: 0, k: 1 };
    return { x: W.x, y: W.y, zoom: W.k };
  }
  async function $(W, R) {
    return k ? new Promise((B) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? La : Jc).scaleTo(yp(k, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => B(!0)), W);
    }) : !1;
  }
  async function H(W, R) {
    return k ? new Promise((B) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? La : Jc).scaleBy(yp(k, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => B(!0)), W);
    }) : !1;
  }
  function J(W) {
    v == null || v.scaleExtent(W);
  }
  function Y(W) {
    v == null || v.translateExtent(W);
  }
  function ee(W) {
    const R = !er(W) || W < 0 ? 0 : W;
    v == null || v.clickDistance(R);
  }
  return {
    update: M,
    destroy: E,
    setViewport: T,
    setViewportConstrained: N,
    getViewport: A,
    scaleTo: $,
    scaleBy: H,
    setScaleExtent: J,
    setTranslateExtent: Y,
    syncViewport: P,
    setClickDistance: ee
  };
}
var bi;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(bi || (bi = {}));
const WR = ["top-left", "top-right", "bottom-left", "bottom-right"], YR = ["top", "right", "bottom", "left"];
function GR({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const l = e - t, u = r - i, p = [l > 0 ? 1 : l < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return l && s && (p[0] = p[0] * -1), u && a && (p[1] = p[1] * -1), p;
}
function wv(e) {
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
function Dc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function bv(e, t) {
  return e ? !t : t;
}
function XR(e, t, r, i, s, a, l, u) {
  let { affectsX: p, affectsY: f } = t;
  const { isHorizontal: m, isVertical: g } = t, y = m && g, { xSnapped: v, ySnapped: k } = r, { minWidth: b, maxWidth: _, minHeight: C, maxHeight: M } = i, { x: E, y: N, width: T, height: P, aspectRatio: A } = e;
  let $ = Math.floor(m ? v - e.pointerX : 0), H = Math.floor(g ? k - e.pointerY : 0);
  const J = T + (p ? -$ : $), Y = P + (f ? -H : H), ee = -a[0] * T, W = -a[1] * P;
  let R = Dc(J, b, _), B = Dc(Y, C, M);
  if (l) {
    let L = 0, D = 0;
    p && $ < 0 ? L = So(E + $ + ee, l[0][0]) : !p && $ > 0 && (L = Co(E + J + ee, l[1][0])), f && H < 0 ? D = So(N + H + W, l[0][1]) : !f && H > 0 && (D = Co(N + Y + W, l[1][1])), R = Math.max(R, L), B = Math.max(B, D);
  }
  if (u) {
    let L = 0, D = 0;
    p && $ > 0 ? L = Co(E + $, u[0][0]) : !p && $ < 0 && (L = So(E + J, u[1][0])), f && H > 0 ? D = Co(N + H, u[0][1]) : !f && H < 0 && (D = So(N + Y, u[1][1])), R = Math.max(R, L), B = Math.max(B, D);
  }
  if (s) {
    if (m) {
      const L = Dc(J / A, C, M) * A;
      if (R = Math.max(R, L), l) {
        let D = 0;
        !p && !f || p && !f && y ? D = Co(N + W + J / A, l[1][1]) * A : D = So(N + W + (p ? $ : -$) / A, l[0][1]) * A, R = Math.max(R, D);
      }
      if (u) {
        let D = 0;
        !p && !f || p && !f && y ? D = So(N + J / A, u[1][1]) * A : D = Co(N + (p ? $ : -$) / A, u[0][1]) * A, R = Math.max(R, D);
      }
    }
    if (g) {
      const L = Dc(Y * A, b, _) / A;
      if (B = Math.max(B, L), l) {
        let D = 0;
        !p && !f || f && !p && y ? D = Co(E + Y * A + ee, l[1][0]) / A : D = So(E + (f ? H : -H) * A + ee, l[0][0]) / A, B = Math.max(B, D);
      }
      if (u) {
        let D = 0;
        !p && !f || f && !p && y ? D = So(E + Y * A, u[1][0]) / A : D = Co(E + (f ? H : -H) * A, u[0][0]) / A, B = Math.max(B, D);
      }
    }
  }
  H = H + (H < 0 ? B : -B), $ = $ + ($ < 0 ? R : -R), s && (y ? J > Y * A ? H = (bv(p, f) ? -$ : $) / A : $ = (bv(p, f) ? -H : H) * A : m ? (H = $ / A, f = p) : ($ = H * A, p = f));
  const F = p ? E + $ : E, U = f ? N + H : N;
  return {
    width: T + (p ? -$ : $),
    height: P + (f ? -H : H),
    x: a[0] * $ * (p ? -1 : 1) + F,
    y: a[1] * H * (f ? -1 : 1) + U
  };
}
const H2 = { width: 0, height: 0, x: 0, y: 0 }, qR = {
  ...H2,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function KR(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, l = e.measured.height ?? 0, u = r[0] * a, p = r[1] * l;
  return [
    [i - u, s - p],
    [i + a - u, s + l - p]
  ];
}
function QR({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = Mn(e);
  let l = {
    controlDirection: wv("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: f, boundaries: m, keepAspectRatio: g, resizeDirection: y, onResizeStart: v, onResize: k, onResizeEnd: b, shouldResize: _ }) {
    let C = { ...H2 }, M = { ...qR };
    l = {
      boundaries: m,
      resizeDirection: y,
      keepAspectRatio: g,
      controlDirection: wv(f)
    };
    let E, N = null, T = [], P, A, $;
    const H = Hb().on("start", (J) => {
      const { nodeLookup: Y, transform: ee, snapGrid: W, snapToGrid: R, nodeOrigin: B, paneDomNode: F } = r();
      if (E = Y.get(t), !E)
        return;
      N = (F == null ? void 0 : F.getBoundingClientRect()) ?? null;
      const { xSnapped: U, ySnapped: L } = Fa(J.sourceEvent, {
        transform: ee,
        snapGrid: W,
        snapToGrid: R,
        containerBounds: N
      });
      C = {
        width: E.measured.width ?? 0,
        height: E.measured.height ?? 0,
        x: E.position.x ?? 0,
        y: E.position.y ?? 0
      }, M = {
        ...C,
        pointerX: U,
        pointerY: L,
        aspectRatio: C.width / C.height
      }, P = void 0, A = xi(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (P = Y.get(E.parentId)), P && E.extent === "parent" && (A = [
        [0, 0],
        [P.measured.width, P.measured.height]
      ]), T = [], $ = void 0;
      for (const [D, O] of Y)
        if (O.parentId === t && (T.push({
          id: D,
          position: { ...O.position },
          extent: O.extent
        }), O.extent === "parent" || O.expandParent)) {
          const I = KR(O, E, O.origin ?? B);
          $ ? $ = [
            [Math.min(I[0][0], $[0][0]), Math.min(I[0][1], $[0][1])],
            [Math.max(I[1][0], $[1][0]), Math.max(I[1][1], $[1][1])]
          ] : $ = I;
        }
      v == null || v(J, { ...C });
    }).on("drag", (J) => {
      const { transform: Y, snapGrid: ee, snapToGrid: W, nodeOrigin: R } = r(), B = Fa(J.sourceEvent, {
        transform: Y,
        snapGrid: ee,
        snapToGrid: W,
        containerBounds: N
      }), F = [];
      if (!E)
        return;
      const { x: U, y: L, width: D, height: O } = C, I = {}, z = E.origin ?? R, { width: ne, height: G, x: q, y: Q } = XR(M, l.controlDirection, B, l.boundaries, l.keepAspectRatio, z, A, $), ae = ne !== D, K = G !== O, ie = q !== U && ae, Z = Q !== L && K;
      if (!ie && !Z && !ae && !K)
        return;
      const ue = {
        prevValues: { ...C },
        startX: M.x,
        startY: M.y,
        childNodes: T.map((ye) => ({
          ...ye,
          position: { ...ye.position }
        }))
      };
      if ((ie || Z || z[0] === 1 || z[1] === 1) && (I.x = ie ? q : C.x, I.y = Z ? Q : C.y, C.x = I.x, C.y = I.y, T.length > 0)) {
        const ye = q - U, Ie = Q - L;
        for (const Ae of T)
          Ae.position = {
            x: Ae.position.x - ye + z[0] * (ne - D),
            y: Ae.position.y - Ie + z[1] * (G - O)
          }, F.push(Ae);
      }
      if ((ae || K) && (I.width = ae && (!l.resizeDirection || l.resizeDirection === "horizontal") ? ne : C.width, I.height = K && (!l.resizeDirection || l.resizeDirection === "vertical") ? G : C.height, C.width = I.width, C.height = I.height), P && E.expandParent) {
        const ye = z[0] * (I.width ?? 0);
        I.x && I.x < ye && (C.x = ye, M.x = M.x - (I.x - ye));
        const Ie = z[1] * (I.height ?? 0);
        I.y && I.y < Ie && (C.y = Ie, M.y = M.y - (I.y - Ie));
      }
      const le = GR({
        width: C.width,
        prevWidth: D,
        height: C.height,
        prevHeight: O,
        affectsX: l.controlDirection.affectsX,
        affectsY: l.controlDirection.affectsY
      }), fe = { ...C, direction: le };
      if ((_ == null ? void 0 : _(J, fe)) === !1) {
        C = ue.prevValues, M.x = ue.startX, M.y = ue.startY, T.forEach((ye, Ie) => {
          ye.position = ue.childNodes[Ie].position;
        });
        return;
      }
      k == null || k(J, fe), i(I, F);
    }).on("end", (J) => {
      b == null || b(J, { ...C }), s == null || s({ ...C });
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
var vp = { exports: {} }, xp = {}, wp = { exports: {} }, bp = {};
/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kv;
function ZR() {
  if (kv) return bp;
  kv = 1;
  var e = ol();
  function t(g, y) {
    return g === y && (g !== 0 || 1 / g === 1 / y) || g !== g && y !== y;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, l = e.useDebugValue;
  function u(g, y) {
    var v = y(), k = i({ inst: { value: v, getSnapshot: y } }), b = k[0].inst, _ = k[1];
    return a(
      function() {
        b.value = v, b.getSnapshot = y, p(b) && _({ inst: b });
      },
      [g, v, y]
    ), s(
      function() {
        return p(b) && _({ inst: b }), g(function() {
          p(b) && _({ inst: b });
        });
      },
      [g]
    ), l(v), v;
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
  var m = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? f : u;
  return bp.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : m, bp;
}
var _v;
function JR() {
  return _v || (_v = 1, wp.exports = ZR()), wp.exports;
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
var Sv;
function e3() {
  if (Sv) return xp;
  Sv = 1;
  var e = ol(), t = JR();
  function r(f, m) {
    return f === m && (f !== 0 || 1 / f === 1 / m) || f !== f && m !== m;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, l = e.useEffect, u = e.useMemo, p = e.useDebugValue;
  return xp.useSyncExternalStoreWithSelector = function(f, m, g, y, v) {
    var k = a(null);
    if (k.current === null) {
      var b = { hasValue: !1, value: null };
      k.current = b;
    } else b = k.current;
    k = u(
      function() {
        function C(P) {
          if (!M) {
            if (M = !0, E = P, P = y(P), v !== void 0 && b.hasValue) {
              var A = b.value;
              if (v(A, P))
                return N = A;
            }
            return N = P;
          }
          if (A = N, i(E, P)) return A;
          var $ = y(P);
          return v !== void 0 && v(A, $) ? (E = P, A) : (E = P, N = $);
        }
        var M = !1, E, N, T = g === void 0 ? null : g;
        return [
          function() {
            return C(m());
          },
          T === null ? void 0 : function() {
            return C(T());
          }
        ];
      },
      [m, g, y, v]
    );
    var _ = s(f, k[0], k[1]);
    return l(
      function() {
        b.hasValue = !0, b.value = _;
      },
      [_]
    ), p(_), _;
  }, xp;
}
var Cv;
function t3() {
  return Cv || (Cv = 1, vp.exports = e3()), vp.exports;
}
var n3 = t3();
const r3 = /* @__PURE__ */ Xx(n3), o3 = {}, Ev = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (m, g) => {
    const y = typeof m == "function" ? m(t) : m;
    if (!Object.is(y, t)) {
      const v = t;
      t = g ?? (typeof y != "object" || y === null) ? y : Object.assign({}, t, y), r.forEach((k) => k(t, v));
    }
  }, s = () => t, p = { setState: i, getState: s, getInitialState: () => f, subscribe: (m) => (r.add(m), () => r.delete(m)), destroy: () => {
    (o3 ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, f = t = e(i, s, p);
  return p;
}, i3 = (e) => e ? Ev(e) : Ev, { useDebugValue: s3 } = Kx, { useSyncExternalStoreWithSelector: a3 } = r3, l3 = (e) => e;
function V2(e, t = l3, r) {
  const i = a3(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return s3(i), i;
}
const Mv = (e, t) => {
  const r = i3(e), i = (s, a = t) => V2(r, s, a);
  return Object.assign(i, r), i;
}, c3 = (e, t) => e ? Mv(e, t) : Mv;
function pt(e, t) {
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
var Fs = qx();
const Uu = w.createContext(null), u3 = Uu.Provider, B2 = rr.error001("react");
function We(e, t) {
  const r = w.useContext(Uu);
  if (r === null)
    throw new Error(B2);
  return V2(r, e, t);
}
function rt() {
  const e = w.useContext(Uu);
  if (e === null)
    throw new Error(B2);
  return w.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const Nv = { display: "none" }, d3 = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, U2 = "react-flow__node-desc", W2 = "react-flow__edge-desc", f3 = "react-flow__aria-live", p3 = (e) => e.ariaLiveMessage, h3 = (e) => e.ariaLabelConfig;
function m3({ rfId: e }) {
  const t = We(p3);
  return h.jsx("div", { id: `${f3}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: d3, children: t });
}
function g3({ rfId: e, disableKeyboardA11y: t }) {
  const r = We(h3);
  return h.jsxs(h.Fragment, { children: [h.jsx("div", { id: `${U2}-${e}`, style: Nv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), h.jsx("div", { id: `${W2}-${e}`, style: Nv, children: r["edge.a11yDescription.default"] }), !t && h.jsx(m3, { rfId: e })] });
}
const Wu = w.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const l = `${e}`.split("-");
  return h.jsx("div", { className: Ct(["react-flow__panel", r, ...l]), style: i, ref: a, ...s, children: t });
});
Wu.displayName = "Panel";
const Pv = "https://reactflow.dev?utm_source=attribution";
function y3({ proOptions: e, position: t = "bottom-right" }) {
  return w.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : h.jsx(Wu, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Pv}`, children: h.jsx("a", { href: Pv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const v3 = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, zc = (e) => e.id;
function x3(e, t) {
  return pt(e.selectedNodes.map(zc), t.selectedNodes.map(zc)) && pt(e.selectedEdges.map(zc), t.selectedEdges.map(zc));
}
function w3({ onSelectionChange: e }) {
  const t = rt(), { selectedNodes: r, selectedEdges: i } = We(v3, x3);
  return w.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const b3 = (e) => !!e.onSelectionChangeHandlers;
function k3({ onSelectionChange: e }) {
  const t = We(b3);
  return e || t ? h.jsx(w3, { onSelectionChange: e }) : null;
}
const Y2 = [0, 0], _3 = { x: 0, y: 0, zoom: 1 }, S3 = [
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
], jv = [...S3, "rfId"], C3 = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), Rv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: Ga,
  nodeOrigin: Y2,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function E3(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: l, reset: u, setDefaultNodesAndEdges: p } = We(C3, pt), f = rt();
  w.useEffect(() => (p(e.defaultNodes, e.defaultEdges), () => {
    m.current = Rv, u();
  }), []);
  const m = w.useRef(Rv);
  return w.useEffect(
    () => {
      for (const g of jv) {
        const y = e[g], v = m.current[g];
        y !== v && (typeof e[g] > "u" || (g === "nodes" ? t(y) : g === "edges" ? r(y) : g === "minZoom" ? i(y) : g === "maxZoom" ? s(y) : g === "translateExtent" ? a(y) : g === "nodeExtent" ? l(y) : g === "ariaLabelConfig" ? f.setState({ ariaLabelConfig: aR(y) }) : g === "fitView" ? f.setState({ fitViewQueued: y }) : g === "fitViewOptions" ? f.setState({ fitViewOptions: y }) : f.setState({ [g]: y })));
      }
      m.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    jv.map((g) => e[g])
  ), null;
}
function Iv() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function M3(e) {
  var i;
  const [t, r] = w.useState(e === "system" ? null : e);
  return w.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = Iv(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = Iv()) != null && i.matches ? "dark" : "light";
}
const Tv = typeof document < "u" ? document : null;
function Qa(e = null, t = { target: Tv, actInsideInputWithModifier: !0 }) {
  const [r, i] = w.useState(!1), s = w.useRef(!1), a = w.useRef(/* @__PURE__ */ new Set([])), [l, u] = w.useMemo(() => {
    if (e !== null) {
      const f = (Array.isArray(e) ? e : [e]).filter((g) => typeof g == "string").map((g) => g.replace(/\+/g, `
`).replace(`

`, `
+`).split(`
`)), m = f.reduce((g, y) => g.concat(...y), []);
      return [f, m];
    }
    return [[], []];
  }, [e]);
  return w.useEffect(() => {
    const p = (t == null ? void 0 : t.target) ?? Tv, f = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const m = (v) => {
        var _, C;
        if (s.current = v.ctrlKey || v.metaKey || v.shiftKey || v.altKey, (!s.current || s.current && !f) && E2(v))
          return !1;
        const b = zv(v.code, u);
        if (a.current.add(v[b]), Dv(l, a.current, !1)) {
          const M = ((C = (_ = v.composedPath) == null ? void 0 : _.call(v)) == null ? void 0 : C[0]) || v.target, E = (M == null ? void 0 : M.nodeName) === "BUTTON" || (M == null ? void 0 : M.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && v.preventDefault(), i(!0);
        }
      }, g = (v) => {
        const k = zv(v.code, u);
        Dv(l, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(v[k]), v.key === "Meta" && a.current.clear(), s.current = !1;
      }, y = () => {
        a.current.clear(), i(!1);
      };
      return p == null || p.addEventListener("keydown", m), p == null || p.addEventListener("keyup", g), window.addEventListener("blur", y), window.addEventListener("contextmenu", y), () => {
        p == null || p.removeEventListener("keydown", m), p == null || p.removeEventListener("keyup", g), window.removeEventListener("blur", y), window.removeEventListener("contextmenu", y);
      };
    }
  }, [e, i]), r;
}
function Dv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function zv(e, t) {
  return t.includes(e) ? "code" : "key";
}
const N3 = () => {
  const e = rt();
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
      const { transform: [i, s, a], panZoom: l } = e.getState();
      return l ? (await l.setViewport({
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
      const { width: i, height: s, minZoom: a, maxZoom: l, panZoom: u } = e.getState(), p = tm(t, i, s, a, l, (r == null ? void 0 : r.padding) ?? 0.1);
      return u ? (await u.setViewport(p, {
        duration: r == null ? void 0 : r.duration,
        ease: r == null ? void 0 : r.ease,
        interpolate: r == null ? void 0 : r.interpolate
      }), !0) : !1;
    },
    screenToFlowPosition: (t, r = {}) => {
      const { transform: i, snapGrid: s, snapToGrid: a, domNode: l } = e.getState();
      if (!l)
        return t;
      const { x: u, y: p } = l.getBoundingClientRect(), f = {
        x: t.x - u,
        y: t.y - p
      }, m = r.snapGrid ?? s, g = r.snapToGrid ?? a;
      return ul(f, i, g, m);
    },
    flowToScreenPosition: (t) => {
      const { transform: r, domNode: i } = e.getState();
      if (!i)
        return t;
      const { x: s, y: a } = i.getBoundingClientRect(), l = Ds(t, r);
      return {
        x: l.x + s,
        y: l.y + a
      };
    }
  }), []);
};
function G2(e, t) {
  const r = [], i = /* @__PURE__ */ new Map(), s = [];
  for (const a of e)
    if (a.type === "add") {
      s.push(a);
      continue;
    } else if (a.type === "remove" || a.type === "replace")
      i.set(a.id, [a]);
    else {
      const l = i.get(a.id);
      l ? l.push(a) : i.set(a.id, [a]);
    }
  for (const a of t) {
    const l = i.get(a.id);
    if (!l) {
      r.push(a);
      continue;
    }
    if (l[0].type === "remove")
      continue;
    if (l[0].type === "replace") {
      r.push({ ...l[0].item });
      continue;
    }
    const u = { ...a };
    for (const p of l)
      P3(p, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function P3(e, t) {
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
function X2(e, t) {
  return G2(e, t);
}
function q2(e, t) {
  return G2(e, t);
}
function ci(e, t) {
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
    !(s.selected === void 0 && !a) && s.selected !== a && r.push(ci(s.id, a));
  }
  return r;
}
function Av({ items: e = [], lookup: t }) {
  var s;
  const r = [], i = new Map(e.map((a) => [a.id, a]));
  for (const [a, l] of e.entries()) {
    const u = t.get(l.id), p = ((s = u == null ? void 0 : u.internals) == null ? void 0 : s.userNode) ?? u;
    p !== void 0 && p !== l && r.push({ id: l.id, item: l, type: "replace" }), p === void 0 && r.push({ item: l, type: "add", index: a });
  }
  for (const [a] of t)
    i.get(a) === void 0 && r.push({ id: a, type: "remove" });
  return r;
}
function Ov(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const j3 = b2();
function K2(e, t, r = {}) {
  return pR(e, t, {
    ...r,
    onError: r.onError ?? j3
  });
}
const $v = (e) => Zj(e), R3 = (e) => g2(e);
function Q2(e) {
  return w.forwardRef(e);
}
const Z2 = typeof window < "u" ? w.useLayoutEffect : w.useEffect;
function Lv(e) {
  const [t, r] = w.useState(BigInt(0)), [i] = w.useState(() => I3(() => r((s) => s + BigInt(1))));
  return Z2(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function I3(e) {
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
const J2 = w.createContext(null);
function T3({ children: e }) {
  const t = rt(), r = w.useCallback((u) => {
    const { nodes: p = [], setNodes: f, hasDefaultNodes: m, onNodesChange: g, nodeLookup: y, fitViewQueued: v, onNodesChangeMiddlewareMap: k } = t.getState();
    let b = p;
    for (const C of u)
      b = typeof C == "function" ? C(b) : C;
    let _ = Av({
      items: b,
      lookup: y
    });
    for (const C of k.values())
      _ = C(_);
    m && f(b), _.length > 0 ? g == null || g(_) : v && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: M, setNodes: E } = t.getState();
      C && E(M);
    });
  }, []), i = Lv(r), s = w.useCallback((u) => {
    const { edges: p = [], setEdges: f, hasDefaultEdges: m, onEdgesChange: g, edgeLookup: y } = t.getState();
    let v = p;
    for (const k of u)
      v = typeof k == "function" ? k(v) : k;
    m ? f(v) : g && g(Av({
      items: v,
      lookup: y
    }));
  }, []), a = Lv(s), l = w.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return h.jsx(J2.Provider, { value: l, children: e });
}
function D3() {
  const e = w.useContext(J2);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const z3 = (e) => !!e.panZoom;
function Ao() {
  const e = N3(), t = rt(), r = D3(), i = We(z3), s = w.useMemo(() => {
    const a = (g) => t.getState().nodeLookup.get(g), l = (g) => {
      r.nodeQueue.push(g);
    }, u = (g) => {
      r.edgeQueue.push(g);
    }, p = (g) => {
      var C, M;
      const { nodeLookup: y, nodeOrigin: v } = t.getState(), k = $v(g) ? g : y.get(g.id), b = k.parentId ? _2(k.position, k.measured, k.parentId, y, v) : k.position, _ = {
        ...k,
        position: b,
        width: ((C = k.measured) == null ? void 0 : C.width) ?? k.width,
        height: ((M = k.measured) == null ? void 0 : M.height) ?? k.height
      };
      return qa(_, k.parentId ? void 0 : v);
    }, f = (g, y, v = { replace: !1 }) => {
      l((k) => k.map((b) => {
        if (b.id === g) {
          const _ = typeof y == "function" ? y(b) : y;
          return v.replace && $v(_) ? _ : { ...b, ..._ };
        }
        return b;
      }));
    }, m = (g, y, v = { replace: !1 }) => {
      u((k) => k.map((b) => {
        if (b.id === g) {
          const _ = typeof y == "function" ? y(b) : y;
          return v.replace && R3(_) ? _ : { ...b, ..._ };
        }
        return b;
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
      setNodes: l,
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
        const { nodes: g = [], edges: y = [], transform: v } = t.getState(), [k, b, _] = v;
        return {
          nodes: g.map((C) => ({ ...C })),
          edges: y.map((C) => ({ ...C })),
          viewport: {
            x: k,
            y: b,
            zoom: _
          }
        };
      },
      deleteElements: async ({ nodes: g = [], edges: y = [] }) => {
        const { nodes: v, edges: k, onNodesDelete: b, onEdgesDelete: _, triggerNodeChanges: C, triggerEdgeChanges: M, onDelete: E, onBeforeDelete: N } = t.getState(), { nodes: T, edges: P } = await rR({
          nodesToRemove: g,
          edgesToRemove: y,
          nodes: v,
          edges: k,
          onBeforeDelete: N
        }), A = P.length > 0, $ = T.length > 0;
        if (A) {
          const H = P.map(Ov);
          _ == null || _(P), M(H);
        }
        if ($) {
          const H = T.map(Ov);
          b == null || b(T), C(H);
        }
        return ($ || A) && (E == null || E({ nodes: T, edges: P })), { deletedNodes: T, deletedEdges: P };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (g, y = !0, v) => {
        const k = cv(g), b = k ? g : p(g), _ = v !== void 0;
        if (!b)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (v || t.getState().nodes).filter((M) => {
          const E = t.getState().nodeLookup.get(M.id);
          if (E && !k && (M.id === g.id || !E.internals.positionAbsolute))
            return !1;
          const N = qa(_ ? M : E, C), T = bu(N, b);
          return y && T > 0 || T >= N.width * N.height || T >= b.width * b.height;
        });
      },
      isNodeIntersecting: (g, y, v = !0) => {
        const b = cv(g) ? g : p(g);
        if (!b)
          return !1;
        const _ = bu(b, y);
        return v && _ > 0 || _ >= y.width * y.height || _ >= b.width * b.height;
      },
      updateNode: f,
      updateNodeData: (g, y, v = { replace: !1 }) => {
        f(g, (k) => {
          const b = typeof y == "function" ? y(k) : y;
          return v.replace ? { ...k, data: b } : { ...k, data: { ...k.data, ...b } };
        }, v);
      },
      updateEdge: m,
      updateEdgeData: (g, y, v = { replace: !1 }) => {
        m(g, (k) => {
          const b = typeof y == "function" ? y(k) : y;
          return v.replace ? { ...k, data: b } : { ...k, data: { ...k.data, ...b } };
        }, v);
      },
      getNodesBounds: (g) => {
        const { nodeLookup: y, nodeOrigin: v } = t.getState();
        return Jj(g, { nodeLookup: y, nodeOrigin: v });
      },
      getHandleConnections: ({ type: g, id: y, nodeId: v }) => {
        var k;
        return Array.from(((k = t.getState().connectionLookup.get(`${v}-${g}${y ? `-${y}` : ""}`)) == null ? void 0 : k.values()) ?? []);
      },
      getNodeConnections: ({ type: g, handleId: y, nodeId: v }) => {
        var k;
        return Array.from(((k = t.getState().connectionLookup.get(`${v}${g ? y ? `-${g}-${y}` : `-${g}` : ""}`)) == null ? void 0 : k.values()) ?? []);
      },
      fitView: async (g) => {
        const y = t.getState().fitViewResolver ?? sR();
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
const Fv = (e) => e.selected, A3 = typeof window < "u" ? window : void 0;
function O3({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = rt(), { deleteElements: i } = Ao(), s = Qa(e, { actInsideInputWithModifier: !1 }), a = Qa(t, { target: A3 });
  w.useEffect(() => {
    if (s) {
      const { edges: l, nodes: u } = r.getState();
      i({ nodes: u.filter(Fv), edges: l.filter(Fv) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), w.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function $3(e) {
  const t = rt();
  w.useEffect(() => {
    const r = () => {
      var s, a, l, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = nm(e.current);
      (i.height === 0 || i.width === 0) && ((u = (l = t.getState()).onError) == null || u.call(l, "004", rr.error004())), t.setState({ width: i.width || 500, height: i.height || 500 });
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
const Yu = {
  position: "absolute",
  width: "100%",
  height: "100%",
  top: 0,
  left: 0
}, L3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function F3({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: l = pi.Free, zoomOnDoubleClick: u = !0, panOnDrag: p = !0, defaultViewport: f, translateExtent: m, minZoom: g, maxZoom: y, zoomActivationKeyCode: v, preventScrolling: k = !0, children: b, noWheelClassName: _, noPanClassName: C, onViewportChange: M, isControlledViewport: E, paneClickDistance: N, selectionOnDrag: T }) {
  const P = rt(), A = w.useRef(null), { userSelectionActive: $, lib: H, connectionInProgress: J } = We(L3, pt), Y = Qa(v), ee = w.useRef();
  $3(A);
  const W = w.useCallback((R) => {
    M == null || M({ x: R[0], y: R[1], zoom: R[2] }), E || P.setState({ transform: R });
  }, [M, E]);
  return w.useEffect(() => {
    if (A.current) {
      ee.current = UR({
        domNode: A.current,
        minZoom: g,
        maxZoom: y,
        translateExtent: m,
        viewport: f,
        onDraggingChange: (U) => P.setState((L) => L.paneDragging === U ? L : { paneDragging: U }),
        onPanZoomStart: (U, L) => {
          const { onViewportChangeStart: D, onMoveStart: O } = P.getState();
          O == null || O(U, L), D == null || D(L);
        },
        onPanZoom: (U, L) => {
          const { onViewportChange: D, onMove: O } = P.getState();
          O == null || O(U, L), D == null || D(L);
        },
        onPanZoomEnd: (U, L) => {
          const { onViewportChangeEnd: D, onMoveEnd: O } = P.getState();
          O == null || O(U, L), D == null || D(L);
        }
      });
      const { x: R, y: B, zoom: F } = ee.current.getViewport();
      return P.setState({
        panZoom: ee.current,
        transform: [R, B, F],
        domNode: A.current.closest(".react-flow")
      }), () => {
        var U;
        (U = ee.current) == null || U.destroy();
      };
    }
  }, []), w.useEffect(() => {
    var R;
    (R = ee.current) == null || R.update({
      onPaneContextMenu: e,
      zoomOnScroll: t,
      zoomOnPinch: r,
      panOnScroll: i,
      panActivationKeyPressed: s,
      panOnScrollSpeed: a,
      panOnScrollMode: l,
      zoomOnDoubleClick: u,
      panOnDrag: p,
      zoomActivationKeyPressed: Y,
      preventScrolling: k,
      noPanClassName: C,
      userSelectionActive: $,
      noWheelClassName: _,
      lib: H,
      onTransformChange: W,
      connectionInProgress: J,
      selectionOnDrag: T,
      paneClickDistance: N
    });
  }, [
    e,
    t,
    r,
    i,
    s,
    a,
    l,
    u,
    p,
    Y,
    k,
    C,
    $,
    _,
    H,
    W,
    J,
    T,
    N
  ]), h.jsx("div", { className: "react-flow__renderer", ref: A, style: Yu, children: b });
}
const H3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function V3() {
  const { userSelectionActive: e, userSelectionRect: t } = We(H3, pt);
  return e && t ? h.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const kp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, B3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function U3({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = Xa.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: l, onSelectionStart: u, onSelectionEnd: p, onPaneClick: f, onPaneContextMenu: m, onPaneScroll: g, onPaneMouseEnter: y, onPaneMouseMove: v, onPaneMouseLeave: k, children: b }) {
  const _ = w.useRef(0), C = rt(), { userSelectionActive: M, elementsSelectable: E, dragging: N, panBy: T, autoPanSpeed: P } = We(B3, pt), A = E && (e || M), $ = w.useRef(null), H = w.useRef(), J = w.useRef(/* @__PURE__ */ new Set()), Y = w.useRef(/* @__PURE__ */ new Set()), ee = w.useRef(!1), W = w.useRef(!1), R = w.useRef({ x: 0, y: 0 }), B = w.useRef(!1), F = (K) => {
    if (W.current || ee.current || C.getState().connection.inProgress) {
      W.current = !1, ee.current = !1;
      return;
    }
    const { connectionClickStartHandle: ie, connection: Z, onClickConnectEnd: ue, resetSelectedElements: le } = C.getState();
    if (ie) {
      const fe = structuredClone(Z);
      delete fe.inProgress, fe.toPosition = fe.toHandle ? fe.toHandle.position : null, ue == null || ue(K.nativeEvent, fe), C.setState({ connectionClickStartHandle: null });
    }
    f == null || f(K), le(), C.setState({ nodesSelectionActive: !1 });
  }, U = (K) => {
    if (Array.isArray(i) && (i != null && i.includes(2))) {
      K.preventDefault();
      return;
    }
    m == null || m(K);
  }, L = g ? (K) => g(K) : void 0, D = (K) => {
    W.current && (K.stopPropagation(), W.current = !1);
  }, O = (K) => {
    var Ae, Je;
    if (K.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: ie, transform: Z } = C.getState();
    if (H.current = ie == null ? void 0 : ie.getBoundingClientRect(), !H.current)
      return;
    const ue = K.target === $.current;
    if (!ue && !!K.target.closest(".nokey") || !e || !(l && ue || t) || K.button !== 0 || !K.isPrimary)
      return;
    (Je = (Ae = K.target) == null ? void 0 : Ae.setPointerCapture) == null || Je.call(Ae, K.pointerId), W.current = !1;
    const { x: ce, y: ye } = tr(K.nativeEvent, H.current), Ie = ul({ x: ce, y: ye }, Z);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Ie.x,
        startY: Ie.y,
        x: ce,
        y: ye
      }
    }), ue || (K.stopPropagation(), K.preventDefault());
  };
  function I(K, ie) {
    const { userSelectionRect: Z } = C.getState();
    if (!Z)
      return;
    const { transform: ue, nodeLookup: le, edgeLookup: fe, connectionLookup: ce, triggerNodeChanges: ye, triggerEdgeChanges: Ie, defaultEdgeOptions: Ae } = C.getState(), Je = { x: Z.startX, y: Z.startY }, { x: Qe, y: ot } = Ds(Je, ue), tt = {
      startX: Je.x,
      startY: Je.y,
      x: K < Qe ? K : Qe,
      y: ie < ot ? ie : ot,
      width: Math.abs(K - Qe),
      height: Math.abs(ie - ot)
    }, mt = J.current, gn = Y.current;
    J.current = new Set(Jh(le, tt, ue, r === Xa.Partial, !0).map((Wt) => Wt.id)), Y.current = /* @__PURE__ */ new Set();
    const on = (Ae == null ? void 0 : Ae.selectable) ?? !0;
    for (const Wt of J.current) {
      const kt = ce.get(Wt);
      if (kt)
        for (const { edgeId: Zt } of kt.values()) {
          const sn = fe.get(Zt);
          sn && (sn.selectable ?? on) && Y.current.add(Zt);
        }
    }
    if (!uv(mt, J.current)) {
      const Wt = vs(le, J.current);
      ye(Wt);
    }
    if (!uv(gn, Y.current)) {
      const Wt = vs(fe, Y.current);
      Ie(Wt);
    }
    C.setState({
      userSelectionRect: tt,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function z() {
    if (!s || !H.current)
      return;
    const [K, ie] = em(R.current, H.current, P);
    T({ x: K, y: ie }).then((Z) => {
      if (!W.current || !Z) {
        _.current = requestAnimationFrame(z);
        return;
      }
      const { x: ue, y: le } = R.current;
      I(ue, le), _.current = requestAnimationFrame(z);
    });
  }
  const ne = () => {
    cancelAnimationFrame(_.current), _.current = 0, B.current = !1;
  };
  w.useEffect(() => () => ne(), []);
  const G = (K) => {
    const { userSelectionRect: ie, transform: Z, resetSelectedElements: ue } = C.getState();
    if (!H.current || !ie)
      return;
    const { x: le, y: fe } = tr(K.nativeEvent, H.current);
    R.current = { x: le, y: fe };
    const ce = Ds({ x: ie.startX, y: ie.startY }, Z);
    if (!W.current) {
      const ye = t ? 0 : a;
      if (Math.hypot(le - ce.x, fe - ce.y) <= ye)
        return;
      ue(), u == null || u(K);
    }
    W.current = !0, B.current || (z(), B.current = !0), I(le, fe);
  }, q = (K) => {
    var ie, Z;
    if (!A) {
      K.target === $.current && C.getState().connection.inProgress && (ee.current = !0);
      return;
    }
    K.button === 0 && ((Z = (ie = K.target) == null ? void 0 : ie.releasePointerCapture) == null || Z.call(ie, K.pointerId), !M && K.target === $.current && C.getState().userSelectionRect && (F == null || F(K)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), W.current && (p == null || p(K), C.setState({
      nodesSelectionActive: J.current.size > 0
    })), ne());
  }, Q = (K) => {
    var ie, Z;
    (Z = (ie = K.target) == null ? void 0 : ie.releasePointerCapture) == null || Z.call(ie, K.pointerId), ne();
  }, ae = i === !0 || Array.isArray(i) && i.includes(0);
  return h.jsxs("div", { className: Ct(["react-flow__pane", { draggable: ae, dragging: N, selection: e }]), onClick: A ? void 0 : kp(F, $), onContextMenu: kp(U, $), onWheel: kp(L, $), onPointerEnter: A ? void 0 : y, onPointerMove: A ? G : v, onPointerUp: q, onPointerCancel: A ? Q : void 0, onPointerDownCapture: A ? O : void 0, onClickCapture: A ? D : void 0, onPointerLeave: k, ref: $, style: Yu, children: [b, h.jsx(V3, {})] });
}
function sh({ id: e, store: t, unselect: r = !1, nodeRef: i }) {
  const { addSelectedNodes: s, unselectNodesAndEdges: a, multiSelectionActive: l, nodeLookup: u, onError: p } = t.getState(), f = u.get(e);
  if (!f) {
    p == null || p("012", rr.error012(e));
    return;
  }
  t.setState({ nodesSelectionActive: !1 }), f.selected ? (r || f.selected && l) && (a({ nodes: [f], edges: [] }), requestAnimationFrame(() => {
    var m;
    return (m = i == null ? void 0 : i.current) == null ? void 0 : m.blur();
  })) : s([e]);
}
function ek({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: l }) {
  const u = rt(), [p, f] = w.useState(!1), m = w.useRef();
  return w.useEffect(() => {
    if (!t)
      return m.current = jR({
        getStoreItems: () => u.getState(),
        onNodeMouseDown: (g) => {
          sh({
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
        (g = m.current) == null || g.destroy(), m.current = void 0;
      };
  }, [t, u, e]), w.useEffect(() => {
    t || !e.current || !m.current || m.current.update({
      noDragClassName: r,
      handleSelector: i,
      domNode: e.current,
      isSelectable: a,
      nodeId: s,
      nodeClickDistance: l
    });
  }, [r, i, t, a, e, s, l]), p;
}
const W3 = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function tk() {
  const e = rt();
  return w.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: l, onError: u, updateNodePositions: p, nodeLookup: f, nodeOrigin: m } = e.getState(), g = /* @__PURE__ */ new Map(), y = W3(l), v = s ? a[0] : 5, k = s ? a[1] : 5, b = r.direction.x * v * r.factor, _ = r.direction.y * k * r.factor;
    for (const [, C] of f) {
      if (!y(C))
        continue;
      let M = {
        x: C.internals.positionAbsolute.x + b,
        y: C.internals.positionAbsolute.y + _
      };
      s && (M = cl(M, a));
      const { position: E, positionAbsolute: N } = y2({
        nodeId: C.id,
        nextPosition: M,
        nodeLookup: f,
        nodeExtent: i,
        nodeOrigin: m,
        onError: u
      });
      C.position = E, C.internals.positionAbsolute = N, g.set(C.id, C);
    }
    p(g);
  }, []);
}
const cm = w.createContext(null), Y3 = cm.Provider;
cm.Consumer;
const nk = () => w.useContext(cm), G3 = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), rk = w.createContext(null);
function X3({ children: e }) {
  const t = We(G3, pt);
  return h.jsx(rk.Provider, { value: t, children: e });
}
function q3() {
  const e = w.useContext(rk);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const K3 = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, Q3 = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: l } = i, { fromHandle: u, toHandle: p, isValid: f } = l;
  if (!u && !s)
    return K3;
  const m = (p == null ? void 0 : p.nodeId) === e && (p == null ? void 0 : p.id) === t && (p == null ? void 0 : p.type) === r;
  return {
    connectingFrom: (u == null ? void 0 : u.nodeId) === e && (u == null ? void 0 : u.id) === t && (u == null ? void 0 : u.type) === r,
    connectingTo: m,
    clickConnecting: (s == null ? void 0 : s.nodeId) === e && (s == null ? void 0 : s.id) === t && (s == null ? void 0 : s.type) === r,
    isPossibleEndHandle: a === Is.Strict ? (u == null ? void 0 : u.type) !== r : e !== (u == null ? void 0 : u.nodeId) || t !== (u == null ? void 0 : u.id),
    connectionInProcess: !!u,
    clickConnectionInProcess: !!s,
    valid: m && f
  };
};
function Z3({ type: e = "source", position: t = ze.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: l, onConnect: u, children: p, className: f, onMouseDown: m, onTouchStart: g, ...y }, v) {
  var B, F;
  const k = l || null, b = e === "target", _ = rt(), C = nk(), { connectOnClick: M, noPanClassName: E, rfId: N } = q3(), { connectingFrom: T, connectingTo: P, clickConnecting: A, isPossibleEndHandle: $, connectionInProcess: H, clickConnectionInProcess: J, valid: Y } = We(Q3(C, k, e), pt);
  C || (F = (B = _.getState()).onError) == null || F.call(B, "010", rr.error010());
  const ee = (U) => {
    const { defaultEdgeOptions: L, onConnect: D, hasDefaultEdges: O } = _.getState(), I = {
      ...L,
      ...U
    };
    if (O) {
      const { edges: z, setEdges: ne, onError: G } = _.getState();
      ne(K2(I, z, { onError: G }));
    }
    D == null || D(I), u == null || u(I);
  }, W = (U) => {
    if (!C)
      return;
    const L = M2(U.nativeEvent);
    if (s && (L && U.button === 0 || !L)) {
      const D = _.getState();
      ih.onPointerDown(U.nativeEvent, {
        handleDomNode: U.currentTarget,
        autoPanOnConnect: D.autoPanOnConnect,
        connectionMode: D.connectionMode,
        connectionRadius: D.connectionRadius,
        domNode: D.domNode,
        nodeLookup: D.nodeLookup,
        lib: D.lib,
        isTarget: b,
        handleId: k,
        nodeId: C,
        flowId: D.rfId,
        panBy: D.panBy,
        cancelConnection: D.cancelConnection,
        onConnectStart: D.onConnectStart,
        onConnectEnd: (...O) => {
          var I, z;
          return (z = (I = _.getState()).onConnectEnd) == null ? void 0 : z.call(I, ...O);
        },
        updateConnection: D.updateConnection,
        onConnect: ee,
        isValidConnection: r || ((...O) => {
          var I, z;
          return ((z = (I = _.getState()).isValidConnection) == null ? void 0 : z.call(I, ...O)) ?? !0;
        }),
        getTransform: () => _.getState().transform,
        getFromHandle: () => _.getState().connection.fromHandle,
        autoPanSpeed: D.autoPanSpeed,
        dragThreshold: D.connectionDragThreshold
      });
    }
    L ? m == null || m(U) : g == null || g(U);
  }, R = (U) => {
    const { onClickConnectStart: L, onClickConnectEnd: D, connectionClickStartHandle: O, connectionMode: I, isValidConnection: z, lib: ne, rfId: G, nodeLookup: q, connection: Q } = _.getState();
    if (!C || !O && !s)
      return;
    if (!O) {
      L == null || L(U.nativeEvent, { nodeId: C, handleId: k, handleType: e }), _.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: k } });
      return;
    }
    const ae = C2(U.target), K = r || z, { connection: ie, isValid: Z } = ih.isValid(U.nativeEvent, {
      handle: {
        nodeId: C,
        id: k,
        type: e
      },
      connectionMode: I,
      fromNodeId: O.nodeId,
      fromHandleId: O.id || null,
      fromType: O.type,
      isValidConnection: K,
      flowId: G,
      doc: ae,
      lib: ne,
      nodeLookup: q
    });
    Z && ie && ee(ie);
    const ue = structuredClone(Q);
    delete ue.inProgress, ue.toPosition = ue.toHandle ? ue.toHandle.position : null, D == null || D(U, ue), _.setState({ connectionClickStartHandle: null });
  };
  return h.jsx("div", { "data-handleid": k, "data-nodeid": C, "data-handlepos": t, "data-id": `${N}-${C}-${k}-${e}`, className: Ct([
    "react-flow__handle",
    `react-flow__handle-${t}`,
    "nodrag",
    E,
    f,
    {
      source: !b,
      target: b,
      connectable: i,
      connectablestart: s,
      connectableend: a,
      clickconnecting: A,
      connectingfrom: T,
      connectingto: P,
      valid: Y,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!H || $) && (H || J ? a : s)
    }
  ]), onMouseDown: W, onTouchStart: W, onClick: M ? R : void 0, ref: v, ...y, children: p });
}
const Za = w.memo(Q2(Z3));
function J3({ data: e, isConnectable: t, sourcePosition: r = ze.Bottom }) {
  return h.jsxs(h.Fragment, { children: [e == null ? void 0 : e.label, h.jsx(Za, { type: "source", position: r, isConnectable: t })] });
}
function eI({ data: e, isConnectable: t, targetPosition: r = ze.Top, sourcePosition: i = ze.Bottom }) {
  return h.jsxs(h.Fragment, { children: [h.jsx(Za, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, h.jsx(Za, { type: "source", position: i, isConnectable: t })] });
}
function tI() {
  return null;
}
function nI({ data: e, isConnectable: t, targetPosition: r = ze.Top }) {
  return h.jsxs(h.Fragment, { children: [h.jsx(Za, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const ku = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, Hv = {
  input: J3,
  default: eI,
  output: nI,
  group: tI
};
function rI(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const oI = (e) => {
  const { width: t, height: r, x: i, y: s } = ll(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: er(t) ? t : null,
    height: er(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function iI({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = rt(), { width: s, height: a, transformString: l, userSelectionActive: u } = We(oI, pt), p = tk(), f = w.useRef(null);
  w.useEffect(() => {
    var v;
    r || (v = f.current) == null || v.focus({
      preventScroll: !0
    });
  }, [r]);
  const m = !u && s !== null && a !== null;
  if (ek({
    nodeRef: f,
    disabled: !m
  }), !m)
    return null;
  const g = e ? (v) => {
    const k = i.getState().nodes.filter((b) => b.selected);
    e(v, k);
  } : void 0, y = (v) => {
    Object.prototype.hasOwnProperty.call(ku, v.key) && (v.preventDefault(), p({
      direction: ku[v.key],
      factor: v.shiftKey ? 4 : 1
    }));
  };
  return h.jsx("div", { className: Ct(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: l
  }, children: h.jsx("div", { ref: f, className: "react-flow__nodesselection-rect", onContextMenu: g, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : y, style: {
    width: s,
    height: a
  } }) });
}
const Vv = typeof window < "u" ? window : void 0, sI = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function ok({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: l, paneClickDistance: u, deleteKeyCode: p, selectionKeyCode: f, selectionOnDrag: m, selectionMode: g, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: k, panActivationKeyCode: b, zoomActivationKeyCode: _, elementsSelectable: C, zoomOnScroll: M, zoomOnPinch: E, panOnScroll: N, panOnScrollSpeed: T, panOnScrollMode: P, zoomOnDoubleClick: A, panOnDrag: $, autoPanOnSelection: H, defaultViewport: J, translateExtent: Y, minZoom: ee, maxZoom: W, preventScrolling: R, onSelectionContextMenu: B, noWheelClassName: F, noPanClassName: U, disableKeyboardA11y: L, onViewportChange: D, isControlledViewport: O }) {
  const { nodesSelectionActive: I, userSelectionActive: z } = We(sI, pt), ne = Qa(f, { target: Vv }), G = Qa(b, { target: Vv }), q = G || $, Q = G || N, ae = m && q !== !0, K = ne || z || ae;
  return O3({ deleteKeyCode: p, multiSelectionKeyCode: k }), h.jsx(F3, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: M, zoomOnPinch: E, panOnScroll: Q, panActivationKeyPressed: G, panOnScrollSpeed: T, panOnScrollMode: P, zoomOnDoubleClick: A, panOnDrag: !ne && q, defaultViewport: J, translateExtent: Y, minZoom: ee, maxZoom: W, zoomActivationKeyCode: _, preventScrolling: R, noWheelClassName: F, noPanClassName: U, onViewportChange: D, isControlledViewport: O, paneClickDistance: u, selectionOnDrag: ae, children: h.jsxs(U3, { onSelectionStart: y, onSelectionEnd: v, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: l, panOnDrag: q, autoPanOnSelection: H, isSelecting: !!K, selectionMode: g, selectionKeyPressed: ne, paneClickDistance: u, selectionOnDrag: ae, children: [e, I && h.jsx(iI, { onSelectionContextMenu: B, noPanClassName: U, disableKeyboardA11y: L })] }) });
}
ok.displayName = "FlowRenderer";
const aI = w.memo(ok), lI = (e) => (t) => e ? Jh(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function cI(e) {
  return We(w.useCallback(lI(e), [e]), pt);
}
const uI = (e) => e.updateNodeInternals;
function dI() {
  const e = We(uI), [t] = w.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
function fI({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
  const s = rt(), a = w.useRef(null), l = w.useRef(null), u = w.useRef(e.sourcePosition), p = w.useRef(e.targetPosition), f = w.useRef(t), m = r && !!e.internals.handleBounds;
  return w.useEffect(() => {
    a.current && !e.hidden && (!m || l.current !== a.current) && (l.current && (i == null || i.unobserve(l.current)), i == null || i.observe(a.current), l.current = a.current);
  }, [m, e.hidden]), w.useEffect(() => () => {
    l.current && (i == null || i.unobserve(l.current), l.current = null);
  }, []), w.useEffect(() => {
    if (a.current) {
      const g = f.current !== t, y = u.current !== e.sourcePosition, v = p.current !== e.targetPosition;
      (g || y || v) && (f.current = t, u.current = e.sourcePosition, p.current = e.targetPosition, s.getState().updateNodeInternals(/* @__PURE__ */ new Map([[e.id, { id: e.id, nodeElement: a.current, force: !0 }]])));
    }
  }, [e.id, t, e.sourcePosition, e.targetPosition]), a;
}
function pI({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: l, nodesDraggable: u, elementsSelectable: p, nodesConnectable: f, nodesFocusable: m, resizeObserver: g, noDragClassName: y, noPanClassName: v, disableKeyboardA11y: k, rfId: b, nodeTypes: _, nodeClickDistance: C, onError: M }) {
  const { node: E, internals: N, isParent: T } = We((K) => {
    const ie = K.nodeLookup.get(e), Z = K.parentLookup.has(e);
    return {
      node: ie,
      internals: ie.internals,
      isParent: Z
    };
  }, pt);
  let P = E.type || "default", A = (_ == null ? void 0 : _[P]) || Hv[P];
  A === void 0 && (M == null || M("003", rr.error003(P)), P = "default", A = (_ == null ? void 0 : _.default) || Hv.default);
  const $ = !!(E.draggable || u && typeof E.draggable > "u"), H = !!(E.selectable || p && typeof E.selectable > "u"), J = !!(E.connectable || f && typeof E.connectable > "u"), Y = !!(E.focusable || m && typeof E.focusable > "u"), ee = rt(), W = k2(E), R = fI({ node: E, nodeType: P, hasDimensions: W, resizeObserver: g }), B = ek({
    nodeRef: R,
    disabled: E.hidden || !$,
    noDragClassName: y,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: H,
    nodeClickDistance: C
  }), F = tk();
  if (E.hidden)
    return null;
  const U = sr(E), L = rI(E), D = H || $ || t || r || i || s, O = r ? (K) => r(K, { ...N.userNode }) : void 0, I = i ? (K) => i(K, { ...N.userNode }) : void 0, z = s ? (K) => s(K, { ...N.userNode }) : void 0, ne = a ? (K) => a(K, { ...N.userNode }) : void 0, G = l ? (K) => l(K, { ...N.userNode }) : void 0, q = (K) => {
    const { selectNodesOnDrag: ie, nodeDragThreshold: Z } = ee.getState();
    H && (!ie || !$ || Z > 0) && sh({
      id: e,
      store: ee,
      nodeRef: R
    }), t && t(K, { ...N.userNode });
  }, Q = (K) => {
    if (!(E2(K.nativeEvent) || k)) {
      if (p2.includes(K.key) && H) {
        const ie = K.key === "Escape";
        sh({
          id: e,
          store: ee,
          unselect: ie,
          nodeRef: R
        });
      } else if ($ && E.selected && Object.prototype.hasOwnProperty.call(ku, K.key)) {
        K.preventDefault();
        const { ariaLabelConfig: ie } = ee.getState();
        ee.setState({
          ariaLiveMessage: ie["node.a11yDescription.ariaLiveMessage"]({
            direction: K.key.replace("Arrow", "").toLowerCase(),
            x: ~~N.positionAbsolute.x,
            y: ~~N.positionAbsolute.y
          })
        }), F({
          direction: ku[K.key],
          factor: K.shiftKey ? 4 : 1
        });
      }
    }
  }, ae = () => {
    var ce;
    if (k || !((ce = R.current) != null && ce.matches(":focus-visible")))
      return;
    const { transform: K, width: ie, height: Z, autoPanOnNodeFocus: ue, setCenter: le } = ee.getState();
    if (!ue)
      return;
    Jh(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: ie, height: Z }, K, !0).length > 0 || le(E.position.x + U.width / 2, E.position.y + U.height / 2, {
      zoom: K[2]
    });
  };
  return h.jsx("div", { className: Ct([
    "react-flow__node",
    `react-flow__node-${P}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [v]: $
    },
    E.className,
    {
      selected: E.selected,
      selectable: H,
      parent: T,
      draggable: $,
      dragging: B
    }
  ]), ref: R, style: {
    zIndex: N.z,
    transform: `translate(${N.positionAbsolute.x}px,${N.positionAbsolute.y}px)`,
    pointerEvents: D ? "all" : "none",
    visibility: W ? "visible" : "hidden",
    ...E.style,
    ...L
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: O, onMouseMove: I, onMouseLeave: z, onContextMenu: ne, onClick: q, onDoubleClick: G, onKeyDown: Y ? Q : void 0, tabIndex: Y ? 0 : void 0, onFocus: Y ? ae : void 0, role: E.ariaRole ?? (Y ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": k ? void 0 : `${U2}-${b}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: h.jsx(Y3, { value: e, children: h.jsx(A, { id: e, data: E.data, type: P, positionAbsoluteX: N.positionAbsolute.x, positionAbsoluteY: N.positionAbsolute.y, selected: E.selected ?? !1, selectable: H, draggable: $, deletable: E.deletable ?? !0, isConnectable: J, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: B, dragHandle: E.dragHandle, zIndex: N.z, parentId: E.parentId, ...U }) }) });
}
var hI = w.memo(pI);
const mI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function ik(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = We(mI, pt), a = cI(e.onlyRenderVisibleElements), l = dI();
  return h.jsx("div", { className: "react-flow__nodes", style: Yu, children: a.map((u) => (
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
    h.jsx(hI, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: l, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
ik.displayName = "NodeRenderer";
const gI = w.memo(ik);
function yI(e) {
  return We(w.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), l = r.nodeLookup.get(s.target);
        a && l && uR({
          sourceNode: a,
          targetNode: l,
          width: r.width,
          height: r.height,
          transform: r.transform
        }) && i.push(s.id);
      }
    return i;
  }, [e]), pt);
}
const vI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return h.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, xI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return h.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, Bv = {
  [xu.Arrow]: vI,
  [xu.ArrowClosed]: xI
};
function wI(e) {
  const t = rt();
  return w.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(Bv, e) ? Bv[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", rr.error009(e)), null);
  }, [e]);
}
const bI = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: l, orient: u = "auto-start-reverse" }) => {
  const p = wI(t);
  return p ? h.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: h.jsx(p, { color: r, strokeWidth: l }) }) : null;
}, sk = ({ defaultColor: e, rfId: t }) => {
  const r = We((a) => a.edges), i = We((a) => a.defaultEdgeOptions), s = w.useMemo(() => xR(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? h.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: h.jsx("defs", { children: s.map((a) => h.jsx(bI, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
sk.displayName = "MarkerDefinitions";
var kI = w.memo(sk);
function ak({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: l = [2, 4], labelBgBorderRadius: u = 2, children: p, className: f, ...m }) {
  const [g, y] = w.useState({ x: 1, y: 0, width: 0, height: 0 }), v = Ct(["react-flow__edge-textwrapper", f]), k = w.useRef(null);
  return w.useEffect(() => {
    if (k.current) {
      const b = k.current.getBBox();
      y({
        x: b.x,
        y: b.y,
        width: b.width,
        height: b.height
      });
    }
  }, [r]), r ? h.jsxs("g", { transform: `translate(${e - g.width / 2} ${t - g.height / 2})`, className: v, visibility: g.width ? "visible" : "hidden", ...m, children: [s && h.jsx("rect", { width: g.width + 2 * l[0], x: -l[0], y: -l[1], height: g.height + 2 * l[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), h.jsx("text", { className: "react-flow__edge-text", y: g.height / 2, dy: "0.3em", ref: k, style: i, children: r }), p] }) : null;
}
ak.displayName = "EdgeText";
const _I = w.memo(ak);
function dl({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: p, interactionWidth: f = 20, ...m }) {
  return h.jsxs(h.Fragment, { children: [h.jsx("path", { ...m, d: e, fill: "none", className: Ct(["react-flow__edge-path", m.className]) }), f ? h.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: f, className: "react-flow__edge-interaction" }) : null, i && er(t) && er(r) ? h.jsx(_I, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: p }) : null] });
}
function Uv({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === ze.Left || e === ze.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function lk({ sourceX: e, sourceY: t, sourcePosition: r = ze.Bottom, targetX: i, targetY: s, targetPosition: a = ze.Top }) {
  const [l, u] = Uv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [p, f] = Uv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [m, g, y, v] = N2({
    sourceX: e,
    sourceY: t,
    targetX: i,
    targetY: s,
    sourceControlX: l,
    sourceControlY: u,
    targetControlX: p,
    targetControlY: f
  });
  return [
    `M${e},${t} C${l},${u} ${p},${f} ${i},${s}`,
    m,
    g,
    y,
    v
  ];
}
function ck(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: l, targetPosition: u, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: k, markerEnd: b, markerStart: _, interactionWidth: C }) => {
    const [M, E, N] = lk({
      sourceX: r,
      sourceY: i,
      sourcePosition: l,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), T = e.isInternal ? void 0 : t;
    return h.jsx(dl, { id: T, path: M, labelX: E, labelY: N, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: k, markerEnd: b, markerStart: _, interactionWidth: C });
  });
}
const SI = ck({ isInternal: !1 }), uk = ck({ isInternal: !0 });
SI.displayName = "SimpleBezierEdge";
uk.displayName = "SimpleBezierEdgeInternal";
function dk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: l, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: g, style: y, sourcePosition: v = ze.Bottom, targetPosition: k = ze.Top, markerEnd: b, markerStart: _, pathOptions: C, interactionWidth: M }) => {
    const [E, N, T] = nh({
      sourceX: r,
      sourceY: i,
      sourcePosition: v,
      targetX: s,
      targetY: a,
      targetPosition: k,
      borderRadius: C == null ? void 0 : C.borderRadius,
      offset: C == null ? void 0 : C.offset,
      stepPosition: C == null ? void 0 : C.stepPosition
    }), P = e.isInternal ? void 0 : t;
    return h.jsx(dl, { id: P, path: E, labelX: N, labelY: T, label: l, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: g, style: y, markerEnd: b, markerStart: _, interactionWidth: M });
  });
}
const fk = dk({ isInternal: !1 }), pk = dk({ isInternal: !0 });
fk.displayName = "SmoothStepEdge";
pk.displayName = "SmoothStepEdgeInternal";
function hk(e) {
  return w.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return h.jsx(fk, { ...r, id: i, pathOptions: w.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const CI = hk({ isInternal: !1 }), mk = hk({ isInternal: !0 });
CI.displayName = "StepEdge";
mk.displayName = "StepEdgeInternal";
function gk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: l, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: g, style: y, markerEnd: v, markerStart: k, interactionWidth: b }) => {
    const [_, C, M] = j2({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return h.jsx(dl, { id: E, path: _, labelX: C, labelY: M, label: l, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: g, style: y, markerEnd: v, markerStart: k, interactionWidth: b });
  });
}
const EI = gk({ isInternal: !1 }), yk = gk({ isInternal: !0 });
EI.displayName = "StraightEdge";
yk.displayName = "StraightEdgeInternal";
function vk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: l = ze.Bottom, targetPosition: u = ze.Top, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: k, markerEnd: b, markerStart: _, pathOptions: C, interactionWidth: M }) => {
    const [E, N, T] = rm({
      sourceX: r,
      sourceY: i,
      sourcePosition: l,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), P = e.isInternal ? void 0 : t;
    return h.jsx(dl, { id: P, path: E, labelX: N, labelY: T, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: k, markerEnd: b, markerStart: _, interactionWidth: M });
  });
}
const MI = vk({ isInternal: !1 }), xk = vk({ isInternal: !0 });
MI.displayName = "BezierEdge";
xk.displayName = "BezierEdgeInternal";
const Wv = {
  default: xk,
  straight: yk,
  step: mk,
  smoothstep: pk,
  simplebezier: uk
}, Yv = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, NI = (e, t, r) => r === ze.Left ? e - t : r === ze.Right ? e + t : e, PI = (e, t, r) => r === ze.Top ? e - t : r === ze.Bottom ? e + t : e, Gv = "react-flow__edgeupdater";
function Xv({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: l, type: u }) {
  return h.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: l, className: Ct([Gv, `${Gv}-${u}`]), cx: NI(t, i, e), cy: PI(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function jI({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: l, sourcePosition: u, targetPosition: p, onReconnect: f, onReconnectStart: m, onReconnectEnd: g, setReconnecting: y, setUpdateHover: v }) {
  const k = rt(), b = (N, T) => {
    if (N.button !== 0)
      return;
    const { autoPanOnConnect: P, domNode: A, connectionMode: $, connectionRadius: H, lib: J, onConnectStart: Y, cancelConnection: ee, nodeLookup: W, rfId: R, panBy: B, updateConnection: F } = k.getState(), U = T.type === "target", L = (I, z) => {
      y(!1), g == null || g(I, r, T.type, z);
    }, D = (I) => f == null ? void 0 : f(r, I), O = (I, z) => {
      y(!0), m == null || m(N, r, T.type), Y == null || Y(I, z);
    };
    ih.onPointerDown(N.nativeEvent, {
      autoPanOnConnect: P,
      connectionMode: $,
      connectionRadius: H,
      domNode: A,
      handleId: T.id,
      nodeId: T.nodeId,
      nodeLookup: W,
      isTarget: U,
      edgeUpdaterType: T.type,
      lib: J,
      flowId: R,
      cancelConnection: ee,
      panBy: B,
      isValidConnection: (...I) => {
        var z, ne;
        return ((ne = (z = k.getState()).isValidConnection) == null ? void 0 : ne.call(z, ...I)) ?? !0;
      },
      onConnect: D,
      onConnectStart: O,
      onConnectEnd: (...I) => {
        var z, ne;
        return (ne = (z = k.getState()).onConnectEnd) == null ? void 0 : ne.call(z, ...I);
      },
      onReconnectEnd: L,
      updateConnection: F,
      getTransform: () => k.getState().transform,
      getFromHandle: () => k.getState().connection.fromHandle,
      dragThreshold: k.getState().connectionDragThreshold,
      handleDomNode: N.currentTarget
    });
  }, _ = (N) => b(N, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (N) => b(N, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), M = () => v(!0), E = () => v(!1);
  return h.jsxs(h.Fragment, { children: [(e === !0 || e === "source") && h.jsx(Xv, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: _, onMouseEnter: M, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && h.jsx(Xv, { position: p, centerX: a, centerY: l, radius: t, onMouseDown: C, onMouseEnter: M, onMouseOut: E, type: "target" })] });
}
function RI({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: l, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, reconnectRadius: m, onReconnect: g, onReconnectStart: y, onReconnectEnd: v, rfId: k, edgeTypes: b, noPanClassName: _, onError: C, disableKeyboardA11y: M }) {
  let E = We((le) => le.edgeLookup.get(e));
  const N = We((le) => le.defaultEdgeOptions);
  E = N ? { ...N, ...E } : E;
  let T = E.type || "default", P = (b == null ? void 0 : b[T]) || Wv[T];
  P === void 0 && (C == null || C("011", rr.error011(T)), T = "default", P = (b == null ? void 0 : b.default) || Wv.default);
  const A = !!(E.focusable || t && typeof E.focusable > "u"), $ = typeof g < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), H = !!(E.selectable || i && typeof E.selectable > "u"), J = w.useRef(null), [Y, ee] = w.useState(!1), [W, R] = w.useState(!1), B = rt(), { zIndex: F = E.zIndex, sourceX: U, sourceY: L, targetX: D, targetY: O, sourcePosition: I, targetPosition: z } = We(w.useCallback((le) => {
    const fe = le.nodeLookup.get(E.source), ce = le.nodeLookup.get(E.target);
    if (!fe || !ce)
      return Yv;
    const ye = vR({
      id: e,
      sourceNode: fe,
      targetNode: ce,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: le.connectionMode,
      onError: C
    }), Ie = cR({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: fe,
      targetNode: ce,
      elevateOnSelect: le.elevateEdgesOnSelect,
      zIndexMode: le.zIndexMode
    });
    return {
      ...ye || Yv,
      zIndex: Ie
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), pt), ne = w.useMemo(() => E.markerStart ? `url('#${rh(E.markerStart, k)}')` : void 0, [E.markerStart, k]), G = w.useMemo(() => E.markerEnd ? `url('#${rh(E.markerEnd, k)}')` : void 0, [E.markerEnd, k]);
  if (E.hidden || U === null || L === null || D === null || O === null)
    return null;
  const q = (le) => {
    var Ie;
    const { addSelectedEdges: fe, unselectNodesAndEdges: ce, multiSelectionActive: ye } = B.getState();
    H && (B.setState({ nodesSelectionActive: !1 }), E.selected && ye ? (ce({ nodes: [], edges: [E] }), (Ie = J.current) == null || Ie.blur()) : fe([e])), s && s(le, E);
  }, Q = a ? (le) => {
    a(le, { ...E });
  } : void 0, ae = l ? (le) => {
    l(le, { ...E });
  } : void 0, K = u ? (le) => {
    u(le, { ...E });
  } : void 0, ie = p ? (le) => {
    p(le, { ...E });
  } : void 0, Z = f ? (le) => {
    f(le, { ...E });
  } : void 0, ue = (le) => {
    var fe;
    if (!M && p2.includes(le.key) && H) {
      const { unselectNodesAndEdges: ce, addSelectedEdges: ye } = B.getState();
      le.key === "Escape" ? ((fe = J.current) == null || fe.blur(), ce({ edges: [E] })) : ye([e]);
    }
  };
  return h.jsx("svg", { style: { zIndex: F }, children: h.jsxs("g", { className: Ct([
    "react-flow__edge",
    `react-flow__edge-${T}`,
    E.className,
    _,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !H && !s,
      updating: Y,
      selectable: H
    }
  ]), onClick: q, onDoubleClick: Q, onContextMenu: ae, onMouseEnter: K, onMouseMove: ie, onMouseLeave: Z, onKeyDown: A ? ue : void 0, tabIndex: A ? 0 : void 0, role: E.ariaRole ?? (A ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": A ? `${W2}-${k}` : void 0, ref: J, ...E.domAttributes, children: [!W && h.jsx(P, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: H, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: U, sourceY: L, targetX: D, targetY: O, sourcePosition: I, targetPosition: z, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: ne, markerEnd: G, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), $ && h.jsx(jI, { edge: E, isReconnectable: $, reconnectRadius: m, onReconnect: g, onReconnectStart: y, onReconnectEnd: v, sourceX: U, sourceY: L, targetX: D, targetY: O, sourcePosition: I, targetPosition: z, setUpdateHover: ee, setReconnecting: R })] }) });
}
var II = w.memo(RI);
const TI = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function wk({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: l, onEdgeMouseEnter: u, onEdgeMouseMove: p, onEdgeMouseLeave: f, onEdgeClick: m, reconnectRadius: g, onEdgeDoubleClick: y, onReconnectStart: v, onReconnectEnd: k, disableKeyboardA11y: b }) {
  const { edgesFocusable: _, edgesReconnectable: C, elementsSelectable: M, onError: E } = We(TI, pt), N = yI(t);
  return h.jsxs("div", { className: "react-flow__edges", children: [h.jsx(kI, { defaultColor: e, rfId: r }), N.map((T) => h.jsx(II, { id: T, edgesFocusable: _, edgesReconnectable: C, elementsSelectable: M, noPanClassName: s, onReconnect: a, onContextMenu: l, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, onClick: m, reconnectRadius: g, onDoubleClick: y, onReconnectStart: v, onReconnectEnd: k, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: b }, T))] });
}
wk.displayName = "EdgeRenderer";
const DI = w.memo(wk), qv = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function zI({ children: e }) {
  const t = rt(), r = w.useRef(null), [i] = w.useState(() => t.getState().transform);
  return Z2(() => {
    let s = null;
    const a = () => {
      const l = t.getState().transform;
      s && l[0] === s[0] && l[1] === s[1] && l[2] === s[2] || (s = l, r.current && (r.current.style.transform = qv(l)));
    };
    return a(), t.subscribe(a);
  }, [t]), h.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: qv(i) }, children: e });
}
function AI(e) {
  const t = Ao(), r = w.useRef(!1);
  w.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const OI = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function $I(e) {
  const t = We(OI), r = rt();
  return w.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function LI(e) {
  return e.connection.inProgress ? { ...e.connection, to: ul(e.connection.to, e.transform) } : { ...e.connection };
}
function FI(e) {
  return LI;
}
function HI(e) {
  const t = FI();
  return We(t, pt);
}
const VI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function BI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: l, isValid: u, inProgress: p } = We(VI, pt);
  return !(a && s && p) ? null : h.jsx("svg", { style: e, width: a, height: l, className: "react-flow__connectionline react-flow__container", children: h.jsx("g", { className: Ct(["react-flow__connection", S2(u)]), children: h.jsx(bk, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const bk = ({ style: e, type: t = No.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: l, fromHandle: u, fromPosition: p, to: f, toNode: m, toHandle: g, toPosition: y, pointer: v } = HI();
  if (!s)
    return;
  if (r)
    return h.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: l, fromHandle: u, fromX: a.x, fromY: a.y, toX: f.x, toY: f.y, fromPosition: p, toPosition: y, connectionStatus: S2(i), toNode: m, toHandle: g, pointer: v });
  let k = "";
  const b = {
    sourceX: a.x,
    sourceY: a.y,
    sourcePosition: p,
    targetX: f.x,
    targetY: f.y,
    targetPosition: y
  };
  switch (t) {
    case No.Bezier:
      [k] = rm(b);
      break;
    case No.SimpleBezier:
      [k] = lk(b);
      break;
    case No.Step:
      [k] = nh({
        ...b,
        borderRadius: 0
      });
      break;
    case No.SmoothStep:
      [k] = nh(b);
      break;
    default:
      [k] = j2(b);
  }
  return h.jsx("path", { d: k, fill: "none", className: "react-flow__connection-path", style: e });
};
bk.displayName = "ConnectionLine";
const UI = {};
function Kv(e = UI) {
  w.useRef(e), rt(), w.useEffect(() => {
  }, [e]);
}
function WI() {
  rt(), w.useRef(!1), w.useEffect(() => {
  }, []);
}
function kk({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: l, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, onSelectionContextMenu: g, onSelectionStart: y, onSelectionEnd: v, connectionLineType: k, connectionLineStyle: b, connectionLineComponent: _, connectionLineContainerStyle: C, selectionKeyCode: M, selectionOnDrag: E, selectionMode: N, multiSelectionKeyCode: T, panActivationKeyCode: P, zoomActivationKeyCode: A, deleteKeyCode: $, onlyRenderVisibleElements: H, elementsSelectable: J, defaultViewport: Y, translateExtent: ee, minZoom: W, maxZoom: R, preventScrolling: B, defaultMarkerColor: F, zoomOnScroll: U, zoomOnPinch: L, panOnScroll: D, panOnScrollSpeed: O, panOnScrollMode: I, zoomOnDoubleClick: z, panOnDrag: ne, autoPanOnSelection: G, onPaneClick: q, onPaneMouseEnter: Q, onPaneMouseMove: ae, onPaneMouseLeave: K, onPaneScroll: ie, onPaneContextMenu: Z, paneClickDistance: ue, nodeClickDistance: le, onEdgeContextMenu: fe, onEdgeMouseEnter: ce, onEdgeMouseMove: ye, onEdgeMouseLeave: Ie, reconnectRadius: Ae, onReconnect: Je, onReconnectStart: Qe, onReconnectEnd: ot, noDragClassName: tt, noWheelClassName: mt, noPanClassName: gn, disableKeyboardA11y: on, nodeExtent: Wt, rfId: kt, viewport: Zt, onViewportChange: sn, nodesDraggable: Jr }) {
  return Kv(e), Kv(t), WI(), AI(r), $I(Zt), h.jsx(aI, { onPaneClick: q, onPaneMouseEnter: Q, onPaneMouseMove: ae, onPaneMouseLeave: K, onPaneContextMenu: Z, onPaneScroll: ie, paneClickDistance: ue, deleteKeyCode: $, selectionKeyCode: M, selectionOnDrag: E, selectionMode: N, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: T, panActivationKeyCode: P, zoomActivationKeyCode: A, elementsSelectable: J, zoomOnScroll: U, zoomOnPinch: L, zoomOnDoubleClick: z, panOnScroll: D, panOnScrollSpeed: O, panOnScrollMode: I, panOnDrag: ne, autoPanOnSelection: G, defaultViewport: Y, translateExtent: ee, minZoom: W, maxZoom: R, onSelectionContextMenu: g, preventScrolling: B, noDragClassName: tt, noWheelClassName: mt, noPanClassName: gn, disableKeyboardA11y: on, onViewportChange: sn, isControlledViewport: !!Zt, children: h.jsxs(zI, { children: [h.jsx(DI, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: l, onReconnect: Je, onReconnectStart: Qe, onReconnectEnd: ot, onlyRenderVisibleElements: H, onEdgeContextMenu: fe, onEdgeMouseEnter: ce, onEdgeMouseMove: ye, onEdgeMouseLeave: Ie, reconnectRadius: Ae, defaultMarkerColor: F, noPanClassName: gn, disableKeyboardA11y: on, rfId: kt }), h.jsx(BI, { style: b, type: k, component: _, containerStyle: C }), h.jsx("div", { className: "react-flow__edgelabel-renderer" }), h.jsx(gI, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, nodeClickDistance: le, onlyRenderVisibleElements: H, noPanClassName: gn, noDragClassName: tt, disableKeyboardA11y: on, nodeExtent: Wt, rfId: kt, nodesDraggable: Jr }), h.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
kk.displayName = "GraphView";
const YI = w.memo(kk), GI = b2(), Qv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: l, fitViewOptions: u, minZoom: p = 0.5, maxZoom: f = 2, nodeOrigin: m, nodeExtent: g, zIndexMode: y = "basic" } = {}) => {
  const v = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), C = i ?? t ?? [], M = r ?? e ?? [], E = m ?? [0, 0], N = g ?? Ga;
  T2(b, _, C);
  const { nodesInitialized: T } = oh(M, v, k, {
    nodeOrigin: E,
    nodeExtent: N,
    zIndexMode: y
  });
  let P = [0, 0, 1];
  if (l && s && a) {
    const A = ll(v, {
      filter: (Y) => !!((Y.width || Y.initialWidth) && (Y.height || Y.initialHeight))
    }), { x: $, y: H, zoom: J } = tm(A, s, a, p, f, (u == null ? void 0 : u.padding) ?? 0.1);
    P = [$, H, J];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: P,
    nodes: M,
    nodesInitialized: T,
    nodeLookup: v,
    parentLookup: k,
    edges: C,
    edgeLookup: _,
    connectionLookup: b,
    onNodesChange: null,
    onEdgesChange: null,
    hasDefaultNodes: r !== void 0,
    hasDefaultEdges: i !== void 0,
    panZoom: null,
    minZoom: p,
    maxZoom: f,
    translateExtent: Ga,
    nodeExtent: N,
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
    fitViewQueued: l ?? !1,
    fitViewOptions: u,
    fitViewResolver: null,
    connection: { ...m2 },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: GI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: h2,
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
}, XI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: l, fitViewOptions: u, minZoom: p, maxZoom: f, nodeOrigin: m, nodeExtent: g, zIndexMode: y }) => c3((v, k) => {
  async function b() {
    const { nodeLookup: _, panZoom: C, fitViewOptions: M, fitViewResolver: E, width: N, height: T, minZoom: P, maxZoom: A } = k();
    C && (await nR({
      nodes: _,
      width: N,
      height: T,
      panZoom: C,
      minZoom: P,
      maxZoom: A
    }, M), E == null || E.resolve(!0), v({ fitViewResolver: null }));
  }
  return {
    ...Qv({
      nodes: e,
      edges: t,
      width: s,
      height: a,
      fitView: l,
      fitViewOptions: u,
      minZoom: p,
      maxZoom: f,
      nodeOrigin: m,
      nodeExtent: g,
      defaultNodes: r,
      defaultEdges: i,
      zIndexMode: y
    }),
    setNodes: (_) => {
      const { nodeLookup: C, parentLookup: M, nodeOrigin: E, nodeExtent: N, elevateNodesOnSelect: T, fitViewQueued: P, zIndexMode: A, nodesSelectionActive: $ } = k(), { nodesInitialized: H, hasSelectedNodes: J } = oh(_, C, M, {
        nodeOrigin: E,
        nodeExtent: N,
        elevateNodesOnSelect: T,
        checkEquality: !0,
        zIndexMode: A
      }), Y = $ && J;
      P && H ? (b(), v({
        nodes: _,
        nodesInitialized: H,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: Y
      })) : v({ nodes: _, nodesInitialized: H, nodesSelectionActive: Y });
    },
    setEdges: (_) => {
      const { connectionLookup: C, edgeLookup: M } = k();
      T2(C, M, _), v({ edges: _ });
    },
    setDefaultNodesAndEdges: (_, C) => {
      if (_) {
        const { setNodes: M } = k();
        M(_), v({ hasDefaultNodes: !0 });
      }
      if (C) {
        const { setEdges: M } = k();
        M(C), v({ hasDefaultEdges: !0 });
      }
    },
    /*
     * Every node gets registered at a ResizeObserver. Whenever a node
     * changes its dimensions, this function is called to measure the
     * new dimensions and update the nodes.
     */
    updateNodeInternals: (_) => {
      const { triggerNodeChanges: C, nodeLookup: M, parentLookup: E, domNode: N, nodeOrigin: T, nodeExtent: P, debug: A, fitViewQueued: $, zIndexMode: H } = k(), { changes: J, updatedInternals: Y } = ER(_, M, E, N, T, P, H);
      Y && (kR(M, E, { nodeOrigin: T, nodeExtent: P, zIndexMode: H }), $ ? (b(), v({ fitViewQueued: !1, fitViewOptions: void 0 })) : v({}), (J == null ? void 0 : J.length) > 0 && (A && console.log("React Flow: trigger node changes", J), C == null || C(J)));
    },
    updateNodePositions: (_, C = !1) => {
      const M = [];
      let E = [];
      const { nodeLookup: N, triggerNodeChanges: T, connection: P, updateConnection: A, onNodesChangeMiddlewareMap: $ } = k();
      for (const [H, J] of _) {
        const Y = N.get(H), ee = !!(Y != null && Y.expandParent && (Y != null && Y.parentId) && (J != null && J.position)), W = {
          id: H,
          type: "position",
          position: ee ? {
            x: Math.max(0, J.position.x),
            y: Math.max(0, J.position.y)
          } : J.position,
          dragging: C
        };
        if (Y && P.inProgress && P.fromNode.id === Y.id) {
          const R = wi(Y, P.fromHandle, ze.Left, !0);
          A({ ...P, from: R });
        }
        ee && Y.parentId && M.push({
          id: H,
          parentId: Y.parentId,
          rect: {
            ...J.internals.positionAbsolute,
            width: J.measured.width ?? 0,
            height: J.measured.height ?? 0
          }
        }), E.push(W);
      }
      if (M.length > 0) {
        const { parentLookup: H, nodeOrigin: J } = k(), Y = lm(M, N, H, J);
        E.push(...Y);
      }
      for (const H of $.values())
        E = H(E);
      T(E);
    },
    triggerNodeChanges: (_) => {
      const { onNodesChange: C, setNodes: M, nodes: E, hasDefaultNodes: N, debug: T } = k();
      if (_ != null && _.length) {
        if (N) {
          const P = X2(_, E);
          M(P);
        }
        T && console.log("React Flow: trigger node changes", _), C == null || C(_);
      }
    },
    triggerEdgeChanges: (_) => {
      const { onEdgesChange: C, setEdges: M, edges: E, hasDefaultEdges: N, debug: T } = k();
      if (_ != null && _.length) {
        if (N) {
          const P = q2(_, E);
          M(P);
        }
        T && console.log("React Flow: trigger edge changes", _), C == null || C(_);
      }
    },
    addSelectedNodes: (_) => {
      const { multiSelectionActive: C, edgeLookup: M, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: T } = k();
      if (C) {
        const P = _.map((A) => ci(A, !0));
        N(P);
        return;
      }
      N(vs(E, /* @__PURE__ */ new Set([..._]))), T(vs(M));
    },
    addSelectedEdges: (_) => {
      const { multiSelectionActive: C, edgeLookup: M, nodeLookup: E, triggerNodeChanges: N, triggerEdgeChanges: T } = k();
      if (C) {
        const P = _.map((A) => ci(A, !0));
        T(P);
        return;
      }
      T(vs(M, /* @__PURE__ */ new Set([..._]))), N(vs(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: _, edges: C } = {}) => {
      const { edges: M, nodes: E, nodeLookup: N, triggerNodeChanges: T, triggerEdgeChanges: P } = k(), A = _ || E, $ = C || M, H = [];
      for (const Y of A)
        Y.selected && H.push(ci(Y.id, !1));
      const J = [];
      for (const Y of $)
        Y.selected && J.push(ci(Y.id, !1));
      T(H), P(J);
    },
    setMinZoom: (_) => {
      const { panZoom: C, maxZoom: M } = k();
      C == null || C.setScaleExtent([_, M]), v({ minZoom: _ });
    },
    setMaxZoom: (_) => {
      const { panZoom: C, minZoom: M } = k();
      C == null || C.setScaleExtent([M, _]), v({ maxZoom: _ });
    },
    setTranslateExtent: (_) => {
      var C;
      (C = k().panZoom) == null || C.setTranslateExtent(_), v({ translateExtent: _ });
    },
    resetSelectedElements: () => {
      const { edges: _, nodes: C, triggerNodeChanges: M, triggerEdgeChanges: E, elementsSelectable: N } = k();
      if (!N)
        return;
      const T = C.reduce((A, $) => $.selected ? [...A, ci($.id, !1)] : A, []), P = _.reduce((A, $) => $.selected ? [...A, ci($.id, !1)] : A, []);
      M(T), E(P);
    },
    setNodeExtent: (_) => {
      const { nodes: C, nodeLookup: M, parentLookup: E, nodeOrigin: N, elevateNodesOnSelect: T, nodeExtent: P, zIndexMode: A } = k();
      _[0][0] === P[0][0] && _[0][1] === P[0][1] && _[1][0] === P[1][0] && _[1][1] === P[1][1] || (oh(C, M, E, {
        nodeOrigin: N,
        nodeExtent: _,
        elevateNodesOnSelect: T,
        checkEquality: !1,
        zIndexMode: A
      }), v({ nodeExtent: _ }));
    },
    panBy: (_) => {
      const { transform: C, width: M, height: E, panZoom: N, translateExtent: T } = k();
      return MR({ delta: _, panZoom: N, transform: C, translateExtent: T, width: M, height: E });
    },
    setCenter: async (_, C, M) => {
      const { width: E, height: N, maxZoom: T, panZoom: P } = k();
      if (!P)
        return !1;
      const A = typeof (M == null ? void 0 : M.zoom) < "u" ? M.zoom : T;
      return await P.setViewport({
        x: E / 2 - _ * A,
        y: N / 2 - C * A,
        zoom: A
      }, { duration: M == null ? void 0 : M.duration, ease: M == null ? void 0 : M.ease, interpolate: M == null ? void 0 : M.interpolate }), !0;
    },
    cancelConnection: () => {
      v({
        connection: { ...m2 }
      });
    },
    updateConnection: (_) => {
      v({ connection: _ });
    },
    reset: () => v({ ...Qv() })
  };
}, Object.is);
function _k({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: l, initialMaxZoom: u, initialFitViewOptions: p, fitView: f, nodeOrigin: m, nodeExtent: g, zIndexMode: y, children: v }) {
  const [k] = w.useState(() => XI({
    nodes: e,
    edges: t,
    defaultNodes: r,
    defaultEdges: i,
    width: s,
    height: a,
    fitView: f,
    minZoom: l,
    maxZoom: u,
    fitViewOptions: p,
    nodeOrigin: m,
    nodeExtent: g,
    zIndexMode: y
  }));
  return h.jsx(u3, { value: k, children: h.jsx(T3, { children: h.jsx(X3, { children: v }) }) });
}
function qI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: l, fitView: u, fitViewOptions: p, minZoom: f, maxZoom: m, nodeOrigin: g, nodeExtent: y, zIndexMode: v }) {
  return w.useContext(Uu) ? h.jsx(h.Fragment, { children: e }) : h.jsx(_k, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: l, fitView: u, initialFitViewOptions: p, initialMinZoom: f, initialMaxZoom: m, nodeOrigin: g, nodeExtent: y, zIndexMode: v, children: e });
}
const KI = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function QI({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: l, onNodeClick: u, onEdgeClick: p, onInit: f, onMove: m, onMoveStart: g, onMoveEnd: y, onConnect: v, onConnectStart: k, onConnectEnd: b, onClickConnectStart: _, onClickConnectEnd: C, onNodeMouseEnter: M, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: T, onNodeDoubleClick: P, onNodeDragStart: A, onNodeDrag: $, onNodeDragStop: H, onNodesDelete: J, onEdgesDelete: Y, onDelete: ee, onSelectionChange: W, onSelectionDragStart: R, onSelectionDrag: B, onSelectionDragStop: F, onSelectionContextMenu: U, onSelectionStart: L, onSelectionEnd: D, onBeforeDelete: O, connectionMode: I, connectionLineType: z = No.Bezier, connectionLineStyle: ne, connectionLineComponent: G, connectionLineContainerStyle: q, deleteKeyCode: Q = "Backspace", selectionKeyCode: ae = "Shift", selectionOnDrag: K = !1, selectionMode: ie = Xa.Full, panActivationKeyCode: Z = "Space", multiSelectionKeyCode: ue = Ka() ? "Meta" : "Control", zoomActivationKeyCode: le = Ka() ? "Meta" : "Control", snapToGrid: fe, snapGrid: ce, onlyRenderVisibleElements: ye = !1, selectNodesOnDrag: Ie, nodesDraggable: Ae, autoPanOnNodeFocus: Je, nodesConnectable: Qe, nodesFocusable: ot, nodeOrigin: tt = Y2, edgesFocusable: mt, edgesReconnectable: gn, elementsSelectable: on = !0, defaultViewport: Wt = _3, minZoom: kt = 0.5, maxZoom: Zt = 2, translateExtent: sn = Ga, preventScrolling: Jr = !0, nodeExtent: yn, defaultMarkerColor: Hn = "#b1b1b7", zoomOnScroll: Gs = !0, zoomOnPinch: Ho = !0, panOnScroll: Vo = !1, panOnScrollSpeed: Xs = 0.5, panOnScrollMode: Jt = pi.Free, zoomOnDoubleClick: Bo = !0, panOnDrag: Uo = !0, onPaneClick: Wo, onPaneMouseEnter: eo, onPaneMouseMove: Vn, onPaneMouseLeave: Bn, onPaneScroll: Ii, onPaneContextMenu: Ti, paneClickDistance: Di = 1, nodeClickDistance: to = 0, children: zi, onReconnect: no, onReconnectStart: ar, onReconnectEnd: vn, onEdgeContextMenu: ro, onEdgeDoubleClick: lr, onEdgeMouseEnter: Ai, onEdgeMouseMove: oe, onEdgeMouseLeave: he, reconnectRadius: ve = 10, onNodesChange: we, onEdgesChange: je, noDragClassName: Fe = "nodrag", noWheelClassName: lt = "nowheel", noPanClassName: Xe = "nopan", fitView: Tt, fitViewOptions: Et, connectOnClick: Yt, attributionPosition: gt, proOptions: Ft, defaultEdgeOptions: Gt, elevateNodesOnSelect: en = !0, elevateEdgesOnSelect: Me = !1, disableKeyboardA11y: Te = !1, autoPanOnConnect: Ne, autoPanOnNodeDrag: tn, autoPanOnSelection: an = !0, autoPanSpeed: yt, connectionRadius: Er, isValidConnection: qs, onError: _l, style: Oi, id: xn, nodeDragThreshold: yd, connectionDragThreshold: wn, viewport: vd, onViewportChange: xd, width: wd, height: $i, colorMode: Li = "light", debug: Yo, onScroll: Mr, ariaLabelConfig: bd, zIndexMode: Sl = "basic", ...Ks }, Cl) {
  const Go = xn || "1", Xo = M3(Li), kd = w.useCallback((Fi) => {
    Fi.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), Mr == null || Mr(Fi);
  }, [Mr]);
  return h.jsx("div", { "data-testid": "rf__wrapper", ...Ks, onScroll: kd, style: { ...Oi, ...KI }, ref: Cl, className: Ct(["react-flow", s, Xo]), id: xn, role: "application", children: h.jsxs(qI, { nodes: e, edges: t, width: wd, height: $i, fitView: Tt, fitViewOptions: Et, minZoom: kt, maxZoom: Zt, nodeOrigin: tt, nodeExtent: yn, zIndexMode: Sl, children: [h.jsx(E3, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: v, onConnectStart: k, onConnectEnd: b, onClickConnectStart: _, onClickConnectEnd: C, nodesDraggable: Ae, autoPanOnNodeFocus: Je, nodesConnectable: Qe, nodesFocusable: ot, edgesFocusable: mt, edgesReconnectable: gn, elementsSelectable: on, elevateNodesOnSelect: en, elevateEdgesOnSelect: Me, minZoom: kt, maxZoom: Zt, nodeExtent: yn, onNodesChange: we, onEdgesChange: je, snapToGrid: fe, snapGrid: ce, connectionMode: I, translateExtent: sn, connectOnClick: Yt, defaultEdgeOptions: Gt, fitView: Tt, fitViewOptions: Et, onNodesDelete: J, onEdgesDelete: Y, onDelete: ee, onNodeDragStart: A, onNodeDrag: $, onNodeDragStop: H, onSelectionDrag: B, onSelectionDragStart: R, onSelectionDragStop: F, onMove: m, onMoveStart: g, onMoveEnd: y, noPanClassName: Xe, nodeOrigin: tt, rfId: Go, autoPanOnConnect: Ne, autoPanOnNodeDrag: tn, autoPanSpeed: yt, onError: _l, connectionRadius: Er, isValidConnection: qs, selectNodesOnDrag: Ie, nodeDragThreshold: yd, connectionDragThreshold: wn, onBeforeDelete: O, debug: Yo, ariaLabelConfig: bd, zIndexMode: Sl }), h.jsx(YI, { onInit: f, onNodeClick: u, onEdgeClick: p, onNodeMouseEnter: M, onNodeMouseMove: E, onNodeMouseLeave: N, onNodeContextMenu: T, onNodeDoubleClick: P, nodeTypes: a, edgeTypes: l, connectionLineType: z, connectionLineStyle: ne, connectionLineComponent: G, connectionLineContainerStyle: q, selectionKeyCode: ae, selectionOnDrag: K, selectionMode: ie, deleteKeyCode: Q, multiSelectionKeyCode: ue, panActivationKeyCode: Z, zoomActivationKeyCode: le, onlyRenderVisibleElements: ye, defaultViewport: Wt, translateExtent: sn, minZoom: kt, maxZoom: Zt, preventScrolling: Jr, zoomOnScroll: Gs, zoomOnPinch: Ho, zoomOnDoubleClick: Bo, panOnScroll: Vo, panOnScrollSpeed: Xs, panOnScrollMode: Jt, panOnDrag: Uo, autoPanOnSelection: an, onPaneClick: Wo, onPaneMouseEnter: eo, onPaneMouseMove: Vn, onPaneMouseLeave: Bn, onPaneScroll: Ii, onPaneContextMenu: Ti, paneClickDistance: Di, nodeClickDistance: to, onSelectionContextMenu: U, onSelectionStart: L, onSelectionEnd: D, onReconnect: no, onReconnectStart: ar, onReconnectEnd: vn, onEdgeContextMenu: ro, onEdgeDoubleClick: lr, onEdgeMouseEnter: Ai, onEdgeMouseMove: oe, onEdgeMouseLeave: he, reconnectRadius: ve, defaultMarkerColor: Hn, noDragClassName: Fe, noWheelClassName: lt, noPanClassName: Xe, rfId: Go, disableKeyboardA11y: Te, nodeExtent: yn, viewport: vd, onViewportChange: xd, nodesDraggable: Ae }), h.jsx(k3, { onSelectionChange: W }), zi, h.jsx(y3, { proOptions: Ft, position: gt }), h.jsx(g3, { rfId: Go, disableKeyboardA11y: Te })] }) });
}
var ZI = Q2(QI);
const JI = (e) => {
  var t;
  return (t = e.domNode) == null ? void 0 : t.querySelector(".react-flow__edgelabel-renderer");
};
function eT({ children: e }) {
  const t = We(JI);
  return t ? Fs.createPortal(e, t) : null;
}
function tT() {
  const e = rt();
  return w.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((l) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${l}"]`);
      u && a.set(l, { id: l, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function nT(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => X2(s, a)), []);
  return [t, r, i];
}
function rT(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => q2(s, a)), []);
  return [t, r, i];
}
function oT({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return h.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: Ct(["react-flow__background-pattern", r, i]) });
}
function iT({ radius: e, className: t }) {
  return h.jsx("circle", { cx: e, cy: e, r: e, className: Ct(["react-flow__background-pattern", "dots", t]) });
}
var Br;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(Br || (Br = {}));
const sT = {
  [Br.Dots]: 1,
  [Br.Lines]: 1,
  [Br.Cross]: 6
}, aT = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function Sk({
  id: e,
  variant: t = Br.Dots,
  // only used for dots and cross
  gap: r = 20,
  // only used for lines and cross
  size: i,
  lineWidth: s = 1,
  offset: a = 0,
  color: l,
  bgColor: u,
  style: p,
  className: f,
  patternClassName: m
}) {
  const g = w.useRef(null), { transform: y, patternId: v } = We(aT, pt), k = i || sT[t], b = t === Br.Dots, _ = t === Br.Cross, C = Array.isArray(r) ? r : [r, r], M = [C[0] * y[2] || 1, C[1] * y[2] || 1], E = k * y[2], N = Array.isArray(a) ? a : [a, a], T = _ ? [E, E] : M, P = [
    N[0] * y[2] + T[0] / 2,
    N[1] * y[2] + T[1] / 2
  ], A = `${v}${e || ""}`;
  return h.jsxs("svg", { className: Ct(["react-flow__background", f]), style: {
    ...p,
    ...Yu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": l
  }, ref: g, "data-testid": "rf__background", children: [h.jsx("pattern", { id: A, x: y[0] % M[0], y: y[1] % M[1], width: M[0], height: M[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${P[0]},-${P[1]})`, children: b ? h.jsx(iT, { radius: E / 2, className: m }) : h.jsx(oT, { dimensions: T, lineWidth: s, variant: t, className: m }) }), h.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${A})` })] });
}
Sk.displayName = "Background";
const lT = w.memo(Sk);
function cT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: h.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function uT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: h.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function dT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: h.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function fT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: h.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function pT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: h.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function Ac({ children: e, className: t, ...r }) {
  return h.jsx("button", { type: "button", className: Ct(["react-flow__controls-button", t]), ...r, children: e });
}
const hT = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function Ck({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: l, onFitView: u, onInteractiveChange: p, className: f, children: m, position: g = "bottom-left", orientation: y = "vertical", "aria-label": v }) {
  const k = rt(), { isInteractive: b, minZoomReached: _, maxZoomReached: C, ariaLabelConfig: M } = We(hT, pt), { zoomIn: E, zoomOut: N, fitView: T } = Ao(), P = () => {
    E(), a == null || a();
  }, A = () => {
    N(), l == null || l();
  }, $ = () => {
    T(s), u == null || u();
  }, H = () => {
    k.setState({
      nodesDraggable: !b,
      nodesConnectable: !b,
      elementsSelectable: !b
    }), p == null || p(!b);
  }, J = y === "horizontal" ? "horizontal" : "vertical";
  return h.jsxs(Wu, { className: Ct(["react-flow__controls", J, f]), position: g, style: e, "data-testid": "rf__controls", "aria-label": v ?? M["controls.ariaLabel"], children: [t && h.jsxs(h.Fragment, { children: [h.jsx(Ac, { onClick: P, className: "react-flow__controls-zoomin", title: M["controls.zoomIn.ariaLabel"], "aria-label": M["controls.zoomIn.ariaLabel"], disabled: C, children: h.jsx(cT, {}) }), h.jsx(Ac, { onClick: A, className: "react-flow__controls-zoomout", title: M["controls.zoomOut.ariaLabel"], "aria-label": M["controls.zoomOut.ariaLabel"], disabled: _, children: h.jsx(uT, {}) })] }), r && h.jsx(Ac, { className: "react-flow__controls-fitview", onClick: $, title: M["controls.fitView.ariaLabel"], "aria-label": M["controls.fitView.ariaLabel"], children: h.jsx(dT, {}) }), i && h.jsx(Ac, { className: "react-flow__controls-interactive", onClick: H, title: M["controls.interactive.ariaLabel"], "aria-label": M["controls.interactive.ariaLabel"], children: b ? h.jsx(pT, {}) : h.jsx(fT, {}) }), m] });
}
Ck.displayName = "Controls";
const mT = w.memo(Ck);
function gT({ id: e, x: t, y: r, width: i, height: s, style: a, color: l, strokeColor: u, strokeWidth: p, className: f, borderRadius: m, shapeRendering: g, selected: y, onClick: v }) {
  const { background: k, backgroundColor: b } = a || {}, _ = l || k || b;
  return h.jsx("rect", { className: Ct(["react-flow__minimap-node", { selected: y }, f]), x: t, y: r, rx: m, ry: m, width: i, height: s, style: {
    fill: _,
    stroke: u,
    strokeWidth: p
  }, shapeRendering: g, onClick: v ? (C) => v(C, e) : void 0 });
}
const yT = w.memo(gT), vT = (e) => e.nodes.map((t) => t.id), _p = (e) => e instanceof Function ? e : () => e;
function xT({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = yT,
  onClick: l
}) {
  const u = We(vT, pt), p = _p(t), f = _p(e), m = _p(r), g = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return h.jsx(h.Fragment, { children: u.map((y) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    h.jsx(bT, { id: y, nodeColorFunc: p, nodeStrokeColorFunc: f, nodeClassNameFunc: m, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: l, shapeRendering: g }, y)
  )) });
}
function wT({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: l, NodeComponent: u, onClick: p }) {
  const { node: f, x: m, y: g, width: y, height: v } = We((k) => {
    const b = k.nodeLookup.get(e);
    if (!b)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const _ = b.internals.userNode, { x: C, y: M } = b.internals.positionAbsolute, { width: E, height: N } = sr(_);
    return {
      node: _,
      x: C,
      y: M,
      width: E,
      height: N
    };
  }, pt);
  return !f || f.hidden || !k2(f) ? null : h.jsx(u, { x: m, y: g, width: y, height: v, style: f.style, selected: !!f.selected, className: i(f), color: t(f), borderRadius: s, strokeColor: r(f), strokeWidth: a, shapeRendering: l, onClick: p, id: f.id });
}
const bT = w.memo(wT);
var kT = w.memo(xT);
const _T = 200, ST = 150, CT = (e) => !e.hidden, ET = (e) => {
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
    boundingRect: r ? x2(ll(e.nodeLookup, { filter: CT }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, Zv = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, MT = (e, t) => Zv(e.viewBB, t.viewBB) && Zv(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, NT = "react-flow__minimap-desc";
function Ek({
  style: e,
  className: t,
  nodeStrokeColor: r,
  nodeColor: i,
  nodeClassName: s = "",
  nodeBorderRadius: a = 5,
  nodeStrokeWidth: l,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: u,
  bgColor: p,
  maskColor: f,
  maskStrokeColor: m,
  maskStrokeWidth: g,
  position: y = "bottom-right",
  onClick: v,
  onNodeClick: k,
  pannable: b = !1,
  zoomable: _ = !1,
  ariaLabel: C,
  inversePan: M,
  zoomStep: E = 1,
  offsetScale: N = 5
}) {
  const T = rt(), P = w.useRef(null), { boundingRect: A, panZoom: $, viewBB: H, rfId: J, translateExtent: Y, flowWidth: ee, flowHeight: W, ariaLabelConfig: R } = We(ET, MT), B = (e == null ? void 0 : e.width) ?? _T, F = (e == null ? void 0 : e.height) ?? ST, U = A.width / B, L = A.height / F, D = Math.max(U, L), O = D * B, I = D * F, z = N * D, ne = A.x - (O - A.width) / 2 - z, G = A.y - (I - A.height) / 2 - z, q = O + z * 2, Q = I + z * 2, ae = `${NT}-${J}`, K = w.useRef(0), ie = w.useRef();
  K.current = D, w.useEffect(() => {
    const ce = T.getState().panZoom;
    if (P.current && ce)
      return ie.current = AR({
        domNode: P.current,
        panZoom: ce,
        getTransform: () => T.getState().transform,
        getViewScale: () => K.current
      }), () => {
        var ye;
        (ye = ie.current) == null || ye.destroy();
      };
  }, [$]), w.useEffect(() => {
    var ce;
    (ce = ie.current) == null || ce.update({
      translateExtent: Y,
      width: ee,
      height: W,
      inversePan: M,
      pannable: b,
      zoomStep: E,
      zoomable: _
    });
  }, [b, _, M, E, Y, ee, W]);
  const Z = v ? (ce) => {
    var Ae;
    const [ye, Ie] = ((Ae = ie.current) == null ? void 0 : Ae.pointer(ce)) || [0, 0];
    v(ce, { x: ye, y: Ie });
  } : void 0, ue = w.useCallback((ce, ye) => {
    const Ie = T.getState().nodeLookup.get(ye).internals.userNode;
    k == null || k(ce, Ie);
  }, [k]), le = k ? ue : void 0, fe = C ?? R["minimap.ariaLabel"];
  return h.jsx(Wu, { position: y, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof m == "string" ? m : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof g == "number" ? g * D : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof l == "number" ? l : void 0
  }, className: Ct(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: h.jsxs("svg", { width: B, height: F, viewBox: `${ne} ${G} ${q} ${Q}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": ae, ref: P, onClick: Z, children: [fe && h.jsx("title", { id: ae, children: fe }), h.jsx(kT, { onClick: le, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: l, nodeComponent: u }), h.jsx("path", { className: "react-flow__minimap-mask", d: `M${ne - z},${G - z}h${q + z * 2}v${Q + z * 2}h${-q - z * 2}z
        M${H.x},${H.y}h${H.width}v${H.height}h${-H.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
Ek.displayName = "MiniMap";
const PT = w.memo(Ek), jT = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, RT = {
  [bi.Line]: "right",
  [bi.Handle]: "bottom-right"
};
function IT({ nodeId: e, position: t, variant: r = bi.Handle, className: i, style: s = void 0, children: a, color: l, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: g = !1, resizeDirection: y, autoScale: v = !0, shouldResize: k, onResizeStart: b, onResize: _, onResizeEnd: C }) {
  const M = nk(), E = typeof e == "string" ? e : M, N = rt(), T = w.useRef(null), P = r === bi.Handle, A = We(w.useCallback(jT(P && v), [P, v]), pt), $ = w.useRef(null), H = t ?? RT[r];
  w.useEffect(() => {
    if (!(!T.current || !E))
      return $.current || ($.current = QR({
        domNode: T.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: Y, transform: ee, snapGrid: W, snapToGrid: R, nodeOrigin: B, domNode: F } = N.getState();
          return {
            nodeLookup: Y,
            transform: ee,
            snapGrid: W,
            snapToGrid: R,
            nodeOrigin: B,
            paneDomNode: F
          };
        },
        onChange: (Y, ee) => {
          const { triggerNodeChanges: W, nodeLookup: R, parentLookup: B, nodeOrigin: F } = N.getState(), U = [], L = { x: Y.x, y: Y.y }, D = R.get(E);
          if (D && D.expandParent && D.parentId) {
            const O = D.origin ?? F, I = Y.width ?? D.measured.width ?? 0, z = Y.height ?? D.measured.height ?? 0, ne = {
              id: D.id,
              parentId: D.parentId,
              rect: {
                width: I,
                height: z,
                ..._2({
                  x: Y.x ?? D.position.x,
                  y: Y.y ?? D.position.y
                }, { width: I, height: z }, D.parentId, R, O)
              }
            }, G = lm([ne], R, B, F);
            U.push(...G), L.x = Y.x ? Math.max(O[0] * I, Y.x) : void 0, L.y = Y.y ? Math.max(O[1] * z, Y.y) : void 0;
          }
          if (L.x !== void 0 && L.y !== void 0) {
            const O = {
              id: E,
              type: "position",
              position: { ...L }
            };
            U.push(O);
          }
          if (Y.width !== void 0 && Y.height !== void 0) {
            const I = {
              id: E,
              type: "dimensions",
              resizing: !0,
              setAttributes: y ? y === "horizontal" ? "width" : "height" : !0,
              dimensions: {
                width: Y.width,
                height: Y.height
              }
            };
            U.push(I);
          }
          for (const O of ee) {
            const I = {
              ...O,
              type: "position"
            };
            U.push(I);
          }
          W(U);
        },
        onEnd: ({ width: Y, height: ee }) => {
          const W = {
            id: E,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: Y,
              height: ee
            }
          };
          N.getState().triggerNodeChanges([W]);
        }
      })), $.current.update({
        controlPosition: H,
        boundaries: {
          minWidth: u,
          minHeight: p,
          maxWidth: f,
          maxHeight: m
        },
        keepAspectRatio: g,
        resizeDirection: y,
        onResizeStart: b,
        onResize: _,
        onResizeEnd: C,
        shouldResize: k
      }), () => {
        var Y;
        (Y = $.current) == null || Y.destroy();
      };
  }, [
    H,
    u,
    p,
    f,
    m,
    g,
    b,
    _,
    C,
    k
  ]);
  const J = H.split("-");
  return h.jsx("div", { className: Ct(["react-flow__resize-control", "nodrag", ...J, r, i]), ref: T, style: {
    ...s,
    scale: A,
    ...l && { [P ? "backgroundColor" : "borderColor"]: l }
  }, children: a });
}
const Jv = w.memo(IT);
function TT({ nodeId: e, isVisible: t = !0, handleClassName: r, handleStyle: i, lineClassName: s, lineStyle: a, color: l, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: g = !1, autoScale: y = !0, shouldResize: v, onResizeStart: k, onResize: b, onResizeEnd: _ }) {
  return t ? h.jsxs(h.Fragment, { children: [YR.map((C) => h.jsx(Jv, { className: s, style: a, nodeId: e, position: C, variant: bi.Line, color: l, minWidth: u, minHeight: p, maxWidth: f, maxHeight: m, onResizeStart: k, keepAspectRatio: g, autoScale: y, shouldResize: v, onResize: b, onResizeEnd: _ }, C)), WR.map((C) => h.jsx(Jv, { className: r, style: i, nodeId: e, position: C, color: l, minWidth: u, minHeight: p, maxWidth: f, maxHeight: m, onResizeStart: k, keepAspectRatio: g, autoScale: y, shouldResize: v, onResize: b, onResizeEnd: _ }, C))] }) : null;
}
function Mk(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Mk(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function Nk() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Mk(e)) && (i && (i += " "), i += t);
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
}), Pk = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), _u = "-", ex = [], AT = "arbitrary..", OT = (e) => {
  const t = LT(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (l) => {
      if (l.startsWith("[") && l.endsWith("]"))
        return $T(l);
      const u = l.split(_u), p = u[0] === "" && u.length > 1 ? 1 : 0;
      return jk(u, p, t);
    },
    getConflictingClassGroupIds: (l, u) => {
      if (u) {
        const p = i[l], f = r[l];
        return p ? f ? DT(f, p) : p : f || ex;
      }
      return r[l] || ex;
    }
  };
}, jk = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const f = jk(e, t + 1, a);
    if (f) return f;
  }
  const l = r.validators;
  if (l === null)
    return;
  const u = t === 0 ? e.join(_u) : e.slice(t).join(_u), p = l.length;
  for (let f = 0; f < p; f++) {
    const m = l[f];
    if (m.validator(u))
      return m.classGroupId;
  }
}, $T = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? AT + i : void 0;
})(), LT = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return FT(r, t);
}, FT = (e, t) => {
  const r = Pk();
  for (const i in e) {
    const s = e[i];
    um(s, r, i, t);
  }
  return r;
}, um = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const l = e[a];
    HT(l, t, r, i);
  }
}, HT = (e, t, r, i) => {
  if (typeof e == "string") {
    VT(e, t, r);
    return;
  }
  if (typeof e == "function") {
    BT(e, t, r, i);
    return;
  }
  UT(e, t, r, i);
}, VT = (e, t, r) => {
  const i = e === "" ? t : Rk(t, e);
  i.classGroupId = r;
}, BT = (e, t, r, i) => {
  if (WT(e)) {
    um(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(zT(r, e));
}, UT = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let l = 0; l < a; l++) {
    const [u, p] = s[l];
    um(p, Rk(t, u), r, i);
  }
}, Rk = (e, t) => {
  let r = e;
  const i = t.split(_u), s = i.length;
  for (let a = 0; a < s; a++) {
    const l = i[a];
    let u = r.nextPart.get(l);
    u || (u = Pk(), r.nextPart.set(l, u)), r = u;
  }
  return r;
}, WT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, YT = (e) => {
  if (e < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let t = 0, r = /* @__PURE__ */ Object.create(null), i = /* @__PURE__ */ Object.create(null);
  const s = (a, l) => {
    r[a] = l, t++, t > e && (t = 0, i = r, r = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(a) {
      let l = r[a];
      if (l !== void 0)
        return l;
      if ((l = i[a]) !== void 0)
        return s(a, l), l;
    },
    set(a, l) {
      a in r ? r[a] = l : s(a, l);
    }
  };
}, $a = "!", tx = ":", GT = [], nx = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), XT = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let i = (s) => {
    const a = [];
    let l = 0, u = 0, p = 0, f;
    const m = s.length;
    for (let _ = 0; _ < m; _++) {
      const C = s[_];
      if (l === 0 && u === 0) {
        if (C === tx) {
          a.push(s.slice(p, _)), p = _ + 1;
          continue;
        }
        if (C === "/") {
          f = _;
          continue;
        }
      }
      if (C === "[") l++;
      else if (C === "]") l--;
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
    const g = a.length === 0 ? s : s.slice(p);
    let y = g, v = !1;
    g.endsWith($a) ? (y = g.slice(0, -1), v = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      g.startsWith($a) && (y = g.slice(1), v = !0)
    );
    const k = v && g.startsWith($a) ? $a.length : 0, b = f && f > p ? f - p - k : void 0;
    return nx(a, v, y, b);
  };
  if (t) {
    const s = t + tx, a = i;
    i = (l) => l.startsWith(s) ? a(l.slice(s.length)) : nx(GT, !1, l, void 0, !0);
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
      const l = r[a], u = l[0] === "[", p = t.has(l);
      u || p ? (s.length > 0 && (s.sort(), i.push(...s), s = []), i.push(l)) : s.push(l);
    }
    return s.length > 0 && (s.sort(), i.push(...s)), i;
  };
}, KT = (e) => ({
  cache: YT(e.cacheSize),
  parseClassName: XT(e),
  sortModifiers: qT(e),
  postfixLookupClassGroupIds: QT(e),
  ...OT(e)
}), QT = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, ZT = /\s+/, JT = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: l
  } = t, u = [], p = e.trim().split(ZT);
  let f = "";
  for (let m = p.length - 1; m >= 0; m -= 1) {
    const g = p[m], {
      isExternal: y,
      modifiers: v,
      hasImportantModifier: k,
      baseClassName: b,
      maybePostfixModifierPosition: _
    } = r(g);
    if (y) {
      f = g + (f.length > 0 ? " " + f : f);
      continue;
    }
    let C = !!_, M;
    if (C) {
      const A = b.substring(0, _);
      M = i(A);
      const $ = M && l[M] ? i(b) : void 0;
      $ && $ !== M && (M = $, C = !1);
    } else
      M = i(b);
    if (!M) {
      if (!C) {
        f = g + (f.length > 0 ? " " + f : f);
        continue;
      }
      if (M = i(b), !M) {
        f = g + (f.length > 0 ? " " + f : f);
        continue;
      }
      C = !1;
    }
    const E = v.length === 0 ? "" : v.length === 1 ? v[0] : a(v).join(":"), N = k ? E + $a : E, T = N + M;
    if (u.indexOf(T) > -1)
      continue;
    u.push(T);
    const P = s(M, C);
    for (let A = 0; A < P.length; ++A) {
      const $ = P[A];
      u.push(N + $);
    }
    f = g + (f.length > 0 ? " " + f : f);
  }
  return f;
}, eD = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = Ik(r)) && (s && (s += " "), s += i);
  return s;
}, Ik = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = Ik(e[i])) && (r && (r += " "), r += t);
  return r;
}, tD = (e, ...t) => {
  let r, i, s, a;
  const l = (p) => {
    const f = t.reduce((m, g) => g(m), e());
    return r = KT(f), i = r.cache.get, s = r.cache.set, a = u, u(p);
  }, u = (p) => {
    const f = i(p);
    if (f)
      return f;
    const m = JT(p, r);
    return s(p, m), m;
  };
  return a = l, (...p) => a(eD(...p));
}, nD = [], Pt = (e) => {
  const t = (r) => r[e] || nD;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, Tk = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Dk = /^\((?:(\w[\w-]*):)?(.+)\)$/i, rD = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, oD = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, iD = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, zk = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, sD = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, aD = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, lD = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Eo = (e) => rD.test(e), Be = (e) => !!e && !Number.isNaN(Number(e)), pr = (e) => !!e && Number.isInteger(Number(e)), Sp = (e) => e.endsWith("%") && Be(e.slice(0, -1)), Or = (e) => oD.test(e), Ak = () => !0, cD = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  iD.test(e) && !zk.test(e)
), uD = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  sD.test(e) && !zk.test(e)
), dm = () => !1, dD = (e) => aD.test(e), fD = (e) => lD.test(e), pD = (e) => !_e(e) && !Ce(e), hD = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), mD = (e) => Kr(e, Lk, dm), _e = (e) => Tk.test(e), ai = (e) => Kr(e, Fk, cD), gD = (e) => Kr(e, Hk, uD), yD = (e) => Kr(e, MD, Be), vD = (e) => Kr(e, Bk, Ak), xD = (e) => Kr(e, Vk, dm), wD = (e) => Kr(e, Ok, dm), bD = (e) => Kr(e, $k, fD), Oc = (e) => Kr(e, Uk, dD), Ce = (e) => Dk.test(e), ds = (e) => Oo(e, Fk), kD = (e) => Oo(e, Hk, !0), _D = (e) => Oo(e, Vk), rx = (e) => Oo(e, Ok), SD = (e) => Oo(e, Lk), CD = (e) => Oo(e, $k), $c = (e) => Oo(e, Uk, !0), ED = (e) => Oo(e, Bk, !0), Kr = (e, t, r) => {
  const i = Tk.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, Oo = (e, t, r = !1) => {
  const i = Dk.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, Ok = (e) => e === "position" || e === "percentage", $k = (e) => e === "image" || e === "url", Lk = (e) => e === "length" || e === "size" || e === "bg-size", Fk = (e) => e === "length", Hk = (e) => e !== "color", MD = (e) => e === "number", Vk = (e) => e === "family-name", Bk = (e) => e === "number" || e === "weight", Uk = (e) => e === "shadow", ND = () => {
  const e = Pt("color"), t = Pt("font"), r = Pt("text"), i = Pt("font-weight"), s = Pt("tracking"), a = Pt("leading"), l = Pt("breakpoint"), u = Pt("container"), p = Pt("spacing"), f = Pt("radius"), m = Pt("shadow"), g = Pt("inset-shadow"), y = Pt("text-shadow"), v = Pt("drop-shadow"), k = Pt("blur"), b = Pt("perspective"), _ = Pt("aspect"), C = Pt("ease"), M = Pt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], N = () => [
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
  ], T = () => [...N(), Ce, _e], P = () => ["auto", "hidden", "clip", "visible", "scroll"], A = () => ["auto", "contain", "none"], $ = () => [Ce, _e, p], H = () => [Eo, "full", "auto", ...$()], J = () => [pr, "none", "subgrid", Ce, _e], Y = () => ["auto", {
    span: ["full", pr, Ce, _e]
  }, pr, Ce, _e], ee = () => [pr, "auto", Ce, _e], W = () => ["auto", "min", "max", "fr", Ce, _e], R = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], B = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], F = () => ["auto", ...$()], U = () => [Eo, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...$()], L = () => [u, Eo, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...$()], D = () => [Eo, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...$()], O = () => [e, Ce, _e], I = () => [...N(), rx, wD, {
    position: [Ce, _e]
  }], z = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], ne = () => ["auto", "cover", "contain", SD, mD, {
    size: [Ce, _e]
  }], G = () => [Sp, ds, ai], q = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    f,
    Ce,
    _e
  ], Q = () => ["", Be, ds, ai], ae = () => ["solid", "dashed", "dotted", "double"], K = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], ie = () => [Be, Sp, kD, gD], Z = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    k,
    Ce,
    _e
  ], ue = () => ["none", Be, Ce, _e], le = () => ["none", Be, Ce, _e], fe = () => [Be, Ce, _e], ce = () => [Eo, "full", ...$()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [Or],
      breakpoint: [Or],
      color: [Ak],
      container: [Or],
      "drop-shadow": [Or],
      ease: ["in", "out", "in-out"],
      font: [pD],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [Or],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [Or],
      shadow: [Or],
      spacing: ["px", Be],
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
        aspect: ["auto", "square", Eo, _e, Ce, _]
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
      "container-named": [hD],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [Be, "auto", _e, Ce, u]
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
        object: T()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: P()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": P()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": P()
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
        basis: [Eo, "full", "auto", u, ...$()]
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
        flex: [Be, Eo, "auto", "initial", "none", Ce, _e]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", Be, Ce, _e]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", Be, Ce, _e]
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
        "grid-cols": J()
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
        "grid-rows": J()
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
        "auto-cols": W()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": W()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: $()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": $()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": $()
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
        "justify-items": [...B(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...B()]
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
        items: [...B(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...B(), {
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
        "place-items": [...B(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...B()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: $()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: $()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: $()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: $()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: $()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: $()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: $()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: $()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: $()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: $()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: $()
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
        "space-x": $()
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
        "space-y": $()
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
        size: U()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...L()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...L()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...L()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...D()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...D()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...D()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [u, "screen", ...U()]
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
          ...U()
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
            screen: [l]
          },
          ...U()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...U()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...U()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...U()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", r, ds, ai]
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
        font: [i, ED, vD]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", Sp, _e]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [_D, xD, t]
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
        "line-clamp": [Be, "none", Ce, _e]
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
          ...$()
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
        decoration: [...ae(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [Be, "from-font", "auto", ds, rx, ai]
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
        "underline-offset": [Be, "auto", Ce, _e]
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
        indent: $()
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
        bg: I()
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
        bg: ne()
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
        }, CD, bD]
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
        from: G()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: G()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: G()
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
        rounded: q()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": q()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": q()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": q()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": q()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": q()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": q()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": q()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": q()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": q()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": q()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": q()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": q()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": q()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": q()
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
        border: [...ae(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...ae(), "hidden", "none"]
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
        outline: [...ae(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [Be, Ce, _e]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", Be, ds, ai]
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
          m,
          $c,
          Oc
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
        "inset-shadow": ["none", g, $c, Oc]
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
        ring: O()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [Be, ai]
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
        "inset-ring": Q()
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
        "text-shadow": ["none", y, $c, Oc]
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
        opacity: [Be, Ce, _e]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...K(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": K()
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
        "mask-linear": [Be]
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
        "mask-radial-at": N()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [Be]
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
        mask: I()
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
        mask: ne()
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
        blur: Z()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [Be, Ce, _e]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [Be, Ce, _e]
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
          $c,
          Oc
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
        grayscale: ["", Be, Ce, _e]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [Be, Ce, _e]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", Be, Ce, _e]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [Be, Ce, _e]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", Be, Ce, _e]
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
        "backdrop-blur": Z()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [Be, Ce, _e]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [Be, Ce, _e]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", Be, Ce, _e]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [Be, Ce, _e]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", Be, Ce, _e]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [Be, Ce, _e]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [Be, Ce, _e]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", Be, Ce, _e]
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
        "border-spacing": $()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": $()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": $()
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
        duration: [Be, "initial", Ce, _e]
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
        delay: [Be, Ce, _e]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", M, Ce, _e]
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
        perspective: [b, Ce, _e]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": T()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: ue()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": ue()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": ue()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": ue()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: le()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": le()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": le()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": le()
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
        origin: T()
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
        translate: ce()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": ce()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": ce()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": ce()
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
        "scroll-m": $()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": $()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": $()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": $()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": $()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": $()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": $()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": $()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": $()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": $()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": $()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": $()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": $()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": $()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": $()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": $()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": $()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": $()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": $()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": $()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": $()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": $()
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
        stroke: [Be, ds, ai, yD]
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
}, PD = /* @__PURE__ */ tD(ND), Ve = (...e) => PD(Nk(e)), ut = () => Math.random().toString(36).slice(2, 10);
let fm = null;
const ah = /* @__PURE__ */ new Set();
function jD(e) {
  fm = e, ah.forEach((t) => t());
}
const RD = (e) => (ah.add(e), () => void ah.delete(e));
function $n(e) {
  return w.useSyncExternalStore(RD, () => e(fm));
}
const Cn = (e) => fm.callWS(e), Qn = (e) => (e == null ? void 0 : e.message) ?? String(e), zs = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: Iu },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: Ah },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: cu },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: uu },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: Sw },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: Up },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: Va }
}, Wk = {
  label: "Automatisation",
  description: "Réagit à un changement, une heure ou une condition, puis agit.",
  icon: WM
}, pm = (e) => e === "automation" ? Wk : zs[e], Yk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, hm = {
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
function hn(e) {
  return e == null ? "indisponible" : typeof e == "boolean" ? e ? "vrai" : "faux" : typeof e == "number" ? String(Math.round(e * 1e4) / 1e4) : Array.isArray(e) ? `[${e.map(hn).join(", ")}]` : String(e);
}
const Gk = { µs: 1e-6, ms: 1e-3, s: 1, min: 60, h: 3600, d: 86400, j: 86400, w: 604800 }, mm = (e) => !!e && Object.prototype.hasOwnProperty.call(Gk, e);
function Xk(e, t) {
  const r = Math.abs(e) * Gk[t], i = e < 0 && r > 0 ? "−" : "", s = (f) => String(Math.round(f * 10) / 10).replace(".", ",");
  if (r === 0) return `0 ${t === "j" ? "j" : t}`;
  if (r < 1) return `${i}${s(r * 1e3)} ms`;
  if (Math.round(r * 10) < 600) return `${i}${s(r)} s`;
  const a = Math.round(r), l = [
    [Math.floor(a / 86400), "j"],
    [Math.floor(a / 3600) % 24, "h"],
    [Math.floor(a / 60) % 60, "min"],
    [a % 60, "s"]
  ], u = l.findIndex(([f]) => f > 0);
  let p = l.slice(u, u === 0 ? 3 : 4);
  for (; p.length > 1 && p[p.length - 1][0] === 0; ) p = p.slice(0, -1);
  return i + p.map(([f, m], g) => `${g ? String(f).padStart(2, "0") : f} ${m}`).join(" ");
}
function qk(e, t) {
  const r = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : NaN;
  if (!Number.isFinite(r)) return hn(e);
  if (mm(t)) return Xk(r, t);
  const i = hn(r);
  return t ? `${i} ${t}` : i;
}
function As(e, t) {
  const r = Number(e);
  return !e.trim() || !Number.isFinite(r) ? e : qk(Math.round(r * 100) / 100, t);
}
function ID(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
function gm(e, t = Date.now() / 1e3) {
  const r = Math.max(0, t - e);
  return r < 60 ? "à l'instant" : r < 3600 ? `il y a ${Math.floor(r / 60)} min` : r < 86400 ? `il y a ${Math.floor(r / 3600)} h` : new Date(e * 1e3).toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
const ox = (e) => new Date(e * 1e3).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
var TD = Object.defineProperty, Hs = (e, t) => TD(e, "name", { value: t, configurable: !0 }), Kk = !!(typeof window < "u" && window.document && window.document.createElement);
function De(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Hs(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
Hs(De, "composeEventHandlers");
function DD(e) {
  var t;
  if (!Kk)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
Hs(DD, "getOwnerWindow");
function lh(e) {
  if (!Kk)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
Hs(lh, "getOwnerDocument");
function Qk(e, t = !1) {
  const { activeElement: r } = lh(e);
  if (!(r != null && r.nodeName))
    return null;
  if (Zk(r) && r.contentDocument)
    return Qk(r.contentDocument.body, t);
  if (t) {
    const i = r.getAttribute("aria-activedescendant");
    if (i) {
      const s = lh(r).getElementById(i);
      if (s)
        return s;
    }
  }
  return r;
}
Hs(Qk, "getActiveElement");
function Zk(e) {
  return e.tagName === "IFRAME";
}
Hs(Zk, "isFrame");
var zD = Object.defineProperty, ym = (e, t) => zD(e, "name", { value: t, configurable: !0 });
function ch(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
ym(ch, "setRef");
function ki(...e) {
  return (t) => {
    let r = !1;
    const i = e.map((s) => {
      const a = ch(s, t);
      return !r && typeof a == "function" && (r = !0), a;
    });
    if (r)
      return () => {
        for (let s = 0; s < i.length; s++) {
          const a = i[s];
          typeof a == "function" ? a() : ch(e[s], null);
        }
      };
  };
}
ym(ki, "composeRefs");
function Ye(...e) {
  return w.useCallback(ki(...e), e);
}
ym(Ye, "useComposedRefs");
var AD = Object.defineProperty, On = (e, t) => AD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function OD(e, t) {
  const r = w.createContext(t);
  r.displayName = e + "Context";
  const i = /* @__PURE__ */ On((a) => {
    const { children: l, ...u } = a, p = w.useMemo(() => u, Object.values(u));
    return /* @__PURE__ */ h.jsx(r.Provider, { value: p, children: l });
  }, "Provider");
  i.displayName = e + "Provider";
  function s(a, l = {}) {
    const { optional: u = !1 } = l, p = w.useContext(r);
    if (p) return p;
    if (t !== void 0) return t;
    if (!u)
      throw new Error(`\`${a}\` must be used within \`${e}\``);
  }
  return On(s, "useContext"), [i, s];
}
On(OD, "createContext");
// @__NO_SIDE_EFFECTS__
function Fn(e, t = []) {
  let r = [];
  function i(a, l) {
    const u = w.createContext(l);
    u.displayName = a + "Context";
    const p = r.length;
    r = [...r, l];
    const f = /* @__PURE__ */ On((g) => {
      var C;
      const { scope: y, children: v, ...k } = g, b = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, _ = w.useMemo(() => k, Object.values(k));
      return /* @__PURE__ */ h.jsx(b.Provider, { value: _, children: v });
    }, "Provider");
    f.displayName = a + "Provider";
    function m(g, y, v = {}) {
      var C;
      const { optional: k = !1 } = v, b = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, _ = w.useContext(b);
      if (_) return _;
      if (l !== void 0) return l;
      if (!k)
        throw new Error(`\`${g}\` must be used within \`${a}\``);
    }
    return On(m, "useContext"), [f, m];
  }
  On(i, "createContext");
  const s = /* @__PURE__ */ On(() => {
    const a = r.map((l) => w.createContext(l));
    return /* @__PURE__ */ On(function(u) {
      const p = (u == null ? void 0 : u[e]) || a;
      return w.useMemo(
        () => ({ [`__scope${e}`]: { ...u, [e]: p } }),
        [u, p]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = e, [i, Jk(s, ...t)];
}
On(Fn, "createContextScope");
function Jk(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const r = /* @__PURE__ */ On(() => {
    const i = e.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ On(function(a) {
      const l = i.reduce((u, { useScope: p, scopeName: f }) => {
        const g = p(a)[`__scope${f}`];
        return { ...u, ...g };
      }, {});
      return w.useMemo(() => ({ [`__scope${t.scopeName}`]: l }), [l]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = t.scopeName, r;
}
On(Jk, "composeContextScopes");
var bt = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {
}, $D = Object.defineProperty, LD = (e, t) => $D(e, "name", { value: t, configurable: !0 }), FD = Mi[" useId ".trim().toString()] || (() => {
}), HD = 0;
function It(e) {
  const [t, r] = w.useState(FD());
  return bt(() => {
    e || r((i) => i ?? String(HD++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
LD(It, "useId");
var VD = Object.defineProperty, BD = (e, t) => VD(e, "name", { value: t, configurable: !0 }), ix = Mi[" useEffectEvent ".trim().toString()], sx = Mi[" useInsertionEffect ".trim().toString()];
function e_(e) {
  if (typeof ix == "function")
    return ix(e);
  const t = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof sx == "function" ? sx(() => {
    t.current = e;
  }) : bt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
BD(e_, "useEffectEvent");
var UD = Object.defineProperty, fl = (e, t) => UD(e, "name", { value: t, configurable: !0 }), WD = Mi[" useInsertionEffect ".trim().toString()] || bt;
function Gr({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ fl(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, l] = t_({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, p = u ? e : s, f = w.useCallback(
    (m) => {
      var g;
      if (u) {
        const y = n_(m) ? m(e) : m;
        y !== e && ((g = l.current) == null || g.call(l, y));
      } else
        a(m);
    },
    [u, e, a, l]
  );
  return [p, f];
}
fl(Gr, "useControllableState");
function t_({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = w.useState(e), s = w.useRef(r), a = w.useRef(t);
  return WD(() => {
    a.current = t;
  }, [t]), w.useEffect(() => {
    var l;
    s.current !== r && ((l = a.current) == null || l.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
fl(t_, "useUncontrolledState");
function n_(e) {
  return typeof e == "function";
}
fl(n_, "isFunction");
var ax = Symbol("RADIX:SYNC_STATE");
function YD(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: l, caller: u } = t, p = s !== void 0, f = e_(l), m = [{ ...r, state: a }];
  i && m.push(i);
  const [g, y] = w.useReducer(
    (_, C) => {
      if (C.type === ax)
        return { ..._, state: C.state };
      const M = e(_, C);
      return p && !Object.is(M.state, _.state) && f(M.state), M;
    },
    ...m
  ), v = g.state, k = w.useRef(v);
  w.useEffect(() => {
    k.current !== v && (k.current = v, p || f(v));
  }, [v, k, p]);
  const b = w.useMemo(() => s !== void 0 ? { ...g, state: s } : g, [g, s]);
  return w.useEffect(() => {
    p && !Object.is(s, g.state) && y({ type: ax, state: s });
  }, [s, g.state, p]), [b, y];
}
fl(YD, "useControllableStateReducer");
var GD = Object.defineProperty, Pn = (e, t) => GD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function or(e) {
  const t = w.forwardRef((r, i) => {
    let { children: s, ...a } = r, l = null, u = !1;
    const p = [];
    s = c_(s), w.Children.forEach(s, (y) => {
      var v;
      if (a_(y)) {
        u = !0;
        const k = y;
        let b = "child" in k.props ? k.props.child : k.props.children;
        for (; vm(b) && typeof Su == "function"; )
          b = Su(b._payload);
        l = qD(k, b), p.push((v = l == null ? void 0 : l.props) == null ? void 0 : v.children);
      } else
        p.push(y);
    }), l ? l = w.cloneElement(l, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && w.Children.count(s) === 1 && w.isValidElement(s) && (l = s)
    );
    const f = l ? s_(l) : void 0, m = Ye(i, f);
    if (!l) {
      if (s || s === 0)
        throw new Error(
          u ? ZD(e) : QD(e)
        );
      return s;
    }
    const g = i_(a, l.props ?? {});
    return l.type !== w.Fragment && (g.ref = i ? m : f), w.cloneElement(l, g);
  });
  return t.displayName = `${e}.Slot`, t;
}
Pn(or, "createSlot");
var XD = /* @__PURE__ */ or("Slot"), r_ = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function o_(e) {
  const t = /* @__PURE__ */ Pn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = r_, t;
}
Pn(o_, "createSlottable");
var qD = /* @__PURE__ */ Pn((e, t) => "child" in e.props ? w.isValidElement(t) ? w.cloneElement(t, void 0, e.props.children(t.props.children)) : null : w.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function i_(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const p = a(...u);
      return s(...u), p;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = u_(a, s));
  }
  return { ...e, ...r };
}
Pn(i_, "mergeProps");
function s_(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Pn(s_, "getElementRef");
function a_(e) {
  return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === r_;
}
Pn(a_, "isSlottable");
var KD = Symbol.for("react.lazy");
function vm(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === KD && "_payload" in e && l_(e._payload);
}
Pn(vm, "isLazyComponent");
function l_(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
Pn(l_, "isPromiseLike");
function c_(e) {
  let t = e;
  for (; vm(t) && typeof Su == "function"; )
    t = Su(t._payload);
  return t;
}
Pn(c_, "useUnwrappedLazy");
function u_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Pn(u_, "concatAriaDescribedby");
var QD = /* @__PURE__ */ Pn((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), ZD = /* @__PURE__ */ Pn((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Su = Mi[" use ".trim().toString()], JD = Object.defineProperty, ez = (e, t) => JD(e, "name", { value: t, configurable: !0 }), tz = [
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
], Ge = tz.reduce((e, t) => {
  const r = /* @__PURE__ */ or(`Primitive.${t}`), i = w.forwardRef((s, a) => {
    const { asChild: l, ...u } = s, p = l ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(p, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function xm(e, t) {
  e && Fs.flushSync(() => e.dispatchEvent(t));
}
ez(xm, "dispatchDiscreteCustomEvent");
var nz = Object.defineProperty, rz = (e, t) => nz(e, "name", { value: t, configurable: !0 }), lx = Mi[" useInsertionEffect ".trim().toString()];
function Ln(e) {
  const t = w.useRef(e);
  return typeof lx == "function" ? lx(() => {
    t.current = e;
  }) : bt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
rz(Ln, "useCallbackRef");
var oz = Object.defineProperty, Ot = (e, t) => oz(e, "name", { value: t, configurable: !0 }), uh = "dismissableLayer.update", iz = "dismissableLayer.pointerDownOutside", sz = "dismissableLayer.focusOutside", cx, d_ = w.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), pl = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ot(function(t, r) {
    const {
      disableOutsidePointerEvents: i = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: l,
      onFocusOutside: u,
      onInteractOutside: p,
      onDismiss: f,
      ...m
    } = t, g = w.useContext(d_), [y, v] = w.useState(null), k = (y == null ? void 0 : y.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, b] = w.useState({}), _ = Ye(r, v), C = Array.from(g.layers), [M] = [
      ...g.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = M ? C.indexOf(M) : -1, N = y ? C.indexOf(y) : -1, T = g.layersWithOutsidePointerEventsDisabled.size > 0, P = N >= E, A = w.useRef(!1), $ = p_(
      (ee) => {
        l == null || l(ee), p == null || p(ee), ee.defaultPrevented || f == null || f();
      },
      {
        ownerDocument: k,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: A,
        dismissableSurfaces: g.dismissableSurfaces,
        shouldHandlePointerDownOutside: w.useCallback(
          (ee) => {
            if (!(ee instanceof Node))
              return !1;
            const W = [...g.branches].some(
              (R) => R.contains(ee)
            );
            return P && !W;
          },
          [g.branches, P]
        )
      }
    ), H = h_((ee) => {
      if (s && A.current)
        return;
      const W = ee.target;
      [...g.branches].some((B) => B.contains(W)) || (u == null || u(ee), p == null || p(ee), ee.defaultPrevented || f == null || f());
    }, k), J = y ? N === C.length - 1 : !1, Y = Ln((ee) => {
      ee.key === "Escape" && (a == null || a(ee), !ee.defaultPrevented && f && (ee.preventDefault(), f()));
    });
    return w.useEffect(() => {
      if (J)
        return k.addEventListener("keydown", Y, { capture: !0 }), () => k.removeEventListener("keydown", Y, { capture: !0 });
    }, [k, J, Y]), w.useEffect(() => {
      if (y)
        return i && (g.layersWithOutsidePointerEventsDisabled.size === 0 && (cx = k.body.style.pointerEvents, k.body.style.pointerEvents = "none"), g.layersWithOutsidePointerEventsDisabled.add(y)), g.layers.add(y), dh(), () => {
          i && (g.layersWithOutsidePointerEventsDisabled.delete(y), g.layersWithOutsidePointerEventsDisabled.size === 0 && (k.body.style.pointerEvents = cx));
        };
    }, [y, k, i, g]), w.useEffect(() => () => {
      y && (g.layers.delete(y), g.layersWithOutsidePointerEventsDisabled.delete(y), dh());
    }, [y, g]), w.useEffect(() => {
      const ee = /* @__PURE__ */ Ot(() => b({}), "handleUpdate");
      return document.addEventListener(uh, ee), () => document.removeEventListener(uh, ee);
    }, []), /* @__PURE__ */ h.jsx(
      Ge.div,
      {
        ...m,
        ref: _,
        style: {
          pointerEvents: T ? P ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: De(t.onFocusCapture, H.onFocusCapture),
        onBlurCapture: De(t.onBlurCapture, H.onBlurCapture),
        onPointerDownCapture: De(
          t.onPointerDownCapture,
          $.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function f_() {
  const e = w.useContext(d_), [t, r] = w.useState(null);
  return w.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Ot(f_, "useDismissableLayerSurface");
var az = /* @__PURE__ */ Ot(() => !0, "IS_TRUE");
function p_(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: l = az
  } = t, u = Ln(e), p = w.useRef(!1), f = w.useRef(!1), m = w.useRef(/* @__PURE__ */ new Map()), g = w.useRef(() => {
  });
  return w.useEffect(() => {
    function y() {
      f.current = !1, s.current = !1, m.current.clear();
    }
    Ot(y, "resetOutsideInteraction");
    function v() {
      return Array.from(m.current.values()).some(Boolean);
    }
    Ot(v, "isOutsideInteractionIntercepted");
    function k(E) {
      if (!f.current)
        return;
      const N = E.target;
      N instanceof Node && [...a].some((P) => P.contains(N)) || m.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        f.current && g.current();
      }, 0);
    }
    Ot(k, "handleInteractionCapture");
    function b(E) {
      f.current && m.current.set(E.type, !1);
    }
    Ot(b, "handleInteractionBubble");
    const _ = /* @__PURE__ */ Ot((E) => {
      if (E.target && !p.current) {
        let N = function() {
          r.removeEventListener("click", g.current);
          const P = v();
          y(), P || wm(
            iz,
            u,
            T,
            { discrete: !0 }
          );
        };
        if (Ot(N, "handleAndDispatchPointerDownOutsideEvent"), !l(E.target)) {
          r.removeEventListener("click", g.current), y(), p.current = !1;
          return;
        }
        const T = { originalEvent: E };
        f.current = !0, s.current = i && E.button === 0, m.current.clear(), !i || E.button !== 0 ? N() : (r.removeEventListener("click", g.current), g.current = N, r.addEventListener("click", g.current, { once: !0 }));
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
      r.addEventListener(E, k, !0), r.addEventListener(E, b);
    const M = window.setTimeout(() => {
      r.addEventListener("pointerdown", _);
    }, 0);
    return () => {
      window.clearTimeout(M), r.removeEventListener("pointerdown", _), r.removeEventListener("click", g.current);
      for (const E of C)
        r.removeEventListener(E, k, !0), r.removeEventListener(E, b);
    };
  }, [
    r,
    u,
    i,
    s,
    a,
    l
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ Ot(() => p.current = !0, "onPointerDownCapture")
  };
}
Ot(p_, "usePointerDownOutside");
function h_(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Ln(e), i = w.useRef(!1);
  return w.useEffect(() => {
    const s = /* @__PURE__ */ Ot((a) => {
      a.target && !i.current && wm(sz, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Ot(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Ot(() => i.current = !1, "onBlurCapture")
  };
}
Ot(h_, "useFocusOutside");
function dh() {
  const e = new CustomEvent(uh);
  document.dispatchEvent(e);
}
Ot(dh, "dispatchUpdate");
function wm(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? xm(s, a) : s.dispatchEvent(a);
}
Ot(wm, "handleAndDispatchCustomEvent");
var lz = Object.defineProperty, St = (e, t) => lz(e, "name", { value: t, configurable: !0 }), Cp = "focusScope.autoFocusOnMount", Ep = "focusScope.autoFocusOnUnmount", ux = { bubbles: !1, cancelable: !0 }, Gu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ St(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: l,
      onUnmountAutoFocus: u,
      ...p
    } = t, [f, m] = w.useState(null), g = Ln(l), y = Ln(u), v = w.useRef(null), k = Ye(r, m), b = w.useRef(a);
    w.useEffect(() => {
      b.current = a;
    });
    const _ = w.useCallback(
      (E) => {
        var N;
        return E ? f != null && f.contains(E) ? !0 : !!((N = b.current) != null && N.some((T) => T.contains(E))) : !1;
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
          const $ = A.target;
          _($) ? v.current = $ : $r(v.current, { select: !0 });
        }, N = function(A) {
          if (C.paused || !f) return;
          const $ = A.relatedTarget;
          $ !== null && (_($) || $r(v.current, { select: !0 }));
        }, T = function(A) {
          if (document.activeElement === document.body)
            for (const H of A)
              H.removedNodes.length > 0 && $r(f);
        };
        St(E, "handleFocusIn"), St(N, "handleFocusOut"), St(T, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", N);
        const P = new MutationObserver(T);
        return f && P.observe(f, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", N), P.disconnect();
        };
      }
    }, [s, f, C.paused, _]), w.useEffect(() => {
      if (f) {
        dx.add(C);
        const E = document.activeElement;
        if (!f.contains(E)) {
          const T = new CustomEvent(Cp, ux);
          f.addEventListener(Cp, g), f.dispatchEvent(T), T.defaultPrevented || (g_(b_(bm(f)), { select: !0 }), document.activeElement === E && $r(f));
        }
        return () => {
          f.removeEventListener(Cp, g);
          const T = f.ownerDocument, P = CustomEvent;
          setTimeout(() => {
            const A = new P(Ep, ux);
            f.addEventListener(Ep, y), f.dispatchEvent(A), A.defaultPrevented || $r(E ?? T.body, { select: !0 }), f.removeEventListener(Ep, y), dx.remove(C);
          }, 0);
        };
      }
    }, [f, g, y, C]);
    const M = w.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const N = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, T = document.activeElement;
        if (N && T) {
          const P = E.currentTarget, [A, $] = y_(P);
          A && $ ? !E.shiftKey && T === $ ? (E.preventDefault(), i && $r(A, { select: !0 })) : E.shiftKey && T === A && (E.preventDefault(), i && $r($, { select: !0 })) : T === P && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ h.jsx(Ge.div, { tabIndex: -1, ...p, ref: k, onKeyDown: M });
  }, "FocusScope")
), m_ = w.createContext(null);
function Xu({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ h.jsx(m_.Provider, { value: e, children: t }) : t;
}
St(Xu, "FocusScopeBranchProvider");
function qu() {
  const [e, t] = w.useState([]), r = w.useMemo(
    () => ({
      add: /* @__PURE__ */ St((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ St((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
St(qu, "useFocusScopeBranchRegistry");
function Ku(e) {
  const t = w.useContext(m_);
  w.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
St(Ku, "useFocusScopeBranch");
function g_(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if ($r(i, { select: t }), document.activeElement !== r) return;
}
St(g_, "focusFirst");
function y_(e) {
  const t = bm(e), r = fh(t, e), i = fh(t.reverse(), e);
  return [r, i];
}
St(y_, "getTabbableEdges");
function bm(e) {
  const t = [], i = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ St((s) => {
      const a = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || a ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; i.nextNode(); )
    t.push(i.currentNode);
  return t;
}
St(bm, "getTabbableCandidates");
function fh(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : v_(i, { upTo: t })))
      return i;
}
St(fh, "findVisible");
function v_(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
St(v_, "isHidden");
function x_(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
St(x_, "isSelectableInput");
function $r(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && x_(e) && t && e.select();
  }
}
St($r, "focus");
var dx = w_();
function w_() {
  let e = [];
  return {
    add(t) {
      const r = e[0];
      t !== r && (r == null || r.pause()), e = ph(e, t), e.unshift(t);
    },
    remove(t) {
      var r;
      e = ph(e, t), (r = e[0]) == null || r.resume();
    }
  };
}
St(w_, "createFocusScopesStack");
function ph(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
St(ph, "arrayRemove");
function b_(e) {
  return e.filter((t) => t.tagName !== "A");
}
St(b_, "removeLinks");
var cz = Object.defineProperty, uz = (e, t) => cz(e, "name", { value: t, configurable: !0 }), hl = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ uz(function(t, r) {
    var p;
    const { container: i, ...s } = t, [a, l] = w.useState(!1);
    bt(() => l(!0), []);
    const u = i || a && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return u ? Fs.createPortal(/* @__PURE__ */ h.jsx(Ge.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), dz = Object.defineProperty, Xr = (e, t) => dz(e, "name", { value: t, configurable: !0 });
function k_(e, t) {
  return w.useReducer((r, i) => t[r][i] ?? r, e);
}
Xr(k_, "useStateMachine");
var Sr = /* @__PURE__ */ Xr((e) => {
  const { present: t, children: r } = e, i = __(t), s = typeof r == "function" ? r({ present: i.isPresent }) : w.Children.only(r), a = S_(i.ref, C_(s));
  return typeof r == "function" || i.isPresent ? w.cloneElement(s, { ref: a }) : null;
}, "Presence");
function __(e) {
  const [t, r] = w.useState(), i = w.useRef(null), s = w.useRef(e), a = w.useRef("none"), l = w.useRef(void 0), u = e ? "mounted" : "unmounted", [p, f] = k_(u, {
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
    p === "mounted" ? (a.current = l.current ?? ms(i.current), l.current = void 0) : a.current = "none";
  }, [p]), bt(() => {
    const m = i.current, g = s.current;
    if (g !== e) {
      const v = a.current, k = ms(m);
      e ? (l.current = k, f("MOUNT")) : k === "none" || (m == null ? void 0 : m.display) === "none" ? f("UNMOUNT") : f(g && v !== k ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, f]), bt(() => {
    if (t) {
      let m;
      const g = t.ownerDocument.defaultView ?? window, y = /* @__PURE__ */ Xr((k) => {
        const _ = ms(i.current).includes(CSS.escape(k.animationName));
        if (k.target === t && _ && (f("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", m = g.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), v = /* @__PURE__ */ Xr((k) => {
        k.target === t && (a.current = ms(i.current));
      }, "handleAnimationStart");
      return t.addEventListener("animationstart", v), t.addEventListener("animationcancel", y), t.addEventListener("animationend", y), () => {
        g.clearTimeout(m), t.removeEventListener("animationstart", v), t.removeEventListener("animationcancel", y), t.removeEventListener("animationend", y);
      };
    } else
      f("ANIMATION_END");
  }, [t, f]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: w.useCallback((m) => {
      if (m) {
        const g = getComputedStyle(m);
        i.current = g, l.current = ms(g);
      } else
        i.current = null;
      r(m);
    }, [])
  };
}
Xr(__, "usePresence");
function hh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Xr(hh, "setRef");
function S_(...e) {
  const t = w.useRef(e);
  return t.current = e, w.useCallback((r) => {
    const i = t.current;
    let s = !1;
    const a = i.map((l) => {
      const u = hh(l, r);
      return !s && typeof u == "function" && (s = !0), u;
    });
    if (s)
      return () => {
        for (let l = 0; l < a.length; l++) {
          const u = a[l];
          typeof u == "function" ? u() : hh(i[l], null);
        }
      };
  }, []);
}
Xr(S_, "useStableComposedRefs");
function ms(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
Xr(ms, "getAnimationName");
function C_(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Xr(C_, "getElementRef");
var fz = Object.defineProperty, km = (e, t) => fz(e, "name", { value: t, configurable: !0 }), Lc = 0, hr = null;
function pz(e) {
  return Vs(), e.children;
}
km(pz, "FocusGuards");
function Vs() {
  w.useEffect(() => {
    hr || (hr = { start: mh(), end: mh() });
    const { start: e, end: t } = hr;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), Lc++, () => {
      Lc === 1 && (hr == null || hr.start.remove(), hr == null || hr.end.remove(), hr = null), Lc = Math.max(0, Lc - 1);
    };
  }, []);
}
km(Vs, "useFocusGuards");
function mh() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
km(mh, "createFocusGuard");
var gr = function() {
  return gr = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, gr.apply(this, arguments);
};
function E_(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function hz(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var ru = "right-scroll-bar-position", ou = "width-before-scroll-bar", mz = "with-scroll-bars-hidden", gz = "--removed-body-scroll-bar-size";
function Mp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function yz(e, t) {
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
var vz = typeof window < "u" ? w.useLayoutEffect : w.useEffect, fx = /* @__PURE__ */ new WeakMap();
function xz(e, t) {
  var r = yz(null, function(i) {
    return e.forEach(function(s) {
      return Mp(s, i);
    });
  });
  return vz(function() {
    var i = fx.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), l = r.current;
      s.forEach(function(u) {
        a.has(u) || Mp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || Mp(u, l);
      });
    }
    fx.set(r, e);
  }, [e]), r;
}
function wz(e) {
  return e;
}
function bz(e, t) {
  t === void 0 && (t = wz);
  var r = [], i = !1, s = {
    read: function() {
      if (i)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : e;
    },
    useMedium: function(a) {
      var l = t(a, i);
      return r.push(l), function() {
        r = r.filter(function(u) {
          return u !== l;
        });
      };
    },
    assignSyncMedium: function(a) {
      for (i = !0; r.length; ) {
        var l = r;
        r = [], l.forEach(a);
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
      var l = [];
      if (r.length) {
        var u = r;
        r = [], u.forEach(a), l = r;
      }
      var p = function() {
        var m = l;
        l = [], m.forEach(a);
      }, f = function() {
        return Promise.resolve().then(p);
      };
      f(), r = {
        push: function(m) {
          l.push(m), f();
        },
        filter: function(m) {
          return l = l.filter(m), r;
        }
      };
    }
  };
  return s;
}
function kz(e) {
  e === void 0 && (e = {});
  var t = bz(null);
  return t.options = gr({ async: !0, ssr: !1 }, e), t;
}
var M_ = function(e) {
  var t = e.sideCar, r = E_(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return w.createElement(i, gr({}, r));
};
M_.isSideCarExport = !0;
function _z(e, t) {
  return e.useMedium(t), M_;
}
var N_ = kz(), Np = function() {
}, Qu = w.forwardRef(function(e, t) {
  var r = w.useRef(null), i = w.useState({
    onScrollCapture: Np,
    onWheelCapture: Np,
    onTouchMoveCapture: Np
  }), s = i[0], a = i[1], l = e.forwardProps, u = e.children, p = e.className, f = e.removeScrollBar, m = e.enabled, g = e.shards, y = e.sideCar, v = e.noRelative, k = e.noIsolation, b = e.inert, _ = e.allowPinchZoom, C = e.as, M = C === void 0 ? "div" : C, E = e.gapMode, N = E_(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), T = y, P = xz([r, t]), A = gr(gr({}, N), s);
  return w.createElement(
    w.Fragment,
    null,
    m && w.createElement(T, { sideCar: N_, removeScrollBar: f, shards: g, noRelative: v, noIsolation: k, inert: b, setCallbacks: a, allowPinchZoom: !!_, lockRef: r, gapMode: E }),
    l ? w.cloneElement(w.Children.only(u), gr(gr({}, A), { ref: P })) : w.createElement(M, gr({}, A, { className: p, ref: P }), u)
  );
});
Qu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Qu.classNames = {
  fullWidth: ou,
  zeroRight: ru
};
var Sz = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Cz() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = Sz();
  return t && e.setAttribute("nonce", t), e;
}
function Ez(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function Mz(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Nz = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = Cz()) && (Ez(t, r), Mz(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Pz = function() {
  var e = Nz();
  return function(t, r) {
    w.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, P_ = function() {
  var e = Pz(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, jz = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Pp = function(e) {
  return parseInt(e || "", 10) || 0;
}, Rz = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Pp(r), Pp(i), Pp(s)];
}, Iz = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return jz;
  var t = Rz(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, Tz = P_(), Es = "data-scroll-locked", Dz = function(e, t, r, i) {
  var s = e.left, a = e.top, l = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(mz, ` {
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
    padding-right: `).concat(l, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(u, "px ").concat(i, `;
    `),
    r === "padding" && "padding-right: ".concat(u, "px ").concat(i, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(ru, ` {
    right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(ou, ` {
    margin-right: `).concat(u, "px ").concat(i, `;
  }
  
  .`).concat(ru, " .").concat(ru, ` {
    right: 0 `).concat(i, `;
  }
  
  .`).concat(ou, " .").concat(ou, ` {
    margin-right: 0 `).concat(i, `;
  }
  
  body[`).concat(Es, `] {
    `).concat(gz, ": ").concat(u, `px;
  }
`);
}, px = function() {
  var e = parseInt(document.body.getAttribute(Es) || "0", 10);
  return isFinite(e) ? e : 0;
}, zz = function() {
  w.useEffect(function() {
    return document.body.setAttribute(Es, (px() + 1).toString()), function() {
      var e = px() - 1;
      e <= 0 ? document.body.removeAttribute(Es) : document.body.setAttribute(Es, e.toString());
    };
  }, []);
}, Az = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  zz();
  var a = w.useMemo(function() {
    return Iz(s);
  }, [s]);
  return w.createElement(Tz, { styles: Dz(a, !t, s, r ? "" : "!important") });
}, gh = !1;
if (typeof window < "u")
  try {
    var Fc = Object.defineProperty({}, "passive", {
      get: function() {
        return gh = !0, !0;
      }
    });
    window.addEventListener("test", Fc, Fc), window.removeEventListener("test", Fc, Fc);
  } catch {
    gh = !1;
  }
var fs = gh ? { passive: !1 } : !1, Oz = function(e) {
  return e.tagName === "TEXTAREA";
}, j_ = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !Oz(e) && r[t] === "visible")
  );
}, $z = function(e) {
  return j_(e, "overflowY");
}, Lz = function(e) {
  return j_(e, "overflowX");
}, hx = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = R_(e, i);
    if (s) {
      var a = I_(e, i), l = a[1], u = a[2];
      if (l > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, Fz = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, Hz = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, R_ = function(e, t) {
  return e === "v" ? $z(t) : Lz(t);
}, I_ = function(e, t) {
  return e === "v" ? Fz(t) : Hz(t);
}, Vz = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Bz = function(e, t, r, i, s) {
  var a = Vz(e, window.getComputedStyle(t).direction), l = a * i, u = r.target, p = t.contains(u), f = !1, m = l > 0, g = 0, y = 0;
  do {
    if (!u)
      break;
    var v = I_(e, u), k = v[0], b = v[1], _ = v[2], C = b - _ - a * k;
    (k || C) && R_(e, u) && (g += C, y += k);
    var M = u.parentNode;
    u = M && M.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? M.host : M;
  } while (
    // portaled content
    !p && u !== document.body || // self content
    p && (t.contains(u) || t === u)
  );
  return (m && Math.abs(g) < 1 || !m && Math.abs(y) < 1) && (f = !0), f;
}, Hc = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, mx = function(e) {
  return [e.deltaX, e.deltaY];
}, gx = function(e) {
  return e && "current" in e ? e.current : e;
}, Uz = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Wz = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Yz = 0, ps = [];
function Gz(e) {
  var t = w.useRef([]), r = w.useRef([0, 0]), i = w.useRef(), s = w.useState(Yz++)[0], a = w.useState(P_)[0], l = w.useRef(e);
  w.useEffect(function() {
    l.current = e;
  }, [e]), w.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var b = hz([e.lockRef.current], (e.shards || []).map(gx), !0).filter(Boolean);
      return b.forEach(function(_) {
        return _.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), b.forEach(function(_) {
          return _.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [e.inert, e.lockRef.current, e.shards]);
  var u = w.useCallback(function(b, _) {
    if ("touches" in b && b.touches.length === 2 || b.type === "wheel" && b.ctrlKey)
      return !l.current.allowPinchZoom;
    var C = Hc(b), M = r.current, E = "deltaX" in b ? b.deltaX : M[0] - C[0], N = "deltaY" in b ? b.deltaY : M[1] - C[1], T, P = b.target, A = Math.abs(E) > Math.abs(N) ? "h" : "v";
    if ("touches" in b && A === "h" && P.type === "range")
      return !1;
    var $ = window.getSelection(), H = $ && $.anchorNode, J = H ? H === P || H.contains(P) : !1;
    if (J)
      return !1;
    var Y = hx(A, P);
    if (!Y)
      return !0;
    if (Y ? T = A : (T = A === "v" ? "h" : "v", Y = hx(A, P)), !Y)
      return !1;
    if (!i.current && "changedTouches" in b && (E || N) && (i.current = T), !T)
      return !0;
    var ee = i.current || T;
    return Bz(ee, _, b, ee === "h" ? E : N);
  }, []), p = w.useCallback(function(b) {
    var _ = b;
    if (!(!ps.length || ps[ps.length - 1] !== a)) {
      var C = "deltaY" in _ ? mx(_) : Hc(_), M = t.current.filter(function(T) {
        return T.name === _.type && (T.target === _.target || _.target === T.shadowParent) && Uz(T.delta, C);
      })[0];
      if (M && M.should) {
        _.cancelable && _.preventDefault();
        return;
      }
      if (!M) {
        var E = (l.current.shards || []).map(gx).filter(Boolean).filter(function(T) {
          return T.contains(_.target);
        }), N = E.length > 0 ? u(_, E[0]) : !l.current.noIsolation;
        N && _.cancelable && _.preventDefault();
      }
    }
  }, []), f = w.useCallback(function(b, _, C, M) {
    var E = { name: b, delta: _, target: C, should: M, shadowParent: Xz(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(N) {
        return N !== E;
      });
    }, 1);
  }, []), m = w.useCallback(function(b) {
    r.current = Hc(b), i.current = void 0;
  }, []), g = w.useCallback(function(b) {
    f(b.type, mx(b), b.target, u(b, e.lockRef.current));
  }, []), y = w.useCallback(function(b) {
    f(b.type, Hc(b), b.target, u(b, e.lockRef.current));
  }, []);
  w.useEffect(function() {
    return ps.push(a), e.setCallbacks({
      onScrollCapture: g,
      onWheelCapture: g,
      onTouchMoveCapture: y
    }), document.addEventListener("wheel", p, fs), document.addEventListener("touchmove", p, fs), document.addEventListener("touchstart", m, fs), function() {
      ps = ps.filter(function(b) {
        return b !== a;
      }), document.removeEventListener("wheel", p, fs), document.removeEventListener("touchmove", p, fs), document.removeEventListener("touchstart", m, fs);
    };
  }, []);
  var v = e.removeScrollBar, k = e.inert;
  return w.createElement(
    w.Fragment,
    null,
    k ? w.createElement(a, { styles: Wz(s) }) : null,
    v ? w.createElement(Az, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Xz(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const qz = _z(N_, Gz);
var ml = w.forwardRef(function(e, t) {
  return w.createElement(Qu, gr({}, e, { ref: t, sideCar: qz }));
});
ml.classNames = Qu.classNames;
var Kz = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, hs = /* @__PURE__ */ new WeakMap(), Vc = /* @__PURE__ */ new WeakMap(), Bc = {}, jp = 0, T_ = function(e) {
  return e && (e.host || T_(e.parentNode));
}, Qz = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = T_(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, Zz = function(e, t, r, i) {
  var s = Qz(t, Array.isArray(e) ? e : [e]);
  Bc[r] || (Bc[r] = /* @__PURE__ */ new WeakMap());
  var a = Bc[r], l = [], u = /* @__PURE__ */ new Set(), p = new Set(s), f = function(g) {
    !g || u.has(g) || (u.add(g), f(g.parentNode));
  };
  s.forEach(f);
  var m = function(g) {
    !g || p.has(g) || Array.prototype.forEach.call(g.children, function(y) {
      if (u.has(y))
        m(y);
      else
        try {
          var v = y.getAttribute(i), k = v !== null && v !== "false", b = (hs.get(y) || 0) + 1, _ = (a.get(y) || 0) + 1;
          hs.set(y, b), a.set(y, _), l.push(y), b === 1 && k && Vc.set(y, !0), _ === 1 && y.setAttribute(r, "true"), k || y.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", y, C);
        }
    });
  };
  return m(t), u.clear(), jp++, function() {
    l.forEach(function(g) {
      var y = hs.get(g) - 1, v = a.get(g) - 1;
      hs.set(g, y), a.set(g, v), y || (Vc.has(g) || g.removeAttribute(i), Vc.delete(g)), v || g.removeAttribute(r);
    }), jp--, jp || (hs = /* @__PURE__ */ new WeakMap(), hs = /* @__PURE__ */ new WeakMap(), Vc = /* @__PURE__ */ new WeakMap(), Bc = {});
  };
}, Zu = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = Kz(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), Zz(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, Jz = Object.defineProperty, jn = (e, t) => Jz(e, "name", { value: t, configurable: !0 }), _m = "Dialog", [D_, DL] = /* @__PURE__ */ Fn(_m), [eA, Cr] = D_(_m), z_ = /* @__PURE__ */ jn((e) => {
  const {
    __scopeDialog: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: l = !0
  } = e, u = w.useRef(null), p = w.useRef(null), { nodes: f, registry: m } = qu(), [g, y] = Gr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: _m
  }), [v, k] = w.useState(0), [b, _] = w.useState(0);
  return /* @__PURE__ */ h.jsx(
    eA,
    {
      scope: t,
      triggerRef: u,
      contentRef: p,
      contentId: It(),
      titleId: It(),
      descriptionId: It(),
      titlePresent: v > 0,
      descriptionPresent: b > 0,
      setTitleCount: k,
      setDescriptionCount: _,
      open: g,
      onOpenChange: y,
      onOpenToggle: w.useCallback(() => y((C) => !C), [y]),
      modal: l,
      branchNodes: f,
      branchRegistry: m,
      children: r
    }
  );
}, "Dialog"), A_ = "DialogPortal", [tA, O_] = D_(A_, {
  forceMount: void 0
}), $_ = /* @__PURE__ */ jn((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = Cr(A_, t);
  return /* @__PURE__ */ h.jsx(tA, { scope: t, forceMount: r, children: w.Children.map(i, (l) => /* @__PURE__ */ h.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ h.jsx(hl, { asChild: !0, container: s, children: l }) })) });
}, "DialogPortal"), yh = "DialogOverlay", L_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jn(function(t, r) {
    const i = O_(yh, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, l = Cr(yh, t.__scopeDialog);
    return l.modal ? /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: /* @__PURE__ */ h.jsx(rA, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), nA = /* @__PURE__ */ or("DialogOverlay.RemoveScroll"), rA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr(yh, i), l = f_(), u = Ye(r, l);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ h.jsx(
        ml,
        {
          as: nA,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((p) => ({ current: p }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ h.jsx(
            Ge.div,
            {
              "data-state": Sm(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Ja = "DialogContent", F_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jn(function(t, r) {
    const i = O_(Ja, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, l = Cr(Ja, t.__scopeDialog);
    return /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: l.modal ? /* @__PURE__ */ h.jsx(oA, { ...a, ref: r }) : /* @__PURE__ */ h.jsx(iA, { ...a, ref: r }) });
  }, "DialogContent")
), oA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const i = Cr(Ja, t.__scopeDialog), s = w.useRef(null), a = Ye(r, i.contentRef, s);
    return w.useEffect(() => {
      const l = s.current;
      if (l) return Zu(l);
    }, []), /* @__PURE__ */ h.jsx(
      H_,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        onCloseAutoFocus: De(t.onCloseAutoFocus, (l) => {
          var u;
          l.preventDefault(), (u = i.triggerRef.current) == null || u.focus();
        }),
        onPointerDownOutside: De(t.onPointerDownOutside, (l) => {
          const u = l.detail.originalEvent, p = u.button === 0 && u.ctrlKey === !0;
          (u.button === 2 || p) && l.preventDefault();
        }),
        onFocusOutside: De(
          t.onFocusOutside,
          (l) => l.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), iA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const i = Cr(Ja, t.__scopeDialog), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      H_,
      {
        ...t,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (l) => {
          var u, p;
          (u = t.onCloseAutoFocus) == null || u.call(t, l), l.defaultPrevented || (s.current || (p = i.triggerRef.current) == null || p.focus(), l.preventDefault()), s.current = !1, a.current = !1;
        },
        onInteractOutside: (l) => {
          var f, m;
          (f = t.onInteractOutside) == null || f.call(t, l), l.defaultPrevented || (s.current = !0, l.detail.originalEvent.type === "pointerdown" && (a.current = !0));
          const u = l.target;
          ((m = i.triggerRef.current) == null ? void 0 : m.contains(u)) && l.preventDefault(), l.detail.originalEvent.type === "focusin" && a.current && l.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), H_ = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const {
      __scopeDialog: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: l,
      "aria-describedby": u,
      children: p,
      ...f
    } = t, m = Cr(Ja, i);
    return Vs(), /* @__PURE__ */ h.jsx(Xu, { registry: m.branchRegistry, children: /* @__PURE__ */ h.jsx(
      Gu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: m.branchNodes,
        onMountAutoFocus: a,
        onUnmountAutoFocus: l,
        children: /* @__PURE__ */ h.jsx(
          pl,
          {
            role: "dialog",
            id: m.contentId,
            "aria-labelledby": m.titlePresent ? m.titleId : void 0,
            "aria-describedby": m.descriptionPresent ? V_(u, m.descriptionId) : u,
            "data-state": Sm(m.open),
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
), sA = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr("DialogTitle", i), { setTitleCount: l } = a;
    return bt(() => (l((u) => u + 1), () => l((u) => u - 1)), [l]), /* @__PURE__ */ h.jsx(Ge.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), aA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr("DialogDescription", i), { setDescriptionCount: l } = a;
    return bt(() => (l((u) => u + 1), () => l((u) => u - 1)), [l]), /* @__PURE__ */ h.jsx(Ge.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), lA = "DialogClose", cA = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr(lA, i);
    return /* @__PURE__ */ h.jsx(
      Ge.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: De(t.onClick, () => a.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function V_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
jn(V_, "concatAriaDescribedby");
function Sm(e) {
  return e ? "open" : "closed";
}
jn(Sm, "getState");
var uA = Object.defineProperty, jt = (e, t) => uA(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Ju(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Fn(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), l = /* @__PURE__ */ jt((b) => {
    const { scope: _, children: C } = b, M = w.useRef(null), E = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ h.jsx(s, { scope: _, itemMap: E, collectionRef: M, children: C });
  }, "CollectionProvider");
  l.displayName = t;
  const u = e + "CollectionSlot", p = /* @__PURE__ */ or(u), f = w.forwardRef(
    (b, _) => {
      const { scope: C, children: M } = b, E = a(u, C), N = Ye(_, E.collectionRef);
      return /* @__PURE__ */ h.jsx(p, { ref: N, children: M });
    }
  );
  f.displayName = u;
  const m = e + "CollectionItemSlot", g = "data-radix-collection-item", y = /* @__PURE__ */ or(m), v = w.forwardRef(
    (b, _) => {
      const { scope: C, children: M, ...E } = b, N = w.useRef(null), T = Ye(_, N), P = a(m, C);
      return w.useEffect(() => (P.itemMap.set(N, { ref: N, ...E }), () => void P.itemMap.delete(N))), /* @__PURE__ */ h.jsx(y, { [g]: "", ref: T, children: M });
    }
  );
  v.displayName = m;
  function k(b) {
    const _ = a(e + "CollectionConsumer", b);
    return w.useCallback(() => {
      const M = _.collectionRef.current;
      if (!M) return [];
      const E = Array.from(M.querySelectorAll(`[${g}]`));
      return Array.from(_.itemMap.values()).sort(
        (P, A) => E.indexOf(P.ref.current) - E.indexOf(A.ref.current)
      );
    }, [_.collectionRef, _.itemMap]);
  }
  return jt(k, "useCollection"), [
    { Provider: l, Slot: f, ItemSlot: v },
    k,
    i
  ];
}
jt(Ju, "createCollection");
var yx = /* @__PURE__ */ new WeakMap(), wt, En, Uc = (En = class extends Map {
  constructor(r) {
    super(r);
    Py(this, wt);
    ep(this, wt, [...super.keys()]), yx.set(this, !0);
  }
  set(r, i) {
    return yx.get(this) && !this.has(r) && Bt(this, wt).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), l = a ? this.size : this.size + 1, u = Cm(r), p = u >= 0 ? Math.min(u, l - 1) : Math.max(l + u, 0);
    if (a ? Bt(this, wt).indexOf(i) === p : p === this.size)
      return this.set(i, s), this;
    const f = Bt(this, wt).filter((g) => g !== i);
    f.splice(p, 0, i);
    const m = f.map((g) => [
      g,
      g === i ? s : this.get(g)
    ]);
    this.clear();
    for (const [g, y] of m)
      this.set(g, y);
    return this;
  }
  with(r, i, s) {
    const a = new En(this);
    return a.insert(r, i, s), a;
  }
  before(r) {
    const i = Bt(this, wt).indexOf(r) - 1;
    if (!(i < 0))
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, i, s) {
    const a = Bt(this, wt).indexOf(r);
    if (a === -1)
      return this;
    const l = Bt(this, wt).indexOf(i), u = l !== -1 && l < a ? a - 1 : a;
    return this.insert(u, i, s);
  }
  after(r) {
    let i = Bt(this, wt).indexOf(r);
    if (i = i === -1 || i === this.size - 1 ? -1 : i + 1, i !== -1)
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, i, s) {
    const a = Bt(this, wt).indexOf(r);
    if (a === -1)
      return this;
    const l = Bt(this, wt).indexOf(i), u = l !== -1 && l <= a ? a : a + 1;
    return this.insert(u, i, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return ep(this, wt, []), super.clear();
  }
  delete(r) {
    const i = super.delete(r);
    return i && Bt(this, wt).splice(Bt(this, wt).indexOf(r), 1), i;
  }
  deleteAt(r) {
    const i = this.keyAt(r);
    return i !== void 0 ? this.delete(i) : !1;
  }
  at(r) {
    const i = iu(Bt(this, wt), r);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(r) {
    const i = iu(Bt(this, wt), r);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(r) {
    return Bt(this, wt).indexOf(r);
  }
  keyAt(r) {
    return iu(Bt(this, wt), r);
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
    for (const l of this)
      Reflect.apply(r, i, [l, a, this]) && s.push(l), a++;
    return new En(s);
  }
  map(r, i) {
    const s = [];
    let a = 0;
    for (const l of this)
      s.push([l[0], Reflect.apply(r, i, [l, a, this])]), a++;
    return new En(s);
  }
  reduce(...r) {
    const [i, s] = r, a = r.length > 1;
    if (!a && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let l = 0, u = s;
    for (const p of this)
      l === 0 && !a ? u = p : u = Reflect.apply(i, this, [u, p, l, this]), l++;
    return u;
  }
  reduceRight(...r) {
    const [i, s] = r, a = r.length > 1;
    if (!a && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let l = s;
    for (let u = this.size - 1; u >= 0; u--) {
      const p = this.entryAt(u);
      u === this.size - 1 && !a ? l = p : l = Reflect.apply(i, this, [l, p, u, this]);
    }
    return l;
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
    return new En(i);
  }
  toReversed() {
    const r = new En();
    for (let i = this.size - 1; i >= 0; i--) {
      const s = this.keyAt(i), a = this.get(s);
      r.set(s, a);
    }
    return r;
  }
  toSpliced(...r) {
    const i = [...this.entries()];
    return i.splice(...r), new En(i);
  }
  slice(r, i) {
    const s = new En();
    for (const a of Bt(this, wt).slice(r, i))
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
}, wt = new WeakMap(), jt(En, "OrderedDict"), En);
function iu(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = B_(e, t);
  return r === -1 ? void 0 : e[r];
}
jt(iu, "at");
function B_(e, t) {
  const r = e.length, i = Cm(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
jt(B_, "toSafeIndex");
function Cm(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
jt(Cm, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function dA(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Fn(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [l, u] = r(t);
  l.displayName = e + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ jt(({ state: P, ...A }) => P ? /* @__PURE__ */ h.jsx(m, { ...A, state: P }) : /* @__PURE__ */ h.jsx(f, { ...A }), "CollectionProvider");
  p.displayName = t;
  const f = /* @__PURE__ */ jt((P) => {
    const A = M();
    return /* @__PURE__ */ h.jsx(m, { ...P, state: A });
  }, "CollectionInit");
  f.displayName = e + "CollectionInit";
  const m = /* @__PURE__ */ jt((P) => {
    const { scope: A, children: $, state: H } = P, J = w.useRef(null), [Y, ee] = w.useState(
      null
    ), W = Ye(J, ee), [R, B] = H, F = w.useRef(
      new Uc()
    ), U = w.useCallback(() => {
      const L = F.current;
      return Y_(L) || L.sort(su), L;
    }, []);
    return w.useEffect(() => {
      if (!Y)
        return;
      const L = G_(() => {
        B((D) => {
          const O = D.toSorted(su);
          return O.some(([z], ne) => D.keyAt(ne) !== z) ? O : D;
        });
      });
      return L.observe(Y, {
        childList: !0,
        subtree: !0
      }), () => {
        L.disconnect();
      };
    }, [Y, B]), /* @__PURE__ */ h.jsx(
      s,
      {
        scope: A,
        collectionElementRef: W,
        collectionElementRefObject: J,
        getCollection: U,
        setCollection: B,
        registryRef: F,
        children: /* @__PURE__ */ h.jsx(
          l,
          {
            scope: A,
            collectionElement: Y,
            collection: R,
            children: $
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  m.displayName = e + "CollectionProviderImpl";
  const g = e + "CollectionSlot", y = /* @__PURE__ */ or(g), v = w.forwardRef(
    (P, A) => {
      const { scope: $, children: H } = P, J = a(g, $), Y = Ye(A, J.collectionElementRef);
      return /* @__PURE__ */ h.jsx(y, { ref: Y, children: H });
    }
  );
  v.displayName = g;
  const k = e + "CollectionItemSlot", b = "data-radix-collection-item", _ = /* @__PURE__ */ or(k), C = w.forwardRef(
    (P, A) => {
      const { scope: $, children: H, ...J } = P, Y = w.useRef(null), ee = a(k, $), { setCollection: W, registryRef: R } = ee, B = w.useRef(J);
      U_(B.current, J) || (B.current = J);
      const F = B.current, U = w.useCallback(
        (O) => {
          const I = R.current;
          O ? I.set(O, {
            ...B.current,
            element: O
          }) : Y.current && I.delete(Y.current);
        },
        [R]
      ), L = Ye(A, U, Y);
      bt(() => {
        const O = Y.current, I = R.current;
        O && I.has(O) && I.set(O, { ...F, element: O });
      }, [F, R]);
      const D = w.useRef(null);
      return w.useEffect(() => {
        const O = Y.current, I = D.current;
        ((I == null ? void 0 : I.element) ?? null) === O && (!O || (I == null ? void 0 : I.itemData) === F) || (D.current = O ? { element: O, itemData: F } : null, W((z) => {
          const ne = new Uc(z);
          return I && I.element !== O && ne.delete(I.element), O && ne.set(O, { ...F, element: O }), ne.sort(su);
        }));
      }), w.useEffect(() => () => {
        const O = D.current;
        D.current = null, O && W((I) => {
          if (!I.has(O.element))
            return I;
          const z = new Uc(I);
          return z.delete(O.element), z;
        });
      }, [W]), /* @__PURE__ */ h.jsx(_, { [b]: "", ref: L, children: H });
    }
  );
  C.displayName = k;
  function M() {
    return w.useState(new Uc());
  }
  jt(M, "useInitCollection");
  function E(P) {
    const { collection: A } = u(e + "CollectionConsumer", P);
    return A;
  }
  jt(E, "useCollection");
  function N(P) {
    const { getCollection: A } = a(e + "CollectionConsumer", P);
    return A;
  }
  return jt(N, "useGetCollection"), [
    { Provider: p, Slot: v, ItemSlot: C },
    {
      createCollectionScope: i,
      useCollection: E,
      useGetCollection: N,
      useInitCollection: M
    }
  ];
}
jt(dA, "createCollection");
function U_(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
jt(U_, "shallowEqual");
function W_(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
jt(W_, "isElementPreceding");
function Y_(e) {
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
jt(Y_, "isInDocumentOrder");
function su(e, t) {
  return !e[1].element || !t[1].element ? 0 : W_(e[1].element, t[1].element) ? -1 : 1;
}
jt(su, "sortByDocumentPosition");
function G_(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
jt(G_, "getChildListObserver");
var fA = Object.defineProperty, pA = (e, t) => fA(e, "name", { value: t, configurable: !0 }), hA = {
  LTR: "ltr"
}, mA = w.createContext(void 0);
function ed(e) {
  const t = w.useContext(mA);
  return e || t || hA.LTR;
}
pA(ed, "useDirection");
const gA = ["top", "right", "bottom", "left"], Ro = Math.min, Ur = Math.max, Cu = Math.round, Wc = Math.floor, Wr = (e) => ({
  x: e,
  y: e
}), yA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function X_(e, t, r) {
  return Ur(e, Ro(t, r));
}
function qr(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Io(e) {
  return e.split("-")[0];
}
function Bs(e) {
  return e.split("-")[1];
}
function Em(e) {
  return e === "x" ? "y" : "x";
}
function Mm(e) {
  return e === "y" ? "height" : "width";
}
function yr(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Nm(e) {
  return Em(yr(e));
}
function vA(e, t, r) {
  r === void 0 && (r = !1);
  const i = Bs(e), s = Nm(e), a = Mm(s);
  let l = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (l = Eu(l)), [l, Eu(l)];
}
function xA(e) {
  const t = Eu(e);
  return [vh(e), t, vh(t)];
}
function vh(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const vx = ["left", "right"], xx = ["right", "left"], wA = ["top", "bottom"], bA = ["bottom", "top"];
function kA(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? xx : vx : t ? vx : xx;
    case "left":
    case "right":
      return t ? wA : bA;
    default:
      return [];
  }
}
function _A(e, t, r, i) {
  const s = Bs(e);
  let a = kA(Io(e), r === "start", i);
  return s && (a = a.map((l) => l + "-" + s), t && (a = a.concat(a.map(vh)))), a;
}
function Eu(e) {
  const t = Io(e);
  return yA[t] + e.slice(t.length);
}
function SA(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function q_(e) {
  return typeof e != "number" ? SA(e) : {
    top: e,
    right: e,
    bottom: e,
    left: e
  };
}
function Mu(e) {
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
function wx(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = yr(t), l = Nm(t), u = Mm(l), p = Io(t), f = a === "y", m = i.x + i.width / 2 - s.width / 2, g = i.y + i.height / 2 - s.height / 2, y = i[u] / 2 - s[u] / 2;
  let v;
  switch (p) {
    case "top":
      v = {
        x: m,
        y: i.y - s.height
      };
      break;
    case "bottom":
      v = {
        x: m,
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
  const k = Bs(t);
  return k && (v[l] += y * (k === "end" ? 1 : -1) * (r && f ? -1 : 1)), v;
}
async function CA(e, t) {
  var r;
  t === void 0 && (t = {});
  const {
    x: i,
    y: s,
    platform: a,
    rects: l,
    elements: u,
    strategy: p
  } = e, {
    boundary: f = "clippingAncestors",
    rootBoundary: m = "viewport",
    elementContext: g = "floating",
    altBoundary: y = !1,
    padding: v = 0
  } = qr(t, e), k = q_(v), _ = u[y ? g === "floating" ? "reference" : "floating" : g], C = Mu(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(_))) == null || r ? _ : _.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
    boundary: f,
    rootBoundary: m,
    strategy: p
  })), M = g === "floating" ? {
    x: i,
    y: s,
    width: l.floating.width,
    height: l.floating.height
  } : l.reference, E = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u.floating)), N = await (a.isElement == null ? void 0 : a.isElement(E)) && await (a.getScale == null ? void 0 : a.getScale(E)) || {
    x: 1,
    y: 1
  }, T = Mu(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: u,
    rect: M,
    offsetParent: E,
    strategy: p
  }) : M);
  return {
    top: (C.top - T.top + k.top) / N.y,
    bottom: (T.bottom - C.bottom + k.bottom) / N.y,
    left: (C.left - T.left + k.left) / N.x,
    right: (T.right - C.right + k.right) / N.x
  };
}
const EA = 50, MA = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: l
  } = r, u = l.detectOverflow ? l : {
    ...l,
    detectOverflow: CA
  }, p = await (l.isRTL == null ? void 0 : l.isRTL(t));
  let f = await l.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: m,
    y: g
  } = wx(f, i, p), y = i, v = 0;
  const k = {};
  for (let b = 0; b < a.length; b++) {
    const _ = a[b];
    if (!_)
      continue;
    const {
      name: C,
      fn: M
    } = _, {
      x: E,
      y: N,
      data: T,
      reset: P
    } = await M({
      x: m,
      y: g,
      initialPlacement: i,
      placement: y,
      strategy: s,
      middlewareData: k,
      rects: f,
      platform: u,
      elements: {
        reference: e,
        floating: t
      }
    });
    m = E ?? m, g = N ?? g, k[C] = {
      ...k[C],
      ...T
    }, P && v < EA && (v++, typeof P == "object" && (P.placement && (y = P.placement), P.rects && (f = P.rects === !0 ? await l.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : P.rects), {
      x: m,
      y: g
    } = wx(f, y, p)), b = -1);
  }
  return {
    x: m,
    y: g,
    placement: y,
    strategy: s,
    middlewareData: k
  };
}, NA = (e) => ({
  name: "arrow",
  options: e,
  async fn(t) {
    const {
      x: r,
      y: i,
      placement: s,
      rects: a,
      platform: l,
      elements: u,
      middlewareData: p
    } = t, {
      element: f,
      padding: m = 0
    } = qr(e, t) || {};
    if (f == null)
      return {};
    const g = q_(m), y = {
      x: r,
      y: i
    }, v = Nm(s), k = Mm(v), b = await l.getDimensions(f), _ = v === "y", C = _ ? "top" : "left", M = _ ? "bottom" : "right", E = _ ? "clientHeight" : "clientWidth", N = a.reference[k] + a.reference[v] - y[v] - a.floating[k], T = y[v] - a.reference[v], P = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(f));
    let A = P ? P[E] : 0;
    (!A || !await (l.isElement == null ? void 0 : l.isElement(P))) && (A = u.floating[E] || a.floating[k]);
    const $ = N / 2 - T / 2, H = A / 2 - b[k] / 2 - 1, J = Ro(g[C], H), Y = Ro(g[M], H), ee = A - b[k] - Y, W = A / 2 - b[k] / 2 + $, R = X_(J, W, ee), B = !p.arrow && Bs(s) != null && W !== R && a.reference[k] / 2 - (W < J ? J : Y) - b[k] / 2 < 0, F = B ? W < J ? W - J : W - ee : 0;
    return {
      [v]: y[v] + F,
      data: {
        [v]: R,
        centerOffset: W - R - F,
        ...B && {
          alignmentOffset: F
        }
      },
      reset: B
    };
  }
}), PA = function(e) {
  return e === void 0 && (e = {}), {
    name: "flip",
    options: e,
    async fn(t) {
      var r, i;
      const {
        placement: s,
        middlewareData: a,
        rects: l,
        initialPlacement: u,
        platform: p,
        elements: f
      } = t, {
        mainAxis: m = !0,
        crossAxis: g = !0,
        fallbackPlacements: y,
        fallbackStrategy: v = "bestFit",
        fallbackAxisSideDirection: k = "none",
        flipAlignment: b = !0,
        ..._
      } = qr(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = Io(s), M = yr(u), E = Io(u) === u, N = await (p.isRTL == null ? void 0 : p.isRTL(f.floating)), T = y || (E || !b ? [Eu(u)] : xA(u)), P = k !== "none";
      !y && P && T.push(..._A(u, b, k, N));
      const A = [u, ...T], $ = await p.detectOverflow(t, _), H = [];
      let J = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (m && H.push($[C]), g) {
        const R = vA(s, l, N);
        H.push($[R[0]], $[R[1]]);
      }
      if (J = [...J, {
        placement: s,
        overflows: H
      }], !H.every((R) => R <= 0)) {
        var Y, ee;
        const R = (((Y = a.flip) == null ? void 0 : Y.index) || 0) + 1, B = A[R];
        if (B && (!(g === "alignment" ? M !== yr(B) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        J.every((L) => yr(L.placement) === M ? L.overflows[0] > 0 : !0)))
          return {
            data: {
              index: R,
              overflows: J
            },
            reset: {
              placement: B
            }
          };
        let F = (ee = J.filter((U) => U.overflows[0] <= 0).sort((U, L) => U.overflows[1] - L.overflows[1])[0]) == null ? void 0 : ee.placement;
        if (!F)
          switch (v) {
            case "bestFit": {
              var W;
              const U = (W = J.filter((L) => {
                if (P) {
                  const D = yr(L.placement);
                  return D === M || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  D === "y";
                }
                return !0;
              }).map((L) => [L.placement, L.overflows.filter((D) => D > 0).reduce((D, O) => D + O, 0)]).sort((L, D) => L[1] - D[1])[0]) == null ? void 0 : W[0];
              U && (F = U);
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
function bx(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function kx(e) {
  return gA.some((t) => e[t] >= 0);
}
const jA = function(e) {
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
      } = qr(e, t);
      switch (s) {
        case "referenceHidden": {
          const l = await i.detectOverflow(t, {
            ...a,
            elementContext: "reference"
          }), u = bx(l, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: kx(u)
            }
          };
        }
        case "escaped": {
          const l = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = bx(l, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: kx(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, K_ = /* @__PURE__ */ new Set(["left", "top"]);
async function RA(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), l = Io(r), u = Bs(r), p = yr(r) === "y", f = K_.has(l) ? -1 : 1, m = a && p ? -1 : 1, g = qr(t, e);
  let {
    mainAxis: y,
    crossAxis: v,
    alignmentAxis: k
  } = typeof g == "number" ? {
    mainAxis: g,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: g.mainAxis || 0,
    crossAxis: g.crossAxis || 0,
    alignmentAxis: g.alignmentAxis
  };
  return u && typeof k == "number" && (v = u === "end" ? k * -1 : k), p ? {
    x: v * m,
    y: y * f
  } : {
    x: y * f,
    y: v * m
  };
}
const IA = function(e) {
  return e === void 0 && (e = 0), {
    name: "offset",
    options: e,
    async fn(t) {
      var r, i;
      const {
        x: s,
        y: a,
        placement: l,
        middlewareData: u
      } = t, p = await RA(t, e);
      return l === ((r = u.offset) == null ? void 0 : r.placement) && (i = u.arrow) != null && i.alignmentOffset ? {} : {
        x: s + p.x,
        y: a + p.y,
        data: {
          ...p,
          placement: l
        }
      };
    }
  };
}, TA = function(e) {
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
        mainAxis: l = !0,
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
      } = qr(e, t), m = {
        x: r,
        y: i
      }, g = await a.detectOverflow(t, f), y = yr(s), v = Em(y);
      let k = m[v], b = m[y];
      const _ = (M, E) => X_(E + g[M === "y" ? "top" : "left"], E, E - g[M === "y" ? "bottom" : "right"]);
      l && (k = _(v, k)), u && (b = _(y, b));
      const C = p.fn({
        ...t,
        [v]: k,
        [y]: b
      });
      return {
        ...C,
        data: {
          x: C.x - r,
          y: C.y - i,
          enabled: {
            [v]: l,
            [y]: u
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
        placement: l,
        rects: u,
        middlewareData: p
      } = t, {
        offset: f = 0,
        mainAxis: m = !0,
        crossAxis: g = !0
      } = qr(e, t), y = {
        x: s,
        y: a
      }, v = yr(l), k = Em(v);
      let b = y[k], _ = y[v];
      const C = qr(f, t), M = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (m) {
        const T = k === "y" ? "height" : "width", P = u.reference[k] - u.floating[T] + M.mainAxis, A = u.reference[k] + u.reference[T] - M.mainAxis;
        b < P ? b = P : b > A && (b = A);
      }
      if (g) {
        var E, N;
        const T = k === "y" ? "width" : "height", P = K_.has(Io(l)), A = u.reference[v] - u.floating[T] + (P && ((E = p.offset) == null ? void 0 : E[v]) || 0) + (P ? 0 : M.crossAxis), $ = u.reference[v] + u.reference[T] + (P ? 0 : ((N = p.offset) == null ? void 0 : N[v]) || 0) - (P ? M.crossAxis : 0);
        _ < A ? _ = A : _ > $ && (_ = $);
      }
      return {
        [k]: b,
        [v]: _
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
        apply: l = () => {
        },
        ...u
      } = qr(e, t), p = await s.detectOverflow(t, u), f = Io(r), m = Bs(r), g = yr(r) === "y", {
        width: y,
        height: v
      } = i.floating;
      let k, b;
      f === "top" || f === "bottom" ? (k = f, b = m === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (b = f, k = m === "end" ? "top" : "bottom");
      const _ = v - p.top - p.bottom, C = y - p.left - p.right, M = Ro(v - p[k], _), E = Ro(y - p[b], C), N = t.middlewareData.shift, T = !N;
      let P = M, A = E;
      N != null && N.enabled.x && (A = C), N != null && N.enabled.y && (P = _), T && !m && (g ? A = y - 2 * Ur(p.left, p.right) : P = v - 2 * Ur(p.top, p.bottom)), await l({
        ...t,
        availableWidth: A,
        availableHeight: P
      });
      const $ = await s.getDimensions(a.floating);
      return y !== $.width || v !== $.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function td() {
  return typeof window < "u";
}
function Us(e) {
  return Q_(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function mn(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Qr(e) {
  var t;
  return (t = (Q_(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function Q_(e) {
  return td() ? e instanceof Node || e instanceof mn(e).Node : !1;
}
function wr(e) {
  return td() ? e instanceof Element || e instanceof mn(e).Element : !1;
}
function $o(e) {
  return td() ? e instanceof HTMLElement || e instanceof mn(e).HTMLElement : !1;
}
function _x(e) {
  return !td() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof mn(e).ShadowRoot;
}
function nd(e) {
  const {
    overflow: t,
    overflowX: r,
    overflowY: i,
    display: s
  } = br(e);
  return /auto|scroll|overlay|hidden|clip/.test(t + i + r) && s !== "inline" && s !== "contents";
}
function AA(e) {
  return /^(table|td|th)$/.test(Us(e));
}
function rd(e) {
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
const OA = /transform|translate|scale|rotate|perspective|filter/, $A = /paint|layout|strict|content/, li = (e) => !!e && e !== "none";
let Rp;
function Pm(e) {
  const t = wr(e) ? br(e) : e;
  return li(t.transform) || li(t.translate) || li(t.scale) || li(t.rotate) || li(t.perspective) || !jm() && (li(t.backdropFilter) || li(t.filter)) || OA.test(t.willChange || "") || $A.test(t.contain || "");
}
function LA(e) {
  let t = _i(e);
  for (; $o(t) && !el(t); ) {
    if (Pm(t))
      return t;
    if (rd(t))
      return null;
    t = _i(t);
  }
  return null;
}
function jm() {
  return Rp == null && (Rp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Rp;
}
function el(e) {
  return /^(html|body|#document)$/.test(Us(e));
}
function br(e) {
  return mn(e).getComputedStyle(e);
}
function od(e) {
  return wr(e) ? {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  } : {
    scrollLeft: e.scrollX,
    scrollTop: e.scrollY
  };
}
function _i(e) {
  if (Us(e) === "html")
    return e;
  const t = (
    // Step into the shadow DOM of the parent of a slotted node.
    e.assignedSlot || // DOM Element detected.
    e.parentNode || // ShadowRoot detected.
    _x(e) && e.host || // Fallback.
    Qr(e)
  );
  return _x(t) ? t.host : t;
}
function Z_(e) {
  const t = _i(e);
  return el(t) ? (e.ownerDocument || e).body : $o(t) && nd(t) ? t : Z_(t);
}
function tl(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = Z_(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), l = mn(s);
  if (a) {
    const u = xh(l);
    return t.concat(l, l.visualViewport || [], nd(s) ? s : [], u && r ? tl(u) : []);
  } else
    return t.concat(s, tl(s, [], r));
}
function xh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function J_(e) {
  const t = br(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = $o(e), a = s ? e.offsetWidth : r, l = s ? e.offsetHeight : i, u = Cu(r) !== a || Cu(i) !== l;
  return u && (r = a, i = l), {
    width: r,
    height: i,
    $: u
  };
}
function Rm(e) {
  return wr(e) ? e : e.contextElement;
}
function Ms(e) {
  const t = Rm(e);
  if (!$o(t))
    return Wr(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = J_(t);
  let l = (a ? Cu(r.width) : r.width) / i, u = (a ? Cu(r.height) : r.height) / s;
  return (!l || !Number.isFinite(l)) && (l = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: l,
    y: u
  };
}
const FA = /* @__PURE__ */ Wr(0);
function eS(e) {
  const t = mn(e);
  return !jm() || !t.visualViewport ? FA : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function HA(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === mn(e);
}
function Si(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = Rm(e);
  let l = Wr(1);
  t && (i ? wr(i) && (l = Ms(i)) : l = Ms(e));
  const u = HA(a, r, i) ? eS(a) : Wr(0);
  let p = (s.left + u.x) / l.x, f = (s.top + u.y) / l.y, m = s.width / l.x, g = s.height / l.y;
  if (a && i) {
    const y = mn(a), v = wr(i) ? mn(i) : i;
    let k = y, b = xh(k);
    for (; b && v !== k; ) {
      const _ = Ms(b), C = b.getBoundingClientRect(), M = br(b), E = C.left + (b.clientLeft + parseFloat(M.paddingLeft)) * _.x, N = C.top + (b.clientTop + parseFloat(M.paddingTop)) * _.y;
      p *= _.x, f *= _.y, m *= _.x, g *= _.y, p += E, f += N, k = mn(b), b = xh(k);
    }
  }
  return Mu({
    width: m,
    height: g,
    x: p,
    y: f
  });
}
function id(e, t) {
  const r = od(e).scrollLeft;
  return t ? t.left + r : Si(Qr(e)).left + r;
}
function tS(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - id(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function VA(e) {
  let {
    elements: t,
    rect: r,
    offsetParent: i,
    strategy: s
  } = e;
  const a = s === "fixed", l = Qr(i), u = t ? rd(t.floating) : !1;
  if (i === l || u && a)
    return r;
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  }, f = Wr(1);
  const m = Wr(0), g = $o(i);
  if ((g || !a) && ((Us(i) !== "body" || nd(l)) && (p = od(i)), g)) {
    const v = Si(i);
    f = Ms(i), m.x = v.x + i.clientLeft, m.y = v.y + i.clientTop;
  }
  const y = l && !g && !a ? tS(l, p) : Wr(0);
  return {
    width: r.width * f.x,
    height: r.height * f.y,
    x: r.x * f.x - p.scrollLeft * f.x + m.x + y.x,
    y: r.y * f.y - p.scrollTop * f.y + m.y + y.y
  };
}
function BA(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function UA(e) {
  const t = od(e), r = e.ownerDocument.body, i = Ur(e.scrollWidth, e.clientWidth, r.scrollWidth, r.clientWidth), s = Ur(e.scrollHeight, e.clientHeight, r.scrollHeight, r.clientHeight);
  let a = -t.scrollLeft + id(e);
  const l = -t.scrollTop;
  return br(r).direction === "rtl" && (a += Ur(e.clientWidth, r.clientWidth) - i), {
    width: i,
    height: s,
    x: a,
    y: l
  };
}
const WA = 25;
function YA(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = mn(e), a = Qr(e), l = s.visualViewport;
  let u = a.clientWidth, p = a.clientHeight, f = 0, m = 0;
  if (l) {
    const y = !jm() || t === "fixed";
    i ? y || (f = -l.offsetLeft, m = -l.offsetTop) : (u = l.width, p = l.height, y && (f = l.offsetLeft, m = l.offsetTop));
  }
  if (id(a) <= 0) {
    const y = a.ownerDocument, v = y.body, k = getComputedStyle(v), b = y.compatMode === "CSS1Compat" && parseFloat(k.marginLeft) + parseFloat(k.marginRight) || 0, _ = Math.abs(a.clientWidth - v.clientWidth - b), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? _ / 2 : _;
    C <= WA && (u -= C);
  }
  return {
    width: u,
    height: p,
    x: f,
    y: m
  };
}
function GA(e, t) {
  const r = Si(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = Ms(e), l = e.clientWidth * a.x, u = e.clientHeight * a.y, p = s * a.x, f = i * a.y;
  return {
    width: l,
    height: u,
    x: p,
    y: f
  };
}
function Sx(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = YA(e, r, t);
  else if (t === "document")
    i = UA(Qr(e));
  else if (wr(t))
    i = GA(t, r);
  else {
    const s = eS(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return Mu(i);
}
function XA(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = tl(e, [], !1).filter((u) => wr(u) && Us(u) !== "body"), s = null;
  const a = br(e).position === "fixed";
  let l = a ? _i(e) : e;
  for (; wr(l) && !el(l); ) {
    const u = br(l), p = Pm(l), f = s ? s.position : a ? "fixed" : "";
    !p && (f === "fixed" || f === "absolute" && u.position === "static") ? i = i.filter((g) => g !== l) : s = u, l = _i(l);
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
  const l = [...r === "clippingAncestors" ? rd(t) ? [] : XA(t, this._c) : [].concat(r), i], u = Sx(t, l[0], s);
  let p = u.top, f = u.right, m = u.bottom, g = u.left;
  for (let y = 1; y < l.length; y++) {
    const v = Sx(t, l[y], s);
    p = Ur(v.top, p), f = Ro(v.right, f), m = Ro(v.bottom, m), g = Ur(v.left, g);
  }
  return {
    width: f - g,
    height: m - p,
    x: g,
    y: p
  };
}
function KA(e) {
  const {
    width: t,
    height: r
  } = J_(e);
  return {
    width: t,
    height: r
  };
}
function QA(e, t, r) {
  const i = $o(t), s = Qr(t), a = r === "fixed", l = Si(e, !0, a, t);
  let u = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const p = Wr(0);
  if ((i || !a) && ((Us(t) !== "body" || nd(s)) && (u = od(t)), i)) {
    const y = Si(t, !0, a, t);
    p.x = y.x + t.clientLeft, p.y = y.y + t.clientTop;
  }
  !i && s && (p.x = id(s));
  const f = s && !i && !a ? tS(s, u) : Wr(0), m = l.left + u.scrollLeft - p.x - f.x, g = l.top + u.scrollTop - p.y - f.y;
  return {
    x: m,
    y: g,
    width: l.width,
    height: l.height
  };
}
function Ip(e) {
  return br(e).position === "static";
}
function Cx(e, t) {
  if (!$o(e) || br(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Qr(e) === r && (r = r.ownerDocument.body), r;
}
function nS(e, t) {
  const r = mn(e);
  if (rd(e))
    return r;
  if (!$o(e)) {
    let s = _i(e);
    for (; s && !el(s); ) {
      if (wr(s) && !Ip(s))
        return s;
      s = _i(s);
    }
    return r;
  }
  let i = Cx(e, t);
  for (; i && AA(i) && Ip(i); )
    i = Cx(i, t);
  return i && el(i) && Ip(i) && !Pm(i) ? r : i || LA(e) || r;
}
const ZA = async function(e) {
  const t = this.getOffsetParent || nS, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: QA(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function JA(e) {
  return br(e).direction === "rtl";
}
const eO = {
  convertOffsetParentRelativeRectToViewportRelativeRect: VA,
  getDocumentElement: Qr,
  getClippingRect: qA,
  getOffsetParent: nS,
  getElementRects: ZA,
  getClientRects: BA,
  getDimensions: KA,
  getScale: Ms,
  isElement: wr,
  isRTL: JA
};
function rS(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function tO(e, t, r) {
  let i = null, s;
  const a = Qr(e);
  function l() {
    var m;
    clearTimeout(s), (m = i) == null || m.disconnect(), i = null;
  }
  function u(m, g) {
    m === void 0 && (m = !1), g === void 0 && (g = 1), l();
    const y = e.getBoundingClientRect(), {
      left: v,
      top: k,
      width: b,
      height: _
    } = y;
    if (m || t(), !b || !_)
      return;
    const C = Wc(k), M = Wc(a.clientWidth - (v + b)), E = Wc(a.clientHeight - (k + _)), N = Wc(v), P = {
      rootMargin: -C + "px " + -M + "px " + -E + "px " + -N + "px",
      threshold: Ur(0, Ro(1, g)) || 1
    };
    let A = !0;
    function $(H) {
      const J = H[0].intersectionRatio;
      if (!rS(y, e.getBoundingClientRect()))
        return u();
      if (J !== g) {
        if (!A)
          return u();
        J ? u(!1, J) : s = setTimeout(() => {
          u(!1, 1e-7);
        }, 1e3);
      }
      A = !1;
    }
    try {
      i = new IntersectionObserver($, {
        ...P,
        // Handle <iframe>s
        root: a.ownerDocument
      });
    } catch {
      i = new IntersectionObserver($, P);
    }
    i.observe(e);
  }
  const p = mn(e), f = () => u(r);
  return p.addEventListener("resize", f), u(!0), () => {
    p.removeEventListener("resize", f), l();
  };
}
function nO(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: l = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = i, f = Rm(e), m = s || a ? [...f ? tl(f) : [], ...t ? tl(t) : []] : [];
  m.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const g = f && u ? tO(f, r, a) : null;
  let y = -1, v = null;
  l && (v = new ResizeObserver((C) => {
    let [M] = C;
    M && M.target === f && v && t && (v.unobserve(t), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
      var E;
      (E = v) == null || E.observe(t);
    })), r();
  }), f && !p && v.observe(f), t && v.observe(t));
  let k, b = p ? Si(e) : null;
  p && _();
  function _() {
    const C = Si(e);
    b && !rS(b, C) && r(), b = C, k = requestAnimationFrame(_);
  }
  return r(), () => {
    var C;
    m.forEach((M) => {
      s && M.removeEventListener("scroll", r), a && M.removeEventListener("resize", r);
    }), g == null || g(), (C = v) == null || C.disconnect(), v = null, p && cancelAnimationFrame(k);
  };
}
const rO = IA, oO = TA, iO = PA, sO = zA, aO = jA, Ex = NA, lO = DA, cO = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...eO,
    ...s.platform,
    _c: i
  };
  return MA(e, t, {
    ...s,
    platform: a
  });
};
var uO = typeof document < "u", dO = function() {
}, au = uO ? w.useLayoutEffect : dO;
function Nu(e, t) {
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
        if (!Nu(e[i], t[i]))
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
      if (!(a === "_owner" && e.$$typeof) && !Nu(e[a], t[a]))
        return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function oS(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Mx(e, t) {
  const r = oS(e);
  return Math.round(t * r) / r;
}
function Tp(e) {
  const t = w.useRef(e);
  return au(() => {
    t.current = e;
  }), t;
}
function fO(e) {
  e === void 0 && (e = {});
  const {
    placement: t = "bottom",
    strategy: r = "absolute",
    middleware: i = [],
    platform: s,
    elements: {
      reference: a,
      floating: l
    } = {},
    transform: u = !0,
    whileElementsMounted: p,
    open: f
  } = e, [m, g] = w.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: t,
    middlewareData: {},
    isPositioned: !1
  }), [y, v] = w.useState(i);
  Nu(y, i) || v(i);
  const [k, b] = w.useState(null), [_, C] = w.useState(null), M = w.useCallback((L) => {
    L !== P.current && (P.current = L, b(L));
  }, []), E = w.useCallback((L) => {
    L !== A.current && (A.current = L, C(L));
  }, []), N = a || k, T = l || _, P = w.useRef(null), A = w.useRef(null), $ = w.useRef(m), H = p != null, J = Tp(p), Y = Tp(s), ee = Tp(f), W = w.useCallback(() => {
    if (!P.current || !A.current)
      return;
    const L = {
      placement: t,
      strategy: r,
      middleware: y
    };
    Y.current && (L.platform = Y.current), cO(P.current, A.current, L).then((D) => {
      const O = {
        ...D,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ee.current !== !1
      };
      R.current && !Nu($.current, O) && ($.current = O, Fs.flushSync(() => {
        g(O);
      }));
    });
  }, [y, t, r, Y, ee]);
  au(() => {
    f === !1 && $.current.isPositioned && ($.current.isPositioned = !1, g((L) => ({
      ...L,
      isPositioned: !1
    })));
  }, [f]);
  const R = w.useRef(!1);
  au(() => (R.current = !0, () => {
    R.current = !1;
  }), []), au(() => {
    if (N && (P.current = N), T && (A.current = T), N && T) {
      if (J.current)
        return J.current(N, T, W);
      W();
    }
  }, [N, T, W, J, H]);
  const B = w.useMemo(() => ({
    reference: P,
    floating: A,
    setReference: M,
    setFloating: E
  }), [M, E]), F = w.useMemo(() => ({
    reference: N,
    floating: T
  }), [N, T]), U = w.useMemo(() => {
    const L = {
      position: r,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return L;
    const D = Mx(F.floating, m.x), O = Mx(F.floating, m.y);
    return u ? {
      ...L,
      transform: "translate(" + D + "px, " + O + "px)",
      ...oS(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: D,
      top: O
    };
  }, [r, u, F.floating, m.x, m.y]);
  return w.useMemo(() => ({
    ...m,
    update: W,
    refs: B,
    elements: F,
    floatingStyles: U
  }), [m, W, B, F, U]);
}
const pO = (e) => {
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
      return i && t(i) ? i.current != null ? Ex({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? Ex({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, hO = (e, t) => {
  const r = rO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, mO = (e, t) => {
  const r = oO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, gO = (e, t) => ({
  fn: lO(e).fn,
  options: [e, t]
}), yO = (e, t) => {
  const r = iO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, vO = (e, t) => {
  const r = sO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, xO = (e, t) => {
  const r = aO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, wO = (e, t) => {
  const r = pO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var bO = Object.defineProperty, kO = (e, t) => bO(e, "name", { value: t, configurable: !0 });
function Im(e) {
  const [t, r] = w.useState(void 0);
  return bt(() => {
    if (e) {
      r({ width: e.offsetWidth, height: e.offsetHeight });
      let i = 0;
      const s = new ResizeObserver((a) => {
        if (!Array.isArray(a) || !a.length)
          return;
        const l = a[0];
        window.cancelAnimationFrame(i), i = window.requestAnimationFrame(() => {
          let u, p;
          if ("borderBoxSize" in l) {
            const f = l.borderBoxSize, m = Array.isArray(f) ? f[0] : f;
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
kO(Im, "useSize");
var _O = Object.defineProperty, Po = (e, t) => _O(e, "name", { value: t, configurable: !0 }), Nx = {
  Partial: "partial"
}, Px = {
  Optimized: "optimized",
  Always: "always"
}, iS = "Popper", [sS, Lo] = /* @__PURE__ */ Fn(iS), [SO, aS] = sS(iS), sd = /* @__PURE__ */ Po((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = w.useState(null), [a, l] = w.useState(void 0);
  return /* @__PURE__ */ h.jsx(
    SO,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: l,
      children: r
    }
  );
}, "Popper"), CO = "PopperAnchor", ad = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Po(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, l = aS(CO, i), u = w.useRef(null), p = l.onAnchorChange, f = w.useCallback(
      (b) => {
        u.current = b, b && p(b);
      },
      [p]
    ), m = Ye(r, f), g = w.useRef(null);
    w.useEffect(() => {
      if (!s)
        return;
      const b = g.current;
      g.current = s.current, b !== g.current && p(g.current);
    });
    const y = l.placementState && cd(l.placementState), v = y == null ? void 0 : y[0], k = y == null ? void 0 : y[1];
    return s ? null : /* @__PURE__ */ h.jsx(
      Ge.div,
      {
        "data-radix-popper-side": v,
        "data-radix-popper-align": k,
        ...a,
        ref: m
      }
    );
  }, "PopperAnchor")
), lS = "PopperContent", [EO, zL] = sS(lS), ld = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Po(function(t, r) {
    var ie, Z, ue, le, fe, ce, ye;
    const {
      __scopePopper: i,
      side: s = "bottom",
      sideOffset: a = 0,
      align: l = "center",
      alignOffset: u = 0,
      arrowPadding: p = 0,
      avoidCollisions: f = !0,
      collisionBoundary: m = [],
      collisionPadding: g = 0,
      sticky: y = Nx.Partial,
      hideWhenDetached: v = !1,
      updatePositionStrategy: k = Px.Optimized,
      onPlaced: b,
      ..._
    } = t, C = aS(lS, i), [M, E] = w.useState(null), N = Ye(r, E), [T, P] = w.useState(null), A = Im(T), $ = (A == null ? void 0 : A.width) ?? 0, H = (A == null ? void 0 : A.height) ?? 0, J = s + (l !== "center" ? "-" + l : ""), Y = typeof g == "number" ? g : { top: 0, right: 0, bottom: 0, left: 0, ...g }, ee = Array.isArray(m) ? m : [m], W = ee.length > 0, R = {
      padding: Y,
      boundary: ee.filter(cS),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: W
    }, { refs: B, floatingStyles: F, placement: U, isPositioned: L, middlewareData: D } = fO({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: J,
      whileElementsMounted: /* @__PURE__ */ Po((...Ie) => nO(...Ie, {
        animationFrame: k === Px.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        hO({ mainAxis: a + H, alignmentAxis: u }),
        f && mO({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...y === Nx.Partial ? { limiter: gO() } : {},
          ...R
        }),
        f && yO({ ...R }),
        vO({
          ...R,
          apply: /* @__PURE__ */ Po(({ elements: Ie, rects: Ae, availableWidth: Je, availableHeight: Qe }) => {
            const { width: ot, height: tt } = Ae.reference, mt = Ie.floating.style;
            mt.setProperty("--radix-popper-available-width", `${Je}px`), mt.setProperty("--radix-popper-available-height", `${Qe}px`), mt.setProperty("--radix-popper-anchor-width", `${ot}px`), mt.setProperty("--radix-popper-anchor-height", `${tt}px`);
          }, "apply")
        }),
        T && wO({ element: T, padding: p }),
        MO({ arrowWidth: $, arrowHeight: H }),
        v && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        xO(
          W ? { strategy: "referenceHidden", ...R } : {
            strategy: "referenceHidden",
            padding: R.padding,
            altBoundary: R.altBoundary
          }
        )
      ]
    }), O = C.setPlacementState;
    bt(() => (O(U), () => {
      O(void 0);
    }), [U, O]);
    const [I, z] = cd(U), ne = Ln(b);
    bt(() => {
      L && (ne == null || ne());
    }, [L, ne]);
    const G = (ie = D.arrow) == null ? void 0 : ie.x, q = (Z = D.arrow) == null ? void 0 : Z.y, Q = ((ue = D.arrow) == null ? void 0 : ue.centerOffset) !== 0, [ae, K] = w.useState();
    return bt(() => {
      M && K(window.getComputedStyle(M).zIndex);
    }, [M]), /* @__PURE__ */ h.jsx(
      "div",
      {
        ref: B.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...F,
          transform: L ? F.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ae,
          "--radix-popper-transform-origin": [
            (le = D.transformOrigin) == null ? void 0 : le.x,
            (fe = D.transformOrigin) == null ? void 0 : fe.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((ce = D.hide) == null ? void 0 : ce.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: t.dir,
        children: /* @__PURE__ */ h.jsx(
          EO,
          {
            scope: i,
            placedSide: I,
            placedAlign: z,
            onArrowChange: P,
            arrowX: G,
            arrowY: q,
            shouldHideArrow: Q,
            children: /* @__PURE__ */ h.jsx(
              Ge.div,
              {
                "data-side": I,
                "data-align": z,
                ..._,
                ref: N,
                style: {
                  ..._.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: L ? (ye = _.style) == null ? void 0 : ye.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function cS(e) {
  return e !== null;
}
Po(cS, "isNotNull");
var MO = /* @__PURE__ */ Po((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var _, C, M;
    const { placement: r, rects: i, middlewareData: s } = t, l = ((_ = s.arrow) == null ? void 0 : _.centerOffset) !== 0, u = l ? 0 : e.arrowWidth, p = l ? 0 : e.arrowHeight, [f, m] = cd(r), g = { start: "0%", center: "50%", end: "100%" }[m], y = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, v = (((M = s.arrow) == null ? void 0 : M.y) ?? 0) + p / 2;
    let k = "", b = "";
    return f === "bottom" ? (k = l ? g : `${y}px`, b = `${-p}px`) : f === "top" ? (k = l ? g : `${y}px`, b = `${i.floating.height + p}px`) : f === "right" ? (k = `${-p}px`, b = l ? g : `${v}px`) : f === "left" && (k = `${i.floating.width + p}px`, b = l ? g : `${v}px`), { data: { x: k, y: b } };
  }
}), "transformOrigin");
function cd(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
Po(cd, "getSideAndAlignFromPlacement");
var NO = Object.defineProperty, Tm = (e, t) => NO(e, "name", { value: t, configurable: !0 }), Dp = !1;
function uS() {
  const [e, t] = w.useState(Dp);
  return w.useEffect(() => {
    Dp || (Dp = !0, t(!0));
  }, []), e;
}
Tm(uS, "useIsHydrated");
var dS = Mi[" useSyncExternalStore ".trim().toString()];
function fS() {
  return () => {
  };
}
Tm(fS, "subscribe");
function pS() {
  return dS(
    fS,
    () => !0,
    () => !1
  );
}
Tm(pS, "useIsHydratedModern");
var PO = typeof dS == "function" ? pS : uS, jO = Object.defineProperty, Pi = (e, t) => jO(e, "name", { value: t, configurable: !0 }), zp = "rovingFocusGroup.onEntryFocus", RO = { bubbles: !1, cancelable: !0 }, ud = "RovingFocusGroup", [wh, hS, IO] = /* @__PURE__ */ Ju(ud), [TO, mS] = /* @__PURE__ */ Fn(
  ud,
  [IO]
), jx = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, DO = {
  RTL: "rtl"
}, [zO, AO] = TO(ud), OO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pi(function(t, r) {
    return /* @__PURE__ */ h.jsx(wh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ h.jsx(wh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ h.jsx($O, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), $O = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Pi(function(t, r) {
  const {
    __scopeRovingFocusGroup: i,
    orientation: s,
    loop: a = !1,
    dir: l,
    currentTabStopId: u,
    defaultCurrentTabStopId: p,
    onCurrentTabStopIdChange: f,
    onEntryFocus: m,
    preventScrollOnEntryFocus: g = !1,
    ...y
  } = t, v = w.useRef(null), k = Ye(r, v), b = ed(l), [_, C] = Gr({
    prop: u,
    defaultProp: p ?? null,
    onChange: f,
    caller: ud
  }), [M, E] = w.useState(!1), N = Ln(m), T = hS(i), P = w.useRef(!1), [A, $] = w.useState(0);
  return w.useEffect(() => {
    const H = v.current;
    if (H)
      return H.addEventListener(zp, N), () => H.removeEventListener(zp, N);
  }, [N]), /* @__PURE__ */ h.jsx(
    zO,
    {
      scope: i,
      orientation: s,
      dir: b,
      loop: a,
      currentTabStopId: _,
      onItemFocus: w.useCallback(
        (H) => C(H),
        [C]
      ),
      onItemShiftTab: w.useCallback(() => E(!0), []),
      onFocusableItemAdd: w.useCallback(
        () => $((H) => H + 1),
        []
      ),
      onFocusableItemRemove: w.useCallback(
        () => $((H) => H - 1),
        []
      ),
      children: /* @__PURE__ */ h.jsx(
        Ge.div,
        {
          tabIndex: M || A === 0 ? -1 : 0,
          "data-orientation": s,
          ...y,
          ref: k,
          style: { outline: "none", ...t.style },
          onMouseDown: De(t.onMouseDown, () => {
            P.current = !0;
          }),
          onFocus: De(t.onFocus, (H) => {
            const J = !P.current;
            if (H.target === H.currentTarget && J && !M) {
              const Y = new CustomEvent(zp, RO);
              if (H.currentTarget.dispatchEvent(Y), !Y.defaultPrevented) {
                const ee = T().filter((U) => U.focusable), W = ee.find((U) => U.active), R = ee.find((U) => U.id === _), F = [W, R, ...ee].filter(
                  Boolean
                ).map((U) => U.ref.current);
                Dm(F, g);
              }
            }
            P.current = !1;
          }),
          onBlur: De(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), LO = "RovingFocusGroupItem", FO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pi(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: l,
      children: u,
      ...p
    } = t, f = It(), m = l || f, g = AO(LO, i), y = g.currentTabStopId === m, v = hS(i), { onFocusableItemAdd: k, onFocusableItemRemove: b, currentTabStopId: _ } = g, C = PO();
    return bt(() => {
      if (!(!C || !s))
        return k(), () => b();
    }, [C, s, k, b]), w.useEffect(() => {
      if (!(C || !s))
        return k(), () => b();
    }, [C, s, k, b]), /* @__PURE__ */ h.jsx(
      wh.ItemSlot,
      {
        scope: i,
        id: m,
        focusable: s,
        active: a,
        children: /* @__PURE__ */ h.jsx(
          Ge.span,
          {
            tabIndex: y ? 0 : -1,
            "data-orientation": g.orientation,
            ...p,
            ref: r,
            onMouseDown: De(t.onMouseDown, (M) => {
              s ? g.onItemFocus(m) : M.preventDefault();
            }),
            onFocus: De(t.onFocus, () => g.onItemFocus(m)),
            onKeyDown: De(t.onKeyDown, (M) => {
              if (M.key === "Tab" && M.shiftKey) {
                g.onItemShiftTab();
                return;
              }
              if (M.target !== M.currentTarget) return;
              const E = yS(M, g.orientation, g.dir);
              if (E !== void 0) {
                if (M.metaKey || M.ctrlKey || M.altKey || M.shiftKey) return;
                M.preventDefault();
                let T = v().filter((P) => P.focusable).map((P) => P.ref.current);
                if (E === "last") T.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && T.reverse();
                  const P = T.indexOf(M.currentTarget);
                  T = g.loop ? vS(T, P + 1) : T.slice(P + 1);
                }
                setTimeout(() => Dm(T));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: y, hasTabStop: _ != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), HO = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function gS(e, t) {
  return t !== DO.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
Pi(gS, "getDirectionAwareKey");
function yS(e, t, r) {
  const i = gS(e.key, r);
  if (!(t === jx.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === jx.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return HO[i];
}
Pi(yS, "getFocusIntent");
function Dm(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
Pi(Dm, "focusFirst");
function vS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Pi(vS, "wrapArray");
var VO = Object.defineProperty, at = (e, t) => VO(e, "name", { value: t, configurable: !0 }), BO = ["Enter", " "], UO = ["ArrowDown", "PageUp", "Home"], xS = ["ArrowUp", "PageDown", "End"], WO = [...UO, ...xS], dd = "Menu", [bh, YO, GO] = /* @__PURE__ */ Ju(dd), [ji, wS] = /* @__PURE__ */ Fn(dd, [
  GO,
  Lo,
  mS
]), zm = Lo(), bS = mS(), [XO, gl] = ji(dd), [qO, Am] = ji(dd), KO = /* @__PURE__ */ at((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: l = !0 } = e, u = zm(t), [p, f] = w.useState(null), m = w.useRef(!1), g = Ln(a), y = ed(s);
  return w.useEffect(() => {
    const v = /* @__PURE__ */ at(() => {
      m.current = !0, document.addEventListener("pointerdown", k, { capture: !0, once: !0 }), document.addEventListener("pointermove", k, { capture: !0, once: !0 });
    }, "handleKeyDown"), k = /* @__PURE__ */ at(() => m.current = !1, "handlePointer");
    return document.addEventListener("keydown", v, { capture: !0 }), () => {
      document.removeEventListener("keydown", v, { capture: !0 }), document.removeEventListener("pointerdown", k, { capture: !0 }), document.removeEventListener("pointermove", k, { capture: !0 });
    };
  }, []), w.useEffect(() => {
    if (!r)
      return;
    const v = /* @__PURE__ */ at(() => g(!1), "handleBlur");
    return window.addEventListener("blur", v), () => window.removeEventListener("blur", v);
  }, [r, g]), /* @__PURE__ */ h.jsx(sd, { ...u, children: /* @__PURE__ */ h.jsx(
    XO,
    {
      scope: t,
      open: r,
      onOpenChange: g,
      content: p,
      onContentChange: f,
      children: /* @__PURE__ */ h.jsx(
        qO,
        {
          scope: t,
          onClose: w.useCallback(() => g(!1), [g]),
          isUsingKeyboardRef: m,
          dir: y,
          modal: l,
          children: i
        }
      )
    }
  ) });
}, "Menu"), QO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ at(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = zm(i);
    return /* @__PURE__ */ h.jsx(ad, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), kS = "MenuPortal", [ZO, JO] = ji(kS, {
  forceMount: void 0
}), e6 = /* @__PURE__ */ at((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = gl(kS, t);
  return /* @__PURE__ */ h.jsx(ZO, { scope: t, forceMount: r, children: /* @__PURE__ */ h.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ h.jsx(hl, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), jo = "MenuContent", [t6, _S] = ji(jo), n6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ at(function(t, r) {
    const i = JO(jo, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, l = gl(jo, t.__scopeMenu), u = Am(jo, t.__scopeMenu);
    return /* @__PURE__ */ h.jsx(bh.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: /* @__PURE__ */ h.jsx(bh.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ h.jsx(r6, { ...a, ref: r }) : /* @__PURE__ */ h.jsx(o6, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), r6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ at(function(t, r) {
    const i = gl(jo, t.__scopeMenu), s = w.useRef(null), a = Ye(r, s);
    return w.useEffect(() => {
      const l = s.current;
      if (l) return Zu(l);
    }, []), /* @__PURE__ */ h.jsx(
      SS,
      {
        ...t,
        ref: a,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        disableOutsideScroll: !0,
        onFocusOutside: De(
          t.onFocusOutside,
          (l) => l.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => i.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), o6 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ at(function(t, r) {
  const i = gl(jo, t.__scopeMenu);
  return /* @__PURE__ */ h.jsx(
    SS,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), i6 = /* @__PURE__ */ or("MenuContent.ScrollLock"), SS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ at(function(t, r) {
    const {
      __scopeMenu: i,
      loop: s = !1,
      trapFocus: a,
      onOpenAutoFocus: l,
      onCloseAutoFocus: u,
      disableOutsidePointerEvents: p,
      onEntryFocus: f,
      onEscapeKeyDown: m,
      onPointerDownOutside: g,
      onFocusOutside: y,
      onInteractOutside: v,
      onDismiss: k,
      disableOutsideScroll: b,
      ..._
    } = t, C = gl(jo, i), M = Am(jo, i), E = zm(i), N = bS(i), T = YO(i), [P, A] = w.useState(null), $ = w.useRef(null), [H, J] = w.useState(null);
    Ku(H);
    const { nodes: Y, registry: ee } = qu(), W = !!(a || b), R = Ye(
      r,
      $,
      C.onContentChange,
      J
    ), B = w.useRef(0), F = w.useRef(""), U = w.useRef(0), L = w.useRef(null), D = w.useRef("right"), O = w.useRef(0), I = w.useMemo(
      () => b ? [$, ...Y.map((Q) => ({ current: Q }))] : [],
      [$, Y, b]
    ), z = b ? ml : w.Fragment, ne = b ? {
      as: i6,
      allowPinchZoom: !0,
      shards: I
    } : void 0, G = /* @__PURE__ */ at((Q) => {
      var ye, Ie;
      const ae = F.current + Q, K = T().filter((Ae) => !Ae.disabled), ie = document.activeElement, Z = (ye = K.find((Ae) => Ae.ref.current === ie)) == null ? void 0 : ye.textValue, ue = K.map((Ae) => Ae.textValue), le = PS(ue, ae, Z), fe = (Ie = K.find((Ae) => Ae.textValue === le)) == null ? void 0 : Ie.ref.current;
      function ce(Ae) {
        F.current = Ae, window.clearTimeout(B.current), Ae !== "" && (B.current = window.setTimeout(() => ce(""), 1e3));
      }
      at(ce, "updateSearch"), ce(ae), fe && setTimeout(() => fe.focus());
    }, "handleTypeaheadSearch");
    w.useEffect(() => () => window.clearTimeout(B.current), []), Vs();
    const q = w.useCallback((Q) => {
      var K, ie;
      return D.current === ((K = L.current) == null ? void 0 : K.side) && RS(Q, (ie = L.current) == null ? void 0 : ie.area);
    }, []);
    return /* @__PURE__ */ h.jsx(
      t6,
      {
        scope: i,
        searchRef: F,
        onItemEnter: w.useCallback(
          (Q) => {
            q(Q) && Q.preventDefault();
          },
          [q]
        ),
        onItemLeave: w.useCallback(
          (Q) => {
            var ae;
            q(Q) || ((ae = $.current) == null || ae.focus(), A(null));
          },
          [q]
        ),
        onTriggerLeave: w.useCallback(
          (Q) => {
            q(Q) && Q.preventDefault();
          },
          [q]
        ),
        pointerGraceTimerRef: U,
        onPointerGraceIntentChange: w.useCallback((Q) => {
          L.current = Q;
        }, []),
        children: /* @__PURE__ */ h.jsx(Xu, { registry: W ? ee : null, children: /* @__PURE__ */ h.jsx(z, { ...ne, children: /* @__PURE__ */ h.jsx(
          Gu,
          {
            asChild: !0,
            trapped: a,
            branches: Y,
            onMountAutoFocus: De(l, (Q) => {
              var ae;
              Q.preventDefault(), (ae = $.current) == null || ae.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: u,
            children: /* @__PURE__ */ h.jsx(
              pl,
              {
                asChild: !0,
                disableOutsidePointerEvents: p,
                onEscapeKeyDown: m,
                onPointerDownOutside: g,
                onFocusOutside: y,
                onInteractOutside: v,
                onDismiss: k,
                children: /* @__PURE__ */ h.jsx(
                  OO,
                  {
                    asChild: !0,
                    ...N,
                    dir: M.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: P,
                    onCurrentTabStopIdChange: A,
                    onEntryFocus: De(f, (Q) => {
                      M.isUsingKeyboardRef.current || Q.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ h.jsx(
                      ld,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": CS(C.open),
                        "data-radix-menu-content": "",
                        dir: M.dir,
                        ...E,
                        ..._,
                        ref: R,
                        style: { outline: "none", ..._.style },
                        onKeyDown: De(_.onKeyDown, (Q) => {
                          const K = Q.target.closest("[data-radix-menu-content]") === Q.currentTarget, ie = Q.ctrlKey || Q.altKey || Q.metaKey, Z = Q.key.length === 1;
                          K && (Q.key === "Tab" && Q.preventDefault(), !ie && Z && G(Q.key));
                          const ue = $.current;
                          if (Q.target !== ue || !WO.includes(Q.key)) return;
                          Q.preventDefault();
                          const fe = T().filter((ce) => !ce.disabled).map((ce) => ce.ref.current);
                          xS.includes(Q.key) && fe.reverse(), MS(fe);
                        }),
                        onBlur: De(t.onBlur, (Q) => {
                          Q.currentTarget.contains(Q.target) || (window.clearTimeout(B.current), F.current = "");
                        }),
                        onPointerMove: De(
                          t.onPointerMove,
                          Pu((Q) => {
                            const ae = Q.target, K = O.current !== Q.clientX;
                            if (Q.currentTarget.contains(ae) && K) {
                              const ie = Q.clientX > O.current ? "right" : "left";
                              D.current = ie, O.current = Q.clientX;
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
), kh = "MenuItem", Rx = "menu.itemSelect", s6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ at(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, l = w.useRef(null), u = Am(kh, t.__scopeMenu), p = _S(kh, t.__scopeMenu), f = Ye(r, l), m = w.useRef(!1), g = /* @__PURE__ */ at(() => {
      const y = l.current;
      if (!i && y) {
        const v = new CustomEvent(Rx, { bubbles: !0, cancelable: !0 });
        y.addEventListener(Rx, (k) => s == null ? void 0 : s(k), { once: !0 }), xm(y, v), v.defaultPrevented ? m.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ h.jsx(
      a6,
      {
        ...a,
        ref: f,
        disabled: i,
        onClick: De(t.onClick, g),
        onPointerDown: (y) => {
          var v;
          (v = t.onPointerDown) == null || v.call(t, y), m.current = !0;
        },
        onPointerUp: De(t.onPointerUp, (y) => {
          var v;
          m.current || (v = y.currentTarget) == null || v.click();
        }),
        onKeyDown: De(t.onKeyDown, (y) => {
          i || y.target !== y.currentTarget || p.searchRef.current !== "" && y.key === " " || BO.includes(y.key) && (y.currentTarget.click(), y.preventDefault());
        })
      }
    );
  }, "MenuItem")
), a6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ at(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...l } = t, u = _S(kh, i), p = bS(i), f = w.useRef(null), m = Ye(r, f), [g, y] = w.useState(!1), [v, k] = w.useState("");
    return w.useEffect(() => {
      const b = f.current;
      b && k((b.textContent ?? "").trim());
    }, [l.children]), /* @__PURE__ */ h.jsx(
      bh.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? v,
        children: /* @__PURE__ */ h.jsx(FO, { asChild: !0, ...p, focusable: !s, children: /* @__PURE__ */ h.jsx(
          Ge.div,
          {
            role: "menuitem",
            "data-highlighted": g ? "" : void 0,
            "aria-disabled": s || void 0,
            "data-disabled": s ? "" : void 0,
            ...l,
            ref: m,
            onPointerMove: De(
              t.onPointerMove,
              Pu((b) => {
                s ? u.onItemLeave(b) : (u.onItemEnter(b), b.defaultPrevented || b.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: De(
              t.onPointerLeave,
              Pu((b) => u.onItemLeave(b))
            ),
            onFocus: De(t.onFocus, () => y(!0)),
            onBlur: De(t.onBlur, () => y(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), l6 = "MenuRadioGroup", [AL, OL] = ji(
  l6,
  { value: void 0, onValueChange: /* @__PURE__ */ at(() => {
  }, "onValueChange") }
), c6 = "MenuItemIndicator", [$L, LL] = ji(
  c6,
  { checked: !1 }
), u6 = "MenuSub", [FL, HL] = ji(u6);
function CS(e) {
  return e ? "open" : "closed";
}
at(CS, "getOpenState");
function ES(e) {
  return e === "indeterminate";
}
at(ES, "isIndeterminate");
function d6(e) {
  return ES(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
at(d6, "getCheckedState");
function MS(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
at(MS, "focusFirst");
function NS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
at(NS, "wrapArray");
function PS(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let l = NS(e, Math.max(a, 0));
  s.length === 1 && (l = l.filter((f) => f !== r));
  const p = l.find(
    (f) => f.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
at(PS, "getNextMatch");
function jS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, l = t.length - 1; a < t.length; l = a++) {
    const u = t[a], p = t[l], f = u.x, m = u.y, g = p.x, y = p.y;
    m > i != y > i && r < (g - f) * (i - m) / (y - m) + f && (s = !s);
  }
  return s;
}
at(jS, "isPointInPolygon");
function RS(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return jS(r, t);
}
at(RS, "isPointerInGraceArea");
function Pu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
at(Pu, "whenMouse");
var f6 = Object.defineProperty, yl = (e, t) => f6(e, "name", { value: t, configurable: !0 }), Om = "DropdownMenu", [p6, VL] = /* @__PURE__ */ Fn(
  Om,
  [wS]
), vl = wS(), [h6, IS] = p6(Om), m6 = /* @__PURE__ */ yl((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: l,
    modal: u = !0
  } = e, p = vl(t), f = w.useRef(null), [m, g] = Gr({
    prop: s,
    defaultProp: a ?? !1,
    onChange: l,
    caller: Om
  });
  return /* @__PURE__ */ h.jsx(
    h6,
    {
      scope: t,
      triggerId: It(),
      triggerRef: f,
      contentId: It(),
      open: m,
      onOpenChange: g,
      onOpenToggle: w.useCallback(() => g((y) => !y), [g]),
      modal: u,
      children: /* @__PURE__ */ h.jsx(KO, { ...p, open: m, onOpenChange: g, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), g6 = "DropdownMenuTrigger", y6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yl(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, l = IS(g6, i), u = vl(i), p = Ye(r, l.triggerRef);
    return /* @__PURE__ */ h.jsx(QO, { asChild: !0, ...u, children: /* @__PURE__ */ h.jsx(
      Ge.button,
      {
        type: "button",
        id: l.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": l.open,
        "aria-controls": l.open ? l.contentId : void 0,
        "data-state": l.open ? "open" : "closed",
        "data-disabled": s ? "" : void 0,
        disabled: s,
        ...a,
        ref: p,
        onPointerDown: De(t.onPointerDown, (f) => {
          !s && f.button === 0 && f.ctrlKey === !1 && (l.onOpenToggle(), l.open || f.preventDefault());
        }),
        onKeyDown: De(t.onKeyDown, (f) => {
          s || (["Enter", " "].includes(f.key) && l.onOpenToggle(), f.key === "ArrowDown" && l.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(f.key) && f.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), v6 = /* @__PURE__ */ yl((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = vl(t);
  return /* @__PURE__ */ h.jsx(e6, { ...i, ...r });
}, "DropdownMenuPortal"), x6 = "DropdownMenuContent", w6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yl(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = IS(x6, i), l = vl(i), u = w.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      n6,
      {
        id: a.contentId,
        "aria-labelledby": a.triggerId,
        ...l,
        ...s,
        ref: r,
        onCloseAutoFocus: De(t.onCloseAutoFocus, (p) => {
          var f;
          u.current || (f = a.triggerRef.current) == null || f.focus(), u.current = !1, p.preventDefault();
        }),
        onInteractOutside: De(t.onInteractOutside, (p) => {
          const f = p.detail.originalEvent, m = f.button === 0 && f.ctrlKey === !0, g = f.button === 2 || m;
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
), b6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yl(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = vl(i);
    return /* @__PURE__ */ h.jsx(s6, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), k6 = Object.defineProperty, Zr = (e, t) => k6(e, "name", { value: t, configurable: !0 }), $m = "Popover", [TS, BL] = /* @__PURE__ */ Fn($m, [
  Lo
]), Lm = Lo(), [_6, Ws] = TS($m), S6 = /* @__PURE__ */ Zr((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: l = !1
  } = e, u = Lm(t), p = w.useRef(null), [f, m] = w.useState(!1), [g, y] = w.useState(0), [v, k] = w.useState(0), [b, _] = Gr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: $m
  });
  return /* @__PURE__ */ h.jsx(sd, { ...u, children: /* @__PURE__ */ h.jsx(
    _6,
    {
      scope: t,
      contentId: It(),
      titleId: It(),
      descriptionId: It(),
      titlePresent: g > 0,
      descriptionPresent: v > 0,
      setTitleCount: y,
      setDescriptionCount: k,
      triggerRef: p,
      open: b,
      onOpenChange: _,
      onOpenToggle: w.useCallback(() => _((C) => !C), [_]),
      hasCustomAnchor: f,
      onCustomAnchorAdd: w.useCallback(() => m(!0), []),
      onCustomAnchorRemove: w.useCallback(() => m(!1), []),
      modal: l,
      children: r
    }
  ) });
}, "Popover"), C6 = "PopoverTrigger", E6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Zr(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = Ws(C6, i), l = Lm(i), u = Ye(r, a.triggerRef), p = /* @__PURE__ */ h.jsx(
      Ge.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": Fm(a.open),
        ...s,
        ref: u,
        onClick: De(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? p : /* @__PURE__ */ h.jsx(ad, { asChild: !0, ...l, children: p });
  }, "PopoverTrigger")
), DS = "PopoverPortal", [M6, N6] = TS(DS, {
  forceMount: void 0
}), P6 = /* @__PURE__ */ Zr((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = Ws(DS, t);
  return /* @__PURE__ */ h.jsx(M6, { scope: t, forceMount: r, children: /* @__PURE__ */ h.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ h.jsx(hl, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), nl = "PopoverContent", j6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zr(function(t, r) {
    const i = N6(nl, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, l = Ws(nl, t.__scopePopover);
    return /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: l.modal ? /* @__PURE__ */ h.jsx(I6, { ...a, ref: r }) : /* @__PURE__ */ h.jsx(T6, { ...a, ref: r }) });
  }, "PopoverContent")
), R6 = /* @__PURE__ */ or("PopoverContent.RemoveScroll"), I6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zr(function(t, r) {
    const i = Ws(nl, t.__scopePopover), s = w.useRef(null), a = Ye(r, s), l = w.useRef(!1), { nodes: u, registry: p } = qu();
    return w.useEffect(() => {
      const f = s.current;
      if (f) return Zu(f);
    }, []), /* @__PURE__ */ h.jsx(
      ml,
      {
        as: R6,
        allowPinchZoom: !0,
        shards: w.useMemo(
          () => [s, ...u.map((f) => ({ current: f }))],
          [s, u]
        ),
        children: /* @__PURE__ */ h.jsx(
          zS,
          {
            ...t,
            ref: a,
            branchNodes: u,
            branchRegistry: p,
            trapFocus: i.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: De(t.onCloseAutoFocus, (f) => {
              var m;
              f.preventDefault(), l.current || (m = i.triggerRef.current) == null || m.focus();
            }),
            onPointerDownOutside: De(
              t.onPointerDownOutside,
              (f) => {
                const m = f.detail.originalEvent, g = m.button === 0 && m.ctrlKey === !0, y = m.button === 2 || g;
                l.current = y;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: De(
              t.onFocusOutside,
              (f) => f.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), T6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zr(function(t, r) {
    const i = Ws(nl, t.__scopePopover), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      zS,
      {
        ...t,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (l) => {
          var u, p;
          (u = t.onCloseAutoFocus) == null || u.call(t, l), l.defaultPrevented || (s.current || (p = i.triggerRef.current) == null || p.focus(), l.preventDefault()), s.current = !1, a.current = !1;
        },
        onInteractOutside: (l) => {
          var f, m;
          (f = t.onInteractOutside) == null || f.call(t, l), l.defaultPrevented || (s.current = !0, l.detail.originalEvent.type === "pointerdown" && (a.current = !0));
          const u = l.target;
          ((m = i.triggerRef.current) == null ? void 0 : m.contains(u)) && l.preventDefault(), l.detail.originalEvent.type === "focusin" && a.current && l.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), zS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zr(function(t, r) {
    const {
      __scopePopover: i,
      trapFocus: s,
      onOpenAutoFocus: a,
      onCloseAutoFocus: l,
      disableOutsidePointerEvents: u,
      onEscapeKeyDown: p,
      onPointerDownOutside: f,
      onFocusOutside: m,
      onInteractOutside: g,
      "aria-describedby": y,
      branchNodes: v,
      branchRegistry: k,
      ...b
    } = t, _ = Ws(nl, i), C = Lm(i), [M, E] = w.useState(null), N = Ye(r, E);
    return Ku(M), Vs(), /* @__PURE__ */ h.jsx(Xu, { registry: k, children: /* @__PURE__ */ h.jsx(
      Gu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: v,
        onMountAutoFocus: a,
        onUnmountAutoFocus: l,
        children: /* @__PURE__ */ h.jsx(
          pl,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: g,
            onEscapeKeyDown: p,
            onPointerDownOutside: f,
            onFocusOutside: m,
            onDismiss: () => _.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ h.jsx(
              ld,
              {
                "data-state": Fm(_.open),
                role: "dialog",
                id: _.contentId,
                "aria-labelledby": _.titlePresent ? _.titleId : void 0,
                "aria-describedby": _.descriptionPresent ? AS(y, _.descriptionId) : y,
                ...C,
                ...b,
                ref: N,
                style: {
                  ...b.style,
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
function Fm(e) {
  return e ? "open" : "closed";
}
Zr(Fm, "getState");
function AS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Zr(AS, "concatAriaDescribedby");
var D6 = Object.defineProperty, z6 = (e, t) => D6(e, "name", { value: t, configurable: !0 });
function _h(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
z6(_h, "clamp");
var A6 = Object.defineProperty, O6 = (e, t) => A6(e, "name", { value: t, configurable: !0 }), OS = Object.freeze({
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
}), $6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ O6(function(t, r) {
    return /* @__PURE__ */ h.jsx(
      Ge.span,
      {
        ...t,
        ref: r,
        style: { ...OS, ...t.style }
      }
    );
  }, "VisuallyHidden")
), L6 = Object.defineProperty, et = (e, t) => L6(e, "name", { value: t, configurable: !0 }), Ix = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, F6 = {
  RTL: "rtl"
}, H6 = [" ", "Enter", "ArrowUp", "ArrowDown"], V6 = [" ", "Enter"], Os = "Select", [fd, Hm, B6] = /* @__PURE__ */ Ju(Os), [Ri, UL] = /* @__PURE__ */ Fn(Os, [
  B6,
  Lo
]), Vm = Lo(), [U6, Fo] = Ri(Os), [W6, Y6] = Ri(Os);
function $S(e) {
  const {
    __scopeSelect: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    value: l,
    defaultValue: u,
    onValueChange: p,
    dir: f,
    name: m,
    autoComplete: g,
    disabled: y,
    required: v,
    form: k,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: b
  } = e, _ = Vm(t), [C, M] = w.useState(null), [E, N] = w.useState(null), [T, P] = w.useState(!1), A = ed(f), [$, H] = Gr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Os
  }), [J, Y] = Gr({
    prop: l,
    defaultProp: u,
    onChange: p,
    caller: Os
  }), ee = w.useRef(null), W = w.useRef(!1), [R, B] = w.useState(null), F = /* @__PURE__ */ et((Q) => {
    B({
      value: Q,
      hasConsumerStoppedPropagation: W.current
    }), Y(Q);
  }, "handleUserSelect"), U = w.useRef(J);
  w.useEffect(() => {
    const Q = k ? C == null ? void 0 : C.ownerDocument.getElementById(k) : C == null ? void 0 : C.form;
    if (Q instanceof HTMLFormElement) {
      const ae = /* @__PURE__ */ et(() => Y(U.current), "reset");
      return Q.addEventListener("reset", ae), () => Q.removeEventListener("reset", ae);
    }
  }, [k, C, Y]);
  const L = C ? !!k || !!C.closest("form") : !0, [D, O] = w.useState(/* @__PURE__ */ new Set()), I = It(), z = Array.from(D).map((Q) => Q.props.value).join(";"), ne = w.useCallback((Q) => {
    O((ae) => new Set(ae).add(Q));
  }, []), G = w.useCallback((Q) => {
    O((ae) => {
      const K = new Set(ae);
      return K.delete(Q), K;
    });
  }, []), q = {
    required: v,
    trigger: C,
    onTriggerChange: M,
    valueNode: E,
    onValueNodeChange: N,
    valueNodeHasChildren: T,
    onValueNodeHasChildrenChange: P,
    contentId: I,
    value: J,
    onValueChange: Y,
    hasConsumerStoppedPropagationRef: W,
    userSelection: R,
    onUserSelect: F,
    open: $,
    onOpenChange: H,
    dir: A,
    triggerPointerDownPosRef: ee,
    disabled: y,
    name: m,
    autoComplete: g,
    form: k,
    nativeOptions: D,
    nativeSelectKey: z,
    isFormControl: L
  };
  return /* @__PURE__ */ h.jsx(sd, { ..._, children: /* @__PURE__ */ h.jsx(U6, { scope: t, ...q, children: /* @__PURE__ */ h.jsx(fd.Provider, { scope: t, children: /* @__PURE__ */ h.jsx(
    W6,
    {
      scope: t,
      onNativeOptionAdd: ne,
      onNativeOptionRemove: G,
      children: HS(b) ? b(q) : r
    }
  ) }) }) });
}
et($S, "SelectProvider");
var G6 = /* @__PURE__ */ et((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ h.jsx(
    $S,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ h.jsx(
          y8,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), X6 = "SelectTrigger", q6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, l = Vm(i), u = Fo(X6, i), p = u.disabled || s, f = Ye(r, u.onTriggerChange), m = Hm(i), g = w.useRef("touch"), [y, v, k] = Bm((_) => {
      const C = m().filter((N) => !N.disabled), M = C.find((N) => N.value === u.value), E = Um(C, _, M);
      E !== void 0 && u.onUserSelect(E.value);
    }), b = /* @__PURE__ */ et((_) => {
      p || (u.onOpenChange(!0), k()), _ && (u.triggerPointerDownPosRef.current = {
        x: Math.round(_.pageX),
        y: Math.round(_.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ h.jsx(ad, { asChild: !0, ...l, children: /* @__PURE__ */ h.jsx(
      Ge.button,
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
        "data-placeholder": xl(u.value) ? "" : void 0,
        ...a,
        ref: f,
        onClick: De(a.onClick, (_) => {
          _.currentTarget.focus(), g.current !== "mouse" && b(_);
        }),
        onPointerDown: De(a.onPointerDown, (_) => {
          g.current = _.pointerType;
          const C = _.target;
          C.hasPointerCapture(_.pointerId) && C.releasePointerCapture(_.pointerId), _.button === 0 && _.ctrlKey === !1 && _.pointerType === "mouse" && (b(_), _.preventDefault());
        }),
        onKeyDown: De(a.onKeyDown, (_) => {
          const C = y.current !== "";
          !(_.ctrlKey || _.altKey || _.metaKey) && _.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = _.isPropagationStopped(), v(_.key)), !(C && _.key === " ") && H6.includes(_.key) && (b(), _.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), K6 = "SelectValue", Q6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: l, placeholder: u = "", ...p } = t, f = Fo(K6, i), { onValueNodeHasChildrenChange: m } = f, g = l !== void 0, y = Ye(r, f.onValueNodeChange);
    bt(() => {
      m(g);
    }, [m, g]);
    const v = xl(f.value);
    return /* @__PURE__ */ h.jsx(
      Ge.span,
      {
        ...p,
        asChild: v ? !1 : p.asChild,
        ref: y,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ h.jsx(w.Fragment, { children: v ? u : l }, v ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), Z6 = "SelectPortal", [J6, e8] = Ri(Z6, {
  forceMount: void 0
}), t8 = /* @__PURE__ */ et((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ h.jsx(J6, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ h.jsx(hl, { asChild: !0, ...i }) });
}, "SelectPortal"), Ci = "SelectContent", n8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const i = e8(Ci, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, l = Fo(Ci, t.__scopeSelect), [u, p] = w.useState();
    return bt(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: ({ present: f }) => f ? /* @__PURE__ */ h.jsx(i8, { ...a, ref: r }) : /* @__PURE__ */ h.jsx(r8, { ...a, fragment: u }) });
  }, "SelectContent")
), r8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? Fs.createPortal(
    /* @__PURE__ */ h.jsx(LS, { scope: i, children: /* @__PURE__ */ h.jsx(fd.Slot, { scope: i, children: /* @__PURE__ */ h.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), Kn = 10, [LS, pd] = Ri(Ci), o8 = /* @__PURE__ */ or("SelectContent.RemoveScroll"), i8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = Ix.ItemAligned,
      onCloseAutoFocus: a,
      onEscapeKeyDown: l,
      onPointerDownOutside: u,
      //
      // PopperContent props
      side: p,
      sideOffset: f,
      align: m,
      alignOffset: g,
      arrowPadding: y,
      collisionBoundary: v,
      collisionPadding: k,
      sticky: b,
      hideWhenDetached: _,
      avoidCollisions: C,
      //
      ...M
    } = t, E = Fo(Ci, i), [N, T] = w.useState(null), [P, A] = w.useState(null), $ = Ye(r, T), [H, J] = w.useState(null), [Y, ee] = w.useState(
      null
    ), W = Hm(i), [R, B] = w.useState(!1), F = w.useRef(!1), U = w.useRef(!1), L = w.useRef(!1);
    w.useEffect(() => {
      if (N) return Zu(N);
    }, [N]), Vs();
    const D = w.useCallback(
      (Z) => {
        const [ue, ...le] = W().map((ye) => ye.ref.current), [fe] = le.slice(-1), ce = document.activeElement;
        for (const ye of Z)
          if (ye === ce || (ye == null || ye.scrollIntoView({ block: "nearest" }), ye === ue && P && (P.scrollTop = 0), ye === fe && P && (P.scrollTop = P.scrollHeight), ye == null || ye.focus(), document.activeElement !== ce)) return;
      },
      [W, P]
    ), O = w.useCallback(
      () => D([H, N]),
      [D, H, N]
    );
    w.useEffect(() => {
      R && O();
    }, [R, O]);
    const { onOpenChange: I, triggerPointerDownPosRef: z } = E;
    w.useEffect(() => {
      if (N) {
        let Z = { x: 0, y: 0 };
        const ue = /* @__PURE__ */ et((fe) => {
          var ce, ye;
          Z = {
            x: Math.abs(Math.round(fe.pageX) - (((ce = z.current) == null ? void 0 : ce.x) ?? 0)),
            y: Math.abs(Math.round(fe.pageY) - (((ye = z.current) == null ? void 0 : ye.y) ?? 0))
          };
        }, "handlePointerMove"), le = /* @__PURE__ */ et((fe) => {
          Z.x <= 10 && Z.y <= 10 ? fe.preventDefault() : fe.composedPath().includes(N) || I(!1), document.removeEventListener("pointermove", ue), z.current = null;
        }, "handlePointerUp");
        return z.current !== null && (document.addEventListener("pointermove", ue), document.addEventListener("pointerup", le, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", ue), document.removeEventListener("pointerup", le, { capture: !0 });
        };
      }
    }, [N, I, z]), w.useEffect(() => {
      const Z = /* @__PURE__ */ et(() => I(!1), "close");
      return window.addEventListener("blur", Z), window.addEventListener("resize", Z), () => {
        window.removeEventListener("blur", Z), window.removeEventListener("resize", Z);
      };
    }, [I]);
    const [ne, G] = Bm((Z) => {
      const ue = W().filter((ce) => !ce.disabled), le = ue.find((ce) => ce.ref.current === document.activeElement), fe = Um(ue, Z, le);
      fe && setTimeout(() => {
        var ce;
        return (ce = fe.ref.current) == null ? void 0 : ce.focus();
      });
    }), q = w.useCallback(
      (Z, ue, le) => {
        const fe = !U.current;
        fe && (U.current = !0);
        const ce = !F.current && !le;
        E.value !== void 0 && E.value === ue || ce ? (J(Z), ce && (F.current = !0)) : fe && J(Z);
      },
      [E.value]
    ), Q = w.useCallback(() => N == null ? void 0 : N.focus(), [N]), ae = w.useCallback(
      (Z, ue, le) => {
        if (!Z) return;
        const fe = !L.current;
        fe && (L.current = !0);
        const ce = !F.current && !le;
        (E.value !== void 0 && E.value === ue || ce || fe) && ee(Z);
      },
      [E.value]
    ), K = s === Ix.Popper ? Tx : s8, ie = K === Tx ? {
      side: p,
      sideOffset: f,
      align: m,
      alignOffset: g,
      arrowPadding: y,
      collisionBoundary: v,
      collisionPadding: k,
      sticky: b,
      hideWhenDetached: _,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ h.jsx(
      LS,
      {
        scope: i,
        content: N,
        viewport: P,
        onViewportChange: A,
        itemRefCallback: q,
        selectedItem: H,
        onItemLeave: Q,
        itemTextRefCallback: ae,
        focusSelectedItem: O,
        selectedItemText: Y,
        position: s,
        isPositioned: R,
        searchRef: ne,
        children: /* @__PURE__ */ h.jsx(ml, { as: o8, allowPinchZoom: !0, children: /* @__PURE__ */ h.jsx(
          Gu,
          {
            asChild: !0,
            trapped: E.open,
            onMountAutoFocus: (Z) => {
              Z.preventDefault();
            },
            onUnmountAutoFocus: De(a, (Z) => {
              var ue;
              (ue = E.trigger) == null || ue.focus({ preventScroll: !0 }), Z.preventDefault();
            }),
            children: /* @__PURE__ */ h.jsx(
              pl,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: l,
                onPointerDownOutside: u,
                onFocusOutside: (Z) => Z.preventDefault(),
                onDismiss: () => E.onOpenChange(!1),
                children: /* @__PURE__ */ h.jsx(
                  K,
                  {
                    role: "listbox",
                    id: E.contentId,
                    "data-state": E.open ? "open" : "closed",
                    dir: E.dir,
                    onContextMenu: (Z) => Z.preventDefault(),
                    ...M,
                    ...ie,
                    onPlaced: () => B(!0),
                    ref: $,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...M.style
                    },
                    onKeyDown: De(M.onKeyDown, (Z) => {
                      const ue = Z.ctrlKey || Z.altKey || Z.metaKey;
                      if (Z.key === "Tab" && Z.preventDefault(), !ue && Z.key.length === 1 && G(Z.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(Z.key)) {
                        let fe = W().filter((ce) => !ce.disabled).map((ce) => ce.ref.current);
                        if (["ArrowUp", "End"].includes(Z.key) && (fe = fe.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(Z.key)) {
                          const ce = Z.target, ye = fe.indexOf(ce);
                          fe = fe.slice(ye + 1);
                        }
                        setTimeout(() => D(fe)), Z.preventDefault();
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
), s8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, l = Fo(Ci, i), u = pd(Ci, i), [p, f] = w.useState(null), [m, g] = w.useState(null), y = Ye(r, g), v = Hm(i), k = w.useRef(!1), b = w.useRef(!0), { viewport: _, selectedItem: C, selectedItemText: M, focusSelectedItem: E } = u, N = w.useCallback(() => {
    if (l.trigger && l.valueNode && p && m && _ && C && M) {
      const $ = l.trigger.getBoundingClientRect(), H = m.getBoundingClientRect(), J = l.valueNode.getBoundingClientRect(), Y = M.getBoundingClientRect();
      if (l.dir !== F6.RTL) {
        const le = Y.left - H.left, fe = J.left - le, ce = $.left - fe, ye = $.width + ce, Ie = Math.max(ye, H.width), Ae = window.innerWidth - Kn, Je = _h(fe, [
          Kn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Kn, Ae - Ie)
        ]);
        p.style.minWidth = ye + "px", p.style.left = Je + "px";
      } else {
        const le = H.right - Y.right, fe = window.innerWidth - J.right - le, ce = window.innerWidth - $.right - fe, ye = $.width + ce, Ie = Math.max(ye, H.width), Ae = window.innerWidth - Kn, Je = _h(fe, [
          Kn,
          Math.max(Kn, Ae - Ie)
        ]);
        p.style.minWidth = ye + "px", p.style.right = Je + "px";
      }
      const ee = v(), W = window.innerHeight - Kn * 2, R = _.scrollHeight, B = window.getComputedStyle(m), F = parseInt(B.borderTopWidth, 10), U = parseInt(B.paddingTop, 10), L = parseInt(B.borderBottomWidth, 10), D = parseInt(B.paddingBottom, 10), O = F + U + R + D + L, I = Math.min(C.offsetHeight * 5, O), z = window.getComputedStyle(_), ne = parseInt(z.paddingTop, 10), G = parseInt(z.paddingBottom, 10), q = $.top + $.height / 2 - Kn, Q = W - q, ae = C.offsetHeight / 2, K = C.offsetTop + ae, ie = F + U + K, Z = O - ie;
      if (ie <= q) {
        const le = ee.length > 0 && C === ee[ee.length - 1].ref.current;
        p.style.bottom = "0px";
        const fe = m.clientHeight - _.offsetTop - _.offsetHeight, ce = Math.max(
          Q,
          ae + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (le ? G : 0) + fe + L
        ), ye = ie + ce;
        p.style.height = ye + "px";
      } else {
        const le = ee.length > 0 && C === ee[0].ref.current;
        p.style.top = "0px";
        const ce = Math.max(
          q,
          F + _.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (le ? ne : 0) + ae
        ) + Z;
        p.style.height = ce + "px", _.scrollTop = ie - q + _.offsetTop;
      }
      p.style.margin = `${Kn}px 0`, p.style.minHeight = I + "px", p.style.maxHeight = W + "px", s == null || s(), requestAnimationFrame(() => k.current = !0);
    }
  }, [
    v,
    l.trigger,
    l.valueNode,
    p,
    m,
    _,
    C,
    M,
    l.dir,
    s
  ]);
  bt(() => N(), [N]);
  const [T, P] = w.useState();
  bt(() => {
    m && P(window.getComputedStyle(m).zIndex);
  }, [m]);
  const A = w.useCallback(
    ($) => {
      $ && b.current === !0 && (N(), E == null || E(), b.current = !1);
    },
    [N, E]
  );
  return /* @__PURE__ */ h.jsx(
    a8,
    {
      scope: i,
      contentWrapper: p,
      shouldExpandOnScrollRef: k,
      onScrollButtonChange: A,
      children: /* @__PURE__ */ h.jsx(
        "div",
        {
          ref: f,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: T
          },
          children: /* @__PURE__ */ h.jsx(
            Ge.div,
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
}, "SelectItemAlignedPosition")), Tx = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = Kn,
    ...l
  } = t, u = Vm(i);
  return /* @__PURE__ */ h.jsx(
    ld,
    {
      ...u,
      ...l,
      ref: r,
      align: s,
      collisionPadding: a,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...l.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [a8, l8] = Ri(Ci, {}), Dx = "SelectViewport", c8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, l = pd(Dx, i), u = l8(Dx, i), p = Ye(r, l.onViewportChange), f = w.useRef(0);
    return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ h.jsx(fd.Slot, { scope: i, children: /* @__PURE__ */ h.jsx(
        Ge.div,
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
          onScroll: De(a.onScroll, (m) => {
            const g = m.currentTarget, { contentWrapper: y, shouldExpandOnScrollRef: v } = u;
            if (v != null && v.current && y) {
              const k = Math.abs(f.current - g.scrollTop);
              if (k > 0) {
                const b = window.innerHeight - Kn * 2, _ = parseFloat(y.style.minHeight), C = parseFloat(y.style.height), M = Math.max(_, C);
                if (M < b) {
                  const E = M + k, N = Math.min(b, E), T = E - N;
                  y.style.height = N + "px", y.style.bottom === "0px" && (g.scrollTop = T > 0 ? T : 0, y.style.justifyContent = "flex-end");
                }
              }
            }
            f.current = g.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), u8 = "SelectGroup", [WL, YL] = Ri(u8), Sh = "SelectItem", [d8, FS] = Ri(Sh), f8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: l,
      ...u
    } = t, p = Fo(Sh, i), f = pd(Sh, i), m = p.value === s, [g, y] = w.useState(l ?? ""), [v, k] = w.useState(!1), b = Ln(
      (N) => {
        var T;
        return (T = f.itemRefCallback) == null ? void 0 : T.call(f, N, s, a);
      }
    ), _ = Ye(r, b), C = It(), M = w.useRef("touch");
    function E(N) {
      p.hasConsumerStoppedPropagationRef.current = N.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return et(E, "handleSelect"), /* @__PURE__ */ h.jsx(
      d8,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: m,
        onItemTextChange: w.useCallback((N) => {
          y((T) => T || ((N == null ? void 0 : N.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ h.jsx(
          fd.ItemSlot,
          {
            scope: i,
            value: s,
            disabled: a,
            textValue: g,
            children: /* @__PURE__ */ h.jsx(
              Ge.div,
              {
                role: "option",
                "aria-labelledby": C,
                "data-highlighted": v ? "" : void 0,
                "aria-selected": m && v,
                "data-state": m ? "checked" : "unchecked",
                "aria-disabled": a || void 0,
                "data-disabled": a ? "" : void 0,
                tabIndex: a ? void 0 : -1,
                ...u,
                ref: _,
                onFocus: De(u.onFocus, () => k(!0)),
                onBlur: De(u.onBlur, () => k(!1)),
                onClick: De(u.onClick, (N) => {
                  a || M.current !== "mouse" && E(N);
                }),
                onPointerUp: De(u.onPointerUp, (N) => {
                  a || M.current === "mouse" && E(N);
                }),
                onPointerDown: De(u.onPointerDown, (N) => {
                  M.current = N.pointerType;
                }),
                onPointerMove: De(u.onPointerMove, (N) => {
                  var T;
                  M.current = N.pointerType, a ? (T = f.onItemLeave) == null || T.call(f) : M.current === "mouse" && N.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: De(u.onPointerLeave, (N) => {
                  var T;
                  N.currentTarget === document.activeElement && ((T = f.onItemLeave) == null || T.call(f));
                }),
                onKeyDown: De(u.onKeyDown, (N) => {
                  var P;
                  a || N.target !== N.currentTarget || ((P = f.searchRef) == null ? void 0 : P.current) !== "" && N.key === " " || (V6.includes(N.key) && E(N), N.key === " " && N.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Yc = "SelectItemText", p8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...l } = t, u = Fo(Yc, i), p = pd(Yc, i), f = FS(Yc, i), m = Y6(Yc, i), [g, y] = w.useState(null), v = Ln(
      (E) => {
        var N;
        return (N = p.itemTextRefCallback) == null ? void 0 : N.call(p, E, f.value, f.disabled);
      }
    ), k = Ye(
      r,
      y,
      f.onItemTextChange,
      v
    ), b = g == null ? void 0 : g.textContent, _ = w.useMemo(
      () => /* @__PURE__ */ h.jsx("option", { value: f.value, disabled: f.disabled, children: b }, f.value),
      [f.disabled, f.value, b]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: M } = m;
    return bt(() => (C(_), () => M(_)), [C, M, _]), /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(Ge.span, { id: f.textId, ...l, ref: k }),
      f.isSelected && u.valueNode && !u.valueNodeHasChildren && !xl(u.value) ? Fs.createPortal(l.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), h8 = "SelectItemIndicator", m8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return FS(h8, i).isSelected ? /* @__PURE__ */ h.jsx(Ge.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), g8 = "SelectBubbleInput", y8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function({ __scopeSelect: t, ...r }, i) {
    const s = Fo(g8, t), { value: a, onValueChange: l, required: u, disabled: p, name: f, autoComplete: m, form: g, userSelection: y } = s, { nativeOptions: v, nativeSelectKey: k } = s, b = w.useRef(null), _ = Ye(i, b), C = a ?? "", M = w.useRef(C), E = w.useRef(y), N = w.useRef(!1), T = Array.from(v).some(
      (P) => (P.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const P = b.current;
      if (!P) return;
      const A = window.HTMLSelectElement.prototype, H = Object.getOwnPropertyDescriptor(
        A,
        "value"
      ).set, J = y !== null && y !== E.current;
      E.current = y;
      const Y = M.current !== C;
      M.current = C;
      const ee = J && Y;
      if (J && !Y && y.value !== C && !y.hasConsumerStoppedPropagation && H) {
        N.current = !0;
        try {
          H.call(P, y.value), P.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          N.current = !1, H.call(P, C);
        }
        return;
      }
      const W = ee && !y.hasConsumerStoppedPropagation;
      if (Y && H) {
        const R = new Event("change", { bubbles: W });
        H.call(P, C), P.dispatchEvent(R);
      }
    }, [C, y]), /* @__PURE__ */ h.jsxs(
      Ge.select,
      {
        "aria-hidden": !0,
        required: u,
        tabIndex: -1,
        name: f,
        autoComplete: m,
        disabled: p,
        form: g,
        onChange: (P) => {
          N.current || l(P.target.value);
        },
        ...r,
        style: { ...OS, ...r.style },
        ref: _,
        defaultValue: C,
        children: [
          xl(a) && !T ? /* @__PURE__ */ h.jsx("option", { value: "" }) : null,
          Array.from(v)
        ]
      },
      k
    );
  }, "SelectBubbleInput")
);
function HS(e) {
  return typeof e == "function";
}
et(HS, "isFunction");
function xl(e) {
  return e === "" || e === void 0;
}
et(xl, "shouldShowPlaceholder");
function Bm(e) {
  const t = Ln(e), r = w.useRef(""), i = w.useRef(0), s = w.useCallback(
    (l) => {
      const u = r.current + l;
      t(u);
      function p(f) {
        r.current = f, window.clearTimeout(i.current), f !== "" && (i.current = window.setTimeout(() => p(""), 1e3));
      }
      et(p, "updateSearch"), p(u);
    },
    [t]
  ), a = w.useCallback(() => {
    r.current = "", window.clearTimeout(i.current);
  }, []);
  return w.useEffect(() => () => window.clearTimeout(i.current), []), [r, s, a];
}
et(Bm, "useTypeaheadSearch");
function Um(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let l = VS(e, Math.max(a, 0));
  s.length === 1 && (l = l.filter((f) => f !== r));
  const p = l.find(
    (f) => f.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
et(Um, "findNextItem");
function VS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
et(VS, "wrapArray");
var v8 = Object.defineProperty, To = (e, t) => v8(e, "name", { value: t, configurable: !0 }), Wm = "Switch", [x8, GL] = /* @__PURE__ */ Fn(Wm), [w8, Ym] = x8(Wm);
function BS(e) {
  const {
    __scopeSwitch: t,
    checked: r,
    children: i,
    defaultChecked: s,
    disabled: a,
    form: l,
    name: u,
    onCheckedChange: p,
    required: f,
    value: m = "on",
    // @ts-expect-error
    internal_do_not_use_render: g
  } = e, [y, v] = Gr({
    prop: r,
    defaultProp: s ?? !1,
    onChange: p,
    caller: Wm
  }), [k, b] = w.useState(null), [_, C] = w.useState(null), [M, E] = w.useState(null), N = k ? !!l || !!k.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), T = {
    checked: y,
    setChecked: v,
    disabled: a,
    control: k,
    setControl: b,
    name: u,
    form: l,
    value: m,
    userClick: M,
    onUserClick: E,
    required: f,
    defaultChecked: s,
    isFormControl: N,
    bubbleInput: _,
    setBubbleInput: C
  };
  return /* @__PURE__ */ h.jsx(w8, { scope: t, ...T, children: US(g) ? g(T) : i });
}
To(BS, "SwitchProvider");
var b8 = "SwitchTrigger", k8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ To(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      form: l,
      value: u,
      disabled: p,
      checked: f,
      required: m,
      setControl: g,
      setChecked: y,
      onUserClick: v,
      isFormControl: k,
      bubbleInput: b
    } = Ym(b8, t), _ = Ye(s, g), C = w.useRef(f);
    return w.useEffect(() => {
      const M = l ? a == null ? void 0 : a.ownerDocument.getElementById(l) : a == null ? void 0 : a.form;
      if (M instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ To(() => y(C.current), "reset");
        return M.addEventListener("reset", E), () => M.removeEventListener("reset", E);
      }
    }, [a, l, y]), /* @__PURE__ */ h.jsx(
      Ge.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": f,
        "aria-required": m,
        "data-state": Gm(f),
        "data-disabled": p ? "" : void 0,
        disabled: p,
        value: u,
        ...i,
        ref: _,
        onClick: De(r, (M) => {
          const E = M.isPropagationStopped();
          v({ requestedChecked: !f, hasConsumerStoppedPropagation: E }), y((N) => !N), b && k && (E || M.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), _8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ To(function(t, r) {
    const {
      __scopeSwitch: i,
      name: s,
      checked: a,
      defaultChecked: l,
      required: u,
      disabled: p,
      value: f,
      onCheckedChange: m,
      form: g,
      ...y
    } = t;
    return /* @__PURE__ */ h.jsx(
      BS,
      {
        __scopeSwitch: i,
        checked: a,
        defaultChecked: l,
        disabled: p,
        required: u,
        onCheckedChange: m,
        name: s,
        form: g,
        value: f,
        internal_do_not_use_render: ({ isFormControl: v }) => /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
          /* @__PURE__ */ h.jsx(
            k8,
            {
              ...y,
              ref: r,
              __scopeSwitch: i
            }
          ),
          v && /* @__PURE__ */ h.jsx(
            M8,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), S8 = "SwitchThumb", C8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ To(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = Ym(S8, i);
    return /* @__PURE__ */ h.jsx(
      Ge.span,
      {
        "data-state": Gm(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), E8 = "SwitchBubbleInput", M8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ To(function({ __scopeSwitch: t, onClick: r, ...i }, s) {
    const {
      control: a,
      userClick: l,
      checked: u,
      defaultChecked: p,
      required: f,
      disabled: m,
      name: g,
      value: y,
      form: v,
      bubbleInput: k,
      setBubbleInput: b
    } = Ym(E8, t), _ = Ye(s, b), C = Im(a), M = w.useRef(!1), E = w.useRef(u), N = w.useRef(l), T = w.useRef(null);
    w.useEffect(() => {
      const A = k;
      if (!A) return;
      const $ = window.HTMLInputElement.prototype, J = Object.getOwnPropertyDescriptor(
        $,
        "checked"
      ).set;
      if (!J)
        return;
      const Y = E.current !== u;
      E.current = u;
      const ee = l !== null && l !== N.current;
      if (N.current = l, ee)
        T.current = Y ? null : l, Y && J.call(A, u), A.dispatchEvent(
          new Event("click", { bubbles: !l.hasConsumerStoppedPropagation })
        );
      else if (Y) {
        const W = T.current;
        T.current = null;
        const R = (W == null ? void 0 : W.requestedChecked) === u;
        M.current = !0, J.call(A, u), A.dispatchEvent(
          new Event("click", {
            bubbles: !(R && W.hasConsumerStoppedPropagation)
          })
        ), M.current = !1;
      }
    }, [k, u, l]);
    const P = w.useRef(u);
    return /* @__PURE__ */ h.jsx(
      Ge.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: p ?? P.current,
        required: f,
        disabled: m,
        name: g,
        value: y,
        form: v,
        ...i,
        tabIndex: -1,
        ref: _,
        onClick: De(r, (A) => {
          M.current && A.stopPropagation();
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
function US(e) {
  return typeof e == "function";
}
To(US, "isFunction");
function Gm(e) {
  return e ? "checked" : "unchecked";
}
To(Gm, "getState");
var N8 = Object.defineProperty, Rt = (e, t) => N8(e, "name", { value: t, configurable: !0 }), [Xm, XL] = /* @__PURE__ */ Fn("Tooltip", [
  Lo
]), qm = Lo(), P8 = "TooltipProvider", j8 = 700, Ch = "tooltip.open", [R8, Km] = Xm(P8), I8 = /* @__PURE__ */ Rt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = j8,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, l = w.useRef(!0), u = w.useRef(!1), p = w.useRef(0);
  return w.useEffect(() => {
    const f = p.current;
    return () => window.clearTimeout(f);
  }, []), /* @__PURE__ */ h.jsx(
    R8,
    {
      scope: t,
      isOpenDelayedRef: l,
      delayDuration: r,
      onOpen: w.useCallback(() => {
        i <= 0 || (window.clearTimeout(p.current), l.current = !1);
      }, [i]),
      onClose: w.useCallback(() => {
        i <= 0 || (window.clearTimeout(p.current), p.current = window.setTimeout(
          () => l.current = !0,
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
}, "TooltipProvider"), Eh = "Tooltip", [T8, wl] = Xm(Eh), D8 = /* @__PURE__ */ Rt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: l,
    delayDuration: u
  } = e, p = Km(Eh, e.__scopeTooltip), f = qm(t), [m, g] = w.useState(null), [y, v] = w.useState(void 0), k = It(), b = w.useRef(0), _ = l ?? p.disableHoverableContent, C = u ?? p.delayDuration, M = w.useRef(!1), [E, N] = Gr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ Rt((J) => {
      J ? (p.onOpen(), document.dispatchEvent(new CustomEvent(Ch))) : p.onClose(), a == null || a(J);
    }, "onChange"),
    caller: Eh
  }), T = w.useMemo(() => E ? M.current ? "delayed-open" : "instant-open" : "closed", [E]), P = w.useCallback(() => {
    window.clearTimeout(b.current), b.current = 0, M.current = !1, N(!0);
  }, [N]), A = w.useCallback(() => {
    window.clearTimeout(b.current), b.current = 0, N(!1);
  }, [N]), $ = w.useCallback(() => {
    window.clearTimeout(b.current), b.current = window.setTimeout(() => {
      M.current = !0, N(!0), b.current = 0;
    }, C);
  }, [C, N]);
  w.useEffect(() => () => {
    b.current && (window.clearTimeout(b.current), b.current = 0);
  }, []);
  const H = y ?? k;
  return /* @__PURE__ */ h.jsx(sd, { ...f, children: /* @__PURE__ */ h.jsx(
    T8,
    {
      scope: t,
      contentId: H,
      setContentId: v,
      open: E,
      stateAttribute: T,
      trigger: m,
      onTriggerChange: g,
      onTriggerEnter: w.useCallback(() => {
        p.isOpenDelayedRef.current ? $() : P();
      }, [p.isOpenDelayedRef, $, P]),
      onTriggerLeave: w.useCallback(() => {
        _ ? A() : (window.clearTimeout(b.current), b.current = 0);
      }, [A, _]),
      onOpen: P,
      onClose: A,
      disableHoverableContent: _,
      children: r
    }
  ) });
}, "Tooltip"), zx = "TooltipTrigger", z8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Rt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, l = wl(zx, i), u = Km(zx, i), p = qm(i), f = w.useRef(null), m = Ye(r, f, l.onTriggerChange), g = w.useRef(!1), y = w.useRef(!1), v = w.useCallback(() => g.current = !1, []);
    return w.useEffect(() => () => document.removeEventListener("pointerup", v), [v]), /* @__PURE__ */ h.jsx(ad, { asChild: !0, ...p, children: /* @__PURE__ */ h.jsx(
      Ge.button,
      {
        "aria-describedby": l.open ? JS(s, l.contentId) : s,
        "data-state": l.stateAttribute,
        ...a,
        ref: m,
        onPointerMove: De(t.onPointerMove, (k) => {
          k.pointerType !== "touch" && !y.current && !u.isPointerInTransitRef.current && (l.onTriggerEnter(), y.current = !0);
        }),
        onPointerLeave: De(t.onPointerLeave, () => {
          l.onTriggerLeave(), y.current = !1;
        }),
        onPointerDown: De(t.onPointerDown, () => {
          l.open && l.onClose(), g.current = !0, document.addEventListener("pointerup", v, { once: !0 });
        }),
        onFocus: De(t.onFocus, () => {
          g.current || l.onOpen();
        }),
        onBlur: De(t.onBlur, l.onClose),
        onClick: De(t.onClick, l.onClose)
      }
    ) });
  }, "TooltipTrigger")
), WS = "TooltipPortal", [A8, O8] = Xm(WS, {
  forceMount: void 0
}), $8 = /* @__PURE__ */ Rt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = wl(WS, t);
  return /* @__PURE__ */ h.jsx(A8, { scope: t, forceMount: r, children: /* @__PURE__ */ h.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ h.jsx(hl, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), rl = "TooltipContent", L8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Rt(function(t, r) {
    const i = O8(rl, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...l } = t, u = wl(rl, t.__scopeTooltip);
    return /* @__PURE__ */ h.jsx(Sr, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ h.jsx(YS, { side: a, ...l, ref: r }) : /* @__PURE__ */ h.jsx(F8, { side: a, ...l, ref: r }) });
  }, "TooltipContent")
), F8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Rt(function(t, r) {
  const i = wl(rl, t.__scopeTooltip), s = Km(rl, t.__scopeTooltip), a = w.useRef(null), l = Ye(r, a), [u, p] = w.useState(null), { trigger: f, onClose: m } = i, g = a.current, { onPointerInTransitChange: y } = s, v = w.useCallback(() => {
    p(null), y(!1);
  }, [y]), k = w.useCallback(
    (b, _) => {
      const C = b.currentTarget, M = { x: b.clientX, y: b.clientY }, E = GS(M, C.getBoundingClientRect()), N = XS(M, E), T = qS(_.getBoundingClientRect()), P = QS([...N, ...T]);
      p(P), y(!0);
    },
    [y]
  );
  return w.useEffect(() => () => v(), [v]), w.useEffect(() => {
    if (f && g) {
      const b = /* @__PURE__ */ Rt((C) => k(C, g), "handleTriggerLeave"), _ = /* @__PURE__ */ Rt((C) => k(C, f), "handleContentLeave");
      return f.addEventListener("pointerleave", b), g.addEventListener("pointerleave", _), () => {
        f.removeEventListener("pointerleave", b), g.removeEventListener("pointerleave", _);
      };
    }
  }, [f, g, k, v]), w.useEffect(() => {
    if (u) {
      const b = /* @__PURE__ */ Rt((_) => {
        const C = _.target, M = { x: _.clientX, y: _.clientY }, E = (f == null ? void 0 : f.contains(C)) || (g == null ? void 0 : g.contains(C)), N = !KS(M, u);
        E ? v() : N && (v(), m());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", b), () => document.removeEventListener("pointermove", b);
    }
  }, [f, g, u, m, v]), /* @__PURE__ */ h.jsx(YS, { ...t, ref: l });
}, "TooltipContentHoverable")), H8 = /* @__PURE__ */ o_("TooltipContent"), YS = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Rt(function(t, r) {
    const {
      __scopeTooltip: i,
      children: s,
      "aria-label": a,
      id: l,
      onEscapeKeyDown: u,
      onPointerDownOutside: p,
      ...f
    } = t, m = wl(rl, i), g = qm(i), { onClose: y } = m, [v, k] = w.useState(null), b = Ye(r, k);
    Ku(v), w.useEffect(() => (document.addEventListener(Ch, y), () => document.removeEventListener(Ch, y)), [y]), w.useEffect(() => {
      if (m.trigger) {
        const C = /* @__PURE__ */ Rt((M) => {
          M.target instanceof Node && M.target.contains(m.trigger) && y();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [m.trigger, y]);
    const { setContentId: _ } = m;
    return bt(() => (_(l), () => {
      _(void 0);
    }), [l, _]), /* @__PURE__ */ h.jsx(
      pl,
      {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: u,
        onPointerDownOutside: p,
        onFocusOutside: (C) => C.preventDefault(),
        onDismiss: y,
        children: /* @__PURE__ */ h.jsxs(
          ld,
          {
            "data-state": m.stateAttribute,
            role: a ? void 0 : "tooltip",
            id: a ? void 0 : m.contentId,
            ...g,
            ...f,
            ref: b,
            style: {
              ...f.style,
              "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [
              /* @__PURE__ */ h.jsx(H8, { children: s }),
              a ? /* @__PURE__ */ h.jsx($6, { id: m.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function GS(e, t) {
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
Rt(GS, "getExitSideFromRect");
function XS(e, t, r = 5) {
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
Rt(XS, "getPaddedExitPoints");
function qS(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
Rt(qS, "getPointsFromRect");
function KS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, l = t.length - 1; a < t.length; l = a++) {
    const u = t[a], p = t[l], f = u.x, m = u.y, g = p.x, y = p.y;
    m > i != y > i && r < (g - f) * (i - m) / (y - m) + f && (s = !s);
  }
  return s;
}
Rt(KS, "isPointInPolygon");
function QS(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), ZS(t);
}
Rt(QS, "getHull");
function ZS(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let i = 0; i < e.length; i++) {
    const s = e[i];
    for (; t.length >= 2; ) {
      const a = t[t.length - 1], l = t[t.length - 2];
      if ((a.x - l.x) * (s.y - l.y) >= (a.y - l.y) * (s.x - l.x)) t.pop();
      else break;
    }
    t.push(s);
  }
  t.pop();
  const r = [];
  for (let i = e.length - 1; i >= 0; i--) {
    const s = e[i];
    for (; r.length >= 2; ) {
      const a = r[r.length - 1], l = r[r.length - 2];
      if ((a.x - l.x) * (s.y - l.y) >= (a.y - l.y) * (s.x - l.x)) r.pop();
      else break;
    }
    r.push(s);
  }
  return r.pop(), t.length === 1 && r.length === 1 && t[0].x === r[0].x && t[0].y === r[0].y ? t : t.concat(r);
}
Rt(ZS, "getHullPresorted");
function JS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Rt(JS, "concatAriaDescribedby");
const Ax = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Ox = Nk, V8 = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return Ox(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, l = Object.keys(s).map((f) => {
    const m = r == null ? void 0 : r[f], g = a == null ? void 0 : a[f];
    if (m === null) return null;
    const y = Ax(m) || Ax(g);
    return s[f][y];
  }), u = r && Object.entries(r).reduce((f, m) => {
    let [g, y] = m;
    return y === void 0 || (f[g] = y), f;
  }, {}), p = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((f, m) => {
    let { class: g, className: y, ...v } = m;
    return Object.entries(v).every((k) => {
      let [b, _] = k;
      return Array.isArray(_) ? _.includes({
        ...a,
        ...u
      }[b]) : {
        ...a,
        ...u
      }[b] === _;
    }) ? [
      ...f,
      g,
      y
    ] : f;
  }, []);
  return Ox(e, l, p, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var $x = 1, B8 = 0.9, U8 = 0.8, W8 = 0.17, Ap = 0.1, Op = 0.999, Y8 = 0.9999, G8 = 0.99, X8 = /[\\\/_+.#"@\[\(\{&]/, q8 = /[\\\/_+.#"@\[\(\{&]/g, K8 = /[\s-]/, eC = /[\s-]/g;
function Mh(e, t, r, i, s, a, l) {
  if (a === t.length) return s === e.length ? $x : G8;
  var u = `${s},${a}`;
  if (l[u] !== void 0) return l[u];
  for (var p = i.charAt(a), f = r.indexOf(p, s), m = 0, g, y, v, k; f >= 0; ) g = Mh(e, t, r, i, f + 1, a + 1, l), g > m && (f === s ? g *= $x : X8.test(e.charAt(f - 1)) ? (g *= U8, v = e.slice(s, f - 1).match(q8), v && s > 0 && (g *= Math.pow(Op, v.length))) : K8.test(e.charAt(f - 1)) ? (g *= B8, k = e.slice(s, f - 1).match(eC), k && s > 0 && (g *= Math.pow(Op, k.length))) : (g *= W8, s > 0 && (g *= Math.pow(Op, f - s))), e.charAt(f) !== t.charAt(a) && (g *= Y8)), (g < Ap && r.charAt(f - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(f - 1) !== i.charAt(a)) && (y = Mh(e, t, r, i, f + 1, a + 2, l), y * Ap > g && (g = y * Ap)), g > m && (m = g), f = r.indexOf(p, f + 1);
  return l[u] = m, m;
}
function Lx(e) {
  return e.toLowerCase().replace(eC, " ");
}
function Q8(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, Mh(e, t, Lx(e), Lx(t), 0, 0, {});
}
var Ra = '[cmdk-group=""]', $p = '[cmdk-group-items=""]', Z8 = '[cmdk-group-heading=""]', tC = '[cmdk-item=""]', Fx = `${tC}:not([aria-disabled="true"])`, Nh = "cmdk-item-select", gs = "data-value", J8 = (e, t, r) => Q8(e, t, r), nC = w.createContext(void 0), bl = () => w.useContext(nC), rC = w.createContext(void 0), Qm = () => w.useContext(rC), oC = w.createContext(void 0), iC = w.forwardRef((e, t) => {
  let r = ys(() => {
    var z, ne;
    return { search: "", value: (ne = (z = e.value) != null ? z : e.defaultValue) != null ? ne : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = ys(() => /* @__PURE__ */ new Set()), s = ys(() => /* @__PURE__ */ new Map()), a = ys(() => /* @__PURE__ */ new Map()), l = ys(() => /* @__PURE__ */ new Set()), u = sC(e), { label: p, children: f, value: m, onValueChange: g, filter: y, shouldFilter: v, loop: k, disablePointerSelection: b = !1, vimBindings: _ = !0, ...C } = e, M = It(), E = It(), N = It(), T = w.useRef(null), P = u$();
  Ei(() => {
    if (m !== void 0) {
      let z = m.trim();
      r.current.value = z, A.emit();
    }
  }, [m]), Ei(() => {
    P(6, W);
  }, []);
  let A = w.useMemo(() => ({ subscribe: (z) => (l.current.add(z), () => l.current.delete(z)), snapshot: () => r.current, setState: (z, ne, G) => {
    var q, Q, ae, K;
    if (!Object.is(r.current[z], ne)) {
      if (r.current[z] = ne, z === "search") ee(), J(), P(1, Y);
      else if (z === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let ie = document.getElementById(N);
          ie ? ie.focus() : (q = document.getElementById(M)) == null || q.focus();
        }
        if (P(7, () => {
          var ie;
          r.current.selectedItemId = (ie = R()) == null ? void 0 : ie.id, A.emit();
        }), G || P(5, W), ((Q = u.current) == null ? void 0 : Q.value) !== void 0) {
          let ie = ne ?? "";
          (K = (ae = u.current).onValueChange) == null || K.call(ae, ie);
          return;
        }
      }
      A.emit();
    }
  }, emit: () => {
    l.current.forEach((z) => z());
  } }), []), $ = w.useMemo(() => ({ value: (z, ne, G) => {
    var q;
    ne !== ((q = a.current.get(z)) == null ? void 0 : q.value) && (a.current.set(z, { value: ne, keywords: G }), r.current.filtered.items.set(z, H(ne, G)), P(2, () => {
      J(), A.emit();
    }));
  }, item: (z, ne) => (i.current.add(z), ne && (s.current.has(ne) ? s.current.get(ne).add(z) : s.current.set(ne, /* @__PURE__ */ new Set([z]))), P(3, () => {
    ee(), J(), r.current.value || Y(), A.emit();
  }), () => {
    a.current.delete(z), i.current.delete(z), r.current.filtered.items.delete(z);
    let G = R();
    P(4, () => {
      ee(), (G == null ? void 0 : G.getAttribute("id")) === z && Y(), A.emit();
    });
  }), group: (z) => (s.current.has(z) || s.current.set(z, /* @__PURE__ */ new Set()), () => {
    a.current.delete(z), s.current.delete(z);
  }), filter: () => u.current.shouldFilter, label: p || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: M, inputId: N, labelId: E, listInnerRef: T }), []);
  function H(z, ne) {
    var G, q;
    let Q = (q = (G = u.current) == null ? void 0 : G.filter) != null ? q : J8;
    return z ? Q(z, r.current.search, ne) : 0;
  }
  function J() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let z = r.current.filtered.items, ne = [];
    r.current.filtered.groups.forEach((q) => {
      let Q = s.current.get(q), ae = 0;
      Q.forEach((K) => {
        let ie = z.get(K);
        ae = Math.max(ie, ae);
      }), ne.push([q, ae]);
    });
    let G = T.current;
    B().sort((q, Q) => {
      var ae, K;
      let ie = q.getAttribute("id"), Z = Q.getAttribute("id");
      return ((ae = z.get(Z)) != null ? ae : 0) - ((K = z.get(ie)) != null ? K : 0);
    }).forEach((q) => {
      let Q = q.closest($p);
      Q ? Q.appendChild(q.parentElement === Q ? q : q.closest(`${$p} > *`)) : G.appendChild(q.parentElement === G ? q : q.closest(`${$p} > *`));
    }), ne.sort((q, Q) => Q[1] - q[1]).forEach((q) => {
      var Q;
      let ae = (Q = T.current) == null ? void 0 : Q.querySelector(`${Ra}[${gs}="${encodeURIComponent(q[0])}"]`);
      ae == null || ae.parentElement.appendChild(ae);
    });
  }
  function Y() {
    let z = B().find((G) => G.getAttribute("aria-disabled") !== "true"), ne = z == null ? void 0 : z.getAttribute(gs);
    A.setState("value", ne || void 0);
  }
  function ee() {
    var z, ne, G, q;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let Q = 0;
    for (let ae of i.current) {
      let K = (ne = (z = a.current.get(ae)) == null ? void 0 : z.value) != null ? ne : "", ie = (q = (G = a.current.get(ae)) == null ? void 0 : G.keywords) != null ? q : [], Z = H(K, ie);
      r.current.filtered.items.set(ae, Z), Z > 0 && Q++;
    }
    for (let [ae, K] of s.current) for (let ie of K) if (r.current.filtered.items.get(ie) > 0) {
      r.current.filtered.groups.add(ae);
      break;
    }
    r.current.filtered.count = Q;
  }
  function W() {
    var z, ne, G;
    let q = R();
    q && (((z = q.parentElement) == null ? void 0 : z.firstChild) === q && ((G = (ne = q.closest(Ra)) == null ? void 0 : ne.querySelector(Z8)) == null || G.scrollIntoView({ block: "nearest" })), q.scrollIntoView({ block: "nearest" }));
  }
  function R() {
    var z;
    return (z = T.current) == null ? void 0 : z.querySelector(`${tC}[aria-selected="true"]`);
  }
  function B() {
    var z;
    return Array.from(((z = T.current) == null ? void 0 : z.querySelectorAll(Fx)) || []);
  }
  function F(z) {
    let ne = B()[z];
    ne && A.setState("value", ne.getAttribute(gs));
  }
  function U(z) {
    var ne;
    let G = R(), q = B(), Q = q.findIndex((K) => K === G), ae = q[Q + z];
    (ne = u.current) != null && ne.loop && (ae = Q + z < 0 ? q[q.length - 1] : Q + z === q.length ? q[0] : q[Q + z]), ae && A.setState("value", ae.getAttribute(gs));
  }
  function L(z) {
    let ne = R(), G = ne == null ? void 0 : ne.closest(Ra), q;
    for (; G && !q; ) G = z > 0 ? l$(G, Ra) : c$(G, Ra), q = G == null ? void 0 : G.querySelector(Fx);
    q ? A.setState("value", q.getAttribute(gs)) : U(z);
  }
  let D = () => F(B().length - 1), O = (z) => {
    z.preventDefault(), z.metaKey ? D() : z.altKey ? L(1) : U(1);
  }, I = (z) => {
    z.preventDefault(), z.metaKey ? F(0) : z.altKey ? L(-1) : U(-1);
  };
  return w.createElement(Ge.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (z) => {
    var ne;
    (ne = C.onKeyDown) == null || ne.call(C, z);
    let G = z.nativeEvent.isComposing || z.keyCode === 229;
    if (!(z.defaultPrevented || G)) switch (z.key) {
      case "n":
      case "j": {
        _ && z.ctrlKey && O(z);
        break;
      }
      case "ArrowDown": {
        O(z);
        break;
      }
      case "p":
      case "k": {
        _ && z.ctrlKey && I(z);
        break;
      }
      case "ArrowUp": {
        I(z);
        break;
      }
      case "Home": {
        z.preventDefault(), F(0);
        break;
      }
      case "End": {
        z.preventDefault(), D();
        break;
      }
      case "Enter": {
        z.preventDefault();
        let q = R();
        if (q) {
          let Q = new Event(Nh);
          q.dispatchEvent(Q);
        }
      }
    }
  } }, w.createElement("label", { "cmdk-label": "", htmlFor: $.inputId, id: $.labelId, style: f$ }, p), hd(e, (z) => w.createElement(rC.Provider, { value: A }, w.createElement(nC.Provider, { value: $ }, z))));
}), e$ = w.forwardRef((e, t) => {
  var r, i;
  let s = It(), a = w.useRef(null), l = w.useContext(oC), u = bl(), p = sC(e), f = (i = (r = p.current) == null ? void 0 : r.forceMount) != null ? i : l == null ? void 0 : l.forceMount;
  Ei(() => {
    if (!f) return u.item(s, l == null ? void 0 : l.id);
  }, [f]);
  let m = aC(s, a, [e.value, e.children, a], e.keywords), g = Qm(), y = Do((P) => P.value && P.value === m.current), v = Do((P) => f || u.filter() === !1 ? !0 : P.search ? P.filtered.items.get(s) > 0 : !0);
  w.useEffect(() => {
    let P = a.current;
    if (!(!P || e.disabled)) return P.addEventListener(Nh, k), () => P.removeEventListener(Nh, k);
  }, [v, e.onSelect, e.disabled]);
  function k() {
    var P, A;
    b(), (A = (P = p.current).onSelect) == null || A.call(P, m.current);
  }
  function b() {
    g.setState("value", m.current, !0);
  }
  if (!v) return null;
  let { disabled: _, value: C, onSelect: M, forceMount: E, keywords: N, ...T } = e;
  return w.createElement(Ge.div, { ref: ki(a, t), ...T, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!_, "aria-selected": !!y, "data-disabled": !!_, "data-selected": !!y, onPointerMove: _ || u.getDisablePointerSelection() ? void 0 : b, onClick: _ ? void 0 : k }, e.children);
}), t$ = w.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, l = It(), u = w.useRef(null), p = w.useRef(null), f = It(), m = bl(), g = Do((v) => s || m.filter() === !1 ? !0 : v.search ? v.filtered.groups.has(l) : !0);
  Ei(() => m.group(l), []), aC(l, u, [e.value, e.heading, p]);
  let y = w.useMemo(() => ({ id: l, forceMount: s }), [s]);
  return w.createElement(Ge.div, { ref: ki(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: g ? void 0 : !0 }, r && w.createElement("div", { ref: p, "cmdk-group-heading": "", "aria-hidden": !0, id: f }, r), hd(e, (v) => w.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? f : void 0 }, w.createElement(oC.Provider, { value: y }, v))));
}), n$ = w.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = w.useRef(null), a = Do((l) => !l.search);
  return !r && !a ? null : w.createElement(Ge.div, { ref: ki(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), r$ = w.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = Qm(), l = Do((f) => f.search), u = Do((f) => f.selectedItemId), p = bl();
  return w.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), w.createElement(Ge.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": p.listId, "aria-labelledby": p.labelId, "aria-activedescendant": u, id: p.inputId, type: "text", value: s ? e.value : l, onChange: (f) => {
    s || a.setState("search", f.target.value), r == null || r(f.target.value);
  } });
}), o$ = w.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = w.useRef(null), l = w.useRef(null), u = Do((f) => f.selectedItemId), p = bl();
  return w.useEffect(() => {
    if (l.current && a.current) {
      let f = l.current, m = a.current, g, y = new ResizeObserver(() => {
        g = requestAnimationFrame(() => {
          let v = f.offsetHeight;
          m.style.setProperty("--cmdk-list-height", v.toFixed(1) + "px");
        });
      });
      return y.observe(f), () => {
        cancelAnimationFrame(g), y.unobserve(f);
      };
    }
  }, []), w.createElement(Ge.div, { ref: ki(a, t), ...s, "cmdk-list": "", role: "listbox", tabIndex: -1, "aria-activedescendant": u, "aria-label": i, id: p.listId }, hd(e, (f) => w.createElement("div", { ref: ki(l, p.listInnerRef), "cmdk-list-sizer": "" }, f)));
}), i$ = w.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: l, ...u } = e;
  return w.createElement(z_, { open: r, onOpenChange: i }, w.createElement($_, { container: l }, w.createElement(L_, { "cmdk-overlay": "", className: s }), w.createElement(F_, { "aria-label": e.label, "cmdk-dialog": "", className: a }, w.createElement(iC, { ref: t, ...u }))));
}), s$ = w.forwardRef((e, t) => Do((r) => r.filtered.count === 0) ? w.createElement(Ge.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), a$ = w.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return w.createElement(Ge.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, hd(e, (l) => w.createElement("div", { "aria-hidden": !0 }, l)));
}), Ys = Object.assign(iC, { List: o$, Item: e$, Input: r$, Group: t$, Separator: n$, Dialog: i$, Empty: s$, Loading: a$ });
function l$(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function c$(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function sC(e) {
  let t = w.useRef(e);
  return Ei(() => {
    t.current = e;
  }), t;
}
var Ei = typeof window > "u" ? w.useEffect : w.useLayoutEffect;
function ys(e) {
  let t = w.useRef();
  return t.current === void 0 && (t.current = e()), t;
}
function Do(e) {
  let t = Qm(), r = () => e(t.snapshot());
  return w.useSyncExternalStore(t.subscribe, r, r);
}
function aC(e, t, r, i = []) {
  let s = w.useRef(), a = bl();
  return Ei(() => {
    var l;
    let u = (() => {
      var f;
      for (let m of r) {
        if (typeof m == "string") return m.trim();
        if (typeof m == "object" && "current" in m) return m.current ? (f = m.current.textContent) == null ? void 0 : f.trim() : s.current;
      }
    })(), p = i.map((f) => f.trim());
    a.value(e, u, p), (l = t.current) == null || l.setAttribute(gs, u), s.current = u;
  }), s;
}
var u$ = () => {
  let [e, t] = w.useState(), r = ys(() => /* @__PURE__ */ new Map());
  return Ei(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function d$(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function hd({ asChild: e, children: t }, r) {
  return e && w.isValidElement(t) ? w.cloneElement(d$(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var f$ = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const p$ = V8(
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
  const l = i ? XD : "button";
  return /* @__PURE__ */ h.jsx(l, { ref: a, type: "button", className: Ve(p$({ variant: t, size: r }), e), ...s });
}), Zm = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
function Jm(e, t, r) {
  const i = e == null ? void 0 : String(e), [s, a] = w.useState(i), l = w.useRef(i);
  return w.useEffect(() => {
    i !== l.current && (l.current = i, a(i));
  }, [i]), {
    value: i === void 0 ? void 0 : s ?? "",
    onChange: (u) => {
      l.current = u.target.value, a(u.target.value), t == null || t(u);
    },
    // Au retrait du focus, on se recale sur ce que le parent a retenu.
    onBlur: (u) => {
      l.current = i, a(i), r == null || r(u);
    }
  };
}
const Lt = w.forwardRef(
  ({ className: e, value: t, onChange: r, onBlur: i, ...s }, a) => {
    const l = Jm(t, r, i);
    return /* @__PURE__ */ h.jsx(
      "input",
      {
        ref: a,
        className: Ve(Zm, "h-9", e),
        ...s,
        ...t === void 0 ? { onChange: r, onBlur: i } : l
      }
    );
  }
), lC = w.forwardRef(
  ({ value: e, onChange: t, onBlur: r, ...i }, s) => {
    const a = Jm(e, t, r);
    return /* @__PURE__ */ h.jsx("textarea", { ref: s, ...i, ...e === void 0 ? { onChange: t, onBlur: r } : a });
  }
), cC = w.forwardRef(
  ({ className: e, value: t, onChange: r, onBlur: i, ...s }, a) => {
    const l = Jm(t, r, i);
    return /* @__PURE__ */ h.jsx(
      "textarea",
      {
        ref: a,
        className: Ve(Zm, "min-h-16 py-2", e),
        ...s,
        ...t === void 0 ? { onChange: r, onBlur: i } : l
      }
    );
  }
);
function Lr({
  value: e,
  onChange: t,
  ...r
}) {
  const [i, s] = w.useState(null);
  return /* @__PURE__ */ h.jsx(
    Lt,
    {
      ...r,
      inputMode: "decimal",
      value: i ?? e ?? "",
      onChange: (a) => {
        const l = a.target.value;
        s(l);
        const u = Number(l.replace(",", "."));
        l.trim() === "" ? t(null) : Number.isNaN(u) || t(u);
      },
      onBlur: () => s(null)
    }
  );
}
function Ut({ label: e, help: t, children: r }) {
  return /* @__PURE__ */ h.jsxs("label", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ h.jsx("span", { className: "text-xs font-medium", children: e }),
    r,
    t && /* @__PURE__ */ h.jsx("span", { className: "text-xs text-muted-foreground", children: t })
  ] });
}
function Ha({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(
    "span",
    {
      className: Ve(
        "inline-flex items-center gap-1 rounded-sm border bg-secondary px-1.5 py-0.5 text-xs font-medium text-secondary-foreground",
        e
      ),
      ...t
    }
  );
}
function uC(e) {
  return /* @__PURE__ */ h.jsx(
    _8,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ h.jsx(C8, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const eg = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Gc = "__none__";
function Vr({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ h.jsxs(G6, { value: e || Gc, onValueChange: (a) => t(a === Gc ? "" : a), children: [
    /* @__PURE__ */ h.jsxs(
      q6,
      {
        className: Ve(Zm, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ h.jsx(Q6, { placeholder: s }),
          /* @__PURE__ */ h.jsx(T1, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ h.jsx(t8, { children: /* @__PURE__ */ h.jsx(
      n8,
      {
        position: "popper",
        sideOffset: 4,
        className: Ve(eg, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ h.jsx(c8, { className: "p-1", children: r.map((a) => /* @__PURE__ */ h.jsxs(
          f8,
          {
            value: a.value || Gc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ h.jsx(p8, { children: a.label }),
              /* @__PURE__ */ h.jsx(m8, { className: "absolute right-2", children: /* @__PURE__ */ h.jsx(R1, { className: "size-4" }) })
            ]
          },
          a.value || Gc
        )) })
      }
    ) })
  ] });
}
const h$ = S6, m$ = E6;
function g$({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(P6, { children: /* @__PURE__ */ h.jsx(
    j6,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Ve(eg, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function dC({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(Ys, { className: Ve("flex flex-col overflow-hidden", e), ...t });
}
function fC(e) {
  return /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ h.jsx($h, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ h.jsx(
      Ys.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function pC({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(Ys.List, { className: Ve("max-h-72 overflow-y-auto p-1", e), ...t });
}
function hC(e) {
  return /* @__PURE__ */ h.jsx(Ys.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function y$(e) {
  return /* @__PURE__ */ h.jsx(
    Ys.Group,
    {
      className: "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground",
      ...e
    }
  );
}
function Ph({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(
    Ys.Item,
    {
      className: Ve(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm data-[selected=true]:bg-accent [&_svg]:size-4 [&_svg]:shrink-0",
        e
      ),
      ...t
    }
  );
}
function kl({
  open: e,
  onOpenChange: t,
  title: r,
  description: i,
  children: s,
  side: a,
  className: l
}) {
  return /* @__PURE__ */ h.jsx(z_, { open: e, onOpenChange: t, children: /* @__PURE__ */ h.jsxs($_, { children: [
    /* @__PURE__ */ h.jsx(L_, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ h.jsxs(
      F_,
      {
        "aria-describedby": void 0,
        className: Ve(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          l
        ),
        children: [
          /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ h.jsx(sA, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ h.jsx(aA, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ h.jsxs(cA, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ h.jsx(kr, { className: "size-4" }),
            /* @__PURE__ */ h.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const v$ = m6, x$ = y6;
function w$(e) {
  return /* @__PURE__ */ h.jsx(v6, { children: /* @__PURE__ */ h.jsx(w6, { sideOffset: 4, align: "end", className: Ve(eg, "min-w-48 p-1"), ...e }) });
}
function Ia({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(
    b6,
    {
      className: Ve(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const b$ = I8;
function hi({ label: e, children: t }) {
  return /* @__PURE__ */ h.jsxs(D8, { children: [
    /* @__PURE__ */ h.jsx(z8, { asChild: !0, children: t }),
    /* @__PURE__ */ h.jsx($8, { children: /* @__PURE__ */ h.jsx(
      L8,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const k$ = { nodes: [], edges: [] }, $s = (e) => e.config.graph ?? k$;
function mC(e) {
  const t = (r, i) => ((e == null ? void 0 : e.nodes) ?? []).filter((s) => s.type === r).map((s) => ({ id: s.id, label: s.config.name || i }));
  return { inputs: t("sub_input", "Entrée"), outputs: t("sub_output", "Sortie") };
}
function Ta(e, t) {
  let r = e;
  for (const i of t) {
    const s = r.nodes.find((a) => a.id === i && a.type === "subflow");
    if (!s) return null;
    r = $s(s);
  }
  return r;
}
function gC(e, t, r) {
  if (!t.length) return r;
  const [i, ...s] = t;
  return {
    ...e,
    nodes: e.nodes.map(
      (a) => a.id === i && a.type === "subflow" ? { ...a, config: { ...a.config, graph: gC($s(a), s, r) } } : a
    )
  };
}
function yC(e) {
  const t = e.nodes.map(
    (a) => a.type === "subflow" ? { ...a, config: { ...a.config, graph: yC($s(a)) } } : a
  ), r = new Map(t.filter((a) => a.type === "subflow").map((a) => [a.id, mC($s(a))])), i = (a, l) => a.some((u) => u.id === l), s = e.edges.filter((a) => {
    const l = r.get(a.target), u = r.get(a.source);
    return (!l || i(l.inputs, a.targetHandle)) && (!u || i(u.outputs, a.sourceHandle));
  });
  return { nodes: t, edges: s };
}
const ju = (e) => e.nodes.flatMap((t) => t.type === "subflow" ? [t, ...ju($s(t))] : [t]);
function vC(e) {
  const { note: t, width: r, height: i, collapsed: s, ...a } = e.config;
  return [e.type, e.type === "subflow" ? { ...a, graph: xC($s(e)) } : a];
}
function xC(e) {
  return [e.nodes.filter((t) => t.type !== "comment").map((t) => [t.id, vC(t)]), e.edges];
}
const Hx = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"], Xc = "__custom";
function wC({
  value: e,
  onChange: t,
  compact: r
}) {
  const i = e ?? "", [s, a] = w.useState(i !== "" && !Hx.includes(i));
  return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ h.jsx(
      Vr,
      {
        className: Ve(r && "nodrag h-8 text-xs"),
        value: s ? Xc : i,
        onChange: (l) => {
          a(l === Xc), l !== Xc && t(l);
        },
        options: [
          { value: "", label: "Aucune" },
          ...Hx.map((l) => ({ value: l, label: l })),
          { value: Xc, label: "Personnalisée…" }
        ]
      }
    ),
    s && /* @__PURE__ */ h.jsx(
      Lt,
      {
        autoFocus: !0,
        className: Ve(r && "nodrag h-7 px-2 text-xs"),
        placeholder: "Unité personnalisée",
        value: i,
        onChange: (l) => t(l.target.value)
      }
    )
  ] });
}
const _$ = {
  entity: Tu,
  entities: YM,
  entity_info: kN,
  number_constant: cu,
  text_constant: Va,
  bool_constant: s4,
  clock: aN,
  current_value: $w,
  add: Ni,
  multiply: kr,
  subtract: RN,
  divide: dN,
  modulo: FN,
  power: QN,
  percentage: TN,
  function: qN,
  round: e4,
  noise_gate: yN,
  clamp: FM,
  map_range: VN,
  agg_sum: qw,
  agg_mean: JM,
  agg_median: Ah,
  agg_min: DM,
  agg_max: $M,
  agg_spread: LM,
  agg_stdev: tN,
  count_true: EN,
  count_available: MN,
  integral: ZM,
  window: eN,
  derivative: l4,
  low_pass: p4,
  delta: c4,
  counter: JN,
  running_total: DN,
  on_time: i4,
  on_delay: IM,
  off_delay: r4,
  hysteresis: OM,
  latch: zN,
  sample_hold: KM,
  time_range: _1,
  tempo: hN,
  compare: oN,
  between: BM,
  and: TM,
  or: wN,
  xor: uN,
  not: HM,
  if: XN,
  lookup: ZN,
  default: SN,
  is_available: H1,
  to_number: UM,
  to_bool: uu,
  format: GM,
  text_transform: QM,
  text_contains: t4,
  jinja: lN,
  trigger_on: ON,
  trigger_off: AN,
  trigger_press: Sw,
  trigger_set: GN,
  when_state: d1,
  when_number: vN,
  when_time: RM,
  when_true: VM,
  call_service: Wp,
  branch: xN,
  wait: bN,
  output: xw,
  comment: Lh,
  subflow: m1,
  sub_input: jN,
  sub_output: AM,
  sub_entity: WN,
  min_duration: o4,
  value_at: qM
}, S$ = {
  input: Tu,
  math: XM,
  stats: qw,
  time: Iu,
  schedule: _1,
  logic: YN,
  text: Va,
  event: Wp,
  action: Wp,
  output: xw
};
function Ru({ type: e, category: t, className: r }) {
  const i = _$[e] ?? S$[t] ?? Tu, s = hm[t];
  return /* @__PURE__ */ h.jsx(
    "span",
    {
      className: Ve("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ h.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const C$ = {
  light: CN,
  switch: uu,
  input_boolean: uu,
  binary_sensor: Ah,
  sensor: Iu,
  number: cu,
  input_number: cu,
  climate: n4,
  fan: gN,
  lock: PN,
  person: Ly,
  device_tracker: Ly,
  select: Up,
  input_select: Up,
  text: Va,
  input_text: Va,
  notify: d1
}, Lp = 80, Vx = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function E$(e, t, r) {
  const i = Vx(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = Vx(r(s));
    return i.every((l) => a.includes(l));
  }) : e;
}
const md = (e) => String(e.attributes.friendly_name ?? e.entity_id), bC = (e) => As(e.state, e.attributes.unit_of_measurement), kC = w.createContext(null);
function _C() {
  const e = w.useContext(kC);
  return (t, r) => {
    if (!e) return r ? bC(r) : "?";
    const i = e[t];
    return i ? As(i.state, i.unit ?? void 0) : "sans historique";
  };
}
function tg({
  trigger: e,
  placeholder: t,
  items: r,
  onPick: i,
  isSelected: s,
  render: a,
  text: l,
  keepOpen: u,
  allowCustom: p
}) {
  const [f, m] = w.useState(!1), [g, y] = w.useState(""), v = w.useMemo(() => f ? r() : [], [f]), k = w.useMemo(() => E$(v, g, l), [v, g]), b = p && g.trim() && !v.includes(g.trim()) ? g.trim() : null, _ = (C) => {
    i(C), u || m(!1);
  };
  return /* @__PURE__ */ h.jsxs(
    h$,
    {
      open: f,
      onOpenChange: (C) => {
        m(C), y("");
      },
      children: [
        /* @__PURE__ */ h.jsx(m$, { asChild: !0, children: e }),
        /* @__PURE__ */ h.jsx(g$, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ h.jsxs(dC, { shouldFilter: !1, children: [
          /* @__PURE__ */ h.jsx(fC, { value: g, onValueChange: y, placeholder: t }),
          /* @__PURE__ */ h.jsxs(pC, { className: "nowheel", children: [
            /* @__PURE__ */ h.jsx(hC, { children: "Aucun résultat" }),
            b && /* @__PURE__ */ h.jsxs(Ph, { value: `custom:${b}`, onSelect: () => _(b), children: [
              "Utiliser « ",
              b,
              " »"
            ] }),
            k.slice(0, Lp).map((C) => /* @__PURE__ */ h.jsxs(Ph, { value: C, onSelect: () => _(C), children: [
              a(C),
              /* @__PURE__ */ h.jsx(R1, { className: Ve("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            k.length > Lp && /* @__PURE__ */ h.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              k.length - Lp,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function SC({ entityId: e }) {
  const t = $n((i) => i.states[e]), r = C$[e.split(".")[0]] ?? Iu;
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ h.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ h.jsx("span", { className: "truncate", children: t ? md(t) : e }),
      /* @__PURE__ */ h.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ h.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: bC(t) })
  ] });
}
function CC() {
  const e = $n((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? md(e.states[t]) : ""}`
  };
}
const ng = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function M$({ value: e, onChange: t }) {
  const r = $n((a) => a.states[e]), i = CC(), s = _C();
  return /* @__PURE__ */ h.jsx(
    tg,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (a) => a === e,
      render: (a) => /* @__PURE__ */ h.jsx(SC, { entityId: a }),
      trigger: /* @__PURE__ */ h.jsxs(He, { variant: "outline", className: ng, children: [
        e ? /* @__PURE__ */ h.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ h.jsx("span", { className: "max-w-full truncate", children: r ? md(r) : e }),
          /* @__PURE__ */ h.jsx("span", { className: Ve("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${s(e, r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ h.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ h.jsx(zh, { className: "opacity-50" })
      ] })
    }
  );
}
function N$({ value: e, onChange: t }) {
  const r = CC(), i = $n((l) => l.states), s = _C(), a = (l) => t(e.includes(l) ? e.filter((u) => u !== l) : [...e, l]);
  return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((l) => /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
      /* @__PURE__ */ h.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: l, children: i[l] ? md(i[l]) : l }),
      /* @__PURE__ */ h.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: s(l, i[l]) }),
      /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => a(l), children: /* @__PURE__ */ h.jsx(kr, {}) })
    ] }, l)),
    /* @__PURE__ */ h.jsx(
      tg,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: a,
        isSelected: (l) => e.includes(l),
        render: (l) => /* @__PURE__ */ h.jsx(SC, { entityId: l }),
        trigger: /* @__PURE__ */ h.jsxs(He, { variant: "outline", className: ng, children: [
          /* @__PURE__ */ h.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ h.jsx(zh, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function P$({
  entityId: e,
  value: t,
  onChange: r
}) {
  const i = $n((a) => a.states[e]), s = Object.keys((i == null ? void 0 : i.attributes) ?? {});
  return t && !s.includes(t) && s.unshift(t), /* @__PURE__ */ h.jsx(
    Vr,
    {
      className: "nodrag",
      value: t,
      onChange: r,
      options: [{ value: "", label: "État de l'entité" }, ...s.map((a) => ({ value: a, label: a }))]
    }
  );
}
function j$({ value: e, onChange: t }) {
  const r = $n((s) => s.services), i = (s) => {
    var u, p;
    const [a, l] = s.split(".");
    return ((p = (u = r[a]) == null ? void 0 : u[l]) == null ? void 0 : p.name) ?? "";
  };
  return /* @__PURE__ */ h.jsx(
    tg,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((l) => `${s}.${l}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ h.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ h.jsx(jw, { className: "text-muted-foreground" }),
        /* @__PURE__ */ h.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ h.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ h.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ h.jsxs(He, { variant: "outline", className: ng, children: [
        /* @__PURE__ */ h.jsx("span", { className: Ve("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ h.jsx(zh, { className: "opacity-50" })
      ] })
    }
  );
}
const rg = w.createContext({ defs: {}, preview: null, duplicate: () => {
}, shared: {}, setShared: () => {
} }), EC = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function gd({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ h.jsx(
    Za,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? ze.Left : ze.Right,
      className: Ve(t === "exec" && "exec"),
      style: { background: Yk[t] }
    }
  );
}
const nr = "nodrag h-7 px-2 text-xs";
function Fp({
  port: e,
  connected: t,
  value: r,
  onChange: i,
  label: s,
  literal: a,
  live: l
}) {
  const u = !t && i && (a || e.default !== null && e.default !== void 0);
  return /* @__PURE__ */ h.jsxs("div", { className: "relative flex min-h-7 items-center gap-2 px-3", children: [
    /* @__PURE__ */ h.jsx(gd, { id: e.id, type: e.type, side: "in" }),
    /* @__PURE__ */ h.jsx("span", { className: Ve("shrink-0 text-xs", e.optional && "text-muted-foreground"), children: s }),
    t && l && /* @__PURE__ */ h.jsx(
      "span",
      {
        className: Ve(
          "ml-auto min-w-0 max-w-32 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          (l.value === null || l.value === void 0) && "italic text-muted-foreground"
        ),
        title: hn(l.value),
        children: hn(l.value)
      }
    ),
    u && (e.type === "number" ? /* @__PURE__ */ h.jsx(
      Lr,
      {
        className: Ve(nr, "ml-auto w-24 text-right"),
        placeholder: a ? "valeur" : void 0,
        value: r,
        onChange: (p) => i(p ?? void 0)
      }
    ) : a && e.type === "bool" ? /* @__PURE__ */ h.jsx(
      Vr,
      {
        className: "nodrag ml-auto h-7 w-24 px-2 text-xs",
        value: r ?? "",
        onChange: (p) => i(p || void 0),
        options: [
          { value: "", label: "—" },
          { value: "true", label: "vrai" },
          { value: "false", label: "faux" }
        ]
      }
    ) : /* @__PURE__ */ h.jsx(
      Lt,
      {
        className: Ve(nr, "ml-auto w-28"),
        placeholder: a ? "valeur" : void 0,
        value: r ?? "",
        onChange: (p) => i(a ? p.target.value || void 0 : p.target.value)
      }
    ))
  ] });
}
function R$({ port: e, value: t, hasPreview: r }) {
  return /* @__PURE__ */ h.jsxs("div", { className: "relative flex min-h-7 items-center justify-end gap-2 px-3", children: [
    e.kind === "value" && r && /* @__PURE__ */ h.jsx(
      "span",
      {
        className: Ve(
          "mr-auto max-w-40 truncate rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[11px]",
          t == null && "italic text-muted-foreground"
        ),
        title: hn(t),
        children: hn(t)
      }
    ),
    /* @__PURE__ */ h.jsx("span", { className: "text-xs", children: e.label }),
    /* @__PURE__ */ h.jsx(gd, { id: e.id, type: e.type, side: "out" })
  ] });
}
function MC(e) {
  const { setEdges: t } = Ao();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function I$({ value: e, onCommit: t }) {
  const [r, i] = w.useState(e);
  return w.useEffect(() => i(e), [e]), /* @__PURE__ */ h.jsx(
    Lt,
    {
      className: nr,
      value: r,
      onChange: (s) => i(s.target.value),
      onBlur: () => t(r.trim()),
      onKeyDown: (s) => s.key === "Enter" && s.currentTarget.blur()
    }
  );
}
function T$({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = MC(e);
  return /* @__PURE__ */ h.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((l, u) => /* @__PURE__ */ h.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ h.jsx(gd, { id: `attr:${l}`, type: "any", side: "in" }),
      /* @__PURE__ */ h.jsx(
        I$,
        {
          value: l,
          onCommit: (p) => {
            !p || p === l || s.includes(p) || (a(`attr:${l}`, `attr:${p}`), r("attributes", s.map((f, m) => m === u ? p : f)));
          }
        }
      ),
      i.has(`attr:${l}`) && /* @__PURE__ */ h.jsx("span", { className: "size-1.5 shrink-0 rounded-full bg-primary" }),
      /* @__PURE__ */ h.jsx(
        He,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            a(`attr:${l}`, null), r("attributes", s.filter((p, f) => f !== u));
          },
          children: /* @__PURE__ */ h.jsx(kr, {})
        }
      )
    ] }, `${u}-${l}`)),
    /* @__PURE__ */ h.jsxs(
      He,
      {
        variant: "ghost",
        size: "sm",
        className: "nodrag mx-3 justify-start text-muted-foreground",
        onClick: () => {
          let l = s.length + 1;
          for (; s.includes(`attribut_${l}`); ) l += 1;
          r("attributes", [...s, `attribut_${l}`]);
        },
        children: [
          /* @__PURE__ */ h.jsx(Ni, {}),
          " Ajouter un attribut"
        ]
      }
    )
  ] });
}
function D$({ config: e, set: t, param: r }) {
  const i = e[r.id] ?? [], s = (a, l) => t(r.id, i.map((u, p) => p === a ? { ...u, ...l } : u));
  return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
    i.map((a, l) => /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ h.jsx(Lt, { className: nr, placeholder: "Si égal à", value: a.key, onChange: (u) => s(l, { key: u.target.value }) }),
      /* @__PURE__ */ h.jsx("span", { className: "text-muted-foreground", children: "→" }),
      /* @__PURE__ */ h.jsx(Lt, { className: nr, placeholder: "Alors", value: a.value, onChange: (u) => s(l, { value: u.target.value }) }),
      /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag", onClick: () => t(r.id, i.filter((u, p) => p !== l)), children: /* @__PURE__ */ h.jsx(kr, {}) })
    ] }, l)),
    /* @__PURE__ */ h.jsxs(He, { variant: "ghost", size: "sm", className: "nodrag justify-start text-muted-foreground", onClick: () => t(r.id, [...i, { key: "", value: "" }]), children: [
      /* @__PURE__ */ h.jsx(Ni, {}),
      " Ajouter un cas"
    ] })
  ] });
}
function z$({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", l = $n((m) => {
    var v, k;
    const [g, y] = a.split(".");
    return (k = (v = m.services[g]) == null ? void 0 : v[y]) == null ? void 0 : k.fields;
  }), u = MC(e), p = `fields-${e}`, f = (m, g) => r("data", s.map((y, v) => v === m ? { ...y, ...g } : y));
  return /* @__PURE__ */ h.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    /* @__PURE__ */ h.jsx("datalist", { id: p, children: Object.keys(l ?? {}).map((m) => /* @__PURE__ */ h.jsx("option", { value: m }, m)) }),
    s.map((m, g) => /* @__PURE__ */ h.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      m.key && /* @__PURE__ */ h.jsx(gd, { id: `data:${m.key}`, type: "any", side: "in" }),
      /* @__PURE__ */ h.jsx(
        Lt,
        {
          className: nr,
          list: p,
          placeholder: "champ",
          value: m.key,
          onChange: (y) => {
            const v = y.target.value;
            m.key && u(`data:${m.key}`, v ? `data:${v}` : null), f(g, { key: v });
          }
        }
      ),
      i.has(`data:${m.key}`) ? /* @__PURE__ */ h.jsx("span", { className: "w-full text-xs italic text-muted-foreground", children: "branché" }) : /* @__PURE__ */ h.jsx(Lt, { className: nr, placeholder: "valeur", value: m.value, onChange: (y) => f(g, { value: y.target.value }) }),
      /* @__PURE__ */ h.jsx(
        He,
        {
          variant: "ghost",
          size: "icon-sm",
          className: "nodrag",
          onClick: () => {
            u(`data:${m.key}`, null), r("data", s.filter((y, v) => v !== g));
          },
          children: /* @__PURE__ */ h.jsx(kr, {})
        }
      )
    ] }, g)),
    /* @__PURE__ */ h.jsxs(He, { variant: "ghost", size: "sm", className: "nodrag mx-3 justify-start text-muted-foreground", onClick: () => r("data", [...s, { key: "", value: "" }]), children: [
      /* @__PURE__ */ h.jsx(Ni, {}),
      " Ajouter une donnée"
    ] })
  ] });
}
function A$({ value: e, onChange: t }) {
  return /* @__PURE__ */ h.jsx("div", { className: "nodrag flex gap-1", role: "group", "aria-label": "Jours", children: ["L", "M", "M", "J", "V", "S", "D"].map((r, i) => {
    const s = i + 1, a = e.includes(s);
    return /* @__PURE__ */ h.jsx(
      "button",
      {
        type: "button",
        "aria-pressed": a,
        title: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"][i],
        onClick: () => t(a ? e.filter((l) => l !== s) : [...e, s].sort()),
        className: Ve(
          "size-7 rounded-md border text-xs",
          a ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"
        ),
        children: r
      },
      s
    );
  }) });
}
function O$({ value: e, onChange: t }) {
  return /* @__PURE__ */ h.jsxs("div", { className: "flex items-start gap-1 border-b bg-amber-500/10 px-3 py-1.5", children: [
    /* @__PURE__ */ h.jsx(
      lC,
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
    /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-5 shrink-0", title: "Retirer la note", onClick: () => t(void 0), children: /* @__PURE__ */ h.jsx(kr, {}) })
  ] });
}
function $$(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (l) => i(t.id, l);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ h.jsx(
        M$,
        {
          value: s ?? "",
          onChange: (l) => {
            a(l), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ h.jsx(N$, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ h.jsx(P$, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ h.jsx(j$, { value: s ?? "", onChange: a });
    case "unit":
      return /* @__PURE__ */ h.jsx(wC, { compact: !0, value: s, onChange: a });
    case "select":
      return /* @__PURE__ */ h.jsx(Vr, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ h.jsx(Lr, { className: nr, value: s, onChange: a });
    case "time":
      return /* @__PURE__ */ h.jsx(Lt, { type: "time", className: nr, value: s ?? "", onChange: (l) => a(l.target.value) });
    case "time_seconds":
      return /* @__PURE__ */ h.jsx(Lt, { type: "time", step: 1, className: nr, value: s ?? "", onChange: (l) => a(l.target.value) });
    case "days":
      return /* @__PURE__ */ h.jsx(A$, { value: s ?? [], onChange: a });
    case "boolean":
      return /* @__PURE__ */ h.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ h.jsx(uC, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ h.jsx(
        cC,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (l) => a(l.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ h.jsx(D$, { ...e });
    case "ports":
      return /* @__PURE__ */ h.jsx(T$, { ...e });
    case "service_data":
      return /* @__PURE__ */ h.jsx(z$, { ...e });
    default:
      return /* @__PURE__ */ h.jsx(Lt, { className: nr, value: s ?? "", onChange: (l) => a(l.target.value) });
  }
}
const L$ = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function F$({ id: e, data: t, selected: r }) {
  var O, I, z, ne;
  const { defs: i, preview: s, duplicate: a, unit: l, shared: u, setShared: p, run: f, open: m } = w.useContext(rg), { updateNodeData: g, deleteElements: y } = Ao(), v = tT(), k = We(
    (G) => G.edges.filter((q) => q.target === e).map((q) => q.targetHandle).sort().join(`
`)
  ), b = new Set(k ? k.split(`
`) : []), _ = We(
    (G) => G.edges.filter((q) => q.target === e).map((q) => `${q.targetHandle}|${q.source}|${q.sourceHandle}`).sort().join(`
`)
  ), C = (G) => {
    const q = _.split(`
`).find((K) => K.startsWith(`${G}|`));
    if (!q || !s) return;
    const [, Q, ae] = q.split("|");
    return s.outputs[Q] ? { value: s.outputs[Q][ae] } : void 0;
  }, M = i[t.type], E = M ? { ...EC(M), ...t.config } : t.config, N = Object.keys(E).filter((G) => E[G] !== void 0 && E[G] !== ""), T = [...b, ...N].map((G) => {
    var q;
    return (q = /^in(\d+)$/.exec(G)) == null ? void 0 : q[1];
  }).filter(Boolean).map(Number), P = M != null && M.variadic ? Math.max(2, (T.length ? Math.max(...T) + 1 : 0) + 1) : 0, A = t.type === "subflow" ? mC(E.graph) : null, $ = (G) => ({ id: G.id, label: G.label, type: "any", kind: "value", default: null, optional: !1 }), H = !!E.collapsed && !!M && M.params.length > 0, J = `${H}|${JSON.stringify(A)}|${P}|${JSON.stringify(E.attributes)}|${JSON.stringify((I = (O = E.data) == null ? void 0 : O.map) == null ? void 0 : I.call(O, (G) => G.key))}`, Y = w.useRef(J);
  if (w.useEffect(() => {
    Y.current !== J && (Y.current = J, v(e));
  }, [J]), !M)
    return /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const ee = (G, q) => g(e, (Q) => ({ config: { ...Q.data.config, [G]: q } })), W = hm[M.category], R = (s == null ? void 0 : s.errors[e]) ?? ((z = s == null ? void 0 : s.runtime_errors) == null ? void 0 : z[e]), B = s == null ? void 0 : s.outputs[e], F = M.inputs.filter((G) => G.kind === "exec"), U = A ? A.inputs.map($) : M.inputs.filter((G) => G.kind === "value"), L = A ? A.outputs.map($) : M.outputs, D = t.type === "output" && ((ne = s == null ? void 0 : s.result) != null && ne.has_value) ? s.result : null;
  return /* @__PURE__ */ h.jsxs(
    "div",
    {
      className: Ve(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        R && "border-destructive",
        t.type === "output" && "w-72"
      ),
      onDoubleClick: A ? () => m == null ? void 0 : m(e) : void 0,
      children: [
        /* @__PURE__ */ h.jsxs("div", { className: "group relative flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${W}14` }, children: [
          /* @__PURE__ */ h.jsx(Ru, { type: M.type, category: M.category }),
          /* @__PURE__ */ h.jsx(hi, { label: M.description, children: /* @__PURE__ */ h.jsx("span", { className: "min-w-0 flex-1 text-sm font-semibold leading-tight [overflow-wrap:anywhere]", children: A && E.name || M.label }) }),
          R && /* @__PURE__ */ h.jsx(hi, { label: R, children: /* @__PURE__ */ h.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ h.jsx(mb, { className: "size-4" }) }) }),
          f && M.type.startsWith("when_") && /* @__PURE__ */ h.jsx(
            He,
            {
              variant: "ghost",
              size: "icon-sm",
              className: "nodrag size-6",
              disabled: !f.available,
              title: f.available ? "Lancer les actions de ce déclencheur maintenant" : "Enregistrez d'abord l'automatisation",
              onClick: () => f.trigger(e),
              children: /* @__PURE__ */ h.jsx(jw, {})
            }
          ),
          /* @__PURE__ */ h.jsx(
            "span",
            {
              className: Ve(
                "pointer-events-none absolute bottom-full right-0 pb-1 opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100",
                r && "pointer-events-auto opacity-100"
              ),
              children: /* @__PURE__ */ h.jsxs("span", { className: "flex rounded-md bg-card shadow-md ring-1 ring-border", children: [
                M.params.length > 0 && !A && /* @__PURE__ */ h.jsx(
                  He,
                  {
                    variant: "ghost",
                    size: "icon-sm",
                    className: "nodrag size-6",
                    title: H ? "Afficher les réglages" : "Replier les réglages",
                    onClick: () => ee("collapsed", H ? void 0 : !0),
                    children: H ? /* @__PURE__ */ h.jsx(T1, {}) : /* @__PURE__ */ h.jsx(rN, {})
                  }
                ),
                t.config.note === void 0 && /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Ajouter une note", onClick: () => ee("note", ""), children: /* @__PURE__ */ h.jsx(Lh, {}) }),
                t.type !== "output" && /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ h.jsx(Oh, {}) }),
                /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => y({ nodes: [{ id: e }] }), children: /* @__PURE__ */ h.jsx(kr, {}) })
              ] })
            }
          )
        ] }),
        typeof t.config.note == "string" && /* @__PURE__ */ h.jsx(O$, { value: t.config.note, onChange: (G) => ee("note", G) }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          F.map((G) => /* @__PURE__ */ h.jsx(Fp, { port: G, connected: !0, label: G.label || "Exécuter", value: null }, G.id)),
          U.map((G) => /* @__PURE__ */ h.jsx(
            Fp,
            {
              port: G,
              connected: b.has(G.id),
              label: G.label,
              live: C(G.id),
              value: E[G.id],
              onChange: (q) => ee(G.id, q)
            },
            G.id
          )),
          Array.from({ length: P }, (G, q) => /* @__PURE__ */ h.jsx(
            Fp,
            {
              port: { id: `in${q}`, type: M.variadic, default: null, optional: !b.has(`in${q}`) },
              connected: b.has(`in${q}`),
              label: L$(q),
              live: C(`in${q}`),
              literal: !0,
              value: E[`in${q}`],
              onChange: (Q) => ee(`in${q}`, Q)
            },
            `in${q}`
          )),
          H && /* @__PURE__ */ h.jsx(
            "button",
            {
              type: "button",
              className: "nodrag mx-3 rounded-md bg-muted px-2 py-1 text-left text-[11px] text-muted-foreground hover:bg-accent",
              onClick: () => ee("collapsed", void 0),
              children: "Réglages masqués · afficher"
            }
          ),
          M.params.length > 0 && !H && /* @__PURE__ */ h.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: M.params.map((G, q) => {
            const Q = G.shared, ae = Q ? u[Q] : void 0;
            return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
              Q && M.params.findIndex((K) => K.shared === Q) === q && /* @__PURE__ */ h.jsxs("span", { className: "rounded-sm bg-muted px-2 py-1 text-[11px] text-muted-foreground", children: [
                "Réglages communs à toutes les cartes « ",
                M.label,
                " », enregistrés immédiatement."
              ] }),
              /* @__PURE__ */ h.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: G.label }),
              /* @__PURE__ */ h.jsx(
                $$,
                {
                  nodeId: e,
                  param: G,
                  config: ae && G.id in ae ? { ...E, [G.id]: ae[G.id] } : E,
                  set: Q ? (K, ie) => p(Q, K, ie) : ee,
                  connected: b
                }
              ),
              G.help && /* @__PURE__ */ h.jsx("span", { className: "text-[11px] text-muted-foreground", children: G.help })
            ] }, G.id);
          }) }),
          A && /* @__PURE__ */ h.jsx("div", { className: "px-3 pb-1", children: /* @__PURE__ */ h.jsx(He, { variant: "outline", size: "sm", className: "nodrag w-full", onClick: () => m == null ? void 0 : m(e), children: "Ouvrir le sous-bloc" }) }),
          L.length > 0 && t.type !== "output" && /* @__PURE__ */ h.jsx("div", { className: Ve("flex flex-col gap-1", (M.params.length > 0 || U.length > 0 || P > 0) && "mt-1 border-t pt-2"), children: L.map((G) => /* @__PURE__ */ h.jsx(R$, { port: G, value: B == null ? void 0 : B[G.id], hasPreview: !!B }, G.id)) }),
          D && /* @__PURE__ */ h.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ h.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ h.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: hn(D.value), children: D.available === !1 ? "indisponible" : qk(D.value, l) }),
            mm(l) && D.available !== !1 && typeof D.value == "number" && /* @__PURE__ */ h.jsxs("div", { className: "font-mono text-[11px] text-muted-foreground", children: [
              hn(D.value),
              " ",
              l
            ] })
          ] }),
          R && /* @__PURE__ */ h.jsx("div", { className: "px-3 text-xs text-destructive", children: R })
        ] })
      ]
    }
  );
}
const H$ = w.memo(F$);
function V$(e) {
  return Object.fromEntries(
    e.nodes.filter((t) => t.type !== "comment").map((t) => {
      const r = e.edges.filter((i) => i.target === t.id).map((i) => `${i.targetHandle}<${i.source}.${i.sourceHandle}`).sort();
      return [t.id, JSON.stringify([vC(t), r])];
    })
  );
}
function B$(e, t, r) {
  var a;
  const i = Object.keys(r).filter((l) => r[l] !== t[l]), s = /* @__PURE__ */ new Set();
  for (; i.length; ) {
    const l = i.pop();
    s.has(l) || (s.add(l), e.edges.filter((u) => u.source === l).forEach((u) => i.push(u.target)), ((a = e.nodes.find((u) => u.id === l)) == null ? void 0 : a.type) === "output" && e.nodes.filter((u) => ju({ nodes: [u] }).some((p) => p.type === "current_value")).forEach((u) => i.push(u.id)));
  }
  return [...s];
}
const Da = (e, t) => Object.fromEntries(Object.entries(e).filter(([r]) => !t(r)));
function Bx(e, t, r) {
  var v;
  if (t && (t.frames.length !== e.frames.length || t.frames.some((k, b) => Math.abs(k.t - e.frames[b].t) > 0.01)))
    return null;
  const i = new Set(r.nodes.map((k) => k.id)), s = new Set((t == null ? void 0 : t.nodes) ?? []), a = (v = r.nodes.find((k) => k.type === "output")) == null ? void 0 : v.id, l = (k) => k.split("/")[0], u = (k) => !i.has(l(k)) || s.has(l(k)), p = !a || s.has(a), f = new Set(
    ju(r).flatMap((k) => [k.config.entity_id, ...k.config.entity_ids ?? []]).filter(Boolean)
  ), m = e.frames.map((k, b) => {
    const _ = t == null ? void 0 : t.frames[b], C = Da(k.ranges, (E) => E === "result" ? p : u(E.slice(0, E.lastIndexOf(".")))), M = _ ? Da(_.ranges, (E) => E === "result" && !p) : {};
    return {
      t: k.t,
      outputs: { ...Da(k.outputs, u), ..._ == null ? void 0 : _.outputs },
      errors: { ...Da(k.errors, u), ..._ == null ? void 0 : _.errors },
      result: p ? a ? (_ == null ? void 0 : _.result) ?? null : null : k.result,
      ranges: { ...C, ...M },
      states: Da({ ...k.states, ..._ == null ? void 0 : _.states }, (E) => !f.has(E))
    };
  }), g = ju(r).some((k) => k.type === "jinja"), y = [...e.warnings, ...(t == null ? void 0 : t.warnings) ?? []].filter(
    (k) => k.startsWith("Les templates") ? g : [...f].some((b) => k.endsWith(` ${b}`))
  );
  return { ...e, frames: m, warnings: [...new Set(y)], fired: t ? t.fired ?? e.fired : e.fired };
}
const qc = "#3b82f6", xt = { left: 52, right: 14, top: 18, bottom: 24 }, Hp = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 43200, 86400, 172800], jh = (e) => e.toLocaleString("fr-FR", { maximumFractionDigits: 2 }), NC = (e, t) => mm(t) ? Xk(e, t) : t ? `${jh(e)} ${t}` : jh(e), za = (e, t) => typeof e == "number" ? NC(e, t) : hn(e);
function U$(e, t, r) {
  e === t && (e -= 1, t += 1), e >= 0 && e <= t - e && (e = 0);
  const i = (t - e) / r, s = 10 ** Math.floor(Math.log10(i)), a = s * ([1, 2, 2.5, 5, 10].find((p) => p * s >= i) ?? 10), l = Math.floor(e / a), u = Math.ceil(t / a);
  return Array.from({ length: u - l + 1 }, (p, f) => Number(((l + f) * a).toPrecision(12)));
}
function W$(e, t, r, i = 72) {
  const s = Hp.find((u) => u / (t - e) * r >= i) ?? Hp[Hp.length - 1], a = new Date(t * 1e3).getTimezoneOffset() * 60, l = [];
  for (let u = Math.ceil((e - a) / s) * s + a; u <= t; u += s) {
    const p = new Date(u * 1e3), f = p.getHours() === 0 && p.getMinutes() === 0;
    l.push({
      t: u,
      day: f,
      label: f ? p.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : p.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
    });
  }
  return l;
}
function Y$() {
  const e = w.useRef(null), [t, r] = w.useState(0);
  return w.useLayoutEffect(() => {
    const i = e.current, s = new ResizeObserver(() => r(i.clientWidth));
    return s.observe(i), r(i.clientWidth), () => s.disconnect();
  }, []), [e, t];
}
function G$({
  points: e,
  index: t,
  onSeek: r,
  unit: i,
  label: s,
  formatTime: a,
  markers: l = []
}) {
  var U, L;
  const [u, p] = Y$(), [f, m] = w.useState(null), g = p < 500 ? 140 : 190, y = Math.max(1, p - xt.left - xt.right), v = g - xt.top - xt.bottom, k = xt.top + v, b = ((U = e[0]) == null ? void 0 : U.t) ?? 0, _ = ((L = e[e.length - 1]) == null ? void 0 : L.t) ?? 1, C = (D) => xt.left + (D - b) / Math.max(1, _ - b) * y, M = e.filter((D) => D.value !== null && D.value !== void 0), E = e.some((D) => D.range || typeof D.value == "number") && M.every((D) => typeof D.value == "number"), N = e.map(
    (D) => D.range ?? (typeof D.value == "number" ? [D.value, D.value, D.value] : null)
  ), T = N.filter((D) => D !== null), P = E && T.length ? U$(Math.min(...T.map((D) => D[1])), Math.max(...T.map((D) => D[2])), g < 160 ? 3 : 5) : [], A = P[0] ?? 0, $ = P[P.length - 1] ?? 1, H = (D) => k - (D - A) / ($ - A || 1) * v;
  let J = "", Y = "";
  if (E) {
    let D = [];
    const O = () => {
      if (D.length) {
        const I = (z, ne) => `${C(e[z].t).toFixed(1)},${H(N[z][ne]).toFixed(1)}`;
        J += `M${D.map((z) => I(z, 0)).join("L")}`, Y += `M${D.map((z) => I(z, 2)).join("L")}L${[...D].reverse().map((z) => I(z, 1)).join("L")}Z`;
      }
      D = [];
    };
    N.forEach((I, z) => I ? D.push(z) : O()), O();
  }
  const ee = [];
  E || e.forEach((D, O) => {
    const I = ee[ee.length - 1];
    I && hn(I.value) === hn(D.value) ? I.to = O : ee.push({ from: O, to: O, value: D.value });
  });
  const W = (D) => {
    const O = D.currentTarget.getBoundingClientRect(), I = b + (D.clientX - O.left - xt.left) / y * (_ - b);
    let z = 0;
    return e.forEach((ne, G) => {
      Math.abs(ne.t - I) < Math.abs(e[z].t - I) && (z = G);
    }), z;
  }, R = (D) => {
    const O = D.shiftKey ? 10 : 1, I = {
      ArrowLeft: t - O,
      ArrowRight: t + O,
      Home: 0,
      End: e.length - 1
    }[D.key];
    I !== void 0 && (D.preventDefault(), r(Math.max(0, Math.min(e.length - 1, I))));
  }, B = e[t], F = f === null ? null : e[f];
  return /* @__PURE__ */ h.jsxs("div", { ref: u, className: "relative w-full select-none", style: { height: g }, children: [
    p > 0 && e.length > 0 && /* @__PURE__ */ h.jsxs(
      "svg",
      {
        width: p,
        height: g,
        tabIndex: 0,
        role: "slider",
        "aria-label": `${s} : instant affiché`,
        "aria-valuemin": 0,
        "aria-valuemax": e.length - 1,
        "aria-valuenow": t,
        "aria-valuetext": B && `${a(B.t)} : ${za(B.value, i)}`,
        className: "cursor-crosshair touch-none rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onKeyDown: R,
        onPointerDown: (D) => {
          D.currentTarget.focus(), D.currentTarget.setPointerCapture(D.pointerId), r(W(D));
        },
        onPointerMove: (D) => {
          const O = W(D);
          m(O), D.buttons === 1 && r(O);
        },
        onPointerLeave: () => m(null),
        children: [
          i && /* @__PURE__ */ h.jsx("text", { x: xt.left - 8, y: 10, textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: i }),
          P.map((D) => /* @__PURE__ */ h.jsxs("g", { children: [
            /* @__PURE__ */ h.jsx("line", { x1: xt.left, x2: p - xt.right, y1: H(D), y2: H(D), stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ h.jsx("text", { x: xt.left - 8, y: H(D), dy: "0.32em", textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: jh(D) })
          ] }, D)),
          W$(b, _, y).map((D) => /* @__PURE__ */ h.jsxs("g", { children: [
            /* @__PURE__ */ h.jsx("line", { x1: C(D.t), x2: C(D.t), y1: xt.top, y2: k, stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ h.jsx(
              "text",
              {
                x: C(D.t),
                y: k + 16,
                textAnchor: "middle",
                className: D.day ? "fill-foreground text-[11px] font-semibold" : "fill-muted-foreground text-[11px]",
                children: D.label
              }
            )
          ] }, D.t)),
          /* @__PURE__ */ h.jsx("line", { x1: xt.left, x2: p - xt.right, y1: k, y2: k, stroke: "hsl(var(--muted-foreground) / 0.5)" }),
          l.filter((D) => D >= b && D <= _).map((D, O) => /* @__PURE__ */ h.jsxs("g", { children: [
            /* @__PURE__ */ h.jsx("line", { x1: C(D), x2: C(D), y1: xt.top, y2: k, stroke: "#f59e0b", strokeDasharray: "3 3" }),
            /* @__PURE__ */ h.jsx("path", { d: `M${C(D) - 4},${xt.top - 1}h8l-4,6z`, fill: "#f59e0b" })
          ] }, `${D}-${O}`)),
          E ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsx("path", { d: Y, fill: qc, opacity: 0.18 }),
            /* @__PURE__ */ h.jsx("path", { d: J, fill: "none", stroke: qc, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })
          ] }) : ee.map((D, O) => {
            if (D.value === null || D.value === void 0) return null;
            const I = C(e[D.from].t), z = C(e[Math.min(D.to + 1, e.length - 1)].t), ne = Math.max(1, z - I - 2), G = D.value === !1;
            return /* @__PURE__ */ h.jsxs("g", { children: [
              /* @__PURE__ */ h.jsx(
                "rect",
                {
                  x: I,
                  y: xt.top + v * 0.2,
                  width: ne,
                  height: v * 0.6,
                  rx: Math.min(4, ne / 2),
                  fill: G ? "hsl(var(--muted-foreground))" : qc,
                  opacity: G ? 0.25 : D.value === !0 || O % 2 === 0 ? 0.85 : 0.55
                }
              ),
              ne > 48 && /* @__PURE__ */ h.jsx("text", { x: I + ne / 2, y: xt.top + v / 2, dy: "0.32em", textAnchor: "middle", className: "fill-foreground text-[11px] font-medium", children: hn(D.value).slice(0, Math.floor(ne / 7)) })
            ] }, D.from);
          }),
          F && /* @__PURE__ */ h.jsx("line", { x1: C(F.t), x2: C(F.t), y1: xt.top, y2: k, stroke: "hsl(var(--muted-foreground))", strokeDasharray: "3 3" }),
          B && /* @__PURE__ */ h.jsxs("g", { children: [
            /* @__PURE__ */ h.jsx("line", { x1: C(B.t), x2: C(B.t), y1: xt.top - 4, y2: k, stroke: "hsl(var(--foreground))", strokeWidth: 1.5 }),
            /* @__PURE__ */ h.jsx("path", { d: `M${C(B.t) - 5},${xt.top - 10}h10l-5,7z`, fill: "hsl(var(--foreground))" })
          ] })
        ]
      }
    ),
    F && /* @__PURE__ */ h.jsxs(
      "div",
      {
        className: "pointer-events-none absolute top-1 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-lg",
        style: C(F.t) > p / 2 ? { right: p - C(F.t) + 10 } : { left: C(F.t) + 10 },
        children: [
          /* @__PURE__ */ h.jsx("div", { className: "text-muted-foreground", children: a(F.t) }),
          /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1.5 font-semibold", children: [
            /* @__PURE__ */ h.jsx("span", { className: "size-2 rounded-full", style: { background: qc } }),
            za(F.value, i)
          ] }),
          F.range && F.range[1] !== F.range[2] && /* @__PURE__ */ h.jsxs("div", { className: "text-muted-foreground", children: [
            "min ",
            za(F.range[1], i),
            " · moy. ",
            za(F.range[0], i),
            " · max ",
            za(F.range[2], i)
          ] })
        ]
      }
    )
  ] });
}
const X$ = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" }
], xs = () => Date.now() / 1e3;
function q$(e, t, r = 0) {
  const [i, s] = w.useState(null), [a, l] = w.useState(null), [u, p] = w.useState(0), [f, m] = w.useState(!1), [g, y] = w.useState(null), v = w.useRef(null);
  w.useEffect(() => {
    if (!i) return;
    let b = !1;
    const _ = setTimeout(async () => {
      const { id: C, platform: M, options: E, graph: N } = e(), T = V$(N), P = JSON.stringify([E, r]), A = v.current, $ = A && A.query === i && A.options === P ? A : null, H = $ ? B$(N, $.nodes, T) : null, J = (W) => {
        v.current = { query: i, options: P, nodes: T, data: W }, l(W), y(null);
      }, Y = (W, R) => Cn({
        type: "hanode/history",
        flow: { id: C ?? null, platform: M, options: E, graph: N },
        ...R,
        ...i.at ? { at: i.at } : {},
        ...W ? { only: W } : {}
      }), ee = { start: i.end - i.hours * 3600, end: i.end };
      if ($ && H && !H.length) {
        J(Bx($.data, null, N)), m(!1);
        return;
      }
      m(!0);
      try {
        let W = null;
        if ($ && H) {
          const R = await Y(H, { start: $.data.start, end: $.data.end });
          W = Bx($.data, R, N);
        }
        if (W ?? (W = await Y(null, ee)), b) return;
        J(W);
      } catch (W) {
        b || y(Qn(W));
      }
      b || m(!1);
    }, 200);
    return () => {
      b = !0, clearTimeout(_);
    };
  }, [i, t]);
  const k = w.useMemo(() => {
    const b = (a == null ? void 0 : a.frames) ?? [];
    let _ = 0;
    return b.forEach((C, M) => {
      Math.abs(C.t - u) < Math.abs(b[_].t - u) && (_ = M);
    }), _;
  }, [a, u]);
  return {
    active: i !== null,
    hours: (i == null ? void 0 : i.hours) ?? 24,
    data: a,
    index: k,
    frame: i ? (a == null ? void 0 : a.frames[k]) ?? null : null,
    cursor: u,
    loading: f,
    error: g,
    open() {
      const b = xs();
      p(b), s({ hours: 24, end: b });
    },
    close() {
      v.current = null, s(null), l(null), y(null);
    },
    setRange(b) {
      const _ = xs(), C = Math.max(_ - b * 3600, u);
      p(C), s({ hours: b, end: _, at: C });
    },
    seek(b) {
      const _ = a == null ? void 0 : a.frames[Math.max(0, Math.min(b, a.frames.length - 1))];
      _ && p(_.t);
    },
    goTo(b) {
      if (!i) return;
      const _ = Math.min(b, xs()), M = _ >= i.end - i.hours * 3600 && _ <= i.end ? i.end : Math.min(xs(), _ + i.hours * 1800);
      p(_), s({ hours: i.hours, end: M, at: _ });
    }
  };
}
const Kc = (e) => String(e).padStart(2, "0"), Ux = (e) => {
  const t = new Date(e * 1e3);
  return `${t.getFullYear()}-${Kc(t.getMonth() + 1)}-${Kc(t.getDate())}T${Kc(t.getHours())}:${Kc(t.getMinutes())}`;
}, Rh = (e) => new Date(e * 1e3).toLocaleString("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
});
function K$({
  timeline: e,
  series: t,
  labelOf: r
}) {
  const { data: i, index: s, frame: a, cursor: l, hours: u } = e, p = $n((b) => b.states), [f, m] = w.useState(null), g = ((i == null ? void 0 : i.frames) ?? []).map((b) => ({
    t: b.t,
    value: t.pick(b) ?? null,
    range: b.ranges[t.key]
  })), y = (a == null ? void 0 : a.t) ?? l, v = a ? t.pick(a) : void 0, k = t.unit || void 0;
  return /* @__PURE__ */ h.jsxs("section", { className: "flex shrink-0 flex-col gap-2 border-t bg-card px-3 py-2", "aria-label": "Historique", children: [
    /* @__PURE__ */ h.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ h.jsx("div", { className: "flex rounded-md border p-0.5", role: "group", "aria-label": "Période", children: X$.map((b) => /* @__PURE__ */ h.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": b.hours === u,
          onClick: () => e.setRange(b.hours),
          className: Ve("rounded-sm px-2 py-0.5 text-xs", b.hours === u ? "bg-accent font-medium" : "text-muted-foreground"),
          children: b.label
        },
        b.hours
      )) }),
      /* @__PURE__ */ h.jsx(He, { variant: "outline", size: "icon-sm", title: "Instant précédent", onClick: () => e.seek(s - 1), children: /* @__PURE__ */ h.jsx(nN, {}) }),
      /* @__PURE__ */ h.jsx(
        Lt,
        {
          type: "datetime-local",
          "aria-label": "Aller à la date et l'heure",
          className: "h-7 w-48 px-2 text-xs",
          value: f ?? Ux(y),
          max: Ux(xs()),
          onChange: (b) => {
            m(b.target.value);
            const _ = new Date(b.target.value).getTime() / 1e3;
            _ > xs() - 400 * 86400 && e.goTo(_);
          },
          onBlur: () => m(null)
        }
      ),
      /* @__PURE__ */ h.jsx(He, { variant: "outline", size: "icon-sm", title: "Instant suivant", onClick: () => e.seek(s + 1), children: /* @__PURE__ */ h.jsx(A1, {}) }),
      /* @__PURE__ */ h.jsxs("span", { className: "min-w-0 truncate text-xs", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-muted-foreground", children: [
          t.label,
          " : "
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono font-semibold", children: a ? typeof v == "number" ? NC(v, k) : hn(v) : "…" })
      ] }),
      e.loading && /* @__PURE__ */ h.jsx("span", { className: "text-xs text-muted-foreground", children: "Calcul…" }),
      !!(i != null && i.warnings.length) && /* @__PURE__ */ h.jsx(hi, { label: i.warnings.map((b) => /* @__PURE__ */ h.jsx("div", { children: b }, b)), children: /* @__PURE__ */ h.jsx("span", { className: "text-amber-500", "aria-label": i.warnings.join(". "), children: /* @__PURE__ */ h.jsx(mb, { className: "size-4" }) }) }),
      /* @__PURE__ */ h.jsxs(He, { size: "sm", className: "ml-auto h-7", onClick: e.close, children: [
        /* @__PURE__ */ h.jsx($N, {}),
        " Retour au direct"
      ] })
    ] }),
    e.error ? /* @__PURE__ */ h.jsx("p", { className: "text-xs text-destructive", children: e.error }) : /* @__PURE__ */ h.jsx(
      G$,
      {
        points: g,
        index: s,
        onSeek: e.seek,
        unit: k,
        label: t.label,
        formatTime: Rh,
        markers: ((i == null ? void 0 : i.fired) ?? []).map((b) => b.t)
      }
    ),
    (i == null ? void 0 : i.fired) && /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
      /* @__PURE__ */ h.jsx("span", { className: "text-xs text-muted-foreground", children: i.fired.length ? `${i.fired.length} déclenchement${i.fired.length > 1 ? "s" : ""} simulé${i.fired.length > 1 ? "s" : ""} (rien n'a été exécuté)` : "Aucun déclenchement sur cette période" }),
      i.fired.length > 0 && /* @__PURE__ */ h.jsx("div", { className: "flex max-h-24 flex-col gap-0.5 overflow-y-auto", children: i.fired.map((b, _) => {
        const C = b.actions.filter((M) => "service" in M);
        return /* @__PURE__ */ h.jsxs(
          "button",
          {
            type: "button",
            onClick: () => e.goTo(b.t),
            title: b.trace.join(`
`),
            className: "flex items-center gap-2 rounded-sm px-1.5 py-0.5 text-left text-xs hover:bg-accent",
            children: [
              /* @__PURE__ */ h.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500" }),
              /* @__PURE__ */ h.jsx("span", { className: "shrink-0 font-mono", children: Rh(b.t) }),
              /* @__PURE__ */ h.jsx("span", { className: "shrink-0 font-medium", children: (r == null ? void 0 : r(b.trigger)) ?? b.trigger }),
              /* @__PURE__ */ h.jsx("span", { className: "min-w-0 truncate text-muted-foreground", children: C.length ? C.map((M) => `${M.service}${M.targets.length ? ` → ${M.targets.join(", ")}` : ""}`).join(" · ") : b.trace[b.trace.length - 1] ?? "aucune action" })
            ]
          },
          `${b.t}-${_}`
        );
      }) })
    ] }),
    a && Object.keys(a.states).length > 0 && /* @__PURE__ */ h.jsx("div", { className: "flex max-h-14 flex-wrap gap-1 overflow-y-auto", children: Object.entries(a.states).map(([b, _]) => {
      var C;
      return /* @__PURE__ */ h.jsxs("span", { title: b, className: "rounded-sm border px-1.5 py-0.5 text-xs", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-muted-foreground", children: [
          ((C = p[b]) == null ? void 0 : C.attributes.friendly_name) ?? b,
          " "
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono font-medium", children: As(_.state, _.unit ?? void 0) })
      ] }, b);
    }) })
  ] });
}
const Q$ = 5;
function Z$(e) {
  const [t, r] = w.useState(null), i = w.useRef(!1), s = w.useRef();
  return w.useEffect(() => () => {
    var u;
    return (u = s.current) == null ? void 0 : u.call(s);
  }, []), { ghost: t, start: (u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = s.current) == null || y.call(s), i.current = !1, p.pointerType === "mouse" && p.preventDefault();
    const f = (v) => {
      !i.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < Q$ || (i.current = !0, r({ def: u, x: v.clientX, y: v.clientY }));
    }, m = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", m), r(null);
    }, g = (v) => {
      m(), i.current && e(u.type, v.clientX, v.clientY);
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", m), s.current = m;
  }, wasDragged: (u) => u > 0 && i.current };
}
const J$ = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function eL({
  info: e,
  nodes: t,
  onAdd: r,
  onDrop: i,
  className: s
}) {
  const [a, l] = w.useState(""), u = Z$(i);
  return /* @__PURE__ */ h.jsxs("aside", { className: Ve("flex w-52 shrink-0 flex-col border-r bg-background", s), children: [
    /* @__PURE__ */ h.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ h.jsx($h, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ h.jsx(Lt, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: a, onChange: (p) => l(p.target.value) })
    ] }),
    /* @__PURE__ */ h.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((p) => {
      const f = t.filter((m) => m.category === p.id && J$(m, a));
      return f.length ? /* @__PURE__ */ h.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ h.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: p.label }),
        f.map((m) => /* @__PURE__ */ h.jsx(hi, { label: m.description, children: /* @__PURE__ */ h.jsxs(
          "button",
          {
            type: "button",
            onPointerDown: (g) => u.start(m, g),
            onClick: (g) => !u.wasDragged(g.detail) && r(m.type),
            className: "flex w-full cursor-grab touch-pan-y select-none items-center gap-2 rounded-md px-2 py-1 text-left text-[13px] hover:bg-accent",
            children: [
              /* @__PURE__ */ h.jsx(Ru, { type: m.type, category: m.category }),
              /* @__PURE__ */ h.jsx("span", { className: "truncate", children: m.label })
            ]
          }
        ) }, m.type))
      ] }, p.id) : null;
    }) }),
    u.ghost && /* @__PURE__ */ h.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: u.ghost.x + 8, top: u.ghost.y + 8 },
        children: [
          /* @__PURE__ */ h.jsx(Ru, { type: u.ghost.def.type, category: u.ghost.def.category }),
          u.ghost.def.label
        ]
      }
    )
  ] });
}
function tL({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ h.jsx(kl, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ h.jsxs(
    dC,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, l, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(l.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ h.jsx(fC, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ h.jsxs(pC, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ h.jsx(hC, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const l = i.filter((u) => u.category === a.id);
            return l.length ? /* @__PURE__ */ h.jsx(y$, { heading: a.label, children: l.map((u) => /* @__PURE__ */ h.jsxs(
              Ph,
              {
                value: u.type,
                keywords: [u.label, u.description, a.label],
                onSelect: () => s(u.type),
                children: [
                  /* @__PURE__ */ h.jsx(Ru, { type: u.type, category: u.category }),
                  /* @__PURE__ */ h.jsx("span", { className: "shrink-0", children: u.label }),
                  /* @__PURE__ */ h.jsx("span", { className: "truncate text-xs text-muted-foreground", children: u.description })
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
function nL(e) {
  const [t, r, i] = rm(e), { deleteElements: s } = Ao(), [a, l] = w.useState(!1), u = w.useRef();
  w.useEffect(() => () => clearTimeout(u.current), []);
  const p = () => {
    clearTimeout(u.current), l(!0);
  }, f = () => {
    u.current = setTimeout(() => l(!1), 400);
  };
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsx("g", { onMouseEnter: p, onMouseLeave: f, children: /* @__PURE__ */ h.jsx(
      dl,
      {
        id: e.id,
        path: t,
        interactionWidth: 24,
        style: { ...e.style, ...(a || e.selected) && { strokeWidth: 3.5 } }
      }
    ) }),
    (a || e.selected) && /* @__PURE__ */ h.jsx(eT, { children: /* @__PURE__ */ h.jsx(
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
        children: /* @__PURE__ */ h.jsx(kr, { className: "size-3.5" })
      }
    ) })
  ] });
}
const Ih = "hanode:drop-entity", rL = 5;
function oL() {
  const [e, t] = w.useState(null), r = w.useRef(!1), i = w.useRef();
  return w.useEffect(() => () => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i);
  }, []), { ghost: e, start: (l, u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = i.current) == null || y.call(i), r.current = !1;
    const f = (v) => {
      !r.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < rL || (r.current = !0, t({ label: u, x: v.clientX, y: v.clientY }));
    }, m = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", m), t(null);
    }, g = (v) => {
      m(), r.current && window.dispatchEvent(new CustomEvent(Ih, { detail: { entityId: l, x: v.clientX, y: v.clientY } }));
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", m), i.current = m;
  }, wasDragged: () => r.current };
}
const iL = 80, sL = 24, aL = 64;
function lL(e, t) {
  if (!e.length) return {};
  const r = new Map(e.map((m) => [m.id, m])), i = new Map(e.map((m) => [m.id, []])), s = new Map(e.map((m) => [m.id, []]));
  for (const m of t)
    !r.has(m.source) || !r.has(m.target) || (i.get(m.target).push(m), s.get(m.source).push(m));
  const a = /* @__PURE__ */ new Set(), l = [];
  for (const m of [...e].sort((g, y) => g.y - y.y || g.x - y.x)) {
    if (a.has(m.id)) continue;
    const g = [], y = [m.id];
    for (a.add(m.id); y.length; ) {
      const v = y.pop();
      g.push(r.get(v));
      for (const k of [...i.get(v).map((b) => b.source), ...s.get(v).map((b) => b.target)])
        a.has(k) || (a.add(k), y.push(k));
    }
    l.push(g);
  }
  l.sort((m, g) => +(m.length === 1) - +(g.length === 1));
  const u = Math.min(...e.map((m) => m.x));
  let p = Math.min(...e.map((m) => m.y));
  const f = {};
  for (const m of l) {
    const g = /* @__PURE__ */ new Map(), y = (M) => (g.has(M) || g.set(M, Math.max(0, ...i.get(M).map((E) => y(E.source) + 1))), g.get(M));
    m.forEach((M) => y(M.id));
    for (const M of [...m].sort((E, N) => g.get(N.id) - g.get(E.id))) {
      const E = s.get(M.id).map((N) => g.get(N.target));
      E.length && g.set(M.id, Math.min(...E) - 1);
    }
    const v = Array.from({ length: Math.max(...g.values()) + 1 }, () => []);
    m.forEach((M) => v[g.get(M.id)].push(M));
    const k = /* @__PURE__ */ new Map();
    for (let M = v.length - 1; M >= 0; M--) {
      const E = (N) => {
        const T = s.get(N.id).map((P) => k.get(P.target) * 1e4 + (r.get(P.target).ports[P.targetHandle] ?? 0));
        return T.length ? Math.min(...T) : 1e9 + N.y;
      };
      v[M].sort((N, T) => E(N) - E(T)), v[M].forEach((N, T) => k.set(N.id, T));
    }
    let b = u, _ = p;
    const C = {};
    for (const M of v) {
      let E = p;
      for (const N of M) {
        const T = i.get(N.id).map((A) => C[A.source] + (r.get(A.source).ports[A.sourceHandle] ?? 0) - (N.ports[A.targetHandle] ?? 0)), P = Math.max(E, T.length ? T.reduce((A, $) => A + $) / T.length : E);
        C[N.id] = P, f[N.id] = { x: Math.round(b), y: Math.round(P) }, E = P + N.height + sL, _ = Math.max(_, P + N.height);
      }
      b += Math.max(0, ...M.map((N) => N.width)) + iL;
    }
    p = _ + aL;
  }
  return f;
}
const Wx = { width: 260, height: 140 };
function cL({ id: e, data: t, selected: r }) {
  const { duplicate: i } = w.useContext(rg), { updateNodeData: s, deleteElements: a } = Ao();
  return /* @__PURE__ */ h.jsxs(
    "div",
    {
      className: Ve(
        "group flex h-full w-full flex-col rounded-lg border border-amber-500/50 bg-amber-500/10 text-foreground shadow-sm",
        r && "border-amber-500 ring-2 ring-amber-500/30"
      ),
      children: [
        /* @__PURE__ */ h.jsx(TT, { isVisible: r, minWidth: 160, minHeight: 80, color: "#f59e0b" }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex h-7 shrink-0 items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium text-muted-foreground", children: [
          /* @__PURE__ */ h.jsx(Lh, { className: "size-3.5 text-amber-500" }),
          /* @__PURE__ */ h.jsx("span", { className: "flex-1", children: "Commentaire" }),
          /* @__PURE__ */ h.jsxs("span", { className: Ve("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => i(e), children: /* @__PURE__ */ h.jsx(Oh, {}) }),
            /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => a({ nodes: [{ id: e }] }), children: /* @__PURE__ */ h.jsx(kr, {}) })
          ] })
        ] }),
        /* @__PURE__ */ h.jsx(
          lC,
          {
            "aria-label": "Texte du commentaire",
            className: "nodrag nowheel min-h-0 flex-1 resize-none bg-transparent px-2 pb-2 text-sm outline-none placeholder:text-muted-foreground",
            placeholder: "Écrire un commentaire…",
            value: t.config.text ?? "",
            onChange: (l) => s(e, { config: { ...t.config, text: l.target.value } })
          }
        )
      ]
    }
  );
}
const uL = w.memo(cL), dL = {
  running: { label: "En cours", icon: NN, color: "text-sky-500", spin: !0 },
  ok: { label: "Terminée", icon: H1, color: "text-emerald-500" },
  error: { label: "Échec", icon: iN, color: "text-destructive" },
  skipped: { label: "Ignorée", icon: sN, color: "text-muted-foreground" },
  interrupted: { label: "Interrompue", icon: KN, color: "text-amber-500" }
};
function fL({ open: e, onClose: t, automationId: r, name: i }) {
  const [s, a] = w.useState(null), [l, u] = w.useState(null), p = w.useCallback(async () => {
    if (r)
      try {
        a(await Cn({ type: "hanode/automations/journal", automation_id: r })), u(null);
      } catch (f) {
        u(Qn(f));
      }
  }, [r]);
  return w.useEffect(() => {
    if (!e) return;
    p();
    const f = setInterval(p, 3e3);
    return () => clearInterval(f);
  }, [e, p]), /* @__PURE__ */ h.jsx(kl, { side: !0, open: e, onOpenChange: (f) => !f && t(), title: "Journal", description: `${i} · les 20 dernières exécutions, perdues au redémarrage.`, children: /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-2", children: [
    l && /* @__PURE__ */ h.jsx("p", { className: "text-sm text-destructive", children: l }),
    s && !s.length && /* @__PURE__ */ h.jsx("p", { className: "rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground", children: "Aucune exécution pour l'instant. Le bouton ▶ d'un déclencheur permet d'en lancer une pour tester." }),
    s == null ? void 0 : s.map((f, m) => {
      const { label: g, icon: y, color: v, spin: k } = dL[f.status];
      return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1.5 rounded-md border p-3", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ h.jsx(y, { className: Ve("mt-0.5 size-4 shrink-0", v, k && "animate-spin") }),
          /* @__PURE__ */ h.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ h.jsx("div", { className: "text-sm font-medium", children: f.trigger }),
            /* @__PURE__ */ h.jsxs("div", { className: "text-xs text-muted-foreground", title: ox(f.t), children: [
              g,
              " · ",
              gm(f.t),
              " · ",
              ox(f.t)
            ] })
          ] })
        ] }),
        f.steps.length > 0 && /* @__PURE__ */ h.jsx("ol", { className: "ml-6 list-decimal text-xs text-muted-foreground", children: f.steps.map((b, _) => /* @__PURE__ */ h.jsx("li", { children: b }, _)) }),
        f.steps.length === 0 && f.status === "ok" && /* @__PURE__ */ h.jsx("p", { className: "ml-6 text-xs text-muted-foreground", children: "Aucune action n'est reliée à ce déclencheur." }),
        f.error && /* @__PURE__ */ h.jsx("p", { className: "ml-6 text-xs text-destructive", children: f.error })
      ] }, `${f.t}-${m}`);
    }),
    /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", className: "self-start", onClick: p, children: [
      /* @__PURE__ */ h.jsx(Fw, {}),
      " Actualiser"
    ] })
  ] }) });
}
function pL({ value: e, onChange: t }) {
  const [r, i] = w.useState(null);
  w.useEffect(() => {
    Cn({ type: "config/device_registry/list" }).then(i).catch(() => i([]));
  }, []);
  const s = (l) => {
    const u = l.name_by_user || l.name || l.model || "Appareil sans nom";
    return l.manufacturer ? `${u} · ${l.manufacturer}` : u;
  }, a = (r ?? []).filter((l) => !l.disabled_by || l.id === e).map((l) => ({ value: l.id, label: s(l) })).sort((l, u) => l.label.localeCompare(u.label));
  return e && r && !a.some((l) => l.value === e) && a.unshift({ value: e, label: "Appareil introuvable" }), /* @__PURE__ */ h.jsx(Vr, { value: e ?? "", onChange: t, options: [{ value: "", label: "Aucun" }, ...a], placeholder: "Chargement…" });
}
const Yx = [
  { value: "single", label: "Une seule exécution à la fois", help: "Un déclenchement qui arrive pendant une exécution est ignoré." },
  { value: "restart", label: "Relancer", help: "Un nouveau déclenchement interrompt l'exécution en cours et repart de zéro." },
  { value: "parallel", label: "En parallèle", help: "Les exécutions se chevauchent sans s'attendre." }
];
function hL({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: l } = r, u = a === "automation", p = Yx.find((v) => v.value === (r.mode ?? "single")), f = (v) => s({ options: { ...l, ...v } }), m = i.device_classes[a], g = (v) => [{ value: "", label: "Aucune" }, ...v.map((k) => ({ value: k, label: k }))], y = a === "sensor" || a === "number";
  return /* @__PURE__ */ h.jsxs(
    kl,
    {
      side: !0,
      open: e,
      onOpenChange: (v) => !v && t(),
      title: u ? "Réglages de l'automatisation" : "Réglages de l'entité",
      description: `${pm(a).label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ h.jsx(Ut, { label: "Nom", children: /* @__PURE__ */ h.jsx(Lt, { value: r.name, onChange: (v) => s({ name: v.target.value }) }) }),
        u && /* @__PURE__ */ h.jsx(Ut, { label: "Si elle se déclenche pendant qu'elle s'exécute", help: p.help, children: /* @__PURE__ */ h.jsx(Vr, { value: p.value, onChange: (v) => s({ mode: v }), options: Yx }) }),
        !u && /* @__PURE__ */ h.jsx(Ut, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ h.jsx(Lt, { value: l.icon ?? "", placeholder: "mdi:…", onChange: (v) => f({ icon: v.target.value }) }) }),
        !u && /* @__PURE__ */ h.jsx(Ut, { label: "Appareil", help: "Affiche l'entité, et ses sous-entités, sur la page de cet appareil dans Home Assistant.", children: /* @__PURE__ */ h.jsx(pL, { value: l.device_id, onChange: (v) => f({ device_id: v || null }) }) }),
        m && /* @__PURE__ */ h.jsx(Ut, { label: "Classe d'appareil", children: /* @__PURE__ */ h.jsx(Vr, { value: l.device_class ?? "", onChange: (v) => f({ device_class: v || null }), options: g(m) }) }),
        y && /* @__PURE__ */ h.jsx(Ut, { label: "Unité", children: /* @__PURE__ */ h.jsx(wC, { value: l.unit_of_measurement, onChange: (v) => f({ unit_of_measurement: v }) }) }),
        a === "sensor" && /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
          /* @__PURE__ */ h.jsx(Ut, { label: "Classe d'état", help: "« measurement » ou « total » activent les statistiques long terme.", children: /* @__PURE__ */ h.jsx(Vr, { value: l.state_class ?? "", onChange: (v) => f({ state_class: v || null }), options: g(i.state_classes) }) }),
          /* @__PURE__ */ h.jsx(Ut, { label: "Décimales affichées", children: /* @__PURE__ */ h.jsx(Lr, { value: l.precision, onChange: (v) => f({ precision: v === null ? null : Math.max(0, Math.min(10, Math.round(v))) }) }) })
        ] }),
        a === "number" && /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
          /* @__PURE__ */ h.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
            /* @__PURE__ */ h.jsx(Ut, { label: "Minimum", children: /* @__PURE__ */ h.jsx(Lr, { value: l.min, placeholder: "0", onChange: (v) => f({ min: v }) }) }),
            /* @__PURE__ */ h.jsx(Ut, { label: "Maximum", children: /* @__PURE__ */ h.jsx(Lr, { value: l.max, placeholder: "100", onChange: (v) => f({ max: v }) }) }),
            /* @__PURE__ */ h.jsx(Ut, { label: "Pas", children: /* @__PURE__ */ h.jsx(Lr, { value: l.step, placeholder: "1", onChange: (v) => f({ step: v }) }) })
          ] }),
          /* @__PURE__ */ h.jsx(Ut, { label: "Affichage", children: /* @__PURE__ */ h.jsx(
            Vr,
            {
              value: l.mode ?? "auto",
              onChange: (v) => f({ mode: v }),
              options: [
                { value: "auto", label: "Automatique" },
                { value: "box", label: "Champ de saisie" },
                { value: "slider", label: "Curseur" }
              ]
            }
          ) })
        ] }),
        a === "select" && /* @__PURE__ */ h.jsx(Ut, { label: "Options", help: "Une option par ligne.", children: /* @__PURE__ */ h.jsx(
          cC,
          {
            className: "min-h-32",
            value: (l.options ?? []).join(`
`),
            onChange: (v) => f({ options: v.target.value.split(`
`) })
          }
        ) }),
        a === "text" && /* @__PURE__ */ h.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ h.jsx(Ut, { label: "Longueur min.", children: /* @__PURE__ */ h.jsx(Lr, { value: l.min_length, placeholder: "0", onChange: (v) => f({ min_length: v }) }) }),
          /* @__PURE__ */ h.jsx(Ut, { label: "Longueur max.", children: /* @__PURE__ */ h.jsx(Lr, { value: l.max_length, placeholder: "255", onChange: (v) => f({ max_length: v }) }) })
        ] }),
        !u && /* @__PURE__ */ h.jsx(Ut, { label: "Intervalle de recalcul (s)", help: "Pour les nœuds liés au temps (intégrale, fenêtre glissante…).", children: /* @__PURE__ */ h.jsx(Lr, { value: l.update_interval, placeholder: "10", onChange: (v) => f({ update_interval: v }) }) }),
        /* @__PURE__ */ h.jsx(He, { className: "mt-auto", onClick: t, children: "Fermer" })
      ]
    }
  );
}
const mL = { hanode: H$, comment: uL }, lu = (e, t = {}) => e === "comment" ? { type: "comment", width: t.width ?? Wx.width, height: t.height ?? Wx.height } : { type: "hanode" }, gL = { removable: nL }, Qc = (e) => e.nodes.map((t) => ({
  id: t.id,
  ...lu(t.type, t.config),
  position: t.position,
  data: { type: t.type, config: t.config }
})), Gx = (e, t) => ({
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
}), og = (e) => JSON.stringify([e.name, e.options, e.graph, e.mode ?? null]);
function yL(e) {
  const t = new Set(Object.values(e ?? {}).map((r) => r.unit));
  return t.size === 1 ? [...t][0] ?? void 0 : void 0;
}
function PC(e) {
  return e.type === "sub_entity" ? { ...e, config: { ...e.config, uid: ut() } } : e.type === "subflow" && e.config.graph ? { ...e, config: { ...e.config, graph: { ...e.config.graph, nodes: e.config.graph.nodes.map(PC) } } } : e;
}
function vL(e, t) {
  if (!e || !t) return e;
  const r = (i) => Object.fromEntries(Object.entries(i ?? {}).filter(([s]) => s.startsWith(t)).map(([s, a]) => [s.slice(t.length), a]));
  return { ...e, outputs: r(e.outputs), errors: r(e.errors), runtime_errors: r(e.runtime_errors ?? {}), result: null };
}
let Vp = null;
function xL(e, t, r, i) {
  var a, l;
  const s = t.find((u) => u.id === r);
  return ((l = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : l.type) ?? "any";
}
function wL(e) {
  var lr, Ai;
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: l, narrow: u } = e, p = w.useMemo(() => Object.fromEntries(t.catalog.nodes.map((oe) => [oe.type, oe])), [t]), [f, m] = w.useState([]), g = f.length > 0, y = w.useMemo(
    () => t.catalog.nodes.filter(
      (oe) => (!oe.platforms || oe.platforms.includes(r.platform)) && // Dans un sous-bloc : que des valeurs, avec entrées et sorties ; à la racine, pas de prises.
      (g ? oe.type !== "output" && ![...oe.inputs, ...oe.outputs].some((he) => he.kind === "exec") : oe.type !== "sub_input" && oe.type !== "sub_output")
    ),
    [t, r.platform, g]
  ), [v, k, b] = nT(Qc(r.graph)), [_, C, M] = rT(r.graph.edges), { screenToFlowPosition: E, getInternalNode: N, fitView: T } = Ao(), P = w.useRef(null), [A, $] = w.useState(!1), [H, J] = w.useState(!1), [Y, ee] = w.useState(!1), W = r.platform === "automation", [R, B] = w.useState(null), [F, U] = w.useState(null), [L, D] = w.useState(null), O = w.useMemo(() => Gx(v, _), [v, _]), I = w.useMemo(() => yC(gC(r.graph, f, O)), [r.graph, f, O]), z = JSON.stringify(I), ne = w.useRef(I);
  ne.current = I;
  const G = w.useRef(f);
  G.current = f, w.useEffect(() => {
    z !== JSON.stringify(r.graph) && a({ ...r, graph: I });
  }, [z]);
  const q = (oe, he) => {
    const ve = Ta(oe, he) ?? { nodes: [], edges: [] };
    m(he), k(Qc(ve)), C(ve.edges), setTimeout(() => T({ maxZoom: 1, padding: 0.2 }), 50);
  }, Q = w.useCallback((oe) => q(ne.current, [...G.current, oe]), []), ae = f.map((oe, he) => {
    var ve, we;
    return ((we = (ve = Ta(I, f.slice(0, he))) == null ? void 0 : ve.nodes.find((je) => je.id === oe)) == null ? void 0 : we.config.name) || "Sous-bloc";
  }), K = w.useRef(r);
  K.current = { ...r, graph: I };
  const ie = w.useCallback(async () => {
    const { id: oe, platform: he, options: ve, graph: we } = K.current;
    try {
      U(await Cn({ type: "hanode/preview", flow: { id: oe ?? null, platform: he, options: ve, graph: we } })), D(null);
    } catch (je) {
      U(null), D(Qn(je));
    }
  }, []), Z = JSON.stringify([xC(I), r.options, e.sharedVersion]);
  w.useEffect(() => {
    const oe = setTimeout(ie, 200);
    return () => clearTimeout(oe);
  }, [Z]), w.useEffect(() => {
    const oe = setInterval(() => document.visibilityState === "visible" && ie(), 2e3);
    return () => clearInterval(oe);
  }, []);
  const ue = q$(() => K.current, Z, e.sharedVersion), le = ue.frame, fe = f.map((oe) => `${oe}/`).join(""), ce = w.useMemo(
    () => vL(ue.active ? le && { ...le, action_error: null } : F, fe),
    [ue.active, le, F, fe]
  ), ye = v.find((oe) => oe.selected && oe.data.type !== "output"), Ie = (lr = p[(ye == null ? void 0 : ye.data.type) ?? ""]) == null ? void 0 : lr.outputs.find((oe) => oe.kind === "value"), Ae = ye && Ie ? {
    label: `${p[ye.data.type].label} (${Ie.label.toLowerCase()})`,
    key: `${fe}${ye.id}.${Ie.id}`,
    // Seule la lecture d'une entité a une unité connue.
    unit: ye.data.type === "entity" ? ((Ai = le == null ? void 0 : le.states[ye.data.config.entity_id]) == null ? void 0 : Ai.unit) ?? void 0 : void 0,
    pick: (oe) => {
      var he;
      return (he = oe.outputs[fe + ye.id]) == null ? void 0 : he[Ie.id];
    }
  } : {
    label: "Résultat",
    key: "result",
    // À défaut d'unité réglée, celle commune à toutes les entrées.
    unit: r.options.unit_of_measurement || yL(le == null ? void 0 : le.states),
    pick: (oe) => {
      var he;
      return (he = oe.result) == null ? void 0 : he.value;
    }
  }, Je = w.useRef({ past: [], future: [], current: z }), [, Qe] = w.useState(0);
  w.useEffect(() => {
    const oe = setTimeout(() => {
      const he = Je.current;
      he.current !== z && (he.past = [...he.past.slice(-99), he.current], he.future = [], he.current = z, Qe((ve) => ve + 1));
    }, 350);
    return () => clearTimeout(oe);
  }, [z]);
  const ot = w.useCallback((oe) => {
    const he = Je.current, we = (oe === "undo" ? he.past : he.future).pop();
    if (we === void 0) return;
    (oe === "undo" ? he.future : he.past).push(he.current), he.current = we;
    const je = JSON.parse(we);
    let Fe = G.current;
    for (; Fe.length && !Ta(je, Fe); ) Fe = Fe.slice(0, -1);
    const lt = Ta(je, Fe);
    m(Fe), k(Qc(lt)), C(lt.edges), Qe((Xe) => Xe + 1);
  }, []), tt = () => {
    const oe = P.current.getBoundingClientRect();
    return E({ x: oe.x + oe.width / 2, y: oe.y + oe.height / 2 });
  }, mt = (oe, he, ve, we) => {
    var gt, Ft, Gt, en;
    const je = p[oe];
    if (oe === "output" && v.some((Me) => Me.data.type === "output")) return;
    oe === "sub_entity" && (we = { ...we, uid: ut() }), oe === "subflow" && !(we != null && we.graph) && (we = {
      ...we,
      graph: {
        nodes: [
          { id: ut(), type: "sub_input", position: { x: 0, y: 40 }, config: { name: "Entrée" } },
          { id: ut(), type: "sub_output", position: { x: 520, y: 40 }, config: { name: "Sortie" } }
        ],
        edges: []
      }
    });
    const Fe = he ?? tt(), lt = he ? 0 : v.length % 6 * 24, Xe = {
      id: ut(),
      ...lu(oe),
      position: { x: Fe.x - (he ? 0 : 128) + lt, y: Fe.y - (he ? 20 : 80) + lt },
      data: { type: oe, config: { ...EC(je), ...we } },
      selected: !0
    };
    if (k((Me) => [...Me.map((Te) => ({ ...Te, selected: !1 })), Xe]), !ve) return;
    const Tt = v.find((Me) => Me.id === ve.node), Et = ve.handle === "exec" || ((Ft = (gt = p[(Tt == null ? void 0 : Tt.data.type) ?? ""]) == null ? void 0 : gt.outputs.find((Me) => Me.id === ve.handle)) == null ? void 0 : Ft.kind) === "exec", Yt = ve.side === "source" ? ((Gt = je.inputs.find((Me) => Me.kind === "exec" === Et)) == null ? void 0 : Gt.id) ?? (!Et && je.variadic ? "in0" : void 0) : (en = je.outputs.find((Me) => Me.kind === "exec" === Et)) == null ? void 0 : en.id;
    Yt && on(
      ve.side === "source" ? { source: ve.node, sourceHandle: ve.handle, target: Xe.id, targetHandle: Yt } : { source: Xe.id, sourceHandle: Yt, target: ve.node, targetHandle: ve.handle },
      Et
    );
  }, gn = (oe, he) => {
    var ve, we, je;
    return ((je = (we = p[((ve = v.find((Fe) => Fe.id === oe)) == null ? void 0 : ve.data.type) ?? ""]) == null ? void 0 : we.outputs.find((Fe) => Fe.id === he)) == null ? void 0 : je.kind) === "exec";
  }, on = (oe, he = gn(oe.source, oe.sourceHandle)) => C(
    (ve) => K2(
      { ...oe, id: ut() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      he ? ve : ve.filter((we) => !(we.target === oe.target && we.targetHandle === oe.targetHandle))
    )
  ), Wt = (oe) => {
    var Et, Yt;
    const { source: he, target: ve, sourceHandle: we, targetHandle: je } = oe;
    if (!he || !ve || !we || !je || he === ve) return !1;
    const Fe = p[((Et = v.find((gt) => gt.id === ve)) == null ? void 0 : Et.data.type) ?? ""], lt = ((Yt = Fe == null ? void 0 : Fe.inputs.find((gt) => gt.id === je)) == null ? void 0 : Yt.kind) === "exec";
    if (!!gn(he, we) !== lt) return !1;
    const Xe = [ve], Tt = /* @__PURE__ */ new Set();
    for (; Xe.length; ) {
      const gt = Xe.pop();
      if (gt === he) return !1;
      Tt.has(gt) || (Tt.add(gt), _.filter((Ft) => Ft.source === gt).forEach((Ft) => Xe.push(Ft.target)));
    }
    return !0;
  }, kt = w.useRef(null), Zt = (oe, he) => {
    kt.current && (kt.current.done = !0), C((ve) => ve.filter((we) => we.id !== oe.id)), on(he);
  }, sn = (oe, he) => {
    kt.current && !kt.current.done && C((ve) => ve.filter((we) => we.id !== he.id)), kt.current = null;
  }, Jr = (oe, he) => {
    if (kt.current || he.isValid || he.toNode || !he.fromNode || !he.fromHandle) return;
    const ve = "changedTouches" in oe ? oe.changedTouches[0] : oe;
    B({
      position: E({ x: ve.clientX, y: ve.clientY }),
      from: { node: he.fromNode.id, handle: he.fromHandle.id, side: he.fromHandle.type }
    });
  }, yn = (oe) => {
    const he = O.nodes.filter((we) => oe.includes(we.id) && we.type !== "output"), ve = new Set(he.map((we) => we.id));
    return structuredClone({ nodes: he, edges: O.edges.filter((we) => ve.has(we.source) && ve.has(we.target)) });
  }, Hn = (oe) => {
    const he = oe.nodes.filter((je) => y.some((Fe) => Fe.type === je.type)), ve = new Map(he.map((je) => [je.id, ut()])), we = he.map((je) => ({
      ...PC(structuredClone(je)),
      id: ve.get(je.id),
      position: { x: je.position.x + 32, y: je.position.y + 32 }
    }));
    k((je) => [
      ...je.map((Fe) => ({ ...Fe, selected: !1 })),
      ...Qc({ nodes: we }).map((Fe) => ({ ...Fe, selected: !0 }))
    ]), C((je) => [
      ...je,
      ...oe.edges.filter((Fe) => ve.has(Fe.source) && ve.has(Fe.target)).map((Fe) => ({ ...Fe, id: ut(), source: ve.get(Fe.source), target: ve.get(Fe.target) }))
    ]);
  }, Gs = () => {
    const oe = v.filter((ve) => ve.data.type !== "comment").map((ve) => {
      const we = N(ve.id), je = we == null ? void 0 : we.internals.handleBounds, Fe = [...(je == null ? void 0 : je.source) ?? [], ...(je == null ? void 0 : je.target) ?? []];
      return {
        id: ve.id,
        ...ve.position,
        width: (we == null ? void 0 : we.measured.width) ?? 256,
        height: (we == null ? void 0 : we.measured.height) ?? 150,
        ports: Object.fromEntries(Fe.map((lt) => [lt.id, lt.y]))
      };
    }), he = lL(oe, O.edges);
    k((ve) => ve.map((we) => ({ ...we, position: he[we.id] ?? we.position }))), setTimeout(() => T({ maxZoom: 1, padding: 0.2, duration: 300 }), 50);
  }, Ho = () => v.filter((oe) => oe.selected).map((oe) => oe.id), Vo = w.useRef(() => {
  });
  Vo.current = (oe) => {
    const he = oe.ctrlKey || oe.metaKey, ve = oe.key.toLowerCase();
    if (he && ve === "s") {
      oe.preventDefault(), i && l();
      return;
    }
    const we = oe.target;
    if (!we.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (he && ve === "z") ot(oe.shiftKey ? "redo" : "undo");
      else if (he && ve === "y") ot("redo");
      else if (he && ve === "c") Vp = yn(Ho());
      else if (he && ve === "v" && Vp) Hn(Vp);
      else if (he && ve === "d") Hn(yn(Ho()));
      else if (oe.key === "Tab" && we === document.body) B({});
      else return;
      oe.preventDefault();
    }
  }, w.useEffect(() => {
    const oe = (he) => Vo.current(he);
    return window.addEventListener("keydown", oe), () => window.removeEventListener("keydown", oe);
  }, []);
  const Xs = (oe, he, ve) => {
    var je;
    if (!((je = P.current) != null && je.contains(document.elementFromPoint(he, ve)))) return;
    const we = E({ x: he, y: ve });
    mt(oe, { x: we.x - 128, y: we.y - 20 });
  };
  w.useEffect(() => {
    const oe = (he) => {
      var lt;
      const { entityId: ve, x: we, y: je } = he.detail;
      if (ve === r.entity_id || !((lt = P.current) != null && lt.contains(document.elementFromPoint(we, je)))) return;
      const Fe = E({ x: we, y: je });
      mt("entity", { x: Fe.x - 128, y: Fe.y - 20 }, void 0, { entity_id: ve });
    };
    return window.addEventListener(Ih, oe), () => window.removeEventListener(Ih, oe);
  });
  const Jt = v.filter((oe) => oe.selected), Bo = Jt.length > 0 && Jt.every(
    (oe) => {
      var he, ve;
      return oe.data.type !== "output" && oe.data.type !== "sub_input" && oe.data.type !== "sub_output" && !(((he = p[oe.data.type]) == null ? void 0 : he.inputs) ?? []).concat(((ve = p[oe.data.type]) == null ? void 0 : ve.outputs) ?? []).some((we) => we.kind === "exec");
    }
  ), Uo = () => {
    var Me;
    const oe = new Set(Jt.map((Te) => Te.id)), he = Gx(Jt, []), ve = Math.min(...Jt.map((Te) => Te.position.x)), we = Math.max(...Jt.map((Te) => Te.position.x + (Te.width ?? 256))), je = Math.min(...Jt.map((Te) => Te.position.y)), Fe = (Te) => {
      var Ne;
      return ((Ne = v.find((tn) => tn.id === Te)) == null ? void 0 : Ne.data.type) ?? "";
    }, lt = (Te, Ne) => {
      var an, yt, Er;
      const tn = (an = /^in(\d+)$/.exec(Ne)) == null ? void 0 : an[1];
      return ((Er = (yt = p[Fe(Te)]) == null ? void 0 : yt.inputs.find((qs) => qs.id === Ne)) == null ? void 0 : Er.label) || (tn ? String.fromCharCode(65 + Number(tn)) : Ne);
    }, Xe = [], Tt = _.filter((Te) => oe.has(Te.source) && oe.has(Te.target)), Et = /* @__PURE__ */ new Map(), Yt = /* @__PURE__ */ new Map(), gt = [], Ft = [];
    for (const Te of _) {
      const Ne = oe.has(Te.source), tn = oe.has(Te.target);
      if (!Ne && tn) {
        const an = `${Te.source}|${Te.sourceHandle}`;
        let yt = Et.get(an);
        yt || (yt = ut(), Et.set(an, yt), Xe.push({ id: yt, type: "sub_input", position: { x: ve - 320, y: je + (Et.size - 1) * 100 }, config: { name: lt(Te.target, Te.targetHandle) } }), gt.push({ id: yt, source: Te.source, sourceHandle: Te.sourceHandle })), Tt.push({ id: ut(), source: yt, sourceHandle: "value", target: Te.target, targetHandle: Te.targetHandle });
      } else if (Ne && !tn) {
        const an = `${Te.source}|${Te.sourceHandle}`;
        let yt = Yt.get(an);
        yt || (yt = ut(), Yt.set(an, yt), Xe.push({ id: yt, type: "sub_output", position: { x: we + 120, y: je + (Yt.size - 1) * 100 }, config: { name: ((Me = p[Fe(Te.source)]) == null ? void 0 : Me.label) ?? "Sortie" } }), Tt.push({ id: ut(), source: Te.source, sourceHandle: Te.sourceHandle, target: yt, targetHandle: "value" })), Ft.push({ id: yt, target: Te.target, targetHandle: Te.targetHandle });
      }
    }
    const Gt = ut(), en = {
      id: Gt,
      ...lu("subflow"),
      position: { x: Math.round(ve), y: Math.round(je) },
      data: { type: "subflow", config: { name: "Sous-bloc", graph: { nodes: [...he.nodes, ...Xe], edges: Tt } } },
      selected: !0
    };
    k((Te) => [...Te.filter((Ne) => !oe.has(Ne.id)).map((Ne) => ({ ...Ne, selected: !1 })), en]), C((Te) => [
      ...Te.filter((Ne) => !oe.has(Ne.source) && !oe.has(Ne.target)),
      ...gt.map((Ne) => ({ id: ut(), source: Ne.source, sourceHandle: Ne.sourceHandle, target: Gt, targetHandle: Ne.id })),
      ...Ft.map((Ne) => ({ id: ut(), source: Gt, sourceHandle: Ne.id, target: Ne.target, targetHandle: Ne.targetHandle }))
    ]);
  }, Wo = () => {
    const oe = Jt.filter((we) => we.data.type === "subflow");
    let he = v.filter((we) => !oe.some((je) => je.id === we.id)).map((we) => ({ ...we, selected: !1 })), ve = [..._];
    for (const we of oe) {
      const je = we.data.config.graph ?? { nodes: [], edges: [] }, Fe = (Me) => {
        var Te;
        return (Te = je.nodes.find((Ne) => Ne.id === Me)) == null ? void 0 : Te.type;
      }, lt = je.nodes.filter((Me) => Me.type !== "sub_input" && Me.type !== "sub_output"), Xe = new Map(lt.map((Me) => [Me.id, ut()])), Tt = Math.min(...lt.map((Me) => Me.position.x)), Et = Math.min(...lt.map((Me) => Me.position.y)), Yt = lt.map((Me) => ({
        id: Xe.get(Me.id),
        ...lu(Me.type, Me.config),
        position: { x: Math.round(we.position.x + Me.position.x - Tt), y: Math.round(we.position.y + Me.position.y - Et) },
        data: { type: Me.type, config: structuredClone(Me.config) },
        selected: !0
      })), gt = ve.filter((Me) => Me.target === we.id), Ft = ve.filter((Me) => Me.source === we.id);
      ve = ve.filter((Me) => Me.target !== we.id && Me.source !== we.id);
      const Gt = (Me, Te, Ne, tn) => ({ id: ut(), source: Me, sourceHandle: Te, target: Ne, targetHandle: tn }), en = [];
      for (const Me of je.edges)
        Xe.has(Me.source) && Xe.has(Me.target) && en.push(Gt(Xe.get(Me.source), Me.sourceHandle, Xe.get(Me.target), Me.targetHandle));
      for (const Me of gt)
        for (const Te of je.edges.filter((Ne) => Ne.source === Me.targetHandle && Fe(Ne.source) === "sub_input"))
          if (Xe.has(Te.target)) en.push(Gt(Me.source, Me.sourceHandle, Xe.get(Te.target), Te.targetHandle));
          else if (Fe(Te.target) === "sub_output")
            for (const Ne of Ft.filter((tn) => tn.sourceHandle === Te.target)) en.push(Gt(Me.source, Me.sourceHandle, Ne.target, Ne.targetHandle));
      for (const Me of Ft)
        for (const Te of je.edges.filter((Ne) => Ne.target === Me.sourceHandle && Fe(Ne.target) === "sub_output" && Xe.has(Ne.source)))
          en.push(Gt(Xe.get(Te.source), Te.sourceHandle, Me.target, Me.targetHandle));
      he = [...he, ...Yt], ve = [...ve, ...en];
    }
    k(he), C(ve);
  }, eo = w.useCallback((oe) => Hn(yn([oe])), [z]), Vn = r.platform === "sensor" || r.platform === "number" ? r.options.unit_of_measurement : null, Bn = W && !!r.id && !i, Ii = w.useMemo(
    () => ({
      defs: p,
      preview: ce,
      duplicate: eo,
      unit: Vn,
      shared: e.shared,
      setShared: e.onShared,
      run: W ? { available: Bn, trigger: e.onRun } : void 0,
      open: Q
    }),
    [p, ce, eo, Vn, e.shared, W, Bn, Q]
  ), Ti = w.useMemo(
    () => _.map((oe) => {
      const he = xL(p, v, oe.source, oe.sourceHandle);
      return { ...oe, type: "removable", animated: he === "exec", style: { stroke: Yk[he] } };
    }),
    [_, p, v.map((oe) => oe.id).join()]
  ), Di = $n((oe) => {
    var he;
    return !!((he = oe.themes) != null && he.darkMode);
  }), to = $n((oe) => r.entity_id ? oe.states[r.entity_id] : void 0), zi = pm(r.platform).icon, no = w.useRef(null), [ar, vn] = w.useState(null), ro = L ?? (F == null ? void 0 : F.action_error);
  return /* @__PURE__ */ h.jsx(rg.Provider, { value: Ii, children: /* @__PURE__ */ h.jsxs(kC.Provider, { value: ue.active ? (le == null ? void 0 : le.states) ?? {} : null, children: [
    /* @__PURE__ */ h.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ h.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ h.jsx(bw, {}) }),
        /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: W ? "Liste des automatisations" : "Liste des entités", children: /* @__PURE__ */ h.jsx(IN, {}) }),
        /* @__PURE__ */ h.jsx(zi, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ h.jsx(
          Lt,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (oe) => a({ ...r, name: oe.target.value })
          }
        ),
        /* @__PURE__ */ h.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: W ? r.id ? /* @__PURE__ */ h.jsx("span", { className: "truncate text-sm text-muted-foreground", children: r.enabled === !1 ? "Désactivée" : r.last_triggered ? `Dernière exécution ${gm(r.last_triggered)}` : "Aucune exécution" }) : /* @__PURE__ */ h.jsx(Ha, { children: "brouillon" }) : r.entity_id ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
          /* @__PURE__ */ h.jsx(Ha, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ h.jsx("span", { className: "truncate text-sm text-muted-foreground", children: to ? As(to.state, to.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ h.jsx(Ha, { children: "brouillon" }) }),
        /* @__PURE__ */ h.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(hi, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !Je.current.past.length, onClick: () => ot("undo"), children: /* @__PURE__ */ h.jsx(u4, {}) }) }),
          /* @__PURE__ */ h.jsx(hi, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !Je.current.future.length, onClick: () => ot("redo"), children: /* @__PURE__ */ h.jsx(LN, {}) }) }),
          W && r.id && /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsx(hi, { label: r.enabled === !1 ? "Activer l'automatisation" : "Désactiver l'automatisation", children: /* @__PURE__ */ h.jsx("span", { className: "mr-1 flex items-center", children: /* @__PURE__ */ h.jsx(uC, { "aria-label": "Activée", checked: r.enabled !== !1, onCheckedChange: e.onEnable }) }) }),
            /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", onClick: () => J(!0), children: [
              /* @__PURE__ */ h.jsx(BN, {}),
              /* @__PURE__ */ h.jsx("span", { className: "hidden md:inline", children: "Journal" })
            ] })
          ] }),
          /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", onClick: () => $(!0), children: [
            /* @__PURE__ */ h.jsx(UN, {}),
            /* @__PURE__ */ h.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ h.jsxs(v$, { children: [
            /* @__PURE__ */ h.jsx(x$, { asChild: !0, children: /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", children: /* @__PURE__ */ h.jsx(pN, {}) }) }),
            /* @__PURE__ */ h.jsxs(w$, { children: [
              /* @__PURE__ */ h.jsxs(Ia, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ h.jsx(Oh, {}),
                " ",
                W ? "Dupliquer l'automatisation" : "Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ h.jsxs(Ia, { onSelect: () => ID(r.name, { name: r.name, platform: r.platform, options: r.options, mode: r.mode, graph: I }), children: [
                /* @__PURE__ */ h.jsx(fN, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ h.jsxs(Ia, { onSelect: () => {
                var oe;
                return (oe = no.current) == null ? void 0 : oe.click();
              }, children: [
                /* @__PURE__ */ h.jsx(f4, {}),
                " Importer un JSON"
              ] }),
              !W && /* @__PURE__ */ h.jsxs(Ia, { disabled: !r.id, onSelect: () => vn("reset"), children: [
                /* @__PURE__ */ h.jsx(Fw, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ h.jsxs(Ia, { className: "text-destructive", onSelect: () => vn("delete"), children: [
                /* @__PURE__ */ h.jsx(a4, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ h.jsxs(He, { size: "sm", disabled: !i || s, onClick: l, title: "Ctrl+S", children: [
            /* @__PURE__ */ h.jsx(HN, {}),
            /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: s ? "Enregistrement…" : r.id ? "Enregistrer" : "Créer" })
          ] })
        ] }),
        /* @__PURE__ */ h.jsx(
          "input",
          {
            ref: no,
            type: "file",
            accept: "application/json,.json",
            hidden: !0,
            onChange: async (oe) => {
              var ve;
              const he = (ve = oe.target.files) == null ? void 0 : ve[0];
              oe.target.value = "", he && e.onImport(await he.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ h.jsx(eL, { info: t, nodes: y, onAdd: (oe) => mt(oe), onDrop: Xs, className: Ve("hidden md:flex", Y && "flex") }),
        /* @__PURE__ */ h.jsxs("div", { ref: P, className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ h.jsxs(
            ZI,
            {
              nodes: v,
              edges: Ti,
              nodeTypes: mL,
              onNodesChange: b,
              onEdgesChange: M,
              onConnect: (oe) => on(oe),
              onConnectEnd: Jr,
              edgeTypes: gL,
              onReconnect: Zt,
              reconnectRadius: 22,
              onReconnectStart: () => kt.current = { done: !1 },
              onReconnectEnd: sn,
              isValidConnection: Wt,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: Di ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ h.jsx(lT, { variant: Br.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ h.jsx(mT, { showInteractive: !1 }),
                !u && !ue.active && /* @__PURE__ */ h.jsx(PT, { pannable: !0, zoomable: !0, nodeColor: (oe) => {
                  var he;
                  return hm[(he = p[oe.data.type]) == null ? void 0 : he.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ h.jsxs("div", { className: "absolute left-3 top-3 flex flex-wrap gap-2", children: [
            g && /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-card px-1 text-sm shadow-sm", children: [
              /* @__PURE__ */ h.jsxs(He, { variant: "ghost", size: "sm", title: "Remonter d'un niveau", onClick: () => q(I, f.slice(0, -1)), children: [
                /* @__PURE__ */ h.jsx(zM, {}),
                " Retour"
              ] }),
              /* @__PURE__ */ h.jsx("button", { type: "button", className: "rounded px-1 text-muted-foreground hover:text-foreground", onClick: () => q(I, []), children: W ? "Automatisation" : "Entité" }),
              ae.map((oe, he) => /* @__PURE__ */ h.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ h.jsx(A1, { className: "size-3.5 text-muted-foreground" }),
                /* @__PURE__ */ h.jsx(
                  "button",
                  {
                    type: "button",
                    className: Ve("max-w-40 truncate rounded px-1", he === ae.length - 1 ? "font-medium" : "text-muted-foreground hover:text-foreground"),
                    onClick: () => q(I, f.slice(0, he + 1)),
                    children: oe
                  }
                )
              ] }, he))
            ] }),
            /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", onClick: () => B({}), children: [
              /* @__PURE__ */ h.jsx(Ni, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ h.jsx(He, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => ee((oe) => !oe), children: "Palette" }),
            /* @__PURE__ */ h.jsxs(
              He,
              {
                variant: ue.active ? "default" : "outline",
                size: "sm",
                "aria-pressed": ue.active,
                onClick: ue.active ? ue.close : ue.open,
                children: [
                  /* @__PURE__ */ h.jsx($w, {}),
                  " ",
                  /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: "Historique" })
                ]
              }
            ),
            /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", title: "Ranger les nœuds automatiquement", onClick: Gs, children: [
              /* @__PURE__ */ h.jsx(_N, {}),
              " ",
              /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: "Ranger" })
            ] }),
            /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", disabled: !Bo, title: "Regrouper les nœuds sélectionnés en un sous-bloc", onClick: Uo, children: [
              /* @__PURE__ */ h.jsx(m1, {}),
              " ",
              /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: "Regrouper" })
            ] }),
            Jt.some((oe) => oe.data.type === "subflow") && /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", title: "Sortir les nœuds du sous-bloc sélectionné", onClick: Wo, children: [
              /* @__PURE__ */ h.jsx(d4, {}),
              " ",
              /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: "Dégrouper" })
            ] })
          ] }),
          ue.active && /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsx("div", { className: "pointer-events-none absolute inset-0 border-2 border-amber-500" }),
            /* @__PURE__ */ h.jsxs("div", { className: "pointer-events-none absolute right-3 top-14 rounded-md sm:top-3 bg-amber-500 px-2 py-1 text-xs font-medium text-black", children: [
              "Passé · ",
              Rh((le == null ? void 0 : le.t) ?? ue.cursor)
            ] })
          ] }),
          ro && /* @__PURE__ */ h.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: ro })
        ] })
      ] }),
      ue.active && /* @__PURE__ */ h.jsx(
        K$,
        {
          timeline: ue,
          series: Ae,
          labelOf: (oe) => {
            var ve, we;
            const he = (ve = Ta(I, [])) == null ? void 0 : ve.nodes.find((je) => je.id === oe);
            return he && (he.config.note || ((we = p[he.type]) == null ? void 0 : we.label)) || oe;
          }
        }
      )
    ] }),
    /* @__PURE__ */ h.jsx(
      tL,
      {
        open: R !== null,
        onClose: () => B(null),
        info: t,
        nodes: y,
        onAdd: (oe) => {
          mt(oe, R == null ? void 0 : R.position, R == null ? void 0 : R.from), B(null);
        }
      }
    ),
    /* @__PURE__ */ h.jsx(fL, { open: H, onClose: () => J(!1), automationId: r.id, name: r.name }),
    /* @__PURE__ */ h.jsx(hL, { open: A, onClose: () => $(!1), flow: r, info: t, onChange: (oe) => a({ ...r, graph: I, ...oe }) }),
    /* @__PURE__ */ h.jsx(
      kl,
      {
        open: ar !== null,
        onOpenChange: (oe) => !oe && vn(null),
        title: ar === "delete" ? `Supprimer « ${r.name} » ?` : "Vider la mémoire ?",
        description: ar === "delete" ? W ? "L'automatisation et son graphe seront définitivement supprimés." : "L'entité et son graphe seront définitivement supprimés." : "Intégrales, compteurs et valeurs mémorisées repartiront de zéro.",
        children: /* @__PURE__ */ h.jsxs("div", { className: "flex justify-end gap-2", children: [
          /* @__PURE__ */ h.jsx(He, { variant: "outline", onClick: () => vn(null), children: "Annuler" }),
          /* @__PURE__ */ h.jsx(
            He,
            {
              variant: "destructive",
              onClick: () => {
                (ar === "delete" ? e.onDelete : e.onReset)(), vn(null);
              },
              children: ar === "delete" ? "Supprimer" : "Vider"
            }
          )
        ] })
      }
    )
  ] }) });
}
function bL(e) {
  return /* @__PURE__ */ h.jsx(_k, { children: /* @__PURE__ */ h.jsx(wL, { ...e }) });
}
const ws = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), Th = (e, t, r, i) => ({
  id: ut(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function kL(e) {
  const t = ws("output", "output", 420, 80), r = (a, l) => {
    const u = ws(ut(), a, 40, l), p = ws(ut(), "call_service", 420, l);
    return { nodes: [u, p], edges: [Th(u.id, "exec", p.id, "exec")] };
  }, i = (...a) => ({
    nodes: a.flatMap((l) => l.nodes),
    edges: a.flatMap((l) => l.edges)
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
      const a = ws(ut(), "entity", 40, 80);
      return { nodes: [a, t], edges: [Th(a.id, "value", "output", "value")] };
    }
  }
}
function _L() {
  const e = ws(ut(), "when_state", 40, 80), t = ws(ut(), "call_service", 460, 80);
  return { nodes: [e, t], edges: [Th(e.id, "exec", t.id, "exec")] };
}
const SL = [
  { id: "entities", label: "Entités" },
  { id: "automations", label: "Automatisations" }
], jC = (e) => e.platform === "automation", bs = (e) => jC(e) ? "automations" : "entities", CL = (e) => ({ key: e.id, flow: e, saved: og(e) }), Dh = (e) => e.saved !== og(e.flow);
function EL({
  tab: e,
  open: t,
  onClose: r,
  onCreate: i
}) {
  return /* @__PURE__ */ h.jsx(
    kl,
    {
      open: t,
      onOpenChange: (s) => !s && r(),
      title: e === "automations" ? "Nouvelle automatisation" : "Nouvelle entité",
      description: e === "automations" ? "Des déclencheurs, des conditions et des actions, dans un graphe." : "Chaque entité possède son propre graphe.",
      children: /* @__PURE__ */ h.jsx(ML, { automation: e === "automations", onCreate: i })
    }
  );
}
function ML({ automation: e, onCreate: t }) {
  const [r, i] = w.useState(""), [s, a] = w.useState("sensor");
  return /* @__PURE__ */ h.jsxs(
    "form",
    {
      className: "flex flex-col gap-4",
      onSubmit: (l) => {
        l.preventDefault(), r.trim() && t(r.trim(), e ? "automation" : s);
      },
      children: [
        /* @__PURE__ */ h.jsx(Ut, { label: "Nom", children: /* @__PURE__ */ h.jsx(
          Lt,
          {
            autoFocus: !0,
            value: r,
            onChange: (l) => i(l.target.value),
            placeholder: e ? "Chauffe-eau au soleil" : "Puissance totale"
          }
        ) }),
        !e && /* @__PURE__ */ h.jsx("div", { className: "grid grid-cols-1 gap-2 sm:grid-cols-2", children: Object.keys(zs).map((l) => {
          const { label: u, description: p, icon: f } = zs[l];
          return /* @__PURE__ */ h.jsxs(
            "button",
            {
              type: "button",
              onClick: () => a(l),
              className: Ve(
                "flex items-start gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-accent",
                s === l && "border-primary ring-1 ring-primary"
              ),
              children: [
                /* @__PURE__ */ h.jsx(f, { className: "mt-0.5 size-4 shrink-0" }),
                /* @__PURE__ */ h.jsxs("span", { className: "flex flex-col gap-0.5", children: [
                  /* @__PURE__ */ h.jsx("span", { className: "text-sm font-medium", children: u }),
                  /* @__PURE__ */ h.jsx("span", { className: "text-xs text-muted-foreground", children: p })
                ] })
              ]
            },
            l
          );
        }) }),
        /* @__PURE__ */ h.jsx(He, { type: "submit", disabled: !r.trim(), children: "Continuer" })
      ]
    }
  );
}
function NL({ tab: e, onTab: t, drafts: r }) {
  return /* @__PURE__ */ h.jsx("div", { role: "tablist", className: "grid grid-cols-2 gap-1 border-b p-2", children: SL.map(({ id: i, label: s }) => {
    const a = r.filter((l) => bs(l.flow) === i).length;
    return /* @__PURE__ */ h.jsxs(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": e === i,
        onClick: () => t(i),
        className: Ve(
          "flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
          e === i ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-accent/50"
        ),
        children: [
          s,
          /* @__PURE__ */ h.jsx("span", { className: "text-[11px] font-normal text-muted-foreground", children: a })
        ]
      },
      i
    );
  }) });
}
function PL({
  tab: e,
  onTab: t,
  drafts: r,
  selected: i,
  onSelect: s,
  onCreate: a,
  className: l,
  narrow: u,
  onMenu: p
}) {
  const [f, m] = w.useState(""), g = oL(), y = $n((b) => b.states), v = r.filter((b) => bs(b.flow) === e).filter((b) => `${b.flow.name} ${b.flow.entity_id ?? ""}`.toLowerCase().includes(f.toLowerCase())).sort((b, _) => b.flow.name.localeCompare(_.flow.name)), k = (b, _, C) => {
    const M = _;
    return /* @__PURE__ */ h.jsxs(
      "button",
      {
        type: "button",
        onPointerDown: (E) => b.flow.entity_id && g.start(b.flow.entity_id, b.flow.name, E),
        onClick: () => !g.wasDragged() && s(b.key),
        className: Ve(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
          b.key === i && "bg-accent font-medium"
        ),
        children: [
          /* @__PURE__ */ h.jsx(M, { className: "size-4 shrink-0 text-muted-foreground" }),
          /* @__PURE__ */ h.jsx("span", { className: "min-w-0 flex-1 truncate", children: b.flow.name }),
          b.flow.id ? Dh(b) ? /* @__PURE__ */ h.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : C : /* @__PURE__ */ h.jsx(Ha, { children: "brouillon" })
        ]
      },
      b.key
    );
  };
  return /* @__PURE__ */ h.jsxs("nav", { className: Ve("flex w-72 shrink-0 flex-col border-r bg-card", l), children: [
    g.ghost && /* @__PURE__ */ h.jsxs(
      "div",
      {
        className: "pointer-events-none fixed z-50 flex items-center gap-2 rounded-md border bg-popover px-2 py-1.5 text-[13px] shadow-lg",
        style: { left: g.ghost.x + 8, top: g.ghost.y + 8 },
        children: [
          /* @__PURE__ */ h.jsx(Tu, { className: "size-4 text-muted-foreground" }),
          g.ghost.label
        ]
      }
    ),
    /* @__PURE__ */ h.jsxs("div", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-3", children: [
      u && /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", onClick: p, title: "Menu Home Assistant", children: /* @__PURE__ */ h.jsx(bw, {}) }),
      /* @__PURE__ */ h.jsx(Sb, { className: "size-5" }),
      /* @__PURE__ */ h.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ h.jsxs(He, { size: "sm", className: "ml-auto", onClick: a, children: [
        /* @__PURE__ */ h.jsx(Ni, {}),
        " ",
        e === "automations" ? "Automatisation" : "Entité"
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(NL, { tab: e, onTab: t, drafts: r }),
    /* @__PURE__ */ h.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ h.jsx($h, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ h.jsx(Lt, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: f, onChange: (b) => m(b.target.value) })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      e === "automations" ? v.map(
        (b) => k(
          b,
          Wk.icon,
          b.flow.enabled === !1 ? /* @__PURE__ */ h.jsx(Ha, { children: "désactivée" }) : b.flow.last_triggered && /* @__PURE__ */ h.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: gm(b.flow.last_triggered) })
        )
      ) : Object.keys(zs).map((b) => {
        const _ = v.filter((E) => E.flow.platform === b);
        if (!_.length) return null;
        const { label: C, icon: M } = zs[b];
        return /* @__PURE__ */ h.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ h.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: C }),
          _.map((E) => {
            const N = E.flow.entity_id ? y[E.flow.entity_id] : void 0;
            return /* @__PURE__ */ h.jsxs("div", { children: [
              k(
                E,
                M,
                b !== "button" && /* @__PURE__ */ h.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: N ? As(N.state, N.attributes.unit_of_measurement) : "" })
              ),
              (E.flow.sub_entities ?? []).filter((T) => T.entity_id).map((T) => {
                const P = y[T.entity_id];
                return /* @__PURE__ */ h.jsxs(
                  "button",
                  {
                    type: "button",
                    title: T.entity_id,
                    onPointerDown: (A) => g.start(T.entity_id, `${E.flow.name} › ${T.name}`, A),
                    onClick: () => !g.wasDragged() && s(E.key),
                    className: "ml-4 flex w-[calc(100%-1rem)] items-center gap-2 rounded-md border-l py-1 pl-3 pr-2 text-left text-[13px] text-muted-foreground hover:bg-accent hover:text-foreground",
                    children: [
                      /* @__PURE__ */ h.jsx(cN, { className: "size-3.5 shrink-0" }),
                      /* @__PURE__ */ h.jsx("span", { className: "min-w-0 flex-1 truncate", children: T.name }),
                      !T.expose && /* @__PURE__ */ h.jsx(mN, { className: "size-3 shrink-0", "aria-label": "Masquée dans Home Assistant" }),
                      /* @__PURE__ */ h.jsx("span", { className: "max-w-20 truncate text-xs", children: P ? As(P.state, P.attributes.unit_of_measurement) : "" })
                    ]
                  },
                  T.key
                );
              })
            ] }, E.key);
          })
        ] }, b);
      }),
      !v.length && /* @__PURE__ */ h.jsx("p", { className: "px-2 py-4 text-center text-xs text-muted-foreground", children: e === "automations" ? "Aucune automatisation pour l'instant." : "Aucune entité pour l'instant." })
    ] })
  ] });
}
function jL({ narrow: e, onMenu: t }) {
  const [r, i] = w.useState(null), [s, a] = w.useState({}), [l, u] = w.useState(0), p = w.useRef({}), [f, m] = w.useState([]), [g, y] = w.useState("entities"), [v, k] = w.useState({ entities: null, automations: null }), b = v[g], [_, C] = w.useState(!1), [M, E] = w.useState(!1), [N, T] = w.useState(!0), [P, A] = w.useState(null), [$, H] = w.useState(null), [J, Y] = w.useState(0), ee = w.useRef(), W = $n((Z) => {
    var ue;
    return !!((ue = Z.themes) != null && ue.darkMode);
  }), R = (Z, ue = !1) => {
    H({ text: Z, error: ue }), clearTimeout(ee.current), ee.current = setTimeout(() => H(null), ue ? 7e3 : 3e3);
  };
  w.useEffect(() => {
    document.documentElement.classList.toggle("dark", W);
  }, [W]), w.useEffect(() => {
    (async () => {
      var Z, ue;
      try {
        const [le, fe, ce] = await Promise.all([
          Cn({ type: "hanode/info" }),
          Cn({ type: "hanode/flows/list" }),
          Cn({ type: "hanode/automations/list" })
        ]);
        i(le), a(le.shared), m([...fe, ...ce].map(CL)), k({ entities: ((Z = fe[0]) == null ? void 0 : Z.id) ?? null, automations: ((ue = ce[0]) == null ? void 0 : ue.id) ?? null }), !fe.length && ce.length && y("automations");
      } catch (le) {
        A(Qn(le));
      }
    })();
  }, []);
  const B = f.some(Dh);
  w.useEffect(() => {
    if (!B) return;
    const Z = (ue) => ue.preventDefault();
    return window.addEventListener("beforeunload", Z), () => window.removeEventListener("beforeunload", Z);
  }, [B]);
  const F = (Z, ue, le) => {
    var ce;
    a((ye) => ({ ...ye, [Z]: { ...ye[Z], [ue]: le } }));
    const fe = (ce = p.current)[Z] ?? (ce[Z] = { values: {} });
    fe.values[ue] = le, clearTimeout(fe.timer), fe.timer = setTimeout(async () => {
      const ye = fe.values;
      fe.values = {};
      try {
        await Cn({ type: "hanode/settings/save", group: Z, values: ye }), u((Ie) => Ie + 1);
      } catch (Ie) {
        R(Qn(Ie), !0);
      }
    }, 400);
  }, U = (Z, ue = g) => k((le) => ({ ...le, [ue]: Z })), L = f.find((Z) => Z.key === b && bs(Z.flow) === g) ?? null, D = (Z) => {
    const ue = `draft-${ut()}`;
    m((le) => [...le, { key: ue, flow: Z, saved: null }]), y(bs(Z)), U(ue, bs(Z)), e && T(!1);
  }, O = (Z, ue) => {
    D(ue === "automation" ? { name: Z, platform: ue, options: {}, mode: "single", graph: _L() } : { name: Z, platform: ue, options: ue === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: kL(ue) }), C(!1);
  }, I = (Z, ue) => m((le) => le.map((fe) => fe.key === Z ? { ...fe, flow: ue } : fe)), z = async (Z) => {
    E(!0);
    const { id: ue, name: le, platform: fe, options: ce, graph: ye, mode: Ie } = Z.flow, Ae = fe === "automation", Je = ce.options ? { ...ce, options: ce.options.map((Qe) => Qe.trim()).filter(Boolean) } : ce;
    try {
      const Qe = await Cn(
        Ae ? { type: "hanode/automations/save", automation: { id: ue ?? null, name: le, mode: Ie, graph: ye } } : { type: "hanode/flows/save", flow: { id: ue ?? null, name: le, platform: fe, options: Je, graph: ye } }
      );
      m(
        (ot) => ot.map((tt) => {
          if (tt.key !== Z.key) return tt;
          const mt = { ...tt.flow, id: Qe.id, entity_id: Qe.entity_id, sub_entities: Qe.sub_entities, enabled: Qe.enabled, name: tt.flow.name.trim() };
          return { key: tt.key, flow: mt, saved: og({ ...Z.flow, name: Z.flow.name.trim() }) };
        })
      ), R(
        Ae ? ue ? "Automatisation mise à jour" : "Automatisation créée" : ue ? "Entité mise à jour" : `Entité créée : ${Qe.entity_id ?? Qe.name}`
      );
    } catch (Qe) {
      R(Qn(Qe), !0);
    } finally {
      E(!1);
    }
  }, ne = async (Z) => {
    var le;
    const ue = jC(Z.flow);
    try {
      Z.flow.id && await Cn(
        ue ? { type: "hanode/automations/delete", automation_id: Z.flow.id } : { type: "hanode/flows/delete", flow_id: Z.flow.id }
      );
      const fe = f.filter((ce) => ce.key !== Z.key);
      m(fe), U(((le = fe.find((ce) => bs(ce.flow) === g)) == null ? void 0 : le.key) ?? null), R(ue ? "Automatisation supprimée" : "Entité supprimée");
    } catch (fe) {
      R(Qn(fe), !0);
    }
  }, G = async (Z, ue) => {
    try {
      const le = await Cn({ type: "hanode/automations/enable", automation_id: Z.flow.id, enabled: ue });
      m((fe) => fe.map((ce) => ce.key === Z.key ? { ...ce, flow: { ...ce.flow, enabled: le.enabled } } : ce)), R(le.enabled ? "Automatisation activée" : "Automatisation désactivée");
    } catch (le) {
      R(Qn(le), !0);
    }
  }, q = async (Z, ue) => {
    try {
      const le = await Cn({ type: "hanode/automations/run", automation_id: Z.flow.id, node_id: ue });
      le.status === "error" || le.status === "skipped" ? R(le.error ?? "Non exécutée", le.status === "error") : le.status === "running" ? R("Exécution en cours… voir le journal") : R(le.steps.length ? `Exécutée : ${le.steps.join(" → ")}` : "Exécutée : aucune action n'est reliée à ce déclencheur"), m((fe) => fe.map((ce) => ce.key === Z.key ? { ...ce, flow: { ...ce.flow, last_triggered: le.t } } : ce));
    } catch (le) {
      R(Qn(le), !0);
    }
  }, Q = (Z, ue) => {
    var le, fe;
    try {
      const ce = JSON.parse(String(ue));
      if (!Array.isArray((le = ce == null ? void 0 : ce.graph) == null ? void 0 : le.nodes) || !Array.isArray((fe = ce == null ? void 0 : ce.graph) == null ? void 0 : fe.edges)) throw new Error("graphe manquant");
      ce.platform !== Z.flow.platform ? D({
        name: ce.name ?? "Import",
        platform: ce.platform in zs || ce.platform === "automation" ? ce.platform : "sensor",
        options: ce.options ?? {},
        mode: ce.platform === "automation" ? ce.mode ?? "single" : void 0,
        graph: ce.graph
      }) : (I(Z.key, { ...Z.flow, options: ce.options ?? {}, mode: ce.mode ?? Z.flow.mode, graph: ce.graph }), Y((ye) => ye + 1)), R("Graphe importé : vérifiez puis enregistrez");
    } catch (ce) {
      R(`Fichier invalide : ${Qn(ce)}`, !0);
    }
  };
  if (P) return /* @__PURE__ */ h.jsxs("div", { className: "p-6 text-destructive", children: [
    "Impossible de charger HANode : ",
    P
  ] });
  if (!r) return /* @__PURE__ */ h.jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "Chargement…" });
  const ae = N || !L, K = g === "automations", ie = K ? pm("automation").icon : Sb;
  return /* @__PURE__ */ h.jsxs(b$, { delayDuration: 400, children: [
    /* @__PURE__ */ h.jsxs("div", { className: "flex h-full", children: [
      ae && /* @__PURE__ */ h.jsx(
        PL,
        {
          className: Ve(e && "w-full"),
          tab: g,
          onTab: y,
          drafts: f,
          selected: b,
          narrow: e,
          onMenu: t,
          onSelect: (Z) => {
            U(Z), e && T(!1);
          },
          onCreate: () => C(!0)
        }
      ),
      e && ae ? null : L ? /* @__PURE__ */ h.jsx(
        bL,
        {
          info: r,
          shared: s,
          sharedVersion: l,
          onShared: F,
          flow: L.flow,
          dirty: Dh(L),
          saving: M,
          narrow: e,
          onMenu: t,
          onToggleList: () => T((Z) => !Z),
          onChange: (Z) => I(L.key, Z),
          onSave: () => z(L),
          onDelete: () => ne(L),
          onEnable: (Z) => G(L, Z),
          onRun: (Z) => q(L, Z),
          onDuplicate: () => {
            const { name: Z, platform: ue, options: le, graph: fe, mode: ce } = L.flow;
            D(structuredClone({ name: `${Z} (copie)`, platform: ue, options: le, graph: fe, mode: ce }));
          },
          onImport: (Z) => Q(L, Z),
          onReset: async () => {
            try {
              await Cn({ type: "hanode/flows/reset", flow_id: L.flow.id }), R("Mémoire vidée");
            } catch (Z) {
              R(Qn(Z), !0);
            }
          }
        },
        `${L.key}-${J}`
      ) : /* @__PURE__ */ h.jsxs("main", { className: "flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center", children: [
        /* @__PURE__ */ h.jsx(ie, { className: "size-10 text-muted-foreground" }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ h.jsx("h1", { className: "text-lg font-semibold", children: K ? "Créez votre première automatisation" : "Créez votre première entité" }),
          /* @__PURE__ */ h.jsx("p", { className: "max-w-sm text-sm text-muted-foreground", children: K ? "Choisissez ce qui la déclenche (un changement, une heure, une condition), ajoutez des conditions, puis enchaînez des actions." : "Reliez des entités à des calculs, de la logique ou des actions, et publiez le résultat dans Home Assistant." })
        ] }),
        /* @__PURE__ */ h.jsxs(He, { onClick: () => C(!0), children: [
          /* @__PURE__ */ h.jsx(Ni, {}),
          " ",
          K ? "Nouvelle automatisation" : "Nouvelle entité"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(EL, { tab: g, open: _, onClose: () => C(!1), onCreate: O }),
    $ && /* @__PURE__ */ h.jsx(
      "div",
      {
        role: "status",
        className: Ve(
          "fixed bottom-4 right-4 z-50 max-w-sm rounded-lg border bg-popover px-4 py-3 text-sm shadow-lg",
          $.error && "border-destructive text-destructive"
        ),
        children: $.text
      }
    )
  ] });
}
const RL = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.bottom-full{bottom:100%}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-3{right:12px}.right-4{right:16px}.top-1{top:4px}.top-1\\/2{top:50%}.top-14{top:56px}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-4{margin-left:16px}.ml-6{margin-left:24px}.ml-auto{margin-left:auto}.mr-1{margin-right:4px}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.\\!block{display:block!important}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-3{width:12px;height:12px}.size-3\\.5{width:14px;height:14px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-14{max-height:56px}.max-h-24{max-height:96px}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-5{min-height:20px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-48{width:192px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-1rem\\)\\]{width:calc(100% - 16px)}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-28{max-width:112px}.max-w-32{max-width:128px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.touch-pan-y{--tw-pan-y: pan-y;touch-action:var(--tw-pan-x) var(--tw-pan-y) var(--tw-pinch-zoom)}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-none{resize:none}.resize{resize:both}.list-decimal{list-style-type:decimal}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded{border-radius:4px}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-l{border-left-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/50{border-color:#f59e0b80}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.fill-foreground{fill:hsl(var(--foreground) / 1)}.fill-muted-foreground{fill:hsl(var(--muted-foreground) / 1)}.p-0\\.5{padding:2px}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-4{padding:16px}.p-6{padding:24px}.px-1{padding-left:4px;padding-right:4px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-3{padding-left:12px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-2{padding-right:8px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.leading-tight{line-height:1.25}.tracking-wide{letter-spacing:.025em}.text-accent-foreground{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-foreground{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.text-sky-500{--tw-text-opacity: 1;color:rgb(14 165 233 / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/30{--tw-ring-color: rgb(245 158 11 / .3)}.ring-border{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--border) / var(--tw-ring-opacity, 1))}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.\\[field-sizing\\:content\\]{field-sizing:content}.\\[overflow-wrap\\:anywhere\\]{overflow-wrap:anywhere}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-destructive:hover{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-accent\\/50:hover{background-color:hsl(var(--accent) / .5)}.hover\\:bg-destructive:hover{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-destructive-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:pointer-events-auto{pointer-events:auto}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:top-3{top:12px}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class IL extends HTMLElement {
  constructor() {
    super(...arguments);
    Ec(this, "root", null);
    Ec(this, "ready", !1);
    Ec(this, "isNarrow", !1);
  }
  set hass(r) {
    jD(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = mM + RL, document.head.appendChild(r);
    }
    this.root ?? (this.root = wM.createRoot(this)), this.render();
  }
  disconnectedCallback() {
    setTimeout(() => {
      var r;
      this.isConnected || ((r = this.root) == null || r.unmount(), this.root = null);
    });
  }
  render() {
    !this.ready || !this.root || this.root.render(
      /* @__PURE__ */ h.jsx(
        jL,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", IL);
