var aM = Object.defineProperty;
var Ey = (e) => {
  throw TypeError(e);
};
var lM = (e, t, r) => t in e ? aM(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r;
var Cc = (e, t, r) => lM(e, typeof t != "symbol" ? t + "" : t, r), My = (e, t, r) => t.has(e) || Ey("Cannot " + r);
var Bt = (e, t, r) => (My(e, t, "read from private field"), r ? r.call(e) : t.get(e)), Ny = (e, t, r) => t.has(e) ? Ey("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), ep = (e, t, r, i) => (My(e, t, "write to private field"), i ? i.call(e, r) : t.set(e, r), r);
function cM(e, t) {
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
function Gx(e) {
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
var Py;
function uM() {
  if (Py) return Ue;
  Py = 1;
  var e = Symbol.for("react.element"), t = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), a = Symbol.for("react.provider"), l = Symbol.for("react.context"), u = Symbol.for("react.forward_ref"), p = Symbol.for("react.suspense"), f = Symbol.for("react.memo"), m = Symbol.for("react.lazy"), g = Symbol.iterator;
  function y(I) {
    return I === null || typeof I != "object" ? null : (I = g && I[g] || I["@@iterator"], typeof I == "function" ? I : null);
  }
  var v = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, b = Object.assign, _ = {};
  function k(I, A, ne) {
    this.props = I, this.context = A, this.refs = _, this.updater = ne || v;
  }
  k.prototype.isReactComponent = {}, k.prototype.setState = function(I, A) {
    if (typeof I != "object" && typeof I != "function" && I != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, I, A, "setState");
  }, k.prototype.forceUpdate = function(I) {
    this.updater.enqueueForceUpdate(this, I, "forceUpdate");
  };
  function C() {
  }
  C.prototype = k.prototype;
  function N(I, A, ne) {
    this.props = I, this.context = A, this.refs = _, this.updater = ne || v;
  }
  var E = N.prototype = new C();
  E.constructor = N, b(E, k.prototype), E.isPureReactComponent = !0;
  var M = Array.isArray, D = Object.prototype.hasOwnProperty, P = { current: null }, z = { key: !0, ref: !0, __self: !0, __source: !0 };
  function $(I, A, ne) {
    var q, X = {}, Q = null, ae = null;
    if (A != null) for (q in A.ref !== void 0 && (ae = A.ref), A.key !== void 0 && (Q = "" + A.key), A) D.call(A, q) && !z.hasOwnProperty(q) && (X[q] = A[q]);
    var K = arguments.length - 2;
    if (K === 1) X.children = ne;
    else if (1 < K) {
      for (var ie = Array(K), Z = 0; Z < K; Z++) ie[Z] = arguments[Z + 2];
      X.children = ie;
    }
    if (I && I.defaultProps) for (q in K = I.defaultProps, K) X[q] === void 0 && (X[q] = K[q]);
    return { $$typeof: e, type: I, key: Q, ref: ae, props: X, _owner: P.current };
  }
  function F(I, A) {
    return { $$typeof: e, type: I.type, key: A, ref: I.ref, props: I.props, _owner: I._owner };
  }
  function J(I) {
    return typeof I == "object" && I !== null && I.$$typeof === e;
  }
  function Y(I) {
    var A = { "=": "=0", ":": "=2" };
    return "$" + I.replace(/[=:]/g, function(ne) {
      return A[ne];
    });
  }
  var te = /\/+/g;
  function W(I, A) {
    return typeof I == "object" && I !== null && I.key != null ? Y("" + I.key) : A.toString(36);
  }
  function R(I, A, ne, q, X) {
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
    if (ae) return ae = I, X = X(ae), I = q === "" ? "." + W(ae, 0) : q, M(X) ? (ne = "", I != null && (ne = I.replace(te, "$&/") + "/"), R(X, A, ne, "", function(Z) {
      return Z;
    })) : X != null && (J(X) && (X = F(X, ne + (!X.key || ae && ae.key === X.key ? "" : ("" + X.key).replace(te, "$&/") + "/") + I)), A.push(X)), 1;
    if (ae = 0, q = q === "" ? "." : q + ":", M(I)) for (var K = 0; K < I.length; K++) {
      Q = I[K];
      var ie = q + W(Q, K);
      ae += R(Q, A, ne, ie, X);
    }
    else if (ie = y(I), typeof ie == "function") for (I = ie.call(I), K = 0; !(Q = I.next()).done; ) Q = Q.value, ie = q + W(Q, K++), ae += R(Q, A, ne, ie, X);
    else if (Q === "object") throw A = String(I), Error("Objects are not valid as a React child (found: " + (A === "[object Object]" ? "object with keys {" + Object.keys(I).join(", ") + "}" : A) + "). If you meant to render a collection of children, use an array instead.");
    return ae;
  }
  function V(I, A, ne) {
    if (I == null) return I;
    var q = [], X = 0;
    return R(I, q, "", "", function(Q) {
      return A.call(ne, Q, X++);
    }), q;
  }
  function H(I) {
    if (I._status === -1) {
      var A = I._result;
      A = A(), A.then(function(ne) {
        (I._status === 0 || I._status === -1) && (I._status = 1, I._result = ne);
      }, function(ne) {
        (I._status === 0 || I._status === -1) && (I._status = 2, I._result = ne);
      }), I._status === -1 && (I._status = 0, I._result = A);
    }
    if (I._status === 1) return I._result.default;
    throw I._result;
  }
  var U = { current: null }, T = { transition: null }, L = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: T, ReactCurrentOwner: P };
  function O() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return Ue.Children = { map: V, forEach: function(I, A, ne) {
    V(I, function() {
      A.apply(this, arguments);
    }, ne);
  }, count: function(I) {
    var A = 0;
    return V(I, function() {
      A++;
    }), A;
  }, toArray: function(I) {
    return V(I, function(A) {
      return A;
    }) || [];
  }, only: function(I) {
    if (!J(I)) throw Error("React.Children.only expected to receive a single React element child.");
    return I;
  } }, Ue.Component = k, Ue.Fragment = r, Ue.Profiler = s, Ue.PureComponent = N, Ue.StrictMode = i, Ue.Suspense = p, Ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = L, Ue.act = O, Ue.cloneElement = function(I, A, ne) {
    if (I == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + I + ".");
    var q = b({}, I.props), X = I.key, Q = I.ref, ae = I._owner;
    if (A != null) {
      if (A.ref !== void 0 && (Q = A.ref, ae = P.current), A.key !== void 0 && (X = "" + A.key), I.type && I.type.defaultProps) var K = I.type.defaultProps;
      for (ie in A) D.call(A, ie) && !z.hasOwnProperty(ie) && (q[ie] = A[ie] === void 0 && K !== void 0 ? K[ie] : A[ie]);
    }
    var ie = arguments.length - 2;
    if (ie === 1) q.children = ne;
    else if (1 < ie) {
      K = Array(ie);
      for (var Z = 0; Z < ie; Z++) K[Z] = arguments[Z + 2];
      q.children = K;
    }
    return { $$typeof: e, type: I.type, key: X, ref: Q, props: q, _owner: ae };
  }, Ue.createContext = function(I) {
    return I = { $$typeof: l, _currentValue: I, _currentValue2: I, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, I.Provider = { $$typeof: a, _context: I }, I.Consumer = I;
  }, Ue.createElement = $, Ue.createFactory = function(I) {
    var A = $.bind(null, I);
    return A.type = I, A;
  }, Ue.createRef = function() {
    return { current: null };
  }, Ue.forwardRef = function(I) {
    return { $$typeof: u, render: I };
  }, Ue.isValidElement = J, Ue.lazy = function(I) {
    return { $$typeof: m, _payload: { _status: -1, _result: I }, _init: H };
  }, Ue.memo = function(I, A) {
    return { $$typeof: f, type: I, compare: A === void 0 ? null : A };
  }, Ue.startTransition = function(I) {
    var A = T.transition;
    T.transition = {};
    try {
      I();
    } finally {
      T.transition = A;
    }
  }, Ue.unstable_act = O, Ue.useCallback = function(I, A) {
    return U.current.useCallback(I, A);
  }, Ue.useContext = function(I) {
    return U.current.useContext(I);
  }, Ue.useDebugValue = function() {
  }, Ue.useDeferredValue = function(I) {
    return U.current.useDeferredValue(I);
  }, Ue.useEffect = function(I, A) {
    return U.current.useEffect(I, A);
  }, Ue.useId = function() {
    return U.current.useId();
  }, Ue.useImperativeHandle = function(I, A, ne) {
    return U.current.useImperativeHandle(I, A, ne);
  }, Ue.useInsertionEffect = function(I, A) {
    return U.current.useInsertionEffect(I, A);
  }, Ue.useLayoutEffect = function(I, A) {
    return U.current.useLayoutEffect(I, A);
  }, Ue.useMemo = function(I, A) {
    return U.current.useMemo(I, A);
  }, Ue.useReducer = function(I, A, ne) {
    return U.current.useReducer(I, A, ne);
  }, Ue.useRef = function(I) {
    return U.current.useRef(I);
  }, Ue.useState = function(I) {
    return U.current.useState(I);
  }, Ue.useSyncExternalStore = function(I, A, ne) {
    return U.current.useSyncExternalStore(I, A, ne);
  }, Ue.useTransition = function() {
    return U.current.useTransition();
  }, Ue.version = "18.3.1", Ue;
}
var jy;
function rl() {
  return jy || (jy = 1, np.exports = uM()), np.exports;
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
var Ry;
function dM() {
  if (Ry) return Na;
  Ry = 1;
  var e = rl(), t = Symbol.for("react.element"), r = Symbol.for("react.fragment"), i = Object.prototype.hasOwnProperty, s = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, a = { key: !0, ref: !0, __self: !0, __source: !0 };
  function l(u, p, f) {
    var m, g = {}, y = null, v = null;
    f !== void 0 && (y = "" + f), p.key !== void 0 && (y = "" + p.key), p.ref !== void 0 && (v = p.ref);
    for (m in p) i.call(p, m) && !a.hasOwnProperty(m) && (g[m] = p[m]);
    if (u && u.defaultProps) for (m in p = u.defaultProps, p) g[m] === void 0 && (g[m] = p[m]);
    return { $$typeof: t, type: u, key: y, ref: v, props: g, _owner: s.current };
  }
  return Na.Fragment = r, Na.jsx = l, Na.jsxs = l, Na;
}
var Iy;
function fM() {
  return Iy || (Iy = 1, tp.exports = dM()), tp.exports;
}
var h = fM();
const pM = ".react-flow{direction:ltr;--xy-edge-stroke-default: #b1b1b7;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #555;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(255, 255, 255, .5);--xy-minimap-background-color-default: #fff;--xy-minimap-mask-background-color-default: rgba(240, 240, 240, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #e2e2e2;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: transparent;--xy-background-pattern-dots-color-default: #91919a;--xy-background-pattern-lines-color-default: #eee;--xy-background-pattern-cross-color-default: #e2e2e2;background-color:var(--xy-background-color, var(--xy-background-color-default));--xy-node-color-default: inherit;--xy-node-border-default: 1px solid #1a192b;--xy-node-background-color-default: #fff;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(0, 0, 0, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #1a192b;--xy-node-border-radius-default: 3px;--xy-handle-background-color-default: #1a192b;--xy-handle-border-color-default: #fff;--xy-selection-background-color-default: rgba(0, 89, 220, .08);--xy-selection-border-default: 1px dotted rgba(0, 89, 220, .8);--xy-controls-button-background-color-default: #fefefe;--xy-controls-button-background-color-hover-default: #f4f4f4;--xy-controls-button-color-default: inherit;--xy-controls-button-color-hover-default: inherit;--xy-controls-button-border-color-default: #eee;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #ffffff;--xy-edge-label-color-default: inherit;--xy-resize-background-color-default: #3367d9}.react-flow.dark{--xy-edge-stroke-default: #3e3e3e;--xy-edge-stroke-width-default: 1;--xy-edge-stroke-selected-default: #727272;--xy-connectionline-stroke-default: #b1b1b7;--xy-connectionline-stroke-width-default: 1;--xy-attribution-background-color-default: rgba(150, 150, 150, .25);--xy-minimap-background-color-default: #141414;--xy-minimap-mask-background-color-default: rgba(60, 60, 60, .6);--xy-minimap-mask-stroke-color-default: transparent;--xy-minimap-mask-stroke-width-default: 1;--xy-minimap-node-background-color-default: #2b2b2b;--xy-minimap-node-stroke-color-default: transparent;--xy-minimap-node-stroke-width-default: 2;--xy-background-color-default: #141414;--xy-background-pattern-dots-color-default: #555;--xy-background-pattern-lines-color-default: #333;--xy-background-pattern-cross-color-default: #333;--xy-node-color-default: #f8f8f8;--xy-node-border-default: 1px solid #3c3c3c;--xy-node-background-color-default: #1e1e1e;--xy-node-group-background-color-default: rgba(240, 240, 240, .25);--xy-node-boxshadow-hover-default: 0 1px 4px 1px rgba(255, 255, 255, .08);--xy-node-boxshadow-selected-default: 0 0 0 .5px #999;--xy-handle-background-color-default: #bebebe;--xy-handle-border-color-default: #1e1e1e;--xy-selection-background-color-default: rgba(200, 200, 220, .08);--xy-selection-border-default: 1px dotted rgba(200, 200, 220, .8);--xy-controls-button-background-color-default: #2b2b2b;--xy-controls-button-background-color-hover-default: #3e3e3e;--xy-controls-button-color-default: #f8f8f8;--xy-controls-button-color-hover-default: #fff;--xy-controls-button-border-color-default: #5b5b5b;--xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, .08);--xy-edge-label-background-color-default: #141414;--xy-edge-label-color-default: #f8f8f8}.react-flow__background{background-color:var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));pointer-events:none;z-index:-1}.react-flow__container{position:absolute;width:100%;height:100%;top:0;left:0}.react-flow__pane{z-index:1;touch-action:none}.react-flow__pane.draggable{cursor:grab}.react-flow__pane.dragging{cursor:grabbing}.react-flow__pane.selection{cursor:pointer}.react-flow__viewport{transform-origin:0 0;z-index:2;pointer-events:none}.react-flow__renderer{z-index:4}.react-flow__selection{z-index:6}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible{outline:none}.react-flow__edge-path{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default));stroke-width:var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));fill:none}.react-flow__connection-path{stroke:var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));stroke-width:var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));fill:none}.react-flow .react-flow__edges{position:absolute}.react-flow .react-flow__edges svg{overflow:visible;position:absolute;pointer-events:none}.react-flow__edge{pointer-events:visibleStroke}.react-flow__edge.selectable{cursor:pointer}.react-flow__edge.animated path{stroke-dasharray:5;animation:dashdraw .5s linear infinite}.react-flow__edge.animated path.react-flow__edge-interaction{stroke-dasharray:none;animation:none}.react-flow__edge.inactive{pointer-events:none}.react-flow__edge.selected,.react-flow__edge:focus,.react-flow__edge:focus-visible{outline:none}.react-flow__edge.selected .react-flow__edge-path,.react-flow__edge.selectable:focus .react-flow__edge-path,.react-flow__edge.selectable:focus-visible .react-flow__edge-path{stroke:var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default))}.react-flow__edge-textwrapper{pointer-events:all}.react-flow__edge .react-flow__edge-text{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__arrowhead polyline{stroke:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__arrowhead polyline.arrowclosed{fill:var(--xy-edge-stroke, var(--xy-edge-stroke-default))}.react-flow__connection{pointer-events:none}.react-flow__connection .animated{stroke-dasharray:5;animation:dashdraw .5s linear infinite}svg.react-flow__connectionline{z-index:1001;overflow:visible;position:absolute}.react-flow__nodes{pointer-events:none;transform-origin:0 0}.react-flow__node{position:absolute;-webkit-user-select:none;-moz-user-select:none;user-select:none;pointer-events:all;transform-origin:0 0;box-sizing:border-box;cursor:default}.react-flow__node.selectable{cursor:pointer}.react-flow__node.draggable{cursor:grab;pointer-events:all}.react-flow__node.draggable.dragging{cursor:grabbing}.react-flow__nodesselection{z-index:3;transform-origin:left top;pointer-events:none}.react-flow__nodesselection-rect{position:absolute;pointer-events:all;cursor:grab}.react-flow__handle{position:absolute;pointer-events:none;min-width:5px;min-height:5px;width:6px;height:6px;background-color:var(--xy-handle-background-color, var(--xy-handle-background-color-default));border:1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));border-radius:100%}.react-flow__handle.connectingfrom{pointer-events:all}.react-flow__handle.connectionindicator{pointer-events:all;cursor:crosshair}.react-flow__handle-bottom{top:auto;left:50%;bottom:0;transform:translate(-50%,50%)}.react-flow__handle-top{top:0;left:50%;transform:translate(-50%,-50%)}.react-flow__handle-left{top:50%;left:0;transform:translate(-50%,-50%)}.react-flow__handle-right{top:50%;right:0;transform:translate(50%,-50%)}.react-flow__edgeupdater{cursor:move;pointer-events:all}.react-flow__pane.selection .react-flow__panel{pointer-events:none}.react-flow__panel{position:absolute;z-index:5;margin:15px}.react-flow__panel.top{top:0}.react-flow__panel.bottom{bottom:0}.react-flow__panel.top.center,.react-flow__panel.bottom.center{left:50%;transform:translate(-15px) translate(-50%)}.react-flow__panel.left{left:0}.react-flow__panel.right{right:0}.react-flow__panel.left.center,.react-flow__panel.right.center{top:50%;transform:translateY(-15px) translateY(-50%)}.react-flow__attribution{font-size:10px;background:var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));padding:2px 3px;margin:0}.react-flow__attribution a{text-decoration:none;color:#999}@keyframes dashdraw{0%{stroke-dashoffset:10}}.react-flow__edgelabel-renderer{position:absolute;width:100%;height:100%;pointer-events:none;-webkit-user-select:none;-moz-user-select:none;user-select:none;left:0;top:0}.react-flow__viewport-portal{position:absolute;width:100%;height:100%;left:0;top:0;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__minimap{background:var( --xy-minimap-background-color-props, var(--xy-minimap-background-color, var(--xy-minimap-background-color-default)) )}.react-flow__minimap-svg{display:block}.react-flow__minimap-mask{fill:var( --xy-minimap-mask-background-color-props, var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default)) );stroke:var( --xy-minimap-mask-stroke-color-props, var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default)) );stroke-width:var( --xy-minimap-mask-stroke-width-props, var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default)) )}.react-flow__minimap-node{fill:var( --xy-minimap-node-background-color-props, var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default)) );stroke:var( --xy-minimap-node-stroke-color-props, var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default)) );stroke-width:var( --xy-minimap-node-stroke-width-props, var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default)) )}.react-flow__background-pattern.dots{fill:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default)) )}.react-flow__background-pattern.lines{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default)) )}.react-flow__background-pattern.cross{stroke:var( --xy-background-pattern-color-props, var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default)) )}.react-flow__controls{display:flex;flex-direction:column;box-shadow:var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default))}.react-flow__controls.horizontal{flex-direction:row}.react-flow__controls-button{display:flex;justify-content:center;align-items:center;height:26px;width:26px;padding:4px;border:none;background:var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));border-bottom:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) );color:var( --xy-controls-button-color-props, var(--xy-controls-button-color, var(--xy-controls-button-color-default)) );cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none}.react-flow__controls-button svg{width:100%;max-width:12px;max-height:12px;fill:currentColor}.react-flow__edge.updating .react-flow__edge-path{stroke:#777}.react-flow__edge-text{font-size:10px}.react-flow__node.selectable:focus,.react-flow__node.selectable:focus-visible{outline:none}.react-flow__node-input,.react-flow__node-default,.react-flow__node-output,.react-flow__node-group{padding:10px;border-radius:var(--xy-node-border-radius, var(--xy-node-border-radius-default));width:150px;font-size:12px;color:var(--xy-node-color, var(--xy-node-color-default));text-align:center;border:var(--xy-node-border, var(--xy-node-border-default));background-color:var(--xy-node-background-color, var(--xy-node-background-color-default))}.react-flow__node-input.selectable:hover,.react-flow__node-default.selectable:hover,.react-flow__node-output.selectable:hover,.react-flow__node-group.selectable:hover{box-shadow:var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default))}.react-flow__node-input.selectable.selected,.react-flow__node-input.selectable:focus,.react-flow__node-input.selectable:focus-visible,.react-flow__node-default.selectable.selected,.react-flow__node-default.selectable:focus,.react-flow__node-default.selectable:focus-visible,.react-flow__node-output.selectable.selected,.react-flow__node-output.selectable:focus,.react-flow__node-output.selectable:focus-visible,.react-flow__node-group.selectable.selected,.react-flow__node-group.selectable:focus,.react-flow__node-group.selectable:focus-visible{box-shadow:var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default))}.react-flow__node-group{background-color:var(--xy-node-group-background-color, var(--xy-node-group-background-color-default))}.react-flow__nodesselection-rect,.react-flow__selection{background:var(--xy-selection-background-color, var(--xy-selection-background-color-default));border:var(--xy-selection-border, var(--xy-selection-border-default))}.react-flow__nodesselection-rect:focus,.react-flow__nodesselection-rect:focus-visible,.react-flow__selection:focus,.react-flow__selection:focus-visible{outline:none}.react-flow__controls-button:hover{background:var( --xy-controls-button-background-color-hover-props, var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default)) );color:var( --xy-controls-button-color-hover-props, var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default)) )}.react-flow__controls-button:disabled{pointer-events:none}.react-flow__controls-button:disabled svg{fill-opacity:.4}.react-flow__controls-button:last-child{border-bottom:none}.react-flow__controls.horizontal .react-flow__controls-button{border-bottom:none;border-right:1px solid var( --xy-controls-button-border-color-props, var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default)) )}.react-flow__controls.horizontal .react-flow__controls-button:last-child{border-right:none}.react-flow__resize-control{position:absolute}.react-flow__resize-control.left,.react-flow__resize-control.right{cursor:ew-resize}.react-flow__resize-control.top,.react-flow__resize-control.bottom{cursor:ns-resize}.react-flow__resize-control.top.left,.react-flow__resize-control.bottom.right{cursor:nwse-resize}.react-flow__resize-control.bottom.left,.react-flow__resize-control.top.right{cursor:nesw-resize}.react-flow__resize-control.handle{width:5px;height:5px;border:1px solid #fff;border-radius:1px;background-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));translate:-50% -50%}.react-flow__resize-control.handle.left{left:0;top:50%}.react-flow__resize-control.handle.right{left:100%;top:50%}.react-flow__resize-control.handle.top{left:50%;top:0}.react-flow__resize-control.handle.bottom{left:50%;top:100%}.react-flow__resize-control.handle.top.left,.react-flow__resize-control.handle.bottom.left{left:0}.react-flow__resize-control.handle.top.right,.react-flow__resize-control.handle.bottom.right{left:100%}.react-flow__resize-control.line{border-color:var(--xy-resize-background-color, var(--xy-resize-background-color-default));border-width:0;border-style:solid}.react-flow__resize-control.line.left,.react-flow__resize-control.line.right{width:1px;transform:translate(-50%);top:0;height:100%}.react-flow__resize-control.line.left{left:0;border-left-width:1px}.react-flow__resize-control.line.right{left:100%;border-right-width:1px}.react-flow__resize-control.line.top,.react-flow__resize-control.line.bottom{height:1px;transform:translateY(-50%);left:0;width:100%}.react-flow__resize-control.line.top{top:0;border-top-width:1px}.react-flow__resize-control.line.bottom{border-bottom-width:1px;top:100%}.react-flow__edge-textbg{fill:var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default))}.react-flow__edge-text{fill:var(--xy-edge-label-color, var(--xy-edge-label-color-default))}";
var Ec = {}, rp = { exports: {} }, pn = {}, op = { exports: {} }, ip = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ty;
function hM() {
  return Ty || (Ty = 1, (function(e) {
    function t(T, L) {
      var O = T.length;
      T.push(L);
      e: for (; 0 < O; ) {
        var I = O - 1 >>> 1, A = T[I];
        if (0 < s(A, L)) T[I] = L, T[O] = A, O = I;
        else break e;
      }
    }
    function r(T) {
      return T.length === 0 ? null : T[0];
    }
    function i(T) {
      if (T.length === 0) return null;
      var L = T[0], O = T.pop();
      if (O !== L) {
        T[0] = O;
        e: for (var I = 0, A = T.length, ne = A >>> 1; I < ne; ) {
          var q = 2 * (I + 1) - 1, X = T[q], Q = q + 1, ae = T[Q];
          if (0 > s(X, O)) Q < A && 0 > s(ae, X) ? (T[I] = ae, T[Q] = O, I = Q) : (T[I] = X, T[q] = O, I = q);
          else if (Q < A && 0 > s(ae, O)) T[I] = ae, T[Q] = O, I = Q;
          else break e;
        }
      }
      return L;
    }
    function s(T, L) {
      var O = T.sortIndex - L.sortIndex;
      return O !== 0 ? O : T.id - L.id;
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
    var p = [], f = [], m = 1, g = null, y = 3, v = !1, b = !1, _ = !1, k = typeof setTimeout == "function" ? setTimeout : null, C = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function E(T) {
      for (var L = r(f); L !== null; ) {
        if (L.callback === null) i(f);
        else if (L.startTime <= T) i(f), L.sortIndex = L.expirationTime, t(p, L);
        else break;
        L = r(f);
      }
    }
    function M(T) {
      if (_ = !1, E(T), !b) if (r(p) !== null) b = !0, H(D);
      else {
        var L = r(f);
        L !== null && U(M, L.startTime - T);
      }
    }
    function D(T, L) {
      b = !1, _ && (_ = !1, C($), $ = -1), v = !0;
      var O = y;
      try {
        for (E(L), g = r(p); g !== null && (!(g.expirationTime > L) || T && !Y()); ) {
          var I = g.callback;
          if (typeof I == "function") {
            g.callback = null, y = g.priorityLevel;
            var A = I(g.expirationTime <= L);
            L = e.unstable_now(), typeof A == "function" ? g.callback = A : g === r(p) && i(p), E(L);
          } else i(p);
          g = r(p);
        }
        if (g !== null) var ne = !0;
        else {
          var q = r(f);
          q !== null && U(M, q.startTime - L), ne = !1;
        }
        return ne;
      } finally {
        g = null, y = O, v = !1;
      }
    }
    var P = !1, z = null, $ = -1, F = 5, J = -1;
    function Y() {
      return !(e.unstable_now() - J < F);
    }
    function te() {
      if (z !== null) {
        var T = e.unstable_now();
        J = T;
        var L = !0;
        try {
          L = z(!0, T);
        } finally {
          L ? W() : (P = !1, z = null);
        }
      } else P = !1;
    }
    var W;
    if (typeof N == "function") W = function() {
      N(te);
    };
    else if (typeof MessageChannel < "u") {
      var R = new MessageChannel(), V = R.port2;
      R.port1.onmessage = te, W = function() {
        V.postMessage(null);
      };
    } else W = function() {
      k(te, 0);
    };
    function H(T) {
      z = T, P || (P = !0, W());
    }
    function U(T, L) {
      $ = k(function() {
        T(e.unstable_now());
      }, L);
    }
    e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(T) {
      T.callback = null;
    }, e.unstable_continueExecution = function() {
      b || v || (b = !0, H(D));
    }, e.unstable_forceFrameRate = function(T) {
      0 > T || 125 < T ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < T ? Math.floor(1e3 / T) : 5;
    }, e.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, e.unstable_getFirstCallbackNode = function() {
      return r(p);
    }, e.unstable_next = function(T) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var L = 3;
          break;
        default:
          L = y;
      }
      var O = y;
      y = L;
      try {
        return T();
      } finally {
        y = O;
      }
    }, e.unstable_pauseExecution = function() {
    }, e.unstable_requestPaint = function() {
    }, e.unstable_runWithPriority = function(T, L) {
      switch (T) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          T = 3;
      }
      var O = y;
      y = T;
      try {
        return L();
      } finally {
        y = O;
      }
    }, e.unstable_scheduleCallback = function(T, L, O) {
      var I = e.unstable_now();
      switch (typeof O == "object" && O !== null ? (O = O.delay, O = typeof O == "number" && 0 < O ? I + O : I) : O = I, T) {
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
      return A = O + A, T = { id: m++, callback: L, priorityLevel: T, startTime: O, expirationTime: A, sortIndex: -1 }, O > I ? (T.sortIndex = O, t(f, T), r(p) === null && T === r(f) && (_ ? (C($), $ = -1) : _ = !0, U(M, O - I))) : (T.sortIndex = A, t(p, T), b || v || (b = !0, H(D))), T;
    }, e.unstable_shouldYield = Y, e.unstable_wrapCallback = function(T) {
      var L = y;
      return function() {
        var O = y;
        y = L;
        try {
          return T.apply(this, arguments);
        } finally {
          y = O;
        }
      };
    };
  })(ip)), ip;
}
var Dy;
function mM() {
  return Dy || (Dy = 1, op.exports = hM()), op.exports;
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
var zy;
function gM() {
  if (zy) return pn;
  zy = 1;
  var e = rl(), t = mM();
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
  function b(n, o, c, d) {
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
  function _(n, o, c, d, x, S, j) {
    this.acceptsBooleans = o === 2 || o === 3 || o === 4, this.attributeName = d, this.attributeNamespace = x, this.mustUseProperty = c, this.propertyName = n, this.type = o, this.sanitizeURL = S, this.removeEmptyString = j;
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
  function E(n, o, c, d) {
    var x = k.hasOwnProperty(o) ? k[o] : null;
    (x !== null ? x.type !== 0 : d || !(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N") && (b(o, c, x, d) && (c = null), d || x === null ? y(o) && (c === null ? n.removeAttribute(o) : n.setAttribute(o, "" + c)) : x.mustUseProperty ? n[x.propertyName] = c === null ? x.type === 3 ? !1 : "" : c : (o = x.attributeName, d = x.attributeNamespace, c === null ? n.removeAttribute(o) : (x = x.type, c = x === 3 || x === 4 && c === !0 ? "" : "" + c, d ? n.setAttributeNS(d, o, c) : n.setAttribute(o, c))));
  }
  var M = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, D = Symbol.for("react.element"), P = Symbol.for("react.portal"), z = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), F = Symbol.for("react.profiler"), J = Symbol.for("react.provider"), Y = Symbol.for("react.context"), te = Symbol.for("react.forward_ref"), W = Symbol.for("react.suspense"), R = Symbol.for("react.suspense_list"), V = Symbol.for("react.memo"), H = Symbol.for("react.lazy"), U = Symbol.for("react.offscreen"), T = Symbol.iterator;
  function L(n) {
    return n === null || typeof n != "object" ? null : (n = T && n[T] || n["@@iterator"], typeof n == "function" ? n : null);
  }
  var O = Object.assign, I;
  function A(n) {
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
  function q(n, o) {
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
`), j = x.length - 1, B = S.length - 1; 1 <= j && 0 <= B && x[j] !== S[B]; ) B--;
        for (; 1 <= j && 0 <= B; j--, B--) if (x[j] !== S[B]) {
          if (j !== 1 || B !== 1)
            do
              if (j--, B--, 0 > B || x[j] !== S[B]) {
                var G = `
` + x[j].replace(" at new ", " at ");
                return n.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", n.displayName)), G;
              }
            while (1 <= j && 0 <= B);
          break;
        }
      }
    } finally {
      ne = !1, Error.prepareStackTrace = c;
    }
    return (n = n ? n.displayName || n.name : "") ? A(n) : "";
  }
  function X(n) {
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
        return n = q(n.type, !1), n;
      case 11:
        return n = q(n.type.render, !1), n;
      case 1:
        return n = q(n.type, !0), n;
      default:
        return "";
    }
  }
  function Q(n) {
    if (n == null) return null;
    if (typeof n == "function") return n.displayName || n.name || null;
    if (typeof n == "string") return n;
    switch (n) {
      case z:
        return "Fragment";
      case P:
        return "Portal";
      case F:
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
      case te:
        var o = n.render;
        return n = n.displayName, n || (n = o.displayName || o.name || "", n = n !== "" ? "ForwardRef(" + n + ")" : "ForwardRef"), n;
      case V:
        return o = n.displayName || null, o !== null ? o : Q(n.type) || "Memo";
      case H:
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
  function Re(n, o) {
    o = o.checked, o != null && E(n, "checked", o, !1);
  }
  function Ae(n, o) {
    Re(n, o);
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
  function bt(n) {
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
    return n == null || n === "http://www.w3.org/1999/xhtml" ? bt(o) : n === "http://www.w3.org/2000/svg" && o === "foreignObject" ? "http://www.w3.org/1999/xhtml" : n;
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
      o && (o = Fl(o), eo(n.stateNode, n.type, o));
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
    var d = Fl(c);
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
  function Ai(n, o, c, d, x, S, j, B, G) {
    var de = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(c, de);
    } catch (ge) {
      this.onError(ge);
    }
  }
  var oe = !1, he = null, xe = !1, be = null, Ie = { onError: function(n) {
    oe = !0, he = n;
  } };
  function Fe(n, o, c, d, x, S, j, B, G) {
    oe = !1, he = null, Ai.apply(Ie, arguments);
  }
  function lt(n, o, c, d, x, S, j, B, G) {
    if (Fe.apply(this, arguments), oe) {
      if (oe) {
        var de = he;
        oe = !1, he = null;
      } else throw Error(r(198));
      xe || (xe = !0, be = de);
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
  function Ct(n) {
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
          if (S === c) return Ct(x), n;
          if (S === d) return Ct(x), o;
          S = S.sibling;
        }
        throw Error(r(188));
      }
      if (c.return !== d.return) c = x, d = S;
      else {
        for (var j = !1, B = x.child; B; ) {
          if (B === c) {
            j = !0, c = x, d = S;
            break;
          }
          if (B === d) {
            j = !0, d = x, c = S;
            break;
          }
          B = B.sibling;
        }
        if (!j) {
          for (B = S.child; B; ) {
            if (B === c) {
              j = !0, c = S, d = x;
              break;
            }
            if (B === d) {
              j = !0, d = S, c = x;
              break;
            }
            B = B.sibling;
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
  var Gt = t.unstable_scheduleCallback, en = t.unstable_cancelCallback, Me = t.unstable_shouldYield, Te = t.unstable_requestPaint, Ne = t.unstable_now, tn = t.unstable_getCurrentPriorityLevel, an = t.unstable_ImmediatePriority, yt = t.unstable_UserBlockingPriority, Er = t.unstable_NormalPriority, qs = t.unstable_LowPriority, kl = t.unstable_IdlePriority, Oi = null, xn = null;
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
      var B = j & ~x;
      B !== 0 ? d = Yo(B) : (S &= j, S !== 0 && (d = Yo(S)));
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
  function _l(n, o) {
    for (var c = n.suspendedLanes, d = n.pingedLanes, x = n.expirationTimes, S = n.pendingLanes; 0 < S; ) {
      var j = 31 - wn(S), B = 1 << j, G = x[j];
      G === -1 ? ((B & c) === 0 || (B & d) !== 0) && (x[j] = bd(B, o)) : G <= o && (n.expiredLanes |= B), S &= ~B;
    }
  }
  function Ks(n) {
    return n = n.pendingLanes & -1073741825, n !== 0 ? n : n & 1073741824 ? 1073741824 : 0;
  }
  function Sl() {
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
  function og(n) {
    return n &= -n, 1 < n ? 4 < n ? (n & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var ig, _d, sg, ag, lg, Sd = !1, Cl = [], oo = null, io = null, so = null, Qs = /* @__PURE__ */ new Map(), Zs = /* @__PURE__ */ new Map(), ao = [], PC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function cg(n, o) {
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
  function jC(n, o, c, d, x) {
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
  function ug(n) {
    var o = qo(n.target);
    if (o !== null) {
      var c = Xe(o);
      if (c !== null) {
        if (o = c.tag, o === 13) {
          if (o = Tt(c), o !== null) {
            n.blockedOn = o, lg(n.priority, function() {
              sg(c);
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
  function El(n) {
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
  function dg(n, o, c) {
    El(n) && c.delete(o);
  }
  function RC() {
    Sd = !1, oo !== null && El(oo) && (oo = null), io !== null && El(io) && (io = null), so !== null && El(so) && (so = null), Qs.forEach(dg), Zs.forEach(dg);
  }
  function ea(n, o) {
    n.blockedOn === o && (n.blockedOn = null, Sd || (Sd = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, RC)));
  }
  function ta(n) {
    function o(x) {
      return ea(x, n);
    }
    if (0 < Cl.length) {
      ea(Cl[0], n);
      for (var c = 1; c < Cl.length; c++) {
        var d = Cl[c];
        d.blockedOn === n && (d.blockedOn = null);
      }
    }
    for (oo !== null && ea(oo, n), io !== null && ea(io, n), so !== null && ea(so, n), Qs.forEach(o), Zs.forEach(o), c = 0; c < ao.length; c++) d = ao[c], d.blockedOn === n && (d.blockedOn = null);
    for (; 0 < ao.length && (c = ao[0], c.blockedOn === null); ) ug(c), c.blockedOn === null && ao.shift();
  }
  var Hi = M.ReactCurrentBatchConfig, Ml = !0;
  function IC(n, o, c, d) {
    var x = Ze, S = Hi.transition;
    Hi.transition = null;
    try {
      Ze = 1, Cd(n, o, c, d);
    } finally {
      Ze = x, Hi.transition = S;
    }
  }
  function TC(n, o, c, d) {
    var x = Ze, S = Hi.transition;
    Hi.transition = null;
    try {
      Ze = 4, Cd(n, o, c, d);
    } finally {
      Ze = x, Hi.transition = S;
    }
  }
  function Cd(n, o, c, d) {
    if (Ml) {
      var x = Ed(n, o, c, d);
      if (x === null) Bd(n, o, d, Nl, c), cg(n, d);
      else if (jC(x, n, o, c, d)) d.stopPropagation();
      else if (cg(n, d), o & 4 && -1 < PC.indexOf(n)) {
        for (; x !== null; ) {
          var S = pa(x);
          if (S !== null && ig(S), S = Ed(n, o, c, d), S === null && Bd(n, o, d, Nl, c), S === x) break;
          x = S;
        }
        x !== null && d.stopPropagation();
      } else Bd(n, o, d, null, c);
    }
  }
  var Nl = null;
  function Ed(n, o, c, d) {
    if (Nl = null, n = Wo(d), n = qo(n), n !== null) if (o = Xe(n), o === null) n = null;
    else if (c = o.tag, c === 13) {
      if (n = Tt(o), n !== null) return n;
      n = null;
    } else if (c === 3) {
      if (o.stateNode.current.memoizedState.isDehydrated) return o.tag === 3 ? o.stateNode.containerInfo : null;
      n = null;
    } else o !== n && (n = null);
    return Nl = n, null;
  }
  function fg(n) {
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
          case kl:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var lo = null, Md = null, Pl = null;
  function pg() {
    if (Pl) return Pl;
    var n, o = Md, c = o.length, d, x = "value" in lo ? lo.value : lo.textContent, S = x.length;
    for (n = 0; n < c && o[n] === x[n]; n++) ;
    var j = c - n;
    for (d = 1; d <= j && o[c - d] === x[S - d]; d++) ;
    return Pl = x.slice(n, 1 < d ? 1 - d : void 0);
  }
  function jl(n) {
    var o = n.keyCode;
    return "charCode" in n ? (n = n.charCode, n === 0 && o === 13 && (n = 13)) : n = o, n === 10 && (n = 13), 32 <= n || n === 13 ? n : 0;
  }
  function Rl() {
    return !0;
  }
  function hg() {
    return !1;
  }
  function bn(n) {
    function o(c, d, x, S, j) {
      this._reactName = c, this._targetInst = x, this.type = d, this.nativeEvent = S, this.target = j, this.currentTarget = null;
      for (var B in n) n.hasOwnProperty(B) && (c = n[B], this[B] = c ? c(S) : S[B]);
      return this.isDefaultPrevented = (S.defaultPrevented != null ? S.defaultPrevented : S.returnValue === !1) ? Rl : hg, this.isPropagationStopped = hg, this;
    }
    return O(o.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var c = this.nativeEvent;
      c && (c.preventDefault ? c.preventDefault() : typeof c.returnValue != "unknown" && (c.returnValue = !1), this.isDefaultPrevented = Rl);
    }, stopPropagation: function() {
      var c = this.nativeEvent;
      c && (c.stopPropagation ? c.stopPropagation() : typeof c.cancelBubble != "unknown" && (c.cancelBubble = !0), this.isPropagationStopped = Rl);
    }, persist: function() {
    }, isPersistent: Rl }), o;
  }
  var Vi = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(n) {
    return n.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, Nd = bn(Vi), na = O({}, Vi, { view: 0, detail: 0 }), DC = bn(na), Pd, jd, ra, Il = O({}, na, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Id, button: 0, buttons: 0, relatedTarget: function(n) {
    return n.relatedTarget === void 0 ? n.fromElement === n.srcElement ? n.toElement : n.fromElement : n.relatedTarget;
  }, movementX: function(n) {
    return "movementX" in n ? n.movementX : (n !== ra && (ra && n.type === "mousemove" ? (Pd = n.screenX - ra.screenX, jd = n.screenY - ra.screenY) : jd = Pd = 0, ra = n), Pd);
  }, movementY: function(n) {
    return "movementY" in n ? n.movementY : jd;
  } }), mg = bn(Il), zC = O({}, Il, { dataTransfer: 0 }), AC = bn(zC), OC = O({}, na, { relatedTarget: 0 }), Rd = bn(OC), $C = O({}, Vi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), LC = bn($C), FC = O({}, Vi, { clipboardData: function(n) {
    return "clipboardData" in n ? n.clipboardData : window.clipboardData;
  } }), HC = bn(FC), VC = O({}, Vi, { data: 0 }), gg = bn(VC), BC = {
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
  }, UC = {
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
  }, WC = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function YC(n) {
    var o = this.nativeEvent;
    return o.getModifierState ? o.getModifierState(n) : (n = WC[n]) ? !!o[n] : !1;
  }
  function Id() {
    return YC;
  }
  var GC = O({}, na, { key: function(n) {
    if (n.key) {
      var o = BC[n.key] || n.key;
      if (o !== "Unidentified") return o;
    }
    return n.type === "keypress" ? (n = jl(n), n === 13 ? "Enter" : String.fromCharCode(n)) : n.type === "keydown" || n.type === "keyup" ? UC[n.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Id, charCode: function(n) {
    return n.type === "keypress" ? jl(n) : 0;
  }, keyCode: function(n) {
    return n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  }, which: function(n) {
    return n.type === "keypress" ? jl(n) : n.type === "keydown" || n.type === "keyup" ? n.keyCode : 0;
  } }), XC = bn(GC), qC = O({}, Il, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), yg = bn(qC), KC = O({}, na, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Id }), QC = bn(KC), ZC = O({}, Vi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), JC = bn(ZC), eE = O({}, Il, {
    deltaX: function(n) {
      return "deltaX" in n ? n.deltaX : "wheelDeltaX" in n ? -n.wheelDeltaX : 0;
    },
    deltaY: function(n) {
      return "deltaY" in n ? n.deltaY : "wheelDeltaY" in n ? -n.wheelDeltaY : "wheelDelta" in n ? -n.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), tE = bn(eE), nE = [9, 13, 27, 32], Td = u && "CompositionEvent" in window, oa = null;
  u && "documentMode" in document && (oa = document.documentMode);
  var rE = u && "TextEvent" in window && !oa, vg = u && (!Td || oa && 8 < oa && 11 >= oa), xg = " ", wg = !1;
  function bg(n, o) {
    switch (n) {
      case "keyup":
        return nE.indexOf(o.keyCode) !== -1;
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
  function kg(n) {
    return n = n.detail, typeof n == "object" && "data" in n ? n.data : null;
  }
  var Bi = !1;
  function oE(n, o) {
    switch (n) {
      case "compositionend":
        return kg(o);
      case "keypress":
        return o.which !== 32 ? null : (wg = !0, xg);
      case "textInput":
        return n = o.data, n === xg && wg ? null : n;
      default:
        return null;
    }
  }
  function iE(n, o) {
    if (Bi) return n === "compositionend" || !Td && bg(n, o) ? (n = pg(), Pl = Md = lo = null, Bi = !1, n) : null;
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
        return vg && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var sE = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function _g(n) {
    var o = n && n.nodeName && n.nodeName.toLowerCase();
    return o === "input" ? !!sE[n.type] : o === "textarea";
  }
  function Sg(n, o, c, d) {
    Ti(d), o = Ol(o, "onChange"), 0 < o.length && (c = new Nd("onChange", "change", null, c, d), n.push({ event: c, listeners: o }));
  }
  var ia = null, sa = null;
  function aE(n) {
    Vg(n, 0);
  }
  function Tl(n) {
    var o = Xi(n);
    if (le(o)) return n;
  }
  function lE(n, o) {
    if (n === "change") return o;
  }
  var Cg = !1;
  if (u) {
    var Dd;
    if (u) {
      var zd = "oninput" in document;
      if (!zd) {
        var Eg = document.createElement("div");
        Eg.setAttribute("oninput", "return;"), zd = typeof Eg.oninput == "function";
      }
      Dd = zd;
    } else Dd = !1;
    Cg = Dd && (!document.documentMode || 9 < document.documentMode);
  }
  function Mg() {
    ia && (ia.detachEvent("onpropertychange", Ng), sa = ia = null);
  }
  function Ng(n) {
    if (n.propertyName === "value" && Tl(sa)) {
      var o = [];
      Sg(o, sa, n, Wo(n)), ar(aE, o);
    }
  }
  function cE(n, o, c) {
    n === "focusin" ? (Mg(), ia = o, sa = c, ia.attachEvent("onpropertychange", Ng)) : n === "focusout" && Mg();
  }
  function uE(n) {
    if (n === "selectionchange" || n === "keyup" || n === "keydown") return Tl(sa);
  }
  function dE(n, o) {
    if (n === "click") return Tl(o);
  }
  function fE(n, o) {
    if (n === "input" || n === "change") return Tl(o);
  }
  function pE(n, o) {
    return n === o && (n !== 0 || 1 / n === 1 / o) || n !== n && o !== o;
  }
  var Un = typeof Object.is == "function" ? Object.is : pE;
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
  function Pg(n) {
    for (; n && n.firstChild; ) n = n.firstChild;
    return n;
  }
  function jg(n, o) {
    var c = Pg(n);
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
      c = Pg(c);
    }
  }
  function Rg(n, o) {
    return n && o ? n === o ? !0 : n && n.nodeType === 3 ? !1 : o && o.nodeType === 3 ? Rg(n, o.parentNode) : "contains" in n ? n.contains(o) : n.compareDocumentPosition ? !!(n.compareDocumentPosition(o) & 16) : !1 : !1;
  }
  function Ig() {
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
  function hE(n) {
    var o = Ig(), c = n.focusedElem, d = n.selectionRange;
    if (o !== c && c && c.ownerDocument && Rg(c.ownerDocument.documentElement, c)) {
      if (d !== null && Ad(c)) {
        if (o = d.start, n = d.end, n === void 0 && (n = o), "selectionStart" in c) c.selectionStart = o, c.selectionEnd = Math.min(n, c.value.length);
        else if (n = (o = c.ownerDocument || document) && o.defaultView || window, n.getSelection) {
          n = n.getSelection();
          var x = c.textContent.length, S = Math.min(d.start, x);
          d = d.end === void 0 ? S : Math.min(d.end, x), !n.extend && S > d && (x = d, d = S, S = x), x = jg(c, S);
          var j = jg(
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
  var mE = u && "documentMode" in document && 11 >= document.documentMode, Ui = null, Od = null, la = null, $d = !1;
  function Tg(n, o, c) {
    var d = c.window === c ? c.document : c.nodeType === 9 ? c : c.ownerDocument;
    $d || Ui == null || Ui !== fe(d) || (d = Ui, "selectionStart" in d && Ad(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), la && aa(la, d) || (la = d, d = Ol(Od, "onSelect"), 0 < d.length && (o = new Nd("onSelect", "select", null, o, c), n.push({ event: o, listeners: d }), o.target = Ui)));
  }
  function Dl(n, o) {
    var c = {};
    return c[n.toLowerCase()] = o.toLowerCase(), c["Webkit" + n] = "webkit" + o, c["Moz" + n] = "moz" + o, c;
  }
  var Wi = { animationend: Dl("Animation", "AnimationEnd"), animationiteration: Dl("Animation", "AnimationIteration"), animationstart: Dl("Animation", "AnimationStart"), transitionend: Dl("Transition", "TransitionEnd") }, Ld = {}, Dg = {};
  u && (Dg = document.createElement("div").style, "AnimationEvent" in window || (delete Wi.animationend.animation, delete Wi.animationiteration.animation, delete Wi.animationstart.animation), "TransitionEvent" in window || delete Wi.transitionend.transition);
  function zl(n) {
    if (Ld[n]) return Ld[n];
    if (!Wi[n]) return n;
    var o = Wi[n], c;
    for (c in o) if (o.hasOwnProperty(c) && c in Dg) return Ld[n] = o[c];
    return n;
  }
  var zg = zl("animationend"), Ag = zl("animationiteration"), Og = zl("animationstart"), $g = zl("transitionend"), Lg = /* @__PURE__ */ new Map(), Fg = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function co(n, o) {
    Lg.set(n, o), a(o, [n]);
  }
  for (var Fd = 0; Fd < Fg.length; Fd++) {
    var Hd = Fg[Fd], gE = Hd.toLowerCase(), yE = Hd[0].toUpperCase() + Hd.slice(1);
    co(gE, "on" + yE);
  }
  co(zg, "onAnimationEnd"), co(Ag, "onAnimationIteration"), co(Og, "onAnimationStart"), co("dblclick", "onDoubleClick"), co("focusin", "onFocus"), co("focusout", "onBlur"), co($g, "onTransitionEnd"), l("onMouseEnter", ["mouseout", "mouseover"]), l("onMouseLeave", ["mouseout", "mouseover"]), l("onPointerEnter", ["pointerout", "pointerover"]), l("onPointerLeave", ["pointerout", "pointerover"]), a("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), a("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), a("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), a("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), a("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var ca = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), vE = new Set("cancel close invalid load scroll toggle".split(" ").concat(ca));
  function Hg(n, o, c) {
    var d = n.type || "unknown-event";
    n.currentTarget = c, lt(d, o, void 0, n), n.currentTarget = null;
  }
  function Vg(n, o) {
    o = (o & 4) !== 0;
    for (var c = 0; c < n.length; c++) {
      var d = n[c], x = d.event;
      d = d.listeners;
      e: {
        var S = void 0;
        if (o) for (var j = d.length - 1; 0 <= j; j--) {
          var B = d[j], G = B.instance, de = B.currentTarget;
          if (B = B.listener, G !== S && x.isPropagationStopped()) break e;
          Hg(x, B, de), S = G;
        }
        else for (j = 0; j < d.length; j++) {
          if (B = d[j], G = B.instance, de = B.currentTarget, B = B.listener, G !== S && x.isPropagationStopped()) break e;
          Hg(x, B, de), S = G;
        }
      }
    }
    if (xe) throw n = be, xe = !1, be = null, n;
  }
  function it(n, o) {
    var c = o[qd];
    c === void 0 && (c = o[qd] = /* @__PURE__ */ new Set());
    var d = n + "__bubble";
    c.has(d) || (Bg(o, n, 2, !1), c.add(d));
  }
  function Vd(n, o, c) {
    var d = 0;
    o && (d |= 4), Bg(c, n, d, o);
  }
  var Al = "_reactListening" + Math.random().toString(36).slice(2);
  function ua(n) {
    if (!n[Al]) {
      n[Al] = !0, i.forEach(function(c) {
        c !== "selectionchange" && (vE.has(c) || Vd(c, !1, n), Vd(c, !0, n));
      });
      var o = n.nodeType === 9 ? n : n.ownerDocument;
      o === null || o[Al] || (o[Al] = !0, Vd("selectionchange", !1, o));
    }
  }
  function Bg(n, o, c, d) {
    switch (fg(o)) {
      case 1:
        var x = IC;
        break;
      case 4:
        x = TC;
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
        var B = d.stateNode.containerInfo;
        if (B === x || B.nodeType === 8 && B.parentNode === x) break;
        if (j === 4) for (j = d.return; j !== null; ) {
          var G = j.tag;
          if ((G === 3 || G === 4) && (G = j.stateNode.containerInfo, G === x || G.nodeType === 8 && G.parentNode === x)) return;
          j = j.return;
        }
        for (; B !== null; ) {
          if (j = qo(B), j === null) return;
          if (G = j.tag, G === 5 || G === 6) {
            d = S = j;
            continue e;
          }
          B = B.parentNode;
        }
      }
      d = d.return;
    }
    ar(function() {
      var de = S, ge = Wo(c), ve = [];
      e: {
        var me = Lg.get(n);
        if (me !== void 0) {
          var ke = Nd, Ee = n;
          switch (n) {
            case "keypress":
              if (jl(c) === 0) break e;
            case "keydown":
            case "keyup":
              ke = XC;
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
              ke = mg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ke = AC;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ke = QC;
              break;
            case zg:
            case Ag:
            case Og:
              ke = LC;
              break;
            case $g:
              ke = JC;
              break;
            case "scroll":
              ke = DC;
              break;
            case "wheel":
              ke = tE;
              break;
            case "copy":
            case "cut":
            case "paste":
              ke = HC;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ke = yg;
          }
          var Pe = (o & 4) !== 0, vt = !Pe && n === "scroll", re = Pe ? me !== null ? me + "Capture" : null : me;
          Pe = [];
          for (var ee = de, se; ee !== null; ) {
            se = ee;
            var we = se.stateNode;
            if (se.tag === 5 && we !== null && (se = we, re !== null && (we = vn(ee, re), we != null && Pe.push(da(ee, we, se)))), vt) break;
            ee = ee.return;
          }
          0 < Pe.length && (me = new ke(me, Ee, null, c, ge), ve.push({ event: me, listeners: Pe }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (me = n === "mouseover" || n === "pointerover", ke = n === "mouseout" || n === "pointerout", me && c !== Uo && (Ee = c.relatedTarget || c.fromElement) && (qo(Ee) || Ee[Nr])) break e;
          if ((ke || me) && (me = ge.window === ge ? ge : (me = ge.ownerDocument) ? me.defaultView || me.parentWindow : window, ke ? (Ee = c.relatedTarget || c.toElement, ke = de, Ee = Ee ? qo(Ee) : null, Ee !== null && (vt = Xe(Ee), Ee !== vt || Ee.tag !== 5 && Ee.tag !== 6) && (Ee = null)) : (ke = null, Ee = de), ke !== Ee)) {
            if (Pe = mg, we = "onMouseLeave", re = "onMouseEnter", ee = "mouse", (n === "pointerout" || n === "pointerover") && (Pe = yg, we = "onPointerLeave", re = "onPointerEnter", ee = "pointer"), vt = ke == null ? me : Xi(ke), se = Ee == null ? me : Xi(Ee), me = new Pe(we, ee + "leave", ke, c, ge), me.target = vt, me.relatedTarget = se, we = null, qo(ge) === de && (Pe = new Pe(re, ee + "enter", Ee, c, ge), Pe.target = se, Pe.relatedTarget = vt, we = Pe), vt = we, ke && Ee) t: {
              for (Pe = ke, re = Ee, ee = 0, se = Pe; se; se = Yi(se)) ee++;
              for (se = 0, we = re; we; we = Yi(we)) se++;
              for (; 0 < ee - se; ) Pe = Yi(Pe), ee--;
              for (; 0 < se - ee; ) re = Yi(re), se--;
              for (; ee--; ) {
                if (Pe === re || re !== null && Pe === re.alternate) break t;
                Pe = Yi(Pe), re = Yi(re);
              }
              Pe = null;
            }
            else Pe = null;
            ke !== null && Ug(ve, me, ke, Pe, !1), Ee !== null && vt !== null && Ug(ve, vt, Ee, Pe, !0);
          }
        }
        e: {
          if (me = de ? Xi(de) : window, ke = me.nodeName && me.nodeName.toLowerCase(), ke === "select" || ke === "input" && me.type === "file") var je = lE;
          else if (_g(me)) if (Cg) je = fE;
          else {
            je = uE;
            var Oe = cE;
          }
          else (ke = me.nodeName) && ke.toLowerCase() === "input" && (me.type === "checkbox" || me.type === "radio") && (je = dE);
          if (je && (je = je(n, de))) {
            Sg(ve, je, c, ge);
            break e;
          }
          Oe && Oe(n, me, de), n === "focusout" && (Oe = me._wrapperState) && Oe.controlled && me.type === "number" && Qe(me, "number", me.value);
        }
        switch (Oe = de ? Xi(de) : window, n) {
          case "focusin":
            (_g(Oe) || Oe.contentEditable === "true") && (Ui = Oe, Od = de, la = null);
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
            $d = !1, Tg(ve, c, ge);
            break;
          case "selectionchange":
            if (mE) break;
          case "keydown":
          case "keyup":
            Tg(ve, c, ge);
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
        else Bi ? bg(n, c) && (Le = "onCompositionEnd") : n === "keydown" && c.keyCode === 229 && (Le = "onCompositionStart");
        Le && (vg && c.locale !== "ko" && (Bi || Le !== "onCompositionStart" ? Le === "onCompositionEnd" && Bi && ($e = pg()) : (lo = ge, Md = "value" in lo ? lo.value : lo.textContent, Bi = !0)), Oe = Ol(de, Le), 0 < Oe.length && (Le = new gg(Le, n, null, c, ge), ve.push({ event: Le, listeners: Oe }), $e ? Le.data = $e : ($e = kg(c), $e !== null && (Le.data = $e)))), ($e = rE ? oE(n, c) : iE(n, c)) && (de = Ol(de, "onBeforeInput"), 0 < de.length && (ge = new gg("onBeforeInput", "beforeinput", null, c, ge), ve.push({ event: ge, listeners: de }), ge.data = $e));
      }
      Vg(ve, o);
    });
  }
  function da(n, o, c) {
    return { instance: n, listener: o, currentTarget: c };
  }
  function Ol(n, o) {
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
  function Ug(n, o, c, d, x) {
    for (var S = o._reactName, j = []; c !== null && c !== d; ) {
      var B = c, G = B.alternate, de = B.stateNode;
      if (G !== null && G === d) break;
      B.tag === 5 && de !== null && (B = de, x ? (G = vn(c, S), G != null && j.unshift(da(c, G, B))) : x || (G = vn(c, S), G != null && j.push(da(c, G, B)))), c = c.return;
    }
    j.length !== 0 && n.push({ event: o, listeners: j });
  }
  var xE = /\r\n?/g, wE = /\u0000|\uFFFD/g;
  function Wg(n) {
    return (typeof n == "string" ? n : "" + n).replace(xE, `
`).replace(wE, "");
  }
  function $l(n, o, c) {
    if (o = Wg(o), Wg(n) !== o && c) throw Error(r(425));
  }
  function Ll() {
  }
  var Ud = null, Wd = null;
  function Yd(n, o) {
    return n === "textarea" || n === "noscript" || typeof o.children == "string" || typeof o.children == "number" || typeof o.dangerouslySetInnerHTML == "object" && o.dangerouslySetInnerHTML !== null && o.dangerouslySetInnerHTML.__html != null;
  }
  var Gd = typeof setTimeout == "function" ? setTimeout : void 0, bE = typeof clearTimeout == "function" ? clearTimeout : void 0, Yg = typeof Promise == "function" ? Promise : void 0, kE = typeof queueMicrotask == "function" ? queueMicrotask : typeof Yg < "u" ? function(n) {
    return Yg.resolve(null).then(n).catch(_E);
  } : Gd;
  function _E(n) {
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
  function Gg(n) {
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
  var Gi = Math.random().toString(36).slice(2), cr = "__reactFiber$" + Gi, fa = "__reactProps$" + Gi, Nr = "__reactContainer$" + Gi, qd = "__reactEvents$" + Gi, SE = "__reactListeners$" + Gi, CE = "__reactHandles$" + Gi;
  function qo(n) {
    var o = n[cr];
    if (o) return o;
    for (var c = n.parentNode; c; ) {
      if (o = c[Nr] || c[cr]) {
        if (c = o.alternate, o.child !== null || c !== null && c.child !== null) for (n = Gg(n); n !== null; ) {
          if (c = n[cr]) return c;
          n = Gg(n);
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
  function Fl(n) {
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
  function Hl() {
    st(ln), st(Xt);
  }
  function Xg(n, o, c) {
    if (Xt.current !== po) throw Error(r(168));
    nt(Xt, o), nt(ln, c);
  }
  function qg(n, o, c) {
    var d = n.stateNode;
    if (o = o.childContextTypes, typeof d.getChildContext != "function") return c;
    d = d.getChildContext();
    for (var x in d) if (!(x in o)) throw Error(r(108, ae(n) || "Unknown", x));
    return O({}, c, d);
  }
  function Vl(n) {
    return n = (n = n.stateNode) && n.__reactInternalMemoizedMergedChildContext || po, Ko = Xt.current, nt(Xt, n), nt(ln, ln.current), !0;
  }
  function Kg(n, o, c) {
    var d = n.stateNode;
    if (!d) throw Error(r(169));
    c ? (n = qg(n, o, Ko), d.__reactInternalMemoizedMergedChildContext = n, st(ln), st(Xt), nt(Xt, n)) : st(ln), nt(ln, c);
  }
  var Pr = null, Bl = !1, Qd = !1;
  function Qg(n) {
    Pr === null ? Pr = [n] : Pr.push(n);
  }
  function EE(n) {
    Bl = !0, Qg(n);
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
        Pr = null, Bl = !1;
      } catch (x) {
        throw Pr !== null && (Pr = Pr.slice(n + 1)), Gt(an, ho), x;
      } finally {
        Ze = o, Qd = !1;
      }
    }
    return null;
  }
  var Qi = [], Zi = 0, Ul = null, Wl = 0, Rn = [], In = 0, Qo = null, jr = 1, Rr = "";
  function Zo(n, o) {
    Qi[Zi++] = Wl, Qi[Zi++] = Ul, Ul = n, Wl = o;
  }
  function Zg(n, o, c) {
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
    n.return !== null && (Zo(n, 1), Zg(n, 1, 0));
  }
  function Jd(n) {
    for (; n === Ul; ) Ul = Qi[--Zi], Qi[Zi] = null, Wl = Qi[--Zi], Qi[Zi] = null;
    for (; n === Qo; ) Qo = Rn[--In], Rn[In] = null, Rr = Rn[--In], Rn[In] = null, jr = Rn[--In], Rn[In] = null;
  }
  var kn = null, _n = null, ct = !1, Wn = null;
  function Jg(n, o) {
    var c = An(5, null, null, 0);
    c.elementType = "DELETED", c.stateNode = o, c.return = n, o = n.deletions, o === null ? (n.deletions = [c], n.flags |= 16) : o.push(c);
  }
  function e0(n, o) {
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
        if (!e0(n, o)) {
          if (ef(n)) throw Error(r(418));
          o = uo(c.nextSibling);
          var d = kn;
          o && e0(n, o) ? Jg(d, c) : (n.flags = n.flags & -4097 | 2, ct = !1, kn = n);
        }
      } else {
        if (ef(n)) throw Error(r(418));
        n.flags = n.flags & -4097 | 2, ct = !1, kn = n;
      }
    }
  }
  function t0(n) {
    for (n = n.return; n !== null && n.tag !== 5 && n.tag !== 3 && n.tag !== 13; ) n = n.return;
    kn = n;
  }
  function Yl(n) {
    if (n !== kn) return !1;
    if (!ct) return t0(n), ct = !0, !1;
    var o;
    if ((o = n.tag !== 3) && !(o = n.tag !== 5) && (o = n.type, o = o !== "head" && o !== "body" && !Yd(n.type, n.memoizedProps)), o && (o = _n)) {
      if (ef(n)) throw n0(), Error(r(418));
      for (; o; ) Jg(n, o), o = uo(o.nextSibling);
    }
    if (t0(n), n.tag === 13) {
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
  function n0() {
    for (var n = _n; n; ) n = uo(n.nextSibling);
  }
  function Ji() {
    _n = kn = null, ct = !1;
  }
  function nf(n) {
    Wn === null ? Wn = [n] : Wn.push(n);
  }
  var ME = M.ReactCurrentBatchConfig;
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
          var B = x.refs;
          j === null ? delete B[S] : B[S] = j;
        }, o._stringRef = S, o);
      }
      if (typeof n != "string") throw Error(r(284));
      if (!c._owner) throw Error(r(290, n));
    }
    return n;
  }
  function Gl(n, o) {
    throw n = Object.prototype.toString.call(o), Error(r(31, n === "[object Object]" ? "object with keys {" + Object.keys(o).join(", ") + "}" : n));
  }
  function r0(n) {
    var o = n._init;
    return o(n._payload);
  }
  function o0(n) {
    function o(re, ee) {
      if (n) {
        var se = re.deletions;
        se === null ? (re.deletions = [ee], re.flags |= 16) : se.push(ee);
      }
    }
    function c(re, ee) {
      if (!n) return null;
      for (; ee !== null; ) o(re, ee), ee = ee.sibling;
      return null;
    }
    function d(re, ee) {
      for (re = /* @__PURE__ */ new Map(); ee !== null; ) ee.key !== null ? re.set(ee.key, ee) : re.set(ee.index, ee), ee = ee.sibling;
      return re;
    }
    function x(re, ee) {
      return re = ko(re, ee), re.index = 0, re.sibling = null, re;
    }
    function S(re, ee, se) {
      return re.index = se, n ? (se = re.alternate, se !== null ? (se = se.index, se < ee ? (re.flags |= 2, ee) : se) : (re.flags |= 2, ee)) : (re.flags |= 1048576, ee);
    }
    function j(re) {
      return n && re.alternate === null && (re.flags |= 2), re;
    }
    function B(re, ee, se, we) {
      return ee === null || ee.tag !== 6 ? (ee = Xf(se, re.mode, we), ee.return = re, ee) : (ee = x(ee, se), ee.return = re, ee);
    }
    function G(re, ee, se, we) {
      var je = se.type;
      return je === z ? ge(re, ee, se.props.children, we, se.key) : ee !== null && (ee.elementType === je || typeof je == "object" && je !== null && je.$$typeof === H && r0(je) === ee.type) ? (we = x(ee, se.props), we.ref = ha(re, ee, se), we.return = re, we) : (we = yc(se.type, se.key, se.props, null, re.mode, we), we.ref = ha(re, ee, se), we.return = re, we);
    }
    function de(re, ee, se, we) {
      return ee === null || ee.tag !== 4 || ee.stateNode.containerInfo !== se.containerInfo || ee.stateNode.implementation !== se.implementation ? (ee = qf(se, re.mode, we), ee.return = re, ee) : (ee = x(ee, se.children || []), ee.return = re, ee);
    }
    function ge(re, ee, se, we, je) {
      return ee === null || ee.tag !== 7 ? (ee = si(se, re.mode, we, je), ee.return = re, ee) : (ee = x(ee, se), ee.return = re, ee);
    }
    function ve(re, ee, se) {
      if (typeof ee == "string" && ee !== "" || typeof ee == "number") return ee = Xf("" + ee, re.mode, se), ee.return = re, ee;
      if (typeof ee == "object" && ee !== null) {
        switch (ee.$$typeof) {
          case D:
            return se = yc(ee.type, ee.key, ee.props, null, re.mode, se), se.ref = ha(re, null, ee), se.return = re, se;
          case P:
            return ee = qf(ee, re.mode, se), ee.return = re, ee;
          case H:
            var we = ee._init;
            return ve(re, we(ee._payload), se);
        }
        if (ot(ee) || L(ee)) return ee = si(ee, re.mode, se, null), ee.return = re, ee;
        Gl(re, ee);
      }
      return null;
    }
    function me(re, ee, se, we) {
      var je = ee !== null ? ee.key : null;
      if (typeof se == "string" && se !== "" || typeof se == "number") return je !== null ? null : B(re, ee, "" + se, we);
      if (typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case D:
            return se.key === je ? G(re, ee, se, we) : null;
          case P:
            return se.key === je ? de(re, ee, se, we) : null;
          case H:
            return je = se._init, me(
              re,
              ee,
              je(se._payload),
              we
            );
        }
        if (ot(se) || L(se)) return je !== null ? null : ge(re, ee, se, we, null);
        Gl(re, se);
      }
      return null;
    }
    function ke(re, ee, se, we, je) {
      if (typeof we == "string" && we !== "" || typeof we == "number") return re = re.get(se) || null, B(ee, re, "" + we, je);
      if (typeof we == "object" && we !== null) {
        switch (we.$$typeof) {
          case D:
            return re = re.get(we.key === null ? se : we.key) || null, G(ee, re, we, je);
          case P:
            return re = re.get(we.key === null ? se : we.key) || null, de(ee, re, we, je);
          case H:
            var Oe = we._init;
            return ke(re, ee, se, Oe(we._payload), je);
        }
        if (ot(we) || L(we)) return re = re.get(se) || null, ge(ee, re, we, je, null);
        Gl(ee, we);
      }
      return null;
    }
    function Ee(re, ee, se, we) {
      for (var je = null, Oe = null, $e = ee, Le = ee = 0, At = null; $e !== null && Le < se.length; Le++) {
        $e.index > Le ? (At = $e, $e = null) : At = $e.sibling;
        var Ke = me(re, $e, se[Le], we);
        if (Ke === null) {
          $e === null && ($e = At);
          break;
        }
        n && $e && Ke.alternate === null && o(re, $e), ee = S(Ke, ee, Le), Oe === null ? je = Ke : Oe.sibling = Ke, Oe = Ke, $e = At;
      }
      if (Le === se.length) return c(re, $e), ct && Zo(re, Le), je;
      if ($e === null) {
        for (; Le < se.length; Le++) $e = ve(re, se[Le], we), $e !== null && (ee = S($e, ee, Le), Oe === null ? je = $e : Oe.sibling = $e, Oe = $e);
        return ct && Zo(re, Le), je;
      }
      for ($e = d(re, $e); Le < se.length; Le++) At = ke($e, re, Le, se[Le], we), At !== null && (n && At.alternate !== null && $e.delete(At.key === null ? Le : At.key), ee = S(At, ee, Le), Oe === null ? je = At : Oe.sibling = At, Oe = At);
      return n && $e.forEach(function(_o) {
        return o(re, _o);
      }), ct && Zo(re, Le), je;
    }
    function Pe(re, ee, se, we) {
      var je = L(se);
      if (typeof je != "function") throw Error(r(150));
      if (se = je.call(se), se == null) throw Error(r(151));
      for (var Oe = je = null, $e = ee, Le = ee = 0, At = null, Ke = se.next(); $e !== null && !Ke.done; Le++, Ke = se.next()) {
        $e.index > Le ? (At = $e, $e = null) : At = $e.sibling;
        var _o = me(re, $e, Ke.value, we);
        if (_o === null) {
          $e === null && ($e = At);
          break;
        }
        n && $e && _o.alternate === null && o(re, $e), ee = S(_o, ee, Le), Oe === null ? je = _o : Oe.sibling = _o, Oe = _o, $e = At;
      }
      if (Ke.done) return c(
        re,
        $e
      ), ct && Zo(re, Le), je;
      if ($e === null) {
        for (; !Ke.done; Le++, Ke = se.next()) Ke = ve(re, Ke.value, we), Ke !== null && (ee = S(Ke, ee, Le), Oe === null ? je = Ke : Oe.sibling = Ke, Oe = Ke);
        return ct && Zo(re, Le), je;
      }
      for ($e = d(re, $e); !Ke.done; Le++, Ke = se.next()) Ke = ke($e, re, Le, Ke.value, we), Ke !== null && (n && Ke.alternate !== null && $e.delete(Ke.key === null ? Le : Ke.key), ee = S(Ke, ee, Le), Oe === null ? je = Ke : Oe.sibling = Ke, Oe = Ke);
      return n && $e.forEach(function(sM) {
        return o(re, sM);
      }), ct && Zo(re, Le), je;
    }
    function vt(re, ee, se, we) {
      if (typeof se == "object" && se !== null && se.type === z && se.key === null && (se = se.props.children), typeof se == "object" && se !== null) {
        switch (se.$$typeof) {
          case D:
            e: {
              for (var je = se.key, Oe = ee; Oe !== null; ) {
                if (Oe.key === je) {
                  if (je = se.type, je === z) {
                    if (Oe.tag === 7) {
                      c(re, Oe.sibling), ee = x(Oe, se.props.children), ee.return = re, re = ee;
                      break e;
                    }
                  } else if (Oe.elementType === je || typeof je == "object" && je !== null && je.$$typeof === H && r0(je) === Oe.type) {
                    c(re, Oe.sibling), ee = x(Oe, se.props), ee.ref = ha(re, Oe, se), ee.return = re, re = ee;
                    break e;
                  }
                  c(re, Oe);
                  break;
                } else o(re, Oe);
                Oe = Oe.sibling;
              }
              se.type === z ? (ee = si(se.props.children, re.mode, we, se.key), ee.return = re, re = ee) : (we = yc(se.type, se.key, se.props, null, re.mode, we), we.ref = ha(re, ee, se), we.return = re, re = we);
            }
            return j(re);
          case P:
            e: {
              for (Oe = se.key; ee !== null; ) {
                if (ee.key === Oe) if (ee.tag === 4 && ee.stateNode.containerInfo === se.containerInfo && ee.stateNode.implementation === se.implementation) {
                  c(re, ee.sibling), ee = x(ee, se.children || []), ee.return = re, re = ee;
                  break e;
                } else {
                  c(re, ee);
                  break;
                }
                else o(re, ee);
                ee = ee.sibling;
              }
              ee = qf(se, re.mode, we), ee.return = re, re = ee;
            }
            return j(re);
          case H:
            return Oe = se._init, vt(re, ee, Oe(se._payload), we);
        }
        if (ot(se)) return Ee(re, ee, se, we);
        if (L(se)) return Pe(re, ee, se, we);
        Gl(re, se);
      }
      return typeof se == "string" && se !== "" || typeof se == "number" ? (se = "" + se, ee !== null && ee.tag === 6 ? (c(re, ee.sibling), ee = x(ee, se), ee.return = re, re = ee) : (c(re, ee), ee = Xf(se, re.mode, we), ee.return = re, re = ee), j(re)) : c(re, ee);
    }
    return vt;
  }
  var es = o0(!0), i0 = o0(!1), Xl = fo(null), ql = null, ts = null, rf = null;
  function of() {
    rf = ts = ql = null;
  }
  function sf(n) {
    var o = Xl.current;
    st(Xl), n._currentValue = o;
  }
  function af(n, o, c) {
    for (; n !== null; ) {
      var d = n.alternate;
      if ((n.childLanes & o) !== o ? (n.childLanes |= o, d !== null && (d.childLanes |= o)) : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o), n === c) break;
      n = n.return;
    }
  }
  function ns(n, o) {
    ql = n, rf = ts = null, n = n.dependencies, n !== null && n.firstContext !== null && ((n.lanes & o) !== 0 && (un = !0), n.firstContext = null);
  }
  function Tn(n) {
    var o = n._currentValue;
    if (rf !== n) if (n = { context: n, memoizedValue: o, next: null }, ts === null) {
      if (ql === null) throw Error(r(308));
      ts = n, ql.dependencies = { lanes: 0, firstContext: n };
    } else ts = ts.next = n;
    return o;
  }
  var Jo = null;
  function lf(n) {
    Jo === null ? Jo = [n] : Jo.push(n);
  }
  function s0(n, o, c, d) {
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
  function a0(n, o) {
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
  function Kl(n, o, c) {
    if (o = o.updateQueue, o !== null && (o = o.shared, (c & 4194240) !== 0)) {
      var d = o.lanes;
      d &= n.pendingLanes, c |= d, o.lanes = c, Fi(n, c);
    }
  }
  function l0(n, o) {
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
  function Ql(n, o, c, d) {
    var x = n.updateQueue;
    mo = !1;
    var S = x.firstBaseUpdate, j = x.lastBaseUpdate, B = x.shared.pending;
    if (B !== null) {
      x.shared.pending = null;
      var G = B, de = G.next;
      G.next = null, j === null ? S = de : j.next = de, j = G;
      var ge = n.alternate;
      ge !== null && (ge = ge.updateQueue, B = ge.lastBaseUpdate, B !== j && (B === null ? ge.firstBaseUpdate = de : B.next = de, ge.lastBaseUpdate = G));
    }
    if (S !== null) {
      var ve = x.baseState;
      j = 0, ge = de = G = null, B = S;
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
            var Ee = n, Pe = B;
            switch (me = o, ke = c, Pe.tag) {
              case 1:
                if (Ee = Pe.payload, typeof Ee == "function") {
                  ve = Ee.call(ke, ve, me);
                  break e;
                }
                ve = Ee;
                break e;
              case 3:
                Ee.flags = Ee.flags & -65537 | 128;
              case 0:
                if (Ee = Pe.payload, me = typeof Ee == "function" ? Ee.call(ke, ve, me) : Ee, me == null) break e;
                ve = O({}, ve, me);
                break e;
              case 2:
                mo = !0;
            }
          }
          B.callback !== null && B.lane !== 0 && (n.flags |= 64, me = x.effects, me === null ? x.effects = [B] : me.push(B));
        } else ke = { eventTime: ke, lane: me, tag: B.tag, payload: B.payload, callback: B.callback, next: null }, ge === null ? (de = ge = ke, G = ve) : ge = ge.next = ke, j |= me;
        if (B = B.next, B === null) {
          if (B = x.shared.pending, B === null) break;
          me = B, B = me.next, me.next = null, x.lastBaseUpdate = me, x.shared.pending = null;
        }
      } while (!0);
      if (ge === null && (G = ve), x.baseState = G, x.firstBaseUpdate = de, x.lastBaseUpdate = ge, o = x.shared.interleaved, o !== null) {
        x = o;
        do
          j |= x.lane, x = x.next;
        while (x !== o);
      } else S === null && (x.shared.lanes = 0);
      ni |= j, n.lanes = j, n.memoizedState = ve;
    }
  }
  function c0(n, o, c) {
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
  function u0(n) {
    ei(ya.current);
    var o = ei(ur.current), c = Zt(o, n.type);
    o !== c && (nt(ga, n), nt(ur, c));
  }
  function df(n) {
    ga.current === n && (st(ur), st(ga));
  }
  var dt = fo(0);
  function Zl(n) {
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
  var Jl = M.ReactCurrentDispatcher, hf = M.ReactCurrentBatchConfig, ti = 0, ft = null, Et = null, Dt = null, ec = !1, va = !1, xa = 0, NE = 0;
  function qt() {
    throw Error(r(321));
  }
  function mf(n, o) {
    if (o === null) return !1;
    for (var c = 0; c < o.length && c < n.length; c++) if (!Un(n[c], o[c])) return !1;
    return !0;
  }
  function gf(n, o, c, d, x, S) {
    if (ti = S, ft = o, o.memoizedState = null, o.updateQueue = null, o.lanes = 0, Jl.current = n === null || n.memoizedState === null ? IE : TE, n = c(d, x), va) {
      S = 0;
      do {
        if (va = !1, xa = 0, 25 <= S) throw Error(r(301));
        S += 1, Dt = Et = null, o.updateQueue = null, Jl.current = DE, n = c(d, x);
      } while (va);
    }
    if (Jl.current = rc, o = Et !== null && Et.next !== null, ti = 0, Dt = Et = ft = null, ec = !1, o) throw Error(r(300));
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
    if (Et === null) {
      var n = ft.alternate;
      n = n !== null ? n.memoizedState : null;
    } else n = Et.next;
    var o = Dt === null ? ft.memoizedState : Dt.next;
    if (o !== null) Dt = o, Et = n;
    else {
      if (n === null) throw Error(r(310));
      Et = n, n = { memoizedState: Et.memoizedState, baseState: Et.baseState, baseQueue: Et.baseQueue, queue: Et.queue, next: null }, Dt === null ? ft.memoizedState = Dt = n : Dt = Dt.next = n;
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
    var d = Et, x = d.baseQueue, S = c.pending;
    if (S !== null) {
      if (x !== null) {
        var j = x.next;
        x.next = S.next, S.next = j;
      }
      d.baseQueue = x = S, c.pending = null;
    }
    if (x !== null) {
      S = x.next, d = d.baseState;
      var B = j = null, G = null, de = S;
      do {
        var ge = de.lane;
        if ((ti & ge) === ge) G !== null && (G = G.next = { lane: 0, action: de.action, hasEagerState: de.hasEagerState, eagerState: de.eagerState, next: null }), d = de.hasEagerState ? de.eagerState : n(d, de.action);
        else {
          var ve = {
            lane: ge,
            action: de.action,
            hasEagerState: de.hasEagerState,
            eagerState: de.eagerState,
            next: null
          };
          G === null ? (B = G = ve, j = d) : G = G.next = ve, ft.lanes |= ge, ni |= ge;
        }
        de = de.next;
      } while (de !== null && de !== S);
      G === null ? j = d : G.next = B, Un(d, o.memoizedState) || (un = !0), o.memoizedState = d, o.baseState = j, o.baseQueue = G, c.lastRenderedState = d;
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
  function d0() {
  }
  function f0(n, o) {
    var c = ft, d = Dn(), x = o(), S = !Un(d.memoizedState, x);
    if (S && (d.memoizedState = x, un = !0), d = d.queue, wf(m0.bind(null, c, d, n), [n]), d.getSnapshot !== o || S || Dt !== null && Dt.memoizedState.tag & 1) {
      if (c.flags |= 2048, ba(9, h0.bind(null, c, d, x, o), void 0, null), zt === null) throw Error(r(349));
      (ti & 30) !== 0 || p0(c, o, x);
    }
    return x;
  }
  function p0(n, o, c) {
    n.flags |= 16384, n = { getSnapshot: o, value: c }, o = ft.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ft.updateQueue = o, o.stores = [n]) : (c = o.stores, c === null ? o.stores = [n] : c.push(n));
  }
  function h0(n, o, c, d) {
    o.value = c, o.getSnapshot = d, g0(o) && y0(n);
  }
  function m0(n, o, c) {
    return c(function() {
      g0(o) && y0(n);
    });
  }
  function g0(n) {
    var o = n.getSnapshot;
    n = n.value;
    try {
      var c = o();
      return !Un(n, c);
    } catch {
      return !0;
    }
  }
  function y0(n) {
    var o = Ir(n, 1);
    o !== null && qn(o, n, 1, -1);
  }
  function v0(n) {
    var o = dr();
    return typeof n == "function" && (n = n()), o.memoizedState = o.baseState = n, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: wa, lastRenderedState: n }, o.queue = n, n = n.dispatch = RE.bind(null, ft, n), [o.memoizedState, n];
  }
  function ba(n, o, c, d) {
    return n = { tag: n, create: o, destroy: c, deps: d, next: null }, o = ft.updateQueue, o === null ? (o = { lastEffect: null, stores: null }, ft.updateQueue = o, o.lastEffect = n.next = n) : (c = o.lastEffect, c === null ? o.lastEffect = n.next = n : (d = c.next, c.next = n, n.next = d, o.lastEffect = n)), n;
  }
  function x0() {
    return Dn().memoizedState;
  }
  function tc(n, o, c, d) {
    var x = dr();
    ft.flags |= n, x.memoizedState = ba(1 | o, c, void 0, d === void 0 ? null : d);
  }
  function nc(n, o, c, d) {
    var x = Dn();
    d = d === void 0 ? null : d;
    var S = void 0;
    if (Et !== null) {
      var j = Et.memoizedState;
      if (S = j.destroy, d !== null && mf(d, j.deps)) {
        x.memoizedState = ba(o, c, S, d);
        return;
      }
    }
    ft.flags |= n, x.memoizedState = ba(1 | o, c, S, d);
  }
  function w0(n, o) {
    return tc(8390656, 8, n, o);
  }
  function wf(n, o) {
    return nc(2048, 8, n, o);
  }
  function b0(n, o) {
    return nc(4, 2, n, o);
  }
  function k0(n, o) {
    return nc(4, 4, n, o);
  }
  function _0(n, o) {
    if (typeof o == "function") return n = n(), o(n), function() {
      o(null);
    };
    if (o != null) return n = n(), o.current = n, function() {
      o.current = null;
    };
  }
  function S0(n, o, c) {
    return c = c != null ? c.concat([n]) : null, nc(4, 4, _0.bind(null, o, n), c);
  }
  function bf() {
  }
  function C0(n, o) {
    var c = Dn();
    o = o === void 0 ? null : o;
    var d = c.memoizedState;
    return d !== null && o !== null && mf(o, d[1]) ? d[0] : (c.memoizedState = [n, o], n);
  }
  function E0(n, o) {
    var c = Dn();
    o = o === void 0 ? null : o;
    var d = c.memoizedState;
    return d !== null && o !== null && mf(o, d[1]) ? d[0] : (n = n(), c.memoizedState = [n, o], n);
  }
  function M0(n, o, c) {
    return (ti & 21) === 0 ? (n.baseState && (n.baseState = !1, un = !0), n.memoizedState = c) : (Un(c, o) || (c = Sl(), ft.lanes |= c, ni |= c, n.baseState = !0), o);
  }
  function PE(n, o) {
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
  function N0() {
    return Dn().memoizedState;
  }
  function jE(n, o, c) {
    var d = wo(n);
    if (c = { lane: d, action: c, hasEagerState: !1, eagerState: null, next: null }, P0(n)) j0(o, c);
    else if (c = s0(n, o, c, d), c !== null) {
      var x = rn();
      qn(c, n, d, x), R0(c, o, d);
    }
  }
  function RE(n, o, c) {
    var d = wo(n), x = { lane: d, action: c, hasEagerState: !1, eagerState: null, next: null };
    if (P0(n)) j0(o, x);
    else {
      var S = n.alternate;
      if (n.lanes === 0 && (S === null || S.lanes === 0) && (S = o.lastRenderedReducer, S !== null)) try {
        var j = o.lastRenderedState, B = S(j, c);
        if (x.hasEagerState = !0, x.eagerState = B, Un(B, j)) {
          var G = o.interleaved;
          G === null ? (x.next = x, lf(o)) : (x.next = G.next, G.next = x), o.interleaved = x;
          return;
        }
      } catch {
      } finally {
      }
      c = s0(n, o, x, d), c !== null && (x = rn(), qn(c, n, d, x), R0(c, o, d));
    }
  }
  function P0(n) {
    var o = n.alternate;
    return n === ft || o !== null && o === ft;
  }
  function j0(n, o) {
    va = ec = !0;
    var c = n.pending;
    c === null ? o.next = o : (o.next = c.next, c.next = o), n.pending = o;
  }
  function R0(n, o, c) {
    if ((c & 4194240) !== 0) {
      var d = o.lanes;
      d &= n.pendingLanes, c |= d, o.lanes = c, Fi(n, c);
    }
  }
  var rc = { readContext: Tn, useCallback: qt, useContext: qt, useEffect: qt, useImperativeHandle: qt, useInsertionEffect: qt, useLayoutEffect: qt, useMemo: qt, useReducer: qt, useRef: qt, useState: qt, useDebugValue: qt, useDeferredValue: qt, useTransition: qt, useMutableSource: qt, useSyncExternalStore: qt, useId: qt, unstable_isNewReconciler: !1 }, IE = { readContext: Tn, useCallback: function(n, o) {
    return dr().memoizedState = [n, o === void 0 ? null : o], n;
  }, useContext: Tn, useEffect: w0, useImperativeHandle: function(n, o, c) {
    return c = c != null ? c.concat([n]) : null, tc(
      4194308,
      4,
      _0.bind(null, o, n),
      c
    );
  }, useLayoutEffect: function(n, o) {
    return tc(4194308, 4, n, o);
  }, useInsertionEffect: function(n, o) {
    return tc(4, 2, n, o);
  }, useMemo: function(n, o) {
    var c = dr();
    return o = o === void 0 ? null : o, n = n(), c.memoizedState = [n, o], n;
  }, useReducer: function(n, o, c) {
    var d = dr();
    return o = c !== void 0 ? c(o) : o, d.memoizedState = d.baseState = o, n = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: n, lastRenderedState: o }, d.queue = n, n = n.dispatch = jE.bind(null, ft, n), [d.memoizedState, n];
  }, useRef: function(n) {
    var o = dr();
    return n = { current: n }, o.memoizedState = n;
  }, useState: v0, useDebugValue: bf, useDeferredValue: function(n) {
    return dr().memoizedState = n;
  }, useTransition: function() {
    var n = v0(!1), o = n[0];
    return n = PE.bind(null, n[1]), dr().memoizedState = n, [o, n];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(n, o, c) {
    var d = ft, x = dr();
    if (ct) {
      if (c === void 0) throw Error(r(407));
      c = c();
    } else {
      if (c = o(), zt === null) throw Error(r(349));
      (ti & 30) !== 0 || p0(d, o, c);
    }
    x.memoizedState = c;
    var S = { value: c, getSnapshot: o };
    return x.queue = S, w0(m0.bind(
      null,
      d,
      S,
      n
    ), [n]), d.flags |= 2048, ba(9, h0.bind(null, d, S, c, o), void 0, null), c;
  }, useId: function() {
    var n = dr(), o = zt.identifierPrefix;
    if (ct) {
      var c = Rr, d = jr;
      c = (d & ~(1 << 32 - wn(d) - 1)).toString(32) + c, o = ":" + o + "R" + c, c = xa++, 0 < c && (o += "H" + c.toString(32)), o += ":";
    } else c = NE++, o = ":" + o + "r" + c.toString(32) + ":";
    return n.memoizedState = o;
  }, unstable_isNewReconciler: !1 }, TE = {
    readContext: Tn,
    useCallback: C0,
    useContext: Tn,
    useEffect: wf,
    useImperativeHandle: S0,
    useInsertionEffect: b0,
    useLayoutEffect: k0,
    useMemo: E0,
    useReducer: vf,
    useRef: x0,
    useState: function() {
      return vf(wa);
    },
    useDebugValue: bf,
    useDeferredValue: function(n) {
      var o = Dn();
      return M0(o, Et.memoizedState, n);
    },
    useTransition: function() {
      var n = vf(wa)[0], o = Dn().memoizedState;
      return [n, o];
    },
    useMutableSource: d0,
    useSyncExternalStore: f0,
    useId: N0,
    unstable_isNewReconciler: !1
  }, DE = { readContext: Tn, useCallback: C0, useContext: Tn, useEffect: wf, useImperativeHandle: S0, useInsertionEffect: b0, useLayoutEffect: k0, useMemo: E0, useReducer: xf, useRef: x0, useState: function() {
    return xf(wa);
  }, useDebugValue: bf, useDeferredValue: function(n) {
    var o = Dn();
    return Et === null ? o.memoizedState = n : M0(o, Et.memoizedState, n);
  }, useTransition: function() {
    var n = xf(wa)[0], o = Dn().memoizedState;
    return [n, o];
  }, useMutableSource: d0, useSyncExternalStore: f0, useId: N0, unstable_isNewReconciler: !1 };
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
  var oc = { isMounted: function(n) {
    return (n = n._reactInternals) ? Xe(n) === n : !1;
  }, enqueueSetState: function(n, o, c) {
    n = n._reactInternals;
    var d = rn(), x = wo(n), S = Tr(d, x);
    S.payload = o, c != null && (S.callback = c), o = go(n, S, x), o !== null && (qn(o, n, x, d), Kl(o, n, x));
  }, enqueueReplaceState: function(n, o, c) {
    n = n._reactInternals;
    var d = rn(), x = wo(n), S = Tr(d, x);
    S.tag = 1, S.payload = o, c != null && (S.callback = c), o = go(n, S, x), o !== null && (qn(o, n, x, d), Kl(o, n, x));
  }, enqueueForceUpdate: function(n, o) {
    n = n._reactInternals;
    var c = rn(), d = wo(n), x = Tr(c, d);
    x.tag = 2, o != null && (x.callback = o), o = go(n, x, d), o !== null && (qn(o, n, d, c), Kl(o, n, d));
  } };
  function I0(n, o, c, d, x, S, j) {
    return n = n.stateNode, typeof n.shouldComponentUpdate == "function" ? n.shouldComponentUpdate(d, S, j) : o.prototype && o.prototype.isPureReactComponent ? !aa(c, d) || !aa(x, S) : !0;
  }
  function T0(n, o, c) {
    var d = !1, x = po, S = o.contextType;
    return typeof S == "object" && S !== null ? S = Tn(S) : (x = cn(o) ? Ko : Xt.current, d = o.contextTypes, S = (d = d != null) ? Ki(n, x) : po), o = new o(c, S), n.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = oc, n.stateNode = o, o._reactInternals = n, d && (n = n.stateNode, n.__reactInternalMemoizedUnmaskedChildContext = x, n.__reactInternalMemoizedMaskedChildContext = S), o;
  }
  function D0(n, o, c, d) {
    n = o.state, typeof o.componentWillReceiveProps == "function" && o.componentWillReceiveProps(c, d), typeof o.UNSAFE_componentWillReceiveProps == "function" && o.UNSAFE_componentWillReceiveProps(c, d), o.state !== n && oc.enqueueReplaceState(o, o.state, null);
  }
  function _f(n, o, c, d) {
    var x = n.stateNode;
    x.props = c, x.state = n.memoizedState, x.refs = {}, cf(n);
    var S = o.contextType;
    typeof S == "object" && S !== null ? x.context = Tn(S) : (S = cn(o) ? Ko : Xt.current, x.context = Ki(n, S)), x.state = n.memoizedState, S = o.getDerivedStateFromProps, typeof S == "function" && (kf(n, o, S, c), x.state = n.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof x.getSnapshotBeforeUpdate == "function" || typeof x.UNSAFE_componentWillMount != "function" && typeof x.componentWillMount != "function" || (o = x.state, typeof x.componentWillMount == "function" && x.componentWillMount(), typeof x.UNSAFE_componentWillMount == "function" && x.UNSAFE_componentWillMount(), o !== x.state && oc.enqueueReplaceState(x, x.state, null), Ql(n, c, x, d), x.state = n.memoizedState), typeof x.componentDidMount == "function" && (n.flags |= 4194308);
  }
  function os(n, o) {
    try {
      var c = "", d = o;
      do
        c += X(d), d = d.return;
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
  var zE = typeof WeakMap == "function" ? WeakMap : Map;
  function z0(n, o, c) {
    c = Tr(-1, c), c.tag = 3, c.payload = { element: null };
    var d = o.value;
    return c.callback = function() {
      dc || (dc = !0, Ff = d), Cf(n, o);
    }, c;
  }
  function A0(n, o, c) {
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
  function O0(n, o, c) {
    var d = n.pingCache;
    if (d === null) {
      d = n.pingCache = new zE();
      var x = /* @__PURE__ */ new Set();
      d.set(o, x);
    } else x = d.get(o), x === void 0 && (x = /* @__PURE__ */ new Set(), d.set(o, x));
    x.has(c) || (x.add(c), n = qE.bind(null, n, o, c), o.then(n, n));
  }
  function $0(n) {
    do {
      var o;
      if ((o = n.tag === 13) && (o = n.memoizedState, o = o !== null ? o.dehydrated !== null : !0), o) return n;
      n = n.return;
    } while (n !== null);
    return null;
  }
  function L0(n, o, c, d, x) {
    return (n.mode & 1) === 0 ? (n === o ? n.flags |= 65536 : (n.flags |= 128, c.flags |= 131072, c.flags &= -52805, c.tag === 1 && (c.alternate === null ? c.tag = 17 : (o = Tr(-1, 1), o.tag = 2, go(c, o, 1))), c.lanes |= 1), n) : (n.flags |= 65536, n.lanes = x, n);
  }
  var AE = M.ReactCurrentOwner, un = !1;
  function nn(n, o, c, d) {
    o.child = n === null ? i0(o, null, c, d) : es(o, n.child, c, d);
  }
  function F0(n, o, c, d, x) {
    c = c.render;
    var S = o.ref;
    return ns(o, x), d = gf(n, o, c, d, S, x), c = yf(), n !== null && !un ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, Dr(n, o, x)) : (ct && c && Zd(o), o.flags |= 1, nn(n, o, d, x), o.child);
  }
  function H0(n, o, c, d, x) {
    if (n === null) {
      var S = c.type;
      return typeof S == "function" && !Gf(S) && S.defaultProps === void 0 && c.compare === null && c.defaultProps === void 0 ? (o.tag = 15, o.type = S, V0(n, o, S, d, x)) : (n = yc(c.type, null, d, o, o.mode, x), n.ref = o.ref, n.return = o, o.child = n);
    }
    if (S = n.child, (n.lanes & x) === 0) {
      var j = S.memoizedProps;
      if (c = c.compare, c = c !== null ? c : aa, c(j, d) && n.ref === o.ref) return Dr(n, o, x);
    }
    return o.flags |= 1, n = ko(S, d), n.ref = o.ref, n.return = o, o.child = n;
  }
  function V0(n, o, c, d, x) {
    if (n !== null) {
      var S = n.memoizedProps;
      if (aa(S, d) && n.ref === o.ref) if (un = !1, o.pendingProps = d = S, (n.lanes & x) !== 0) (n.flags & 131072) !== 0 && (un = !0);
      else return o.lanes = n.lanes, Dr(n, o, x);
    }
    return Ef(n, o, c, d, x);
  }
  function B0(n, o, c) {
    var d = o.pendingProps, x = d.children, S = n !== null ? n.memoizedState : null;
    if (d.mode === "hidden") if ((o.mode & 1) === 0) o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, nt(ss, Sn), Sn |= c;
    else {
      if ((c & 1073741824) === 0) return n = S !== null ? S.baseLanes | c : c, o.lanes = o.childLanes = 1073741824, o.memoizedState = { baseLanes: n, cachePool: null, transitions: null }, o.updateQueue = null, nt(ss, Sn), Sn |= n, null;
      o.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, d = S !== null ? S.baseLanes : c, nt(ss, Sn), Sn |= d;
    }
    else S !== null ? (d = S.baseLanes | c, o.memoizedState = null) : d = c, nt(ss, Sn), Sn |= d;
    return nn(n, o, x, c), o.child;
  }
  function U0(n, o) {
    var c = o.ref;
    (n === null && c !== null || n !== null && n.ref !== c) && (o.flags |= 512, o.flags |= 2097152);
  }
  function Ef(n, o, c, d, x) {
    var S = cn(c) ? Ko : Xt.current;
    return S = Ki(o, S), ns(o, x), c = gf(n, o, c, d, S, x), d = yf(), n !== null && !un ? (o.updateQueue = n.updateQueue, o.flags &= -2053, n.lanes &= ~x, Dr(n, o, x)) : (ct && d && Zd(o), o.flags |= 1, nn(n, o, c, x), o.child);
  }
  function W0(n, o, c, d, x) {
    if (cn(c)) {
      var S = !0;
      Vl(o);
    } else S = !1;
    if (ns(o, x), o.stateNode === null) sc(n, o), T0(o, c, d), _f(o, c, d, x), d = !0;
    else if (n === null) {
      var j = o.stateNode, B = o.memoizedProps;
      j.props = B;
      var G = j.context, de = c.contextType;
      typeof de == "object" && de !== null ? de = Tn(de) : (de = cn(c) ? Ko : Xt.current, de = Ki(o, de));
      var ge = c.getDerivedStateFromProps, ve = typeof ge == "function" || typeof j.getSnapshotBeforeUpdate == "function";
      ve || typeof j.UNSAFE_componentWillReceiveProps != "function" && typeof j.componentWillReceiveProps != "function" || (B !== d || G !== de) && D0(o, j, d, de), mo = !1;
      var me = o.memoizedState;
      j.state = me, Ql(o, d, j, x), G = o.memoizedState, B !== d || me !== G || ln.current || mo ? (typeof ge == "function" && (kf(o, c, ge, d), G = o.memoizedState), (B = mo || I0(o, c, B, d, me, G, de)) ? (ve || typeof j.UNSAFE_componentWillMount != "function" && typeof j.componentWillMount != "function" || (typeof j.componentWillMount == "function" && j.componentWillMount(), typeof j.UNSAFE_componentWillMount == "function" && j.UNSAFE_componentWillMount()), typeof j.componentDidMount == "function" && (o.flags |= 4194308)) : (typeof j.componentDidMount == "function" && (o.flags |= 4194308), o.memoizedProps = d, o.memoizedState = G), j.props = d, j.state = G, j.context = de, d = B) : (typeof j.componentDidMount == "function" && (o.flags |= 4194308), d = !1);
    } else {
      j = o.stateNode, a0(n, o), B = o.memoizedProps, de = o.type === o.elementType ? B : Yn(o.type, B), j.props = de, ve = o.pendingProps, me = j.context, G = c.contextType, typeof G == "object" && G !== null ? G = Tn(G) : (G = cn(c) ? Ko : Xt.current, G = Ki(o, G));
      var ke = c.getDerivedStateFromProps;
      (ge = typeof ke == "function" || typeof j.getSnapshotBeforeUpdate == "function") || typeof j.UNSAFE_componentWillReceiveProps != "function" && typeof j.componentWillReceiveProps != "function" || (B !== ve || me !== G) && D0(o, j, d, G), mo = !1, me = o.memoizedState, j.state = me, Ql(o, d, j, x);
      var Ee = o.memoizedState;
      B !== ve || me !== Ee || ln.current || mo ? (typeof ke == "function" && (kf(o, c, ke, d), Ee = o.memoizedState), (de = mo || I0(o, c, de, d, me, Ee, G) || !1) ? (ge || typeof j.UNSAFE_componentWillUpdate != "function" && typeof j.componentWillUpdate != "function" || (typeof j.componentWillUpdate == "function" && j.componentWillUpdate(d, Ee, G), typeof j.UNSAFE_componentWillUpdate == "function" && j.UNSAFE_componentWillUpdate(d, Ee, G)), typeof j.componentDidUpdate == "function" && (o.flags |= 4), typeof j.getSnapshotBeforeUpdate == "function" && (o.flags |= 1024)) : (typeof j.componentDidUpdate != "function" || B === n.memoizedProps && me === n.memoizedState || (o.flags |= 4), typeof j.getSnapshotBeforeUpdate != "function" || B === n.memoizedProps && me === n.memoizedState || (o.flags |= 1024), o.memoizedProps = d, o.memoizedState = Ee), j.props = d, j.state = Ee, j.context = G, d = de) : (typeof j.componentDidUpdate != "function" || B === n.memoizedProps && me === n.memoizedState || (o.flags |= 4), typeof j.getSnapshotBeforeUpdate != "function" || B === n.memoizedProps && me === n.memoizedState || (o.flags |= 1024), d = !1);
    }
    return Mf(n, o, c, d, S, x);
  }
  function Mf(n, o, c, d, x, S) {
    U0(n, o);
    var j = (o.flags & 128) !== 0;
    if (!d && !j) return x && Kg(o, c, !1), Dr(n, o, S);
    d = o.stateNode, AE.current = o;
    var B = j && typeof c.getDerivedStateFromError != "function" ? null : d.render();
    return o.flags |= 1, n !== null && j ? (o.child = es(o, n.child, null, S), o.child = es(o, null, B, S)) : nn(n, o, B, S), o.memoizedState = d.state, x && Kg(o, c, !0), o.child;
  }
  function Y0(n) {
    var o = n.stateNode;
    o.pendingContext ? Xg(n, o.pendingContext, o.pendingContext !== o.context) : o.context && Xg(n, o.context, !1), uf(n, o.containerInfo);
  }
  function G0(n, o, c, d, x) {
    return Ji(), nf(x), o.flags |= 256, nn(n, o, c, d), o.child;
  }
  var Nf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Pf(n) {
    return { baseLanes: n, cachePool: null, transitions: null };
  }
  function X0(n, o, c) {
    var d = o.pendingProps, x = dt.current, S = !1, j = (o.flags & 128) !== 0, B;
    if ((B = j) || (B = n !== null && n.memoizedState === null ? !1 : (x & 2) !== 0), B ? (S = !0, o.flags &= -129) : (n === null || n.memoizedState !== null) && (x |= 1), nt(dt, x & 1), n === null)
      return tf(o), n = o.memoizedState, n !== null && (n = n.dehydrated, n !== null) ? ((o.mode & 1) === 0 ? o.lanes = 1 : n.data === "$!" ? o.lanes = 8 : o.lanes = 1073741824, null) : (j = d.children, n = d.fallback, S ? (d = o.mode, S = o.child, j = { mode: "hidden", children: j }, (d & 1) === 0 && S !== null ? (S.childLanes = 0, S.pendingProps = j) : S = vc(j, d, 0, null), n = si(n, d, c, null), S.return = o, n.return = o, S.sibling = n, o.child = S, o.child.memoizedState = Pf(c), o.memoizedState = Nf, n) : jf(o, j));
    if (x = n.memoizedState, x !== null && (B = x.dehydrated, B !== null)) return OE(n, o, j, d, B, x, c);
    if (S) {
      S = d.fallback, j = o.mode, x = n.child, B = x.sibling;
      var G = { mode: "hidden", children: d.children };
      return (j & 1) === 0 && o.child !== x ? (d = o.child, d.childLanes = 0, d.pendingProps = G, o.deletions = null) : (d = ko(x, G), d.subtreeFlags = x.subtreeFlags & 14680064), B !== null ? S = ko(B, S) : (S = si(S, j, c, null), S.flags |= 2), S.return = o, d.return = o, d.sibling = S, o.child = d, d = S, S = o.child, j = n.child.memoizedState, j = j === null ? Pf(c) : { baseLanes: j.baseLanes | c, cachePool: null, transitions: j.transitions }, S.memoizedState = j, S.childLanes = n.childLanes & ~c, o.memoizedState = Nf, d;
    }
    return S = n.child, n = S.sibling, d = ko(S, { mode: "visible", children: d.children }), (o.mode & 1) === 0 && (d.lanes = c), d.return = o, d.sibling = null, n !== null && (c = o.deletions, c === null ? (o.deletions = [n], o.flags |= 16) : c.push(n)), o.child = d, o.memoizedState = null, d;
  }
  function jf(n, o) {
    return o = vc({ mode: "visible", children: o }, n.mode, 0, null), o.return = n, n.child = o;
  }
  function ic(n, o, c, d) {
    return d !== null && nf(d), es(o, n.child, null, c), n = jf(o, o.pendingProps.children), n.flags |= 2, o.memoizedState = null, n;
  }
  function OE(n, o, c, d, x, S, j) {
    if (c)
      return o.flags & 256 ? (o.flags &= -257, d = Sf(Error(r(422))), ic(n, o, j, d)) : o.memoizedState !== null ? (o.child = n.child, o.flags |= 128, null) : (S = d.fallback, x = o.mode, d = vc({ mode: "visible", children: d.children }, x, 0, null), S = si(S, x, j, null), S.flags |= 2, d.return = o, S.return = o, d.sibling = S, o.child = d, (o.mode & 1) !== 0 && es(o, n.child, null, j), o.child.memoizedState = Pf(j), o.memoizedState = Nf, S);
    if ((o.mode & 1) === 0) return ic(n, o, j, null);
    if (x.data === "$!") {
      if (d = x.nextSibling && x.nextSibling.dataset, d) var B = d.dgst;
      return d = B, S = Error(r(419)), d = Sf(S, d, void 0), ic(n, o, j, d);
    }
    if (B = (j & n.childLanes) !== 0, un || B) {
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
      return Yf(), d = Sf(Error(r(421))), ic(n, o, j, d);
    }
    return x.data === "$?" ? (o.flags |= 128, o.child = n.child, o = KE.bind(null, n), x._reactRetry = o, null) : (n = S.treeContext, _n = uo(x.nextSibling), kn = o, ct = !0, Wn = null, n !== null && (Rn[In++] = jr, Rn[In++] = Rr, Rn[In++] = Qo, jr = n.id, Rr = n.overflow, Qo = o), o = jf(o, d.children), o.flags |= 4096, o);
  }
  function q0(n, o, c) {
    n.lanes |= o;
    var d = n.alternate;
    d !== null && (d.lanes |= o), af(n.return, o, c);
  }
  function Rf(n, o, c, d, x) {
    var S = n.memoizedState;
    S === null ? n.memoizedState = { isBackwards: o, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: x } : (S.isBackwards = o, S.rendering = null, S.renderingStartTime = 0, S.last = d, S.tail = c, S.tailMode = x);
  }
  function K0(n, o, c) {
    var d = o.pendingProps, x = d.revealOrder, S = d.tail;
    if (nn(n, o, d.children, c), d = dt.current, (d & 2) !== 0) d = d & 1 | 2, o.flags |= 128;
    else {
      if (n !== null && (n.flags & 128) !== 0) e: for (n = o.child; n !== null; ) {
        if (n.tag === 13) n.memoizedState !== null && q0(n, c, o);
        else if (n.tag === 19) q0(n, c, o);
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
        for (c = o.child, x = null; c !== null; ) n = c.alternate, n !== null && Zl(n) === null && (x = c), c = c.sibling;
        c = x, c === null ? (x = o.child, o.child = null) : (x = c.sibling, c.sibling = null), Rf(o, !1, x, c, S);
        break;
      case "backwards":
        for (c = null, x = o.child, o.child = null; x !== null; ) {
          if (n = x.alternate, n !== null && Zl(n) === null) {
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
  function sc(n, o) {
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
  function $E(n, o, c) {
    switch (o.tag) {
      case 3:
        Y0(o), Ji();
        break;
      case 5:
        u0(o);
        break;
      case 1:
        cn(o.type) && Vl(o);
        break;
      case 4:
        uf(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context, x = o.memoizedProps.value;
        nt(Xl, d._currentValue), d._currentValue = x;
        break;
      case 13:
        if (d = o.memoizedState, d !== null)
          return d.dehydrated !== null ? (nt(dt, dt.current & 1), o.flags |= 128, null) : (c & o.child.childLanes) !== 0 ? X0(n, o, c) : (nt(dt, dt.current & 1), n = Dr(n, o, c), n !== null ? n.sibling : null);
        nt(dt, dt.current & 1);
        break;
      case 19:
        if (d = (c & o.childLanes) !== 0, (n.flags & 128) !== 0) {
          if (d) return K0(n, o, c);
          o.flags |= 128;
        }
        if (x = o.memoizedState, x !== null && (x.rendering = null, x.tail = null, x.lastEffect = null), nt(dt, dt.current), d) break;
        return null;
      case 22:
      case 23:
        return o.lanes = 0, B0(n, o, c);
    }
    return Dr(n, o, c);
  }
  var Q0, If, Z0, J0;
  Q0 = function(n, o) {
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
  }, Z0 = function(n, o, c, d) {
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
          typeof x.onClick != "function" && typeof d.onClick == "function" && (n.onclick = Ll);
      }
      Jt(c, d);
      var j;
      c = null;
      for (de in x) if (!d.hasOwnProperty(de) && x.hasOwnProperty(de) && x[de] != null) if (de === "style") {
        var B = x[de];
        for (j in B) B.hasOwnProperty(j) && (c || (c = {}), c[j] = "");
      } else de !== "dangerouslySetInnerHTML" && de !== "children" && de !== "suppressContentEditableWarning" && de !== "suppressHydrationWarning" && de !== "autoFocus" && (s.hasOwnProperty(de) ? S || (S = []) : (S = S || []).push(de, null));
      for (de in d) {
        var G = d[de];
        if (B = x != null ? x[de] : void 0, d.hasOwnProperty(de) && G !== B && (G != null || B != null)) if (de === "style") if (B) {
          for (j in B) !B.hasOwnProperty(j) || G && G.hasOwnProperty(j) || (c || (c = {}), c[j] = "");
          for (j in G) G.hasOwnProperty(j) && B[j] !== G[j] && (c || (c = {}), c[j] = G[j]);
        } else c || (S || (S = []), S.push(
          de,
          c
        )), c = G;
        else de === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, B = B ? B.__html : void 0, G != null && B !== G && (S = S || []).push(de, G)) : de === "children" ? typeof G != "string" && typeof G != "number" || (S = S || []).push(de, "" + G) : de !== "suppressContentEditableWarning" && de !== "suppressHydrationWarning" && (s.hasOwnProperty(de) ? (G != null && de === "onScroll" && it("scroll", n), S || B === G || (S = [])) : (S = S || []).push(de, G));
      }
      c && (S = S || []).push("style", c);
      var de = S;
      (o.updateQueue = de) && (o.flags |= 4);
    }
  }, J0 = function(n, o, c, d) {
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
  function LE(n, o, c) {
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
        return cn(o.type) && Hl(), Kt(o), null;
      case 3:
        return d = o.stateNode, rs(), st(ln), st(Xt), pf(), d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null), (n === null || n.child === null) && (Yl(o) ? o.flags |= 4 : n === null || n.memoizedState.isDehydrated && (o.flags & 256) === 0 || (o.flags |= 1024, Wn !== null && (Bf(Wn), Wn = null))), If(n, o), Kt(o), null;
      case 5:
        df(o);
        var x = ei(ya.current);
        if (c = o.type, n !== null && o.stateNode != null) Z0(n, o, c, d, x), n.ref !== o.ref && (o.flags |= 512, o.flags |= 2097152);
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return Kt(o), null;
          }
          if (n = ei(ur.current), Yl(o)) {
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
              var B = S[j];
              j === "children" ? typeof B == "string" ? d.textContent !== B && (S.suppressHydrationWarning !== !0 && $l(d.textContent, B, n), x = ["children", B]) : typeof B == "number" && d.textContent !== "" + B && (S.suppressHydrationWarning !== !0 && $l(
                d.textContent,
                B,
                n
              ), x = ["children", "" + B]) : s.hasOwnProperty(j) && B != null && j === "onScroll" && it("scroll", d);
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
                typeof S.onClick == "function" && (d.onclick = Ll);
            }
            d = x, o.updateQueue = d, d !== null && (o.flags |= 4);
          } else {
            j = x.nodeType === 9 ? x : x.ownerDocument, n === "http://www.w3.org/1999/xhtml" && (n = bt(c)), n === "http://www.w3.org/1999/xhtml" ? c === "script" ? (n = j.createElement("div"), n.innerHTML = "<script><\/script>", n = n.removeChild(n.firstChild)) : typeof d.is == "string" ? n = j.createElement(c, { is: d.is }) : (n = j.createElement(c), c === "select" && (j = n, d.multiple ? j.multiple = !0 : d.size && (j.size = d.size))) : n = j.createElementNS(n, c), n[cr] = o, n[fa] = d, Q0(n, o, !1, !1), o.stateNode = n;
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
              Jt(c, x), B = x;
              for (S in B) if (B.hasOwnProperty(S)) {
                var G = B[S];
                S === "style" ? Vo(n, G) : S === "dangerouslySetInnerHTML" ? (G = G ? G.__html : void 0, G != null && Jr(n, G)) : S === "children" ? typeof G == "string" ? (c !== "textarea" || G !== "") && yn(n, G) : typeof G == "number" && yn(n, "" + G) : S !== "suppressContentEditableWarning" && S !== "suppressHydrationWarning" && S !== "autoFocus" && (s.hasOwnProperty(S) ? G != null && S === "onScroll" && it("scroll", n) : G != null && E(n, S, G, j));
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
                  typeof x.onClick == "function" && (n.onclick = Ll);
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
        if (n && o.stateNode != null) J0(n, o, n.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (c = ei(ya.current), ei(ur.current), Yl(o)) {
            if (d = o.stateNode, c = o.memoizedProps, d[cr] = o, (S = d.nodeValue !== c) && (n = kn, n !== null)) switch (n.tag) {
              case 3:
                $l(d.nodeValue, c, (n.mode & 1) !== 0);
                break;
              case 5:
                n.memoizedProps.suppressHydrationWarning !== !0 && $l(d.nodeValue, c, (n.mode & 1) !== 0);
            }
            S && (o.flags |= 4);
          } else d = (c.nodeType === 9 ? c : c.ownerDocument).createTextNode(d), d[cr] = o, o.stateNode = d;
        }
        return Kt(o), null;
      case 13:
        if (st(dt), d = o.memoizedState, n === null || n.memoizedState !== null && n.memoizedState.dehydrated !== null) {
          if (ct && _n !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0) n0(), Ji(), o.flags |= 98560, S = !1;
          else if (S = Yl(o), d !== null && d.dehydrated !== null) {
            if (n === null) {
              if (!S) throw Error(r(318));
              if (S = o.memoizedState, S = S !== null ? S.dehydrated : null, !S) throw Error(r(317));
              S[cr] = o;
            } else Ji(), (o.flags & 128) === 0 && (o.memoizedState = null), o.flags |= 4;
            Kt(o), S = !1;
          } else Wn !== null && (Bf(Wn), Wn = null), S = !0;
          if (!S) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0 ? (o.lanes = c, o) : (d = d !== null, d !== (n !== null && n.memoizedState !== null) && d && (o.child.flags |= 8192, (o.mode & 1) !== 0 && (n === null || (dt.current & 1) !== 0 ? Mt === 0 && (Mt = 3) : Yf())), o.updateQueue !== null && (o.flags |= 4), Kt(o), null);
      case 4:
        return rs(), If(n, o), n === null && ua(o.stateNode.containerInfo), Kt(o), null;
      case 10:
        return sf(o.type._context), Kt(o), null;
      case 17:
        return cn(o.type) && Hl(), Kt(o), null;
      case 19:
        if (st(dt), S = o.memoizedState, S === null) return Kt(o), null;
        if (d = (o.flags & 128) !== 0, j = S.rendering, j === null) if (d) ka(S, !1);
        else {
          if (Mt !== 0 || n !== null && (n.flags & 128) !== 0) for (n = o.child; n !== null; ) {
            if (j = Zl(n), j !== null) {
              for (o.flags |= 128, ka(S, !1), d = j.updateQueue, d !== null && (o.updateQueue = d, o.flags |= 4), o.subtreeFlags = 0, d = c, c = o.child; c !== null; ) S = c, n = d, S.flags &= 14680066, j = S.alternate, j === null ? (S.childLanes = 0, S.lanes = n, S.child = null, S.subtreeFlags = 0, S.memoizedProps = null, S.memoizedState = null, S.updateQueue = null, S.dependencies = null, S.stateNode = null) : (S.childLanes = j.childLanes, S.lanes = j.lanes, S.child = j.child, S.subtreeFlags = 0, S.deletions = null, S.memoizedProps = j.memoizedProps, S.memoizedState = j.memoizedState, S.updateQueue = j.updateQueue, S.type = j.type, n = j.dependencies, S.dependencies = n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }), c = c.sibling;
              return nt(dt, dt.current & 1 | 2), o.child;
            }
            n = n.sibling;
          }
          S.tail !== null && Ne() > as && (o.flags |= 128, d = !0, ka(S, !1), o.lanes = 4194304);
        }
        else {
          if (!d) if (n = Zl(j), n !== null) {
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
  function FE(n, o) {
    switch (Jd(o), o.tag) {
      case 1:
        return cn(o.type) && Hl(), n = o.flags, n & 65536 ? (o.flags = n & -65537 | 128, o) : null;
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
  var ac = !1, Qt = !1, HE = typeof WeakSet == "function" ? WeakSet : Set, Se = null;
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
  var ey = !1;
  function VE(n, o) {
    if (Ud = Ml, n = Ig(), Ad(n)) {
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
          var j = 0, B = -1, G = -1, de = 0, ge = 0, ve = n, me = null;
          t: for (; ; ) {
            for (var ke; ve !== c || x !== 0 && ve.nodeType !== 3 || (B = j + x), ve !== S || d !== 0 && ve.nodeType !== 3 || (G = j + d), ve.nodeType === 3 && (j += ve.nodeValue.length), (ke = ve.firstChild) !== null; )
              me = ve, ve = ke;
            for (; ; ) {
              if (ve === n) break t;
              if (me === c && ++de === x && (B = j), me === S && ++ge === d && (G = j), (ke = ve.nextSibling) !== null) break;
              ve = me, me = ve.parentNode;
            }
            ve = ke;
          }
          c = B === -1 || G === -1 ? null : { start: B, end: G };
        } else c = null;
      }
      c = c || { start: 0, end: 0 };
    } else c = null;
    for (Wd = { focusedElem: n, selectionRange: c }, Ml = !1, Se = o; Se !== null; ) if (o = Se, n = o.child, (o.subtreeFlags & 1028) !== 0 && n !== null) n.return = o, Se = n;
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
              var Pe = Ee.memoizedProps, vt = Ee.memoizedState, re = o.stateNode, ee = re.getSnapshotBeforeUpdate(o.elementType === o.type ? Pe : Yn(o.type, Pe), vt);
              re.__reactInternalSnapshotBeforeUpdate = ee;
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
      } catch (we) {
        ht(o, o.return, we);
      }
      if (n = o.sibling, n !== null) {
        n.return = o.return, Se = n;
        break;
      }
      Se = o.return;
    }
    return Ee = ey, ey = !1, Ee;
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
  function lc(n, o) {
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
  function ty(n) {
    var o = n.alternate;
    o !== null && (n.alternate = null, ty(o)), n.child = null, n.deletions = null, n.sibling = null, n.tag === 5 && (o = n.stateNode, o !== null && (delete o[cr], delete o[fa], delete o[qd], delete o[SE], delete o[CE])), n.stateNode = null, n.return = null, n.dependencies = null, n.memoizedProps = null, n.memoizedState = null, n.pendingProps = null, n.stateNode = null, n.updateQueue = null;
  }
  function ny(n) {
    return n.tag === 5 || n.tag === 3 || n.tag === 4;
  }
  function ry(n) {
    e: for (; ; ) {
      for (; n.sibling === null; ) {
        if (n.return === null || ny(n.return)) return null;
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
    if (d === 5 || d === 6) n = n.stateNode, o ? c.nodeType === 8 ? c.parentNode.insertBefore(n, o) : c.insertBefore(n, o) : (c.nodeType === 8 ? (o = c.parentNode, o.insertBefore(n, c)) : (o = c, o.appendChild(n)), c = c._reactRootContainer, c != null || o.onclick !== null || (o.onclick = Ll));
    else if (d !== 4 && (n = n.child, n !== null)) for (zf(n, o, c), n = n.sibling; n !== null; ) zf(n, o, c), n = n.sibling;
  }
  function Af(n, o, c) {
    var d = n.tag;
    if (d === 5 || d === 6) n = n.stateNode, o ? c.insertBefore(n, o) : c.appendChild(n);
    else if (d !== 4 && (n = n.child, n !== null)) for (Af(n, o, c), n = n.sibling; n !== null; ) Af(n, o, c), n = n.sibling;
  }
  var Ht = null, Gn = !1;
  function yo(n, o, c) {
    for (c = c.child; c !== null; ) oy(n, o, c), c = c.sibling;
  }
  function oy(n, o, c) {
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
        } catch (B) {
          ht(c, o, B);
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
  function iy(n) {
    var o = n.updateQueue;
    if (o !== null) {
      n.updateQueue = null;
      var c = n.stateNode;
      c === null && (c = n.stateNode = new HE()), o.forEach(function(d) {
        var x = QE.bind(null, n, d);
        c.has(d) || (c.add(d), d.then(x, x));
      });
    }
  }
  function Xn(n, o) {
    var c = o.deletions;
    if (c !== null) for (var d = 0; d < c.length; d++) {
      var x = c[d];
      try {
        var S = n, j = o, B = j;
        e: for (; B !== null; ) {
          switch (B.tag) {
            case 5:
              Ht = B.stateNode, Gn = !1;
              break e;
            case 3:
              Ht = B.stateNode.containerInfo, Gn = !0;
              break e;
            case 4:
              Ht = B.stateNode.containerInfo, Gn = !0;
              break e;
          }
          B = B.return;
        }
        if (Ht === null) throw Error(r(160));
        oy(S, j, x), Ht = null, Gn = !1;
        var G = x.alternate;
        G !== null && (G.return = null), x.return = null;
      } catch (de) {
        ht(x, o, de);
      }
    }
    if (o.subtreeFlags & 12854) for (o = o.child; o !== null; ) sy(o, n), o = o.sibling;
  }
  function sy(n, o) {
    var c = n.alternate, d = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (Xn(o, n), fr(n), d & 4) {
          try {
            _a(3, n, n.return), lc(3, n);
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
          var S = n.memoizedProps, j = c !== null ? c.memoizedProps : S, B = n.type, G = n.updateQueue;
          if (n.updateQueue = null, G !== null) try {
            B === "input" && S.type === "radio" && S.name != null && Re(x, S), Bo(B, j);
            var de = Bo(B, S);
            for (j = 0; j < G.length; j += 2) {
              var ge = G[j], ve = G[j + 1];
              ge === "style" ? Vo(x, ve) : ge === "dangerouslySetInnerHTML" ? Jr(x, ve) : ge === "children" ? yn(x, ve) : E(x, ge, ve, de);
            }
            switch (B) {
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
        Xn(o, n), fr(n), x = n.child, x.flags & 8192 && (S = x.memoizedState !== null, x.stateNode.isHidden = S, !S || x.alternate !== null && x.alternate.memoizedState !== null || (Lf = Ne())), d & 4 && iy(n);
        break;
      case 22:
        if (ge = c !== null && c.memoizedState !== null, n.mode & 1 ? (Qt = (de = Qt) || ge, Xn(o, n), Qt = de) : Xn(o, n), fr(n), d & 8192) {
          if (de = n.memoizedState !== null, (n.stateNode.isHidden = de) && !ge && (n.mode & 1) !== 0) for (Se = n, ge = n.child; ge !== null; ) {
            for (ve = Se = ge; Se !== null; ) {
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
                    cy(ve);
                    continue;
                  }
              }
              ke !== null ? (ke.return = me, Se = ke) : cy(ve);
            }
            ge = ge.sibling;
          }
          e: for (ge = null, ve = n; ; ) {
            if (ve.tag === 5) {
              if (ge === null) {
                ge = ve;
                try {
                  x = ve.stateNode, de ? (S = x.style, typeof S.setProperty == "function" ? S.setProperty("display", "none", "important") : S.display = "none") : (B = ve.stateNode, G = ve.memoizedProps.style, j = G != null && G.hasOwnProperty("display") ? G.display : null, B.style.display = Ho("display", j));
                } catch (Pe) {
                  ht(n, n.return, Pe);
                }
              }
            } else if (ve.tag === 6) {
              if (ge === null) try {
                ve.stateNode.nodeValue = de ? "" : ve.memoizedProps;
              } catch (Pe) {
                ht(n, n.return, Pe);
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
        Xn(o, n), fr(n), d & 4 && iy(n);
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
            if (ny(c)) {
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
            var S = ry(n);
            Af(n, S, x);
            break;
          case 3:
          case 4:
            var j = d.stateNode.containerInfo, B = ry(n);
            zf(n, B, j);
            break;
          default:
            throw Error(r(161));
        }
      } catch (G) {
        ht(n, n.return, G);
      }
      n.flags &= -3;
    }
    o & 4096 && (n.flags &= -4097);
  }
  function BE(n, o, c) {
    Se = n, ay(n);
  }
  function ay(n, o, c) {
    for (var d = (n.mode & 1) !== 0; Se !== null; ) {
      var x = Se, S = x.child;
      if (x.tag === 22 && d) {
        var j = x.memoizedState !== null || ac;
        if (!j) {
          var B = x.alternate, G = B !== null && B.memoizedState !== null || Qt;
          B = ac;
          var de = Qt;
          if (ac = j, (Qt = G) && !de) for (Se = x; Se !== null; ) j = Se, G = j.child, j.tag === 22 && j.memoizedState !== null ? uy(x) : G !== null ? (G.return = j, Se = G) : uy(x);
          for (; S !== null; ) Se = S, ay(S), S = S.sibling;
          Se = x, ac = B, Qt = de;
        }
        ly(n);
      } else (x.subtreeFlags & 8772) !== 0 && S !== null ? (S.return = x, Se = S) : ly(n);
    }
  }
  function ly(n) {
    for (; Se !== null; ) {
      var o = Se;
      if ((o.flags & 8772) !== 0) {
        var c = o.alternate;
        try {
          if ((o.flags & 8772) !== 0) switch (o.tag) {
            case 0:
            case 11:
            case 15:
              Qt || lc(5, o);
              break;
            case 1:
              var d = o.stateNode;
              if (o.flags & 4 && !Qt) if (c === null) d.componentDidMount();
              else {
                var x = o.elementType === o.type ? c.memoizedProps : Yn(o.type, c.memoizedProps);
                d.componentDidUpdate(x, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var S = o.updateQueue;
              S !== null && c0(o, S, d);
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
                c0(o, j, c);
              }
              break;
            case 5:
              var B = o.stateNode;
              if (c === null && o.flags & 4) {
                c = B;
                var G = o.memoizedProps;
                switch (o.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    G.autoFocus && c.focus();
                    break;
                  case "img":
                    G.src && (c.src = G.src);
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
                    ve !== null && ta(ve);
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
  function cy(n) {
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
  function uy(n) {
    for (; Se !== null; ) {
      var o = Se;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var c = o.return;
            try {
              lc(4, o);
            } catch (G) {
              ht(o, c, G);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var x = o.return;
              try {
                d.componentDidMount();
              } catch (G) {
                ht(o, x, G);
              }
            }
            var S = o.return;
            try {
              Df(o);
            } catch (G) {
              ht(o, S, G);
            }
            break;
          case 5:
            var j = o.return;
            try {
              Df(o);
            } catch (G) {
              ht(o, j, G);
            }
        }
      } catch (G) {
        ht(o, o.return, G);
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
  var UE = Math.ceil, cc = M.ReactCurrentDispatcher, Of = M.ReactCurrentOwner, zn = M.ReactCurrentBatchConfig, qe = 0, zt = null, kt = null, Vt = 0, Sn = 0, ss = fo(0), Mt = 0, Sa = null, ni = 0, uc = 0, $f = 0, Ca = null, dn = null, Lf = 0, as = 1 / 0, zr = null, dc = !1, Ff = null, vo = null, fc = !1, xo = null, pc = 0, Ea = 0, Hf = null, hc = -1, mc = 0;
  function rn() {
    return (qe & 6) !== 0 ? Ne() : hc !== -1 ? hc : hc = Ne();
  }
  function wo(n) {
    return (n.mode & 1) === 0 ? 1 : (qe & 2) !== 0 && Vt !== 0 ? Vt & -Vt : ME.transition !== null ? (mc === 0 && (mc = Sl()), mc) : (n = Ze, n !== 0 || (n = window.event, n = n === void 0 ? 16 : fg(n.type)), n);
  }
  function qn(n, o, c, d) {
    if (50 < Ea) throw Ea = 0, Hf = null, Error(r(185));
    Xo(n, c, d), ((qe & 2) === 0 || n !== zt) && (n === zt && ((qe & 2) === 0 && (uc |= c), Mt === 4 && bo(n, Vt)), fn(n, d), c === 1 && qe === 0 && (o.mode & 1) === 0 && (as = Ne() + 500, Bl && ho()));
  }
  function fn(n, o) {
    var c = n.callbackNode;
    _l(n, o);
    var d = Mr(n, n === zt ? Vt : 0);
    if (d === 0) c !== null && en(c), n.callbackNode = null, n.callbackPriority = 0;
    else if (o = d & -d, n.callbackPriority !== o) {
      if (c != null && en(c), o === 1) n.tag === 0 ? EE(fy.bind(null, n)) : Qg(fy.bind(null, n)), kE(function() {
        (qe & 6) === 0 && ho();
      }), c = null;
      else {
        switch (og(d)) {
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
            c = kl;
            break;
          default:
            c = Er;
        }
        c = wy(c, dy.bind(null, n));
      }
      n.callbackPriority = o, n.callbackNode = c;
    }
  }
  function dy(n, o) {
    if (hc = -1, mc = 0, (qe & 6) !== 0) throw Error(r(327));
    var c = n.callbackNode;
    if (ls() && n.callbackNode !== c) return null;
    var d = Mr(n, n === zt ? Vt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & n.expiredLanes) !== 0 || o) o = gc(n, d);
    else {
      o = d;
      var x = qe;
      qe |= 2;
      var S = hy();
      (zt !== n || Vt !== o) && (zr = null, as = Ne() + 500, oi(n, o));
      do
        try {
          GE();
          break;
        } catch (B) {
          py(n, B);
        }
      while (!0);
      of(), cc.current = S, qe = x, kt !== null ? o = 0 : (zt = null, Vt = 0, o = Mt);
    }
    if (o !== 0) {
      if (o === 2 && (x = Ks(n), x !== 0 && (d = x, o = Vf(n, x))), o === 1) throw c = Sa, oi(n, 0), bo(n, d), fn(n, Ne()), c;
      if (o === 6) bo(n, d);
      else {
        if (x = n.current.alternate, (d & 30) === 0 && !WE(x) && (o = gc(n, d), o === 2 && (S = Ks(n), S !== 0 && (d = S, o = Vf(n, S))), o === 1)) throw c = Sa, oi(n, 0), bo(n, d), fn(n, Ne()), c;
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
            if (d = x, d = Ne() - d, d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * UE(d / 1960)) - d, 10 < d) {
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
    return fn(n, Ne()), n.callbackNode === c ? dy.bind(null, n) : null;
  }
  function Vf(n, o) {
    var c = Ca;
    return n.current.memoizedState.isDehydrated && (oi(n, o).flags |= 256), n = gc(n, o), n !== 2 && (o = dn, dn = c, o !== null && Bf(o)), n;
  }
  function Bf(n) {
    dn === null ? dn = n : dn.push.apply(dn, n);
  }
  function WE(n) {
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
    for (o &= ~$f, o &= ~uc, n.suspendedLanes |= o, n.pingedLanes &= ~o, n = n.expirationTimes; 0 < o; ) {
      var c = 31 - wn(o), d = 1 << c;
      n[c] = -1, o &= ~d;
    }
  }
  function fy(n) {
    if ((qe & 6) !== 0) throw Error(r(327));
    ls();
    var o = Mr(n, 0);
    if ((o & 1) === 0) return fn(n, Ne()), null;
    var c = gc(n, o);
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
      qe = c, qe === 0 && (as = Ne() + 500, Bl && ho());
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
    if (c !== -1 && (n.timeoutHandle = -1, bE(c)), kt !== null) for (c = kt.return; c !== null; ) {
      var d = c;
      switch (Jd(d), d.tag) {
        case 1:
          d = d.type.childContextTypes, d != null && Hl();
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
    if (zt = n, kt = n = ko(n.current, null), Vt = Sn = o, Mt = 0, Sa = null, $f = uc = ni = 0, dn = Ca = null, Jo !== null) {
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
  function py(n, o) {
    do {
      var c = kt;
      try {
        if (of(), Jl.current = rc, ec) {
          for (var d = ft.memoizedState; d !== null; ) {
            var x = d.queue;
            x !== null && (x.pending = null), d = d.next;
          }
          ec = !1;
        }
        if (ti = 0, Dt = Et = ft = null, va = !1, xa = 0, Of.current = null, c === null || c.return === null) {
          Mt = 1, Sa = o, kt = null;
          break;
        }
        e: {
          var S = n, j = c.return, B = c, G = o;
          if (o = Vt, B.flags |= 32768, G !== null && typeof G == "object" && typeof G.then == "function") {
            var de = G, ge = B, ve = ge.tag;
            if ((ge.mode & 1) === 0 && (ve === 0 || ve === 11 || ve === 15)) {
              var me = ge.alternate;
              me ? (ge.updateQueue = me.updateQueue, ge.memoizedState = me.memoizedState, ge.lanes = me.lanes) : (ge.updateQueue = null, ge.memoizedState = null);
            }
            var ke = $0(j);
            if (ke !== null) {
              ke.flags &= -257, L0(ke, j, B, S, o), ke.mode & 1 && O0(S, de, o), o = ke, G = de;
              var Ee = o.updateQueue;
              if (Ee === null) {
                var Pe = /* @__PURE__ */ new Set();
                Pe.add(G), o.updateQueue = Pe;
              } else Ee.add(G);
              break e;
            } else {
              if ((o & 1) === 0) {
                O0(S, de, o), Yf();
                break e;
              }
              G = Error(r(426));
            }
          } else if (ct && B.mode & 1) {
            var vt = $0(j);
            if (vt !== null) {
              (vt.flags & 65536) === 0 && (vt.flags |= 256), L0(vt, j, B, S, o), nf(os(G, B));
              break e;
            }
          }
          S = G = os(G, B), Mt !== 4 && (Mt = 2), Ca === null ? Ca = [S] : Ca.push(S), S = j;
          do {
            switch (S.tag) {
              case 3:
                S.flags |= 65536, o &= -o, S.lanes |= o;
                var re = z0(S, G, o);
                l0(S, re);
                break e;
              case 1:
                B = G;
                var ee = S.type, se = S.stateNode;
                if ((S.flags & 128) === 0 && (typeof ee.getDerivedStateFromError == "function" || se !== null && typeof se.componentDidCatch == "function" && (vo === null || !vo.has(se)))) {
                  S.flags |= 65536, o &= -o, S.lanes |= o;
                  var we = A0(S, B, o);
                  l0(S, we);
                  break e;
                }
            }
            S = S.return;
          } while (S !== null);
        }
        gy(c);
      } catch (je) {
        o = je, kt === c && c !== null && (kt = c = c.return);
        continue;
      }
      break;
    } while (!0);
  }
  function hy() {
    var n = cc.current;
    return cc.current = rc, n === null ? rc : n;
  }
  function Yf() {
    (Mt === 0 || Mt === 3 || Mt === 2) && (Mt = 4), zt === null || (ni & 268435455) === 0 && (uc & 268435455) === 0 || bo(zt, Vt);
  }
  function gc(n, o) {
    var c = qe;
    qe |= 2;
    var d = hy();
    (zt !== n || Vt !== o) && (zr = null, oi(n, o));
    do
      try {
        YE();
        break;
      } catch (x) {
        py(n, x);
      }
    while (!0);
    if (of(), qe = c, cc.current = d, kt !== null) throw Error(r(261));
    return zt = null, Vt = 0, Mt;
  }
  function YE() {
    for (; kt !== null; ) my(kt);
  }
  function GE() {
    for (; kt !== null && !Me(); ) my(kt);
  }
  function my(n) {
    var o = xy(n.alternate, n, Sn);
    n.memoizedProps = n.pendingProps, o === null ? gy(n) : kt = o, Of.current = null;
  }
  function gy(n) {
    var o = n;
    do {
      var c = o.alternate;
      if (n = o.return, (o.flags & 32768) === 0) {
        if (c = LE(c, o, Sn), c !== null) {
          kt = c;
          return;
        }
      } else {
        if (c = FE(c, o), c !== null) {
          c.flags &= 32767, kt = c;
          return;
        }
        if (n !== null) n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null;
        else {
          Mt = 6, kt = null;
          return;
        }
      }
      if (o = o.sibling, o !== null) {
        kt = o;
        return;
      }
      kt = o = n;
    } while (o !== null);
    Mt === 0 && (Mt = 5);
  }
  function ii(n, o, c) {
    var d = Ze, x = zn.transition;
    try {
      zn.transition = null, Ze = 1, XE(n, o, c, d);
    } finally {
      zn.transition = x, Ze = d;
    }
    return null;
  }
  function XE(n, o, c, d) {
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
    if (kd(n, S), n === zt && (kt = zt = null, Vt = 0), (c.subtreeFlags & 2064) === 0 && (c.flags & 2064) === 0 || fc || (fc = !0, wy(Er, function() {
      return ls(), null;
    })), S = (c.flags & 15990) !== 0, (c.subtreeFlags & 15990) !== 0 || S) {
      S = zn.transition, zn.transition = null;
      var j = Ze;
      Ze = 1;
      var B = qe;
      qe |= 4, Of.current = null, VE(n, c), sy(c, n), hE(Wd), Ml = !!Ud, Wd = Ud = null, n.current = c, BE(c), Te(), qe = B, Ze = j, zn.transition = S;
    } else n.current = c;
    if (fc && (fc = !1, xo = n, pc = x), S = n.pendingLanes, S === 0 && (vo = null), yd(c.stateNode), fn(n, Ne()), o !== null) for (d = n.onRecoverableError, c = 0; c < o.length; c++) x = o[c], d(x.value, { componentStack: x.stack, digest: x.digest });
    if (dc) throw dc = !1, n = Ff, Ff = null, n;
    return (pc & 1) !== 0 && n.tag !== 0 && ls(), S = n.pendingLanes, (S & 1) !== 0 ? n === Hf ? Ea++ : (Ea = 0, Hf = n) : Ea = 0, ho(), null;
  }
  function ls() {
    if (xo !== null) {
      var n = og(pc), o = zn.transition, c = Ze;
      try {
        if (zn.transition = null, Ze = 16 > n ? 16 : n, xo === null) var d = !1;
        else {
          if (n = xo, xo = null, pc = 0, (qe & 6) !== 0) throw Error(r(331));
          var x = qe;
          for (qe |= 4, Se = n.current; Se !== null; ) {
            var S = Se, j = S.child;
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
                        _a(8, ge, S);
                    }
                    var ve = ge.child;
                    if (ve !== null) ve.return = ge, Se = ve;
                    else for (; Se !== null; ) {
                      ge = Se;
                      var me = ge.sibling, ke = ge.return;
                      if (ty(ge), ge === de) {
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
          var ee = n.current;
          for (Se = ee; Se !== null; ) {
            j = Se;
            var se = j.child;
            if ((j.subtreeFlags & 2064) !== 0 && se !== null) se.return = j, Se = se;
            else e: for (j = ee; Se !== null; ) {
              if (B = Se, (B.flags & 2048) !== 0) try {
                switch (B.tag) {
                  case 0:
                  case 11:
                  case 15:
                    lc(9, B);
                }
              } catch (je) {
                ht(B, B.return, je);
              }
              if (B === j) {
                Se = null;
                break e;
              }
              var we = B.sibling;
              if (we !== null) {
                we.return = B.return, Se = we;
                break e;
              }
              Se = B.return;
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
  function yy(n, o, c) {
    o = os(c, o), o = z0(n, o, 1), n = go(n, o, 1), o = rn(), n !== null && (Xo(n, 1, o), fn(n, o));
  }
  function ht(n, o, c) {
    if (n.tag === 3) yy(n, n, c);
    else for (; o !== null; ) {
      if (o.tag === 3) {
        yy(o, n, c);
        break;
      } else if (o.tag === 1) {
        var d = o.stateNode;
        if (typeof o.type.getDerivedStateFromError == "function" || typeof d.componentDidCatch == "function" && (vo === null || !vo.has(d))) {
          n = os(c, n), n = A0(o, n, 1), o = go(o, n, 1), n = rn(), o !== null && (Xo(o, 1, n), fn(o, n));
          break;
        }
      }
      o = o.return;
    }
  }
  function qE(n, o, c) {
    var d = n.pingCache;
    d !== null && d.delete(o), o = rn(), n.pingedLanes |= n.suspendedLanes & c, zt === n && (Vt & c) === c && (Mt === 4 || Mt === 3 && (Vt & 130023424) === Vt && 500 > Ne() - Lf ? oi(n, 0) : $f |= c), fn(n, o);
  }
  function vy(n, o) {
    o === 0 && ((n.mode & 1) === 0 ? o = 1 : (o = Li, Li <<= 1, (Li & 130023424) === 0 && (Li = 4194304)));
    var c = rn();
    n = Ir(n, o), n !== null && (Xo(n, o, c), fn(n, c));
  }
  function KE(n) {
    var o = n.memoizedState, c = 0;
    o !== null && (c = o.retryLane), vy(n, c);
  }
  function QE(n, o) {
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
    d !== null && d.delete(o), vy(n, c);
  }
  var xy;
  xy = function(n, o, c) {
    if (n !== null) if (n.memoizedProps !== o.pendingProps || ln.current) un = !0;
    else {
      if ((n.lanes & c) === 0 && (o.flags & 128) === 0) return un = !1, $E(n, o, c);
      un = (n.flags & 131072) !== 0;
    }
    else un = !1, ct && (o.flags & 1048576) !== 0 && Zg(o, Wl, o.index);
    switch (o.lanes = 0, o.tag) {
      case 2:
        var d = o.type;
        sc(n, o), n = o.pendingProps;
        var x = Ki(o, Xt.current);
        ns(o, c), x = gf(null, o, d, n, x, c);
        var S = yf();
        return o.flags |= 1, typeof x == "object" && x !== null && typeof x.render == "function" && x.$$typeof === void 0 ? (o.tag = 1, o.memoizedState = null, o.updateQueue = null, cn(d) ? (S = !0, Vl(o)) : S = !1, o.memoizedState = x.state !== null && x.state !== void 0 ? x.state : null, cf(o), x.updater = oc, o.stateNode = x, x._reactInternals = o, _f(o, d, n, c), o = Mf(null, o, d, !0, S, c)) : (o.tag = 0, ct && S && Zd(o), nn(null, o, x, c), o = o.child), o;
      case 16:
        d = o.elementType;
        e: {
          switch (sc(n, o), n = o.pendingProps, x = d._init, d = x(d._payload), o.type = d, x = o.tag = JE(d), n = Yn(d, n), x) {
            case 0:
              o = Ef(null, o, d, n, c);
              break e;
            case 1:
              o = W0(null, o, d, n, c);
              break e;
            case 11:
              o = F0(null, o, d, n, c);
              break e;
            case 14:
              o = H0(null, o, d, Yn(d.type, n), c);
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
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Yn(d, x), W0(n, o, d, x, c);
      case 3:
        e: {
          if (Y0(o), n === null) throw Error(r(387));
          d = o.pendingProps, S = o.memoizedState, x = S.element, a0(n, o), Ql(o, d, null, c);
          var j = o.memoizedState;
          if (d = j.element, S.isDehydrated) if (S = { element: d, isDehydrated: !1, cache: j.cache, pendingSuspenseBoundaries: j.pendingSuspenseBoundaries, transitions: j.transitions }, o.updateQueue.baseState = S, o.memoizedState = S, o.flags & 256) {
            x = os(Error(r(423)), o), o = G0(n, o, d, c, x);
            break e;
          } else if (d !== x) {
            x = os(Error(r(424)), o), o = G0(n, o, d, c, x);
            break e;
          } else for (_n = uo(o.stateNode.containerInfo.firstChild), kn = o, ct = !0, Wn = null, c = i0(o, null, d, c), o.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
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
        return u0(o), n === null && tf(o), d = o.type, x = o.pendingProps, S = n !== null ? n.memoizedProps : null, j = x.children, Yd(d, x) ? j = null : S !== null && Yd(d, S) && (o.flags |= 32), U0(n, o), nn(n, o, j, c), o.child;
      case 6:
        return n === null && tf(o), null;
      case 13:
        return X0(n, o, c);
      case 4:
        return uf(o, o.stateNode.containerInfo), d = o.pendingProps, n === null ? o.child = es(o, null, d, c) : nn(n, o, d, c), o.child;
      case 11:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Yn(d, x), F0(n, o, d, x, c);
      case 7:
        return nn(n, o, o.pendingProps, c), o.child;
      case 8:
        return nn(n, o, o.pendingProps.children, c), o.child;
      case 12:
        return nn(n, o, o.pendingProps.children, c), o.child;
      case 10:
        e: {
          if (d = o.type._context, x = o.pendingProps, S = o.memoizedProps, j = x.value, nt(Xl, d._currentValue), d._currentValue = j, S !== null) if (Un(S.value, j)) {
            if (S.children === x.children && !ln.current) {
              o = Dr(n, o, c);
              break e;
            }
          } else for (S = o.child, S !== null && (S.return = o); S !== null; ) {
            var B = S.dependencies;
            if (B !== null) {
              j = S.child;
              for (var G = B.firstContext; G !== null; ) {
                if (G.context === d) {
                  if (S.tag === 1) {
                    G = Tr(-1, c & -c), G.tag = 2;
                    var de = S.updateQueue;
                    if (de !== null) {
                      de = de.shared;
                      var ge = de.pending;
                      ge === null ? G.next = G : (G.next = ge.next, ge.next = G), de.pending = G;
                    }
                  }
                  S.lanes |= c, G = S.alternate, G !== null && (G.lanes |= c), af(
                    S.return,
                    c,
                    o
                  ), B.lanes |= c;
                  break;
                }
                G = G.next;
              }
            } else if (S.tag === 10) j = S.type === o.type ? null : S.child;
            else if (S.tag === 18) {
              if (j = S.return, j === null) throw Error(r(341));
              j.lanes |= c, B = j.alternate, B !== null && (B.lanes |= c), af(j, c, o), j = S.sibling;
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
        return d = o.type, x = Yn(d, o.pendingProps), x = Yn(d.type, x), H0(n, o, d, x, c);
      case 15:
        return V0(n, o, o.type, o.pendingProps, c);
      case 17:
        return d = o.type, x = o.pendingProps, x = o.elementType === d ? x : Yn(d, x), sc(n, o), o.tag = 1, cn(d) ? (n = !0, Vl(o)) : n = !1, ns(o, c), T0(o, d, x), _f(o, d, x, c), Mf(null, o, d, !0, n, c);
      case 19:
        return K0(n, o, c);
      case 22:
        return B0(n, o, c);
    }
    throw Error(r(156, o.tag));
  };
  function wy(n, o) {
    return Gt(n, o);
  }
  function ZE(n, o, c, d) {
    this.tag = n, this.key = c, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = o, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = d, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function An(n, o, c, d) {
    return new ZE(n, o, c, d);
  }
  function Gf(n) {
    return n = n.prototype, !(!n || !n.isReactComponent);
  }
  function JE(n) {
    if (typeof n == "function") return Gf(n) ? 1 : 0;
    if (n != null) {
      if (n = n.$$typeof, n === te) return 11;
      if (n === V) return 14;
    }
    return 2;
  }
  function ko(n, o) {
    var c = n.alternate;
    return c === null ? (c = An(n.tag, o, n.key, n.mode), c.elementType = n.elementType, c.type = n.type, c.stateNode = n.stateNode, c.alternate = n, n.alternate = c) : (c.pendingProps = o, c.type = n.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null), c.flags = n.flags & 14680064, c.childLanes = n.childLanes, c.lanes = n.lanes, c.child = n.child, c.memoizedProps = n.memoizedProps, c.memoizedState = n.memoizedState, c.updateQueue = n.updateQueue, o = n.dependencies, c.dependencies = o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }, c.sibling = n.sibling, c.index = n.index, c.ref = n.ref, c;
  }
  function yc(n, o, c, d, x, S) {
    var j = 2;
    if (d = n, typeof n == "function") Gf(n) && (j = 1);
    else if (typeof n == "string") j = 5;
    else e: switch (n) {
      case z:
        return si(c.children, x, S, o);
      case $:
        j = 8, x |= 8;
        break;
      case F:
        return n = An(12, c, o, x | 2), n.elementType = F, n.lanes = S, n;
      case W:
        return n = An(13, c, o, x), n.elementType = W, n.lanes = S, n;
      case R:
        return n = An(19, c, o, x), n.elementType = R, n.lanes = S, n;
      case U:
        return vc(c, x, S, o);
      default:
        if (typeof n == "object" && n !== null) switch (n.$$typeof) {
          case J:
            j = 10;
            break e;
          case Y:
            j = 9;
            break e;
          case te:
            j = 11;
            break e;
          case V:
            j = 14;
            break e;
          case H:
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
  function vc(n, o, c, d) {
    return n = An(22, n, d, o), n.elementType = U, n.lanes = c, n.stateNode = { isHidden: !1 }, n;
  }
  function Xf(n, o, c) {
    return n = An(6, n, null, o), n.lanes = c, n;
  }
  function qf(n, o, c) {
    return o = An(4, n.children !== null ? n.children : [], n.key, o), o.lanes = c, o.stateNode = { containerInfo: n.containerInfo, pendingChildren: null, implementation: n.implementation }, o;
  }
  function eM(n, o, c, d, x) {
    this.tag = o, this.containerInfo = n, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Go(0), this.expirationTimes = Go(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Go(0), this.identifierPrefix = d, this.onRecoverableError = x, this.mutableSourceEagerHydrationData = null;
  }
  function Kf(n, o, c, d, x, S, j, B, G) {
    return n = new eM(n, o, c, B, G), o === 1 ? (o = 1, S === !0 && (o |= 8)) : o = 0, S = An(3, null, null, o), n.current = S, S.stateNode = n, S.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null }, cf(S), n;
  }
  function tM(n, o, c) {
    var d = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: P, key: d == null ? null : "" + d, children: n, containerInfo: o, implementation: c };
  }
  function by(n) {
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
      if (cn(c)) return qg(n, c, o);
    }
    return o;
  }
  function ky(n, o, c, d, x, S, j, B, G) {
    return n = Kf(c, d, !0, n, x, S, j, B, G), n.context = by(null), c = n.current, d = rn(), x = wo(c), S = Tr(d, x), S.callback = o ?? null, go(c, S, x), n.current.lanes = x, Xo(n, x, d), fn(n, d), n;
  }
  function xc(n, o, c, d) {
    var x = o.current, S = rn(), j = wo(x);
    return c = by(c), o.context === null ? o.context = c : o.pendingContext = c, o = Tr(S, j), o.payload = { element: n }, d = d === void 0 ? null : d, d !== null && (o.callback = d), n = go(x, o, j), n !== null && (qn(n, x, j, S), Kl(n, x, j)), j;
  }
  function wc(n) {
    if (n = n.current, !n.child) return null;
    switch (n.child.tag) {
      case 5:
        return n.child.stateNode;
      default:
        return n.child.stateNode;
    }
  }
  function _y(n, o) {
    if (n = n.memoizedState, n !== null && n.dehydrated !== null) {
      var c = n.retryLane;
      n.retryLane = c !== 0 && c < o ? c : o;
    }
  }
  function Qf(n, o) {
    _y(n, o), (n = n.alternate) && _y(n, o);
  }
  function nM() {
    return null;
  }
  var Sy = typeof reportError == "function" ? reportError : function(n) {
    console.error(n);
  };
  function Zf(n) {
    this._internalRoot = n;
  }
  bc.prototype.render = Zf.prototype.render = function(n) {
    var o = this._internalRoot;
    if (o === null) throw Error(r(409));
    xc(n, o, null, null);
  }, bc.prototype.unmount = Zf.prototype.unmount = function() {
    var n = this._internalRoot;
    if (n !== null) {
      this._internalRoot = null;
      var o = n.containerInfo;
      ri(function() {
        xc(null, n, null, null);
      }), o[Nr] = null;
    }
  };
  function bc(n) {
    this._internalRoot = n;
  }
  bc.prototype.unstable_scheduleHydration = function(n) {
    if (n) {
      var o = ag();
      n = { blockedOn: null, target: n, priority: o };
      for (var c = 0; c < ao.length && o !== 0 && o < ao[c].priority; c++) ;
      ao.splice(c, 0, n), c === 0 && ug(n);
    }
  };
  function Jf(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11);
  }
  function kc(n) {
    return !(!n || n.nodeType !== 1 && n.nodeType !== 9 && n.nodeType !== 11 && (n.nodeType !== 8 || n.nodeValue !== " react-mount-point-unstable "));
  }
  function Cy() {
  }
  function rM(n, o, c, d, x) {
    if (x) {
      if (typeof d == "function") {
        var S = d;
        d = function() {
          var de = wc(j);
          S.call(de);
        };
      }
      var j = ky(o, d, n, 0, null, !1, !1, "", Cy);
      return n._reactRootContainer = j, n[Nr] = j.current, ua(n.nodeType === 8 ? n.parentNode : n), ri(), j;
    }
    for (; x = n.lastChild; ) n.removeChild(x);
    if (typeof d == "function") {
      var B = d;
      d = function() {
        var de = wc(G);
        B.call(de);
      };
    }
    var G = Kf(n, 0, !1, null, null, !1, !1, "", Cy);
    return n._reactRootContainer = G, n[Nr] = G.current, ua(n.nodeType === 8 ? n.parentNode : n), ri(function() {
      xc(o, G, c, d);
    }), G;
  }
  function _c(n, o, c, d, x) {
    var S = c._reactRootContainer;
    if (S) {
      var j = S;
      if (typeof x == "function") {
        var B = x;
        x = function() {
          var G = wc(j);
          B.call(G);
        };
      }
      xc(o, j, n, x);
    } else j = rM(c, o, n, x, d);
    return wc(j);
  }
  ig = function(n) {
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
  }, sg = function(n) {
    if (n.tag === 13) {
      var o = wo(n), c = Ir(n, o);
      if (c !== null) {
        var d = rn();
        qn(c, n, o, d);
      }
      Qf(n, o);
    }
  }, ag = function() {
    return Ze;
  }, lg = function(n, o) {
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
              var x = Fl(d);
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
  var oM = { usingClientEntryPoint: !1, Events: [pa, Xi, Fl, Ti, Di, Uf] }, Ma = { findFiberByHostInstance: qo, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, iM = { bundleType: Ma.bundleType, version: Ma.version, rendererPackageName: Ma.rendererPackageName, rendererConfig: Ma.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: M.ReactCurrentDispatcher, findHostInstanceByFiber: function(n) {
    return n = gt(n), n === null ? null : n.stateNode;
  }, findFiberByHostInstance: Ma.findFiberByHostInstance || nM, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Sc = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Sc.isDisabled && Sc.supportsFiber) try {
      Oi = Sc.inject(iM), xn = Sc;
    } catch {
    }
  }
  return pn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = oM, pn.createPortal = function(n, o) {
    var c = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Jf(o)) throw Error(r(200));
    return tM(n, o, null, c);
  }, pn.createRoot = function(n, o) {
    if (!Jf(n)) throw Error(r(299));
    var c = !1, d = "", x = Sy;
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
    if (!kc(o)) throw Error(r(200));
    return _c(null, n, o, !0, c);
  }, pn.hydrateRoot = function(n, o, c) {
    if (!Jf(n)) throw Error(r(405));
    var d = c != null && c.hydratedSources || null, x = !1, S = "", j = Sy;
    if (c != null && (c.unstable_strictMode === !0 && (x = !0), c.identifierPrefix !== void 0 && (S = c.identifierPrefix), c.onRecoverableError !== void 0 && (j = c.onRecoverableError)), o = ky(o, null, n, 1, c ?? null, x, !1, S, j), n[Nr] = o.current, ua(n), d) for (n = 0; n < d.length; n++) c = d[n], x = c._getVersion, x = x(c._source), o.mutableSourceEagerHydrationData == null ? o.mutableSourceEagerHydrationData = [c, x] : o.mutableSourceEagerHydrationData.push(
      c,
      x
    );
    return new bc(o);
  }, pn.render = function(n, o, c) {
    if (!kc(o)) throw Error(r(200));
    return _c(null, n, o, !1, c);
  }, pn.unmountComponentAtNode = function(n) {
    if (!kc(n)) throw Error(r(40));
    return n._reactRootContainer ? (ri(function() {
      _c(null, null, n, !1, function() {
        n._reactRootContainer = null, n[Nr] = null;
      });
    }), !0) : !1;
  }, pn.unstable_batchedUpdates = Uf, pn.unstable_renderSubtreeIntoContainer = function(n, o, c, d) {
    if (!kc(c)) throw Error(r(200));
    if (n == null || n._reactInternals === void 0) throw Error(r(38));
    return _c(n, o, c, !1, d);
  }, pn.version = "18.3.1-next-f1338f8080-20240426", pn;
}
var Ay;
function Xx() {
  if (Ay) return rp.exports;
  Ay = 1;
  function e() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return e(), rp.exports = gM(), rp.exports;
}
var Oy;
function yM() {
  if (Oy) return Ec;
  Oy = 1;
  var e = Xx();
  return Ec.createRoot = e.createRoot, Ec.hydrateRoot = e.hydrateRoot, Ec;
}
var vM = yM(), w = rl();
const qx = /* @__PURE__ */ Gx(w), Mi = /* @__PURE__ */ cM({
  __proto__: null,
  default: qx
}, [w]), xM = (e) => (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function wM(e, t, r = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: xM(e),
    size: 24,
    node: t,
    ...r.length > 0 ? { aliases: r } : {}
  };
}
const bM = (e) => {
  let t = "", r = !1;
  for (const i of e) {
    if (i === "-" || i === "_" || i <= " ") {
      r = t.length > 0;
      continue;
    }
    t.length === 0 ? t += i.toLowerCase() : t += r ? i.toUpperCase() : i, r = !1;
  }
  return t;
}, kM = (e) => {
  const t = bM(e);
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
function _M(e, t = {}) {
  var y, v;
  const r = t.attributeNames ?? {}, i = (b) => r[b] ?? b, s = e.size ?? e.width ?? cs.width, a = e.size ?? e.height ?? cs.height, l = ((y = e.aliases) == null ? void 0 : y.filter((b) => typeof b == "string" && b.trim() !== "").map((b) => `lucide-${b}`)) ?? [], u = [...e.name ? [`lucide-${e.name}`] : [], ...l], p = ((v = t.className) == null ? void 0 : v.split(" ").filter(Boolean)) ?? [], f = t.includeDefaultClasses === !1 ? Bp(...p) : Bp("lucide", ...u, ...p);
  let m = t.strokeWidth ?? cs["stroke-width"];
  if (t.absoluteStrokeWidth) {
    const b = Number(m) * Number(e.size ?? e.width ?? cs.width) / Number(t.size ?? t.width ?? cs.width);
    Number.isFinite(b) && (m = b);
  }
  return [
    "svg",
    {
      ...Object.entries(cs).reduce((b, [_, k]) => (b[i(_)] = k, b), {}),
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
    e.node.map((b) => {
      const [_, k, C] = b, N = t.nonScalingStroke ? { [i("vector-effect")]: "non-scaling-stroke", ...k } : k;
      return C ? [_, N, C] : [_, N];
    })
  ];
}
function SM(e, t = {}) {
  return _M(e, {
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
const CM = (e) => {
  if (e == null || typeof e != "object")
    return !1;
  for (const t in e)
    if (Object.prototype.hasOwnProperty.call(e, t) && (t.startsWith("aria-") || t === "role" || t === "title") && e[t] != null)
      return !0;
  return !1;
}, EM = w.createContext({}), MM = () => w.useContext(EM), NM = w.forwardRef(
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
      strokeWidth: b = 2,
      absoluteStrokeWidth: _ = !1,
      nonScalingStroke: k = !1,
      color: C = "currentColor",
      className: N = ""
    } = MM() ?? {}, E = !!p || CM(g), [M, D, P = []] = SM(m, {
      color: e ?? C,
      width: r ?? t ?? v,
      height: i ?? t ?? v,
      strokeWidth: s ?? b,
      absoluteStrokeWidth: a ?? _,
      nonScalingStroke: l ?? k,
      className: Bp(N, u),
      hasA11yProp: E,
      attributes: g
    });
    return w.createElement(
      M,
      {
        ref: y,
        ...D
      },
      [
        ...P.map(([z, $]) => w.createElement(z, $)),
        ...Array.isArray(p) ? p : [p]
      ]
    );
  }
);
function pe(e, t = [], r = []) {
  const i = typeof e == "string" ? wM(e, t, r) : e, s = w.forwardRef(
    ({ className: a, ...l }, u) => w.createElement(NM, {
      ref: u,
      icon: i,
      className: a,
      ...l
    })
  );
  return i.name && (s.displayName = kM(i.name)), s;
}
const Kx = {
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
Kx.node;
const Iu = pe(Kx), Qx = {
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
Qx.node;
const PM = pe(Qx), Zx = {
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
Zx.node;
const jM = pe(Zx), Jx = {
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
Jx.node;
const RM = pe(Jx), e1 = {
  name: "arrow-down-to-line",
  size: 24,
  node: [
    ["path", { d: "M12 17V3", key: "1cwfxf" }],
    ["path", { d: "m6 11 6 6 6-6", key: "12ii2o" }],
    ["path", { d: "M19 21H5", key: "150jfl" }]
  ]
};
e1.node;
const IM = pe(e1), t1 = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }]
  ]
};
t1.node;
const TM = pe(t1), n1 = {
  name: "arrow-right-from-line",
  size: 24,
  node: [
    ["path", { d: "M3 5v14", key: "1nt18q" }],
    ["path", { d: "M21 12H7", key: "13ipq5" }],
    ["path", { d: "m15 18 6-6-6-6", key: "6tx3qv" }]
  ]
};
n1.node;
const DM = pe(n1), r1 = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
r1.node;
const zM = pe(r1), o1 = {
  name: "arrow-up-to-line",
  size: 24,
  node: [
    ["path", { d: "M5 3h14", key: "7usisc" }],
    ["path", { d: "m18 13-6-6-6 6", key: "1kf1n9" }],
    ["path", { d: "M12 7v14", key: "1akyts" }]
  ]
};
o1.node;
const AM = pe(o1), i1 = {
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
i1.node;
const OM = pe(i1), s1 = {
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
s1.node;
const $M = pe(s1), a1 = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
a1.node;
const LM = pe(a1), l1 = {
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
l1.node;
const FM = pe(l1), c1 = {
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
c1.node;
const u1 = pe(c1), d1 = {
  name: "between-horizontal-start",
  size: 24,
  node: [
    ["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1", key: "pkso9a" }],
    ["path", { d: "m2 9 3 3-3 3", key: "1agib5" }],
    ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1", key: "1q5fc1" }]
  ],
  aliases: ["between-horizonal-start"]
};
d1.node;
const HM = pe(d1), f1 = {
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
f1.node;
const VM = pe(f1), p1 = {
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
p1.node;
const h1 = pe(p1), m1 = {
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
m1.node;
const BM = pe(m1), g1 = {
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
g1.node;
const Tu = pe(g1), y1 = {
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
y1.node;
const UM = pe(y1), v1 = {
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
v1.node;
const WM = pe(v1), x1 = {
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
x1.node;
const YM = pe(x1), w1 = {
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
w1.node;
const b1 = pe(w1), k1 = {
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
k1.node;
const GM = pe(k1), _1 = {
  name: "case-sensitive",
  size: 24,
  node: [
    ["path", { d: "m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16", key: "d5nyq2" }],
    ["path", { d: "M22 9v7", key: "pvm9v3" }],
    ["path", { d: "M3.304 13h6.392", key: "1q3zxz" }],
    ["circle", { cx: "18.5", cy: "12.5", r: "3.5", key: "z97x68" }]
  ]
};
_1.node;
const XM = pe(_1), S1 = {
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
S1.node;
const qM = pe(S1), C1 = {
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
C1.node;
const KM = pe(C1), E1 = {
  name: "chart-line",
  size: 24,
  node: [
    ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
    ["path", { d: "m19 9-5 5-4-4-3 3", key: "2osh9i" }]
  ],
  aliases: ["line-chart"]
};
E1.node;
const QM = pe(E1), M1 = {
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
M1.node;
const ZM = pe(M1), N1 = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
N1.node;
const P1 = pe(N1), j1 = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
j1.node;
const R1 = pe(j1), I1 = {
  name: "chevron-left",
  size: 24,
  node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]]
};
I1.node;
const JM = pe(I1), T1 = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
T1.node;
const D1 = pe(T1), z1 = {
  name: "chevron-up",
  size: 24,
  node: [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]
};
z1.node;
const eN = pe(z1), A1 = {
  name: "chevrons-left-right",
  size: 24,
  node: [
    ["path", { d: "m9 7-5 5 5 5", key: "j5w590" }],
    ["path", { d: "m15 7 5 5-5 5", key: "1bl6da" }]
  ]
};
A1.node;
const tN = pe(A1), O1 = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
O1.node;
const Dh = pe(O1), $1 = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }]
  ],
  aliases: ["check-circle-2"]
};
$1.node;
const L1 = pe($1), F1 = {
  name: "circle-dot",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
  ]
};
F1.node;
const zh = pe(F1), H1 = {
  name: "circle-exclamation-point",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle", "circle-alert"]
};
H1.node;
const nN = pe(H1), V1 = {
  name: "circle-slash",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "9", x2: "15", y1: "15", y2: "9", key: "1dfufj" }]
  ]
};
V1.node;
const rN = pe(V1), B1 = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
B1.node;
const oN = pe(B1), U1 = {
  name: "code-xml",
  size: 24,
  node: [
    ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
    ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
    ["path", { d: "m14.5 4-5 16", key: "e7oirm" }]
  ],
  aliases: ["code-2"]
};
U1.node;
const iN = pe(U1), W1 = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
W1.node;
const Ah = pe(W1), Y1 = {
  name: "corner-down-right",
  size: 24,
  node: [
    ["path", { d: "m15 10 5 5-5 5", key: "qqa56n" }],
    ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12", key: "z08zvw" }]
  ]
};
Y1.node;
const sN = pe(Y1), G1 = {
  name: "diff",
  size: 24,
  node: [
    ["path", { d: "M12 3v14", key: "7cf3v8" }],
    ["path", { d: "M5 10h14", key: "elsbfy" }],
    ["path", { d: "M5 21h14", key: "11awu3" }]
  ]
};
G1.node;
const aN = pe(G1), X1 = {
  name: "divide",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "6", r: "1", key: "1bh7o1" }],
    ["line", { x1: "5", x2: "19", y1: "12", y2: "12", key: "13b5wn" }],
    ["circle", { cx: "12", cy: "18", r: "1", key: "lqb9t5" }]
  ]
};
X1.node;
const lN = pe(X1), q1 = {
  name: "download",
  size: 24,
  node: [
    ["path", { d: "M12 15V3", key: "m9g1x1" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }]
  ]
};
q1.node;
const cN = pe(q1), K1 = {
  name: "ellipsis-vertical",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
    ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
  ],
  aliases: ["more-vertical"]
};
K1.node;
const uN = pe(K1), Q1 = {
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
Q1.node;
const dN = pe(Q1), Z1 = {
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
Z1.node;
const fN = pe(Z1), J1 = {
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
J1.node;
const pN = pe(J1), ew = {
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
ew.node;
const hN = pe(ew), tw = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }]
  ]
};
tw.node;
const mN = pe(tw), nw = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
nw.node;
const gN = pe(nw), rw = {
  name: "git-merge",
  size: 24,
  node: [
    ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
    ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
    ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
  ]
};
rw.node;
const yN = pe(rw), ow = {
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
const cu = pe(ow), iw = {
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
const vN = pe(iw), sw = {
  name: "info",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 16v-4", key: "1dtifu" }],
    ["path", { d: "M12 8h.01", key: "e9boi3" }]
  ]
};
sw.node;
const xN = pe(sw), aw = {
  name: "layout-grid",
  size: 24,
  node: [
    ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
    ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
    ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
    ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
  ]
};
aw.node;
const wN = pe(aw), lw = {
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
lw.node;
const bN = pe(lw), cw = {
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
cw.node;
const kN = pe(cw), uw = {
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
uw.node;
const _N = pe(uw), dw = {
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
dw.node;
const SN = pe(dw), fw = {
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
fw.node;
const Up = pe(fw), pw = {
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
pw.node;
const CN = pe(pw), hw = {
  name: "lock",
  size: 24,
  node: [
    ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
    ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
  ]
};
hw.node;
const EN = pe(hw), mw = {
  name: "log-in",
  size: 24,
  node: [
    ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
    ["path", { d: "M15 12H3", key: "6jk70r" }],
    ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
  ]
};
mw.node;
const MN = pe(mw), gw = {
  name: "log-out",
  size: 24,
  node: [
    ["path", { d: "m16 17 5-5-5-5", key: "1bji2h" }],
    ["path", { d: "M21 12H9", key: "dn1m92" }],
    ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }]
  ]
};
gw.node;
const yw = pe(gw), vw = {
  name: "menu",
  size: 24,
  node: [
    ["path", { d: "M4 5h16", key: "1tepv9" }],
    ["path", { d: "M4 12h16", key: "1lakjw" }],
    ["path", { d: "M4 19h16", key: "1djgab" }]
  ]
};
vw.node;
const xw = pe(vw), ww = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
ww.node;
const NN = pe(ww), bw = {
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
bw.node;
const kw = pe(bw), _w = {
  name: "panel-left",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }]
  ],
  aliases: ["sidebar"]
};
_w.node;
const PN = pe(_w), Sw = {
  name: "percent",
  size: 24,
  node: [
    ["line", { x1: "19", x2: "5", y1: "5", y2: "19", key: "1x9vlm" }],
    ["circle", { cx: "6.5", cy: "6.5", r: "2.5", key: "4mh3h7" }],
    ["circle", { cx: "17.5", cy: "17.5", r: "2.5", key: "1mdrzq" }]
  ]
};
Sw.node;
const jN = pe(Sw), Cw = {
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
Cw.node;
const RN = pe(Cw), Ew = {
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
Ew.node;
const IN = pe(Ew), Mw = {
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
Mw.node;
const Nw = pe(Mw), Pw = {
  name: "plus",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }]
  ]
};
Pw.node;
const Ni = pe(Pw), jw = {
  name: "power-off",
  size: 24,
  node: [
    ["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15", key: "dxknvb" }],
    ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68", key: "1x7qb5" }],
    ["path", { d: "M12 2v4", key: "3427ic" }],
    ["path", { d: "m2 2 20 20", key: "1ooewy" }]
  ]
};
jw.node;
const TN = pe(jw), Rw = {
  name: "power",
  size: 24,
  node: [
    ["path", { d: "M12 2v10", key: "mnfbl" }],
    ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04", key: "obofu9" }]
  ]
};
Rw.node;
const DN = pe(Rw), Iw = {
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
Iw.node;
const zN = pe(Iw), Tw = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
Tw.node;
const AN = pe(Tw), Dw = {
  name: "repeat",
  size: 24,
  node: [
    ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
    ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
    ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
    ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
  ]
};
Dw.node;
const ON = pe(Dw), zw = {
  name: "rotate-ccw-clock",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
  ],
  aliases: ["history"]
};
zw.node;
const Aw = pe(zw), Ow = {
  name: "rotate-ccw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
  ]
};
Ow.node;
const $w = pe(Ow), Lw = {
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
Lw.node;
const $N = pe(Lw), Fw = {
  name: "scaling",
  size: 24,
  node: [
    ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
    ["path", { d: "M14 15H9v-5", key: "pi4jk9" }],
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M21 3 9 15", key: "15kdhq" }]
  ]
};
Fw.node;
const LN = pe(Fw), Hw = {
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
Hw.node;
const FN = pe(Hw), Vw = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ]
};
Vw.node;
const Oh = pe(Vw), Bw = {
  name: "settings-2",
  size: 24,
  node: [
    ["path", { d: "M14 17H5", key: "gfn3mx" }],
    ["path", { d: "M19 7h-9", key: "6i9tg" }],
    ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
    ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
  ]
};
Bw.node;
const HN = pe(Bw), Uw = {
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
Uw.node;
const VN = pe(Uw), Ww = {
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
Ww.node;
const BN = pe(Ww), Yw = {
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
Yw.node;
const Gw = pe(Yw), Xw = {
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
Xw.node;
const UN = pe(Xw), qw = {
  name: "split",
  size: 24,
  node: [
    ["path", { d: "M16 3h5v5", key: "1806ms" }],
    ["path", { d: "M8 3H3v5", key: "15dfkv" }],
    ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3", key: "1qrqzj" }],
    ["path", { d: "m15 9 6-6", key: "ko1vev" }]
  ]
};
qw.node;
const WN = pe(qw), Kw = {
  name: "square-function",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
    ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3", key: "m1af9g" }],
    ["path", { d: "M9 11.2h5.7", key: "3zgcl2" }]
  ],
  aliases: ["function-square"]
};
Kw.node;
const YN = pe(Kw), Qw = {
  name: "square",
  size: 24,
  node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
};
Qw.node;
const GN = pe(Qw), Zw = {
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
Zw.node;
const $h = pe(Zw), Jw = {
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
Jw.node;
const XN = pe(Jw), eb = {
  name: "table-properties",
  size: 24,
  node: [
    ["path", { d: "M15 3v18", key: "14nvp0" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M21 9H3", key: "1338ky" }],
    ["path", { d: "M21 15H3", key: "9uk58r" }]
  ]
};
eb.node;
const qN = pe(eb), tb = {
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
tb.node;
const KN = pe(tb), nb = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
  ]
};
nb.node;
const QN = pe(nb), rb = {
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
rb.node;
const ZN = pe(rb), ob = {
  name: "thermometer",
  size: 24,
  node: [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]]
};
ob.node;
const JN = pe(ob), ib = {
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
ib.node;
const e4 = pe(ib), sb = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
  ]
};
sb.node;
const t4 = pe(sb), ab = {
  name: "toggle-left",
  size: 24,
  node: [
    ["circle", { cx: "9", cy: "12", r: "3", key: "u3jwor" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
ab.node;
const n4 = pe(ab), lb = {
  name: "toggle-right",
  size: 24,
  node: [
    ["circle", { cx: "15", cy: "12", r: "3", key: "1afu0r" }],
    ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "7", key: "g7kal2" }]
  ]
};
lb.node;
const uu = pe(lb), cb = {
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
cb.node;
const r4 = pe(cb), ub = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
  ]
};
ub.node;
const o4 = pe(ub), db = {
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
db.node;
const fb = pe(db), pb = {
  name: "triangle",
  size: 24,
  node: [
    [
      "path",
      { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z", key: "14u9p9" }
    ]
  ]
};
pb.node;
const i4 = pe(pb), hb = {
  name: "type",
  size: 24,
  node: [
    ["path", { d: "M12 4v16", key: "1654pz" }],
    ["path", { d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2", key: "e0r10z" }],
    ["path", { d: "M9 20h6", key: "s66wpe" }]
  ]
};
hb.node;
const Ha = pe(hb), mb = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
mb.node;
const s4 = pe(mb), gb = {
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
gb.node;
const a4 = pe(gb), yb = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
yb.node;
const l4 = pe(yb), vb = {
  name: "user",
  size: 24,
  node: [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
  ]
};
vb.node;
const $y = pe(vb), xb = {
  name: "waves-horizontal",
  size: 24,
  node: [
    ["path", { d: "M2 12q2.5 2 5 0t5 0 5 0 5 0", key: "8ddzzs" }],
    ["path", { d: "M2 19q2.5 2 5 0t5 0 5 0 5 0", key: "1wj4st" }],
    ["path", { d: "M2 5q2.5 2 5 0t5 0 5 0 5 0", key: "69x50u" }]
  ],
  aliases: ["waves"]
};
xb.node;
const c4 = pe(xb), wb = {
  name: "workflow",
  size: 24,
  node: [
    ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
  ]
};
wb.node;
const bb = pe(wb), kb = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
kb.node;
const kr = pe(kb), _b = {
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
_b.node;
const Wp = pe(_b);
function St(e) {
  if (typeof e == "string" || typeof e == "number") return "" + e;
  let t = "";
  if (Array.isArray(e))
    for (let r = 0, i; r < e.length; r++)
      (i = St(e[r])) !== "" && (t += (t && " ") + i);
  else
    for (let r in e)
      e[r] && (t += (t && " ") + r);
  return t;
}
var u4 = { value: () => {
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
function d4(e, t) {
  return e.trim().split(/^|\s+/).map(function(r) {
    var i = "", s = r.indexOf(".");
    if (s >= 0 && (i = r.slice(s + 1), r = r.slice(0, s)), r && !t.hasOwnProperty(r)) throw new Error("unknown type: " + r);
    return { type: r, name: i };
  });
}
Zc.prototype = Du.prototype = {
  constructor: Zc,
  on: function(e, t) {
    var r = this._, i = d4(e + "", r), s, a = -1, l = i.length;
    if (arguments.length < 2) {
      for (; ++a < l; ) if ((s = (e = i[a]).type) && (s = f4(r[s], e.name))) return s;
      return;
    }
    if (t != null && typeof t != "function") throw new Error("invalid callback: " + t);
    for (; ++a < l; )
      if (s = (e = i[a]).type) r[s] = Ly(r[s], e.name, t);
      else if (t == null) for (s in r) r[s] = Ly(r[s], e.name, null);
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
function f4(e, t) {
  for (var r = 0, i = e.length, s; r < i; ++r)
    if ((s = e[r]).name === t)
      return s.value;
}
function Ly(e, t, r) {
  for (var i = 0, s = e.length; i < s; ++i)
    if (e[i].name === t) {
      e[i] = u4, e = e.slice(0, i).concat(e.slice(i + 1));
      break;
    }
  return r != null && e.push({ name: t, value: r }), e;
}
var Yp = "http://www.w3.org/1999/xhtml", Fy = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Yp,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function zu(e) {
  var t = e += "", r = t.indexOf(":");
  return r >= 0 && (t = e.slice(0, r)) !== "xmlns" && (e = e.slice(r + 1)), Fy.hasOwnProperty(t) ? { space: Fy[t], local: e } : e;
}
function p4(e) {
  return function() {
    var t = this.ownerDocument, r = this.namespaceURI;
    return r === Yp && t.documentElement.namespaceURI === Yp ? t.createElement(e) : t.createElementNS(r, e);
  };
}
function h4(e) {
  return function() {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Sb(e) {
  var t = zu(e);
  return (t.local ? h4 : p4)(t);
}
function m4() {
}
function Lh(e) {
  return e == null ? m4 : function() {
    return this.querySelector(e);
  };
}
function g4(e) {
  typeof e != "function" && (e = Lh(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], l = a.length, u = i[s] = new Array(l), p, f, m = 0; m < l; ++m)
      (p = a[m]) && (f = e.call(p, p.__data__, m, a)) && ("__data__" in p && (f.__data__ = p.__data__), u[m] = f);
  return new Nn(i, this._parents);
}
function y4(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function v4() {
  return [];
}
function Cb(e) {
  return e == null ? v4 : function() {
    return this.querySelectorAll(e);
  };
}
function x4(e) {
  return function() {
    return y4(e.apply(this, arguments));
  };
}
function w4(e) {
  typeof e == "function" ? e = x4(e) : e = Cb(e);
  for (var t = this._groups, r = t.length, i = [], s = [], a = 0; a < r; ++a)
    for (var l = t[a], u = l.length, p, f = 0; f < u; ++f)
      (p = l[f]) && (i.push(e.call(p, p.__data__, f, l)), s.push(p));
  return new Nn(i, s);
}
function Eb(e) {
  return function() {
    return this.matches(e);
  };
}
function Mb(e) {
  return function(t) {
    return t.matches(e);
  };
}
var b4 = Array.prototype.find;
function k4(e) {
  return function() {
    return b4.call(this.children, e);
  };
}
function _4() {
  return this.firstElementChild;
}
function S4(e) {
  return this.select(e == null ? _4 : k4(typeof e == "function" ? e : Mb(e)));
}
var C4 = Array.prototype.filter;
function E4() {
  return Array.from(this.children);
}
function M4(e) {
  return function() {
    return C4.call(this.children, e);
  };
}
function N4(e) {
  return this.selectAll(e == null ? E4 : M4(typeof e == "function" ? e : Mb(e)));
}
function P4(e) {
  typeof e != "function" && (e = Eb(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], l = a.length, u = i[s] = [], p, f = 0; f < l; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new Nn(i, this._parents);
}
function Nb(e) {
  return new Array(e.length);
}
function j4() {
  return new Nn(this._enter || this._groups.map(Nb), this._parents);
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
function R4(e) {
  return function() {
    return e;
  };
}
function I4(e, t, r, i, s, a) {
  for (var l = 0, u, p = t.length, f = a.length; l < f; ++l)
    (u = t[l]) ? (u.__data__ = a[l], i[l] = u) : r[l] = new du(e, a[l]);
  for (; l < p; ++l)
    (u = t[l]) && (s[l] = u);
}
function T4(e, t, r, i, s, a, l) {
  var u, p, f = /* @__PURE__ */ new Map(), m = t.length, g = a.length, y = new Array(m), v;
  for (u = 0; u < m; ++u)
    (p = t[u]) && (y[u] = v = l.call(p, p.__data__, u, t) + "", f.has(v) ? s[u] = p : f.set(v, p));
  for (u = 0; u < g; ++u)
    v = l.call(e, a[u], u, a) + "", (p = f.get(v)) ? (i[u] = p, p.__data__ = a[u], f.delete(v)) : r[u] = new du(e, a[u]);
  for (u = 0; u < m; ++u)
    (p = t[u]) && f.get(y[u]) === p && (s[u] = p);
}
function D4(e) {
  return e.__data__;
}
function z4(e, t) {
  if (!arguments.length) return Array.from(this, D4);
  var r = t ? T4 : I4, i = this._parents, s = this._groups;
  typeof e != "function" && (e = R4(e));
  for (var a = s.length, l = new Array(a), u = new Array(a), p = new Array(a), f = 0; f < a; ++f) {
    var m = i[f], g = s[f], y = g.length, v = A4(e.call(m, m && m.__data__, f, i)), b = v.length, _ = u[f] = new Array(b), k = l[f] = new Array(b), C = p[f] = new Array(y);
    r(m, g, _, k, C, v, t);
    for (var N = 0, E = 0, M, D; N < b; ++N)
      if (M = _[N]) {
        for (N >= E && (E = N + 1); !(D = k[E]) && ++E < b; ) ;
        M._next = D || null;
      }
  }
  return l = new Nn(l, i), l._enter = u, l._exit = p, l;
}
function A4(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function O4() {
  return new Nn(this._exit || this._groups.map(Nb), this._parents);
}
function $4(e, t, r) {
  var i = this.enter(), s = this, a = this.exit();
  return typeof e == "function" ? (i = e(i), i && (i = i.selection())) : i = i.append(e + ""), t != null && (s = t(s), s && (s = s.selection())), r == null ? a.remove() : r(a), i && s ? i.merge(s).order() : s;
}
function L4(e) {
  for (var t = e.selection ? e.selection() : e, r = this._groups, i = t._groups, s = r.length, a = i.length, l = Math.min(s, a), u = new Array(s), p = 0; p < l; ++p)
    for (var f = r[p], m = i[p], g = f.length, y = u[p] = new Array(g), v, b = 0; b < g; ++b)
      (v = f[b] || m[b]) && (y[b] = v);
  for (; p < s; ++p)
    u[p] = r[p];
  return new Nn(u, this._parents);
}
function F4() {
  for (var e = this._groups, t = -1, r = e.length; ++t < r; )
    for (var i = e[t], s = i.length - 1, a = i[s], l; --s >= 0; )
      (l = i[s]) && (a && l.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(l, a), a = l);
  return this;
}
function H4(e) {
  e || (e = V4);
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
function V4(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function B4() {
  var e = arguments[0];
  return arguments[0] = this, e.apply(null, arguments), this;
}
function U4() {
  return Array.from(this);
}
function W4() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length; s < a; ++s) {
      var l = i[s];
      if (l) return l;
    }
  return null;
}
function Y4() {
  let e = 0;
  for (const t of this) ++e;
  return e;
}
function G4() {
  return !this.node();
}
function X4(e) {
  for (var t = this._groups, r = 0, i = t.length; r < i; ++r)
    for (var s = t[r], a = 0, l = s.length, u; a < l; ++a)
      (u = s[a]) && e.call(u, u.__data__, a, s);
  return this;
}
function q4(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function K4(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Q4(e, t) {
  return function() {
    this.setAttribute(e, t);
  };
}
function Z4(e, t) {
  return function() {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function J4(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttribute(e) : this.setAttribute(e, r);
  };
}
function eP(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.removeAttributeNS(e.space, e.local) : this.setAttributeNS(e.space, e.local, r);
  };
}
function tP(e, t) {
  var r = zu(e);
  if (arguments.length < 2) {
    var i = this.node();
    return r.local ? i.getAttributeNS(r.space, r.local) : i.getAttribute(r);
  }
  return this.each((t == null ? r.local ? K4 : q4 : typeof t == "function" ? r.local ? eP : J4 : r.local ? Z4 : Q4)(r, t));
}
function Pb(e) {
  return e.ownerDocument && e.ownerDocument.defaultView || e.document && e || e.defaultView;
}
function nP(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function rP(e, t, r) {
  return function() {
    this.style.setProperty(e, t, r);
  };
}
function oP(e, t, r) {
  return function() {
    var i = t.apply(this, arguments);
    i == null ? this.style.removeProperty(e) : this.style.setProperty(e, i, r);
  };
}
function iP(e, t, r) {
  return arguments.length > 1 ? this.each((t == null ? nP : typeof t == "function" ? oP : rP)(e, t, r ?? "")) : Ns(this.node(), e);
}
function Ns(e, t) {
  return e.style.getPropertyValue(t) || Pb(e).getComputedStyle(e, null).getPropertyValue(t);
}
function sP(e) {
  return function() {
    delete this[e];
  };
}
function aP(e, t) {
  return function() {
    this[e] = t;
  };
}
function lP(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? delete this[e] : this[e] = r;
  };
}
function cP(e, t) {
  return arguments.length > 1 ? this.each((t == null ? sP : typeof t == "function" ? lP : aP)(e, t)) : this.node()[e];
}
function jb(e) {
  return e.trim().split(/^|\s+/);
}
function Fh(e) {
  return e.classList || new Rb(e);
}
function Rb(e) {
  this._node = e, this._names = jb(e.getAttribute("class") || "");
}
Rb.prototype = {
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
function Ib(e, t) {
  for (var r = Fh(e), i = -1, s = t.length; ++i < s; ) r.add(t[i]);
}
function Tb(e, t) {
  for (var r = Fh(e), i = -1, s = t.length; ++i < s; ) r.remove(t[i]);
}
function uP(e) {
  return function() {
    Ib(this, e);
  };
}
function dP(e) {
  return function() {
    Tb(this, e);
  };
}
function fP(e, t) {
  return function() {
    (t.apply(this, arguments) ? Ib : Tb)(this, e);
  };
}
function pP(e, t) {
  var r = jb(e + "");
  if (arguments.length < 2) {
    for (var i = Fh(this.node()), s = -1, a = r.length; ++s < a; ) if (!i.contains(r[s])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? fP : t ? uP : dP)(r, t));
}
function hP() {
  this.textContent = "";
}
function mP(e) {
  return function() {
    this.textContent = e;
  };
}
function gP(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function yP(e) {
  return arguments.length ? this.each(e == null ? hP : (typeof e == "function" ? gP : mP)(e)) : this.node().textContent;
}
function vP() {
  this.innerHTML = "";
}
function xP(e) {
  return function() {
    this.innerHTML = e;
  };
}
function wP(e) {
  return function() {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function bP(e) {
  return arguments.length ? this.each(e == null ? vP : (typeof e == "function" ? wP : xP)(e)) : this.node().innerHTML;
}
function kP() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function _P() {
  return this.each(kP);
}
function SP() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function CP() {
  return this.each(SP);
}
function EP(e) {
  var t = typeof e == "function" ? e : Sb(e);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function MP() {
  return null;
}
function NP(e, t) {
  var r = typeof e == "function" ? e : Sb(e), i = t == null ? MP : typeof t == "function" ? t : Lh(t);
  return this.select(function() {
    return this.insertBefore(r.apply(this, arguments), i.apply(this, arguments) || null);
  });
}
function PP() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function jP() {
  return this.each(PP);
}
function RP() {
  var e = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function IP() {
  var e = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function TP(e) {
  return this.select(e ? IP : RP);
}
function DP(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function zP(e) {
  return function(t) {
    e.call(this, t, this.__data__);
  };
}
function AP(e) {
  return e.trim().split(/^|\s+/).map(function(t) {
    var r = "", i = t.indexOf(".");
    return i >= 0 && (r = t.slice(i + 1), t = t.slice(0, i)), { type: t, name: r };
  });
}
function OP(e) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var r = 0, i = -1, s = t.length, a; r < s; ++r)
        a = t[r], (!e.type || a.type === e.type) && a.name === e.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++i] = a;
      ++i ? t.length = i : delete this.__on;
    }
  };
}
function $P(e, t, r) {
  return function() {
    var i = this.__on, s, a = zP(t);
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
function LP(e, t, r) {
  var i = AP(e + ""), s, a = i.length, l;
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
  for (u = t ? $P : OP, s = 0; s < a; ++s) this.each(u(i[s], t, r));
  return this;
}
function Db(e, t, r) {
  var i = Pb(e), s = i.CustomEvent;
  typeof s == "function" ? s = new s(t, r) : (s = i.document.createEvent("Event"), r ? (s.initEvent(t, r.bubbles, r.cancelable), s.detail = r.detail) : s.initEvent(t, !1, !1)), e.dispatchEvent(s);
}
function FP(e, t) {
  return function() {
    return Db(this, e, t);
  };
}
function HP(e, t) {
  return function() {
    return Db(this, e, t.apply(this, arguments));
  };
}
function VP(e, t) {
  return this.each((typeof t == "function" ? HP : FP)(e, t));
}
function* BP() {
  for (var e = this._groups, t = 0, r = e.length; t < r; ++t)
    for (var i = e[t], s = 0, a = i.length, l; s < a; ++s)
      (l = i[s]) && (yield l);
}
var zb = [null];
function Nn(e, t) {
  this._groups = e, this._parents = t;
}
function ol() {
  return new Nn([[document.documentElement]], zb);
}
function UP() {
  return this;
}
Nn.prototype = ol.prototype = {
  constructor: Nn,
  select: g4,
  selectAll: w4,
  selectChild: S4,
  selectChildren: N4,
  filter: P4,
  data: z4,
  enter: j4,
  exit: O4,
  join: $4,
  merge: L4,
  selection: UP,
  order: F4,
  sort: H4,
  call: B4,
  nodes: U4,
  node: W4,
  size: Y4,
  empty: G4,
  each: X4,
  attr: tP,
  style: iP,
  property: cP,
  classed: pP,
  text: yP,
  html: bP,
  raise: _P,
  lower: CP,
  append: EP,
  insert: NP,
  remove: jP,
  clone: TP,
  datum: DP,
  on: LP,
  dispatch: VP,
  [Symbol.iterator]: BP
};
function Mn(e) {
  return typeof e == "string" ? new Nn([[document.querySelector(e)]], [document.documentElement]) : new Nn([[e]], zb);
}
var WP = 0;
function Hy() {
  this._ = "@" + (++WP).toString(36);
}
Hy.prototype = {
  constructor: Hy,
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
function YP(e) {
  let t;
  for (; t = e.sourceEvent; ) e = t;
  return e;
}
function Zn(e, t) {
  if (e = YP(e), t === void 0 && (t = e.currentTarget), t) {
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
const GP = { passive: !1 }, Va = { capture: !0, passive: !1 };
function ap(e) {
  e.stopImmediatePropagation();
}
function ks(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Ab(e) {
  var t = e.document.documentElement, r = Mn(e).on("dragstart.drag", ks, Va);
  "onselectstart" in t ? r.on("selectstart.drag", ks, Va) : (t.__noselect = t.style.MozUserSelect, t.style.MozUserSelect = "none");
}
function Ob(e, t) {
  var r = e.document.documentElement, i = Mn(e).on("dragstart.drag", null);
  t && (i.on("click.drag", ks, Va), setTimeout(function() {
    i.on("click.drag", null);
  }, 0)), "onselectstart" in r ? i.on("selectstart.drag", null) : (r.style.MozUserSelect = r.__noselect, delete r.__noselect);
}
var Mc = (e) => () => e;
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
function XP(e) {
  return !e.ctrlKey && !e.button;
}
function qP() {
  return this.parentNode;
}
function KP(e, t) {
  return t ?? { x: e.x, y: e.y };
}
function QP() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function $b() {
  var e = XP, t = qP, r = KP, i = QP, s = {}, a = Du("start", "drag", "end"), l = 0, u, p, f, m, g = 0;
  function y(M) {
    M.on("mousedown.drag", v).filter(i).on("touchstart.drag", k).on("touchmove.drag", C, GP).on("touchend.drag touchcancel.drag", N).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  function v(M, D) {
    if (!(m || !e.call(this, M, D))) {
      var P = E(this, t.call(this, M, D), M, D, "mouse");
      P && (Mn(M.view).on("mousemove.drag", b, Va).on("mouseup.drag", _, Va), Ab(M.view), ap(M), f = !1, u = M.clientX, p = M.clientY, P("start", M));
    }
  }
  function b(M) {
    if (ks(M), !f) {
      var D = M.clientX - u, P = M.clientY - p;
      f = D * D + P * P > g;
    }
    s.mouse("drag", M);
  }
  function _(M) {
    Mn(M.view).on("mousemove.drag mouseup.drag", null), Ob(M.view, f), ks(M), s.mouse("end", M);
  }
  function k(M, D) {
    if (e.call(this, M, D)) {
      var P = M.changedTouches, z = t.call(this, M, D), $ = P.length, F, J;
      for (F = 0; F < $; ++F)
        (J = E(this, z, M, D, P[F].identifier, P[F])) && (ap(M), J("start", M, P[F]));
    }
  }
  function C(M) {
    var D = M.changedTouches, P = D.length, z, $;
    for (z = 0; z < P; ++z)
      ($ = s[D[z].identifier]) && (ks(M), $("drag", M, D[z]));
  }
  function N(M) {
    var D = M.changedTouches, P = D.length, z, $;
    for (m && clearTimeout(m), m = setTimeout(function() {
      m = null;
    }, 500), z = 0; z < P; ++z)
      ($ = s[D[z].identifier]) && (ap(M), $("end", M, D[z]));
  }
  function E(M, D, P, z, $, F) {
    var J = a.copy(), Y = Zn(F || P, D), te, W, R;
    if ((R = r.call(M, new Gp("beforestart", {
      sourceEvent: P,
      target: y,
      identifier: $,
      active: l,
      x: Y[0],
      y: Y[1],
      dx: 0,
      dy: 0,
      dispatch: J
    }), z)) != null)
      return te = R.x - Y[0] || 0, W = R.y - Y[1] || 0, function V(H, U, T) {
        var L = Y, O;
        switch (H) {
          case "start":
            s[$] = V, O = l++;
            break;
          case "end":
            delete s[$], --l;
          // falls through
          case "drag":
            Y = Zn(T || U, D), O = l;
            break;
        }
        J.call(
          H,
          M,
          new Gp(H, {
            sourceEvent: U,
            subject: R,
            target: y,
            identifier: $,
            active: O,
            x: Y[0] + te,
            y: Y[1] + W,
            dx: Y[0] - L[0],
            dy: Y[1] - L[1],
            dispatch: J
          }),
          z
        );
      };
  }
  return y.filter = function(M) {
    return arguments.length ? (e = typeof M == "function" ? M : Mc(!!M), y) : e;
  }, y.container = function(M) {
    return arguments.length ? (t = typeof M == "function" ? M : Mc(M), y) : t;
  }, y.subject = function(M) {
    return arguments.length ? (r = typeof M == "function" ? M : Mc(M), y) : r;
  }, y.touchable = function(M) {
    return arguments.length ? (i = typeof M == "function" ? M : Mc(!!M), y) : i;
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
function il(e, t) {
  var r = Object.create(e.prototype);
  for (var i in t) r[i] = t[i];
  return r;
}
function zo() {
}
var mi = 0.7, Ps = 1 / mi, _s = "\\s*([+-]?\\d+)\\s*", Ba = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", vr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", ZP = /^#([0-9a-f]{3,8})$/, JP = new RegExp(`^rgb\\(${_s},${_s},${_s}\\)$`), e5 = new RegExp(`^rgb\\(${vr},${vr},${vr}\\)$`), t5 = new RegExp(`^rgba\\(${_s},${_s},${_s},${Ba}\\)$`), n5 = new RegExp(`^rgba\\(${vr},${vr},${vr},${Ba}\\)$`), r5 = new RegExp(`^hsl\\(${Ba},${vr},${vr}\\)$`), o5 = new RegExp(`^hsla\\(${Ba},${vr},${vr},${Ba}\\)$`), Vy = {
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
  hex: By,
  // Deprecated! Use color.formatHex.
  formatHex: By,
  formatHex8: i5,
  formatHsl: s5,
  formatRgb: Uy,
  toString: Uy
});
function By() {
  return this.rgb().formatHex();
}
function i5() {
  return this.rgb().formatHex8();
}
function s5() {
  return Lb(this).formatHsl();
}
function Uy() {
  return this.rgb().formatRgb();
}
function gi(e) {
  var t, r;
  return e = (e + "").trim().toLowerCase(), (t = ZP.exec(e)) ? (r = t[1].length, t = parseInt(t[1], 16), r === 6 ? Wy(t) : r === 3 ? new $t(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : r === 8 ? Nc(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : r === 4 ? Nc(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = JP.exec(e)) ? new $t(t[1], t[2], t[3], 1) : (t = e5.exec(e)) ? new $t(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = t5.exec(e)) ? Nc(t[1], t[2], t[3], t[4]) : (t = n5.exec(e)) ? Nc(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = r5.exec(e)) ? Xy(t[1], t[2] / 100, t[3] / 100, 1) : (t = o5.exec(e)) ? Xy(t[1], t[2] / 100, t[3] / 100, t[4]) : Vy.hasOwnProperty(e) ? Wy(Vy[e]) : e === "transparent" ? new $t(NaN, NaN, NaN, 0) : null;
}
function Wy(e) {
  return new $t(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Nc(e, t, r, i) {
  return i <= 0 && (e = t = r = NaN), new $t(e, t, r, i);
}
function Hh(e) {
  return e instanceof zo || (e = gi(e)), e ? (e = e.rgb(), new $t(e.r, e.g, e.b, e.opacity)) : new $t();
}
function Xp(e, t, r, i) {
  return arguments.length === 1 ? Hh(e) : new $t(e, t, r, i ?? 1);
}
function $t(e, t, r, i) {
  this.r = +e, this.g = +t, this.b = +r, this.opacity = +i;
}
Ls($t, Xp, il(zo, {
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
  hex: Yy,
  // Deprecated! Use color.formatHex.
  formatHex: Yy,
  formatHex8: a5,
  formatRgb: Gy,
  toString: Gy
}));
function Yy() {
  return `#${ui(this.r)}${ui(this.g)}${ui(this.b)}`;
}
function a5() {
  return `#${ui(this.r)}${ui(this.g)}${ui(this.b)}${ui((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Gy() {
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
function Xy(e, t, r, i) {
  return i <= 0 ? e = t = r = NaN : r <= 0 || r >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Jn(e, t, r, i);
}
function Lb(e) {
  if (e instanceof Jn) return new Jn(e.h, e.s, e.l, e.opacity);
  if (e instanceof zo || (e = gi(e)), !e) return new Jn();
  if (e instanceof Jn) return e;
  e = e.rgb();
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = Math.min(t, r, i), a = Math.max(t, r, i), l = NaN, u = a - s, p = (a + s) / 2;
  return u ? (t === a ? l = (r - i) / u + (r < i) * 6 : r === a ? l = (i - t) / u + 2 : l = (t - r) / u + 4, u /= p < 0.5 ? a + s : 2 - a - s, l *= 60) : u = p > 0 && p < 1 ? 0 : l, new Jn(l, u, p, e.opacity);
}
function l5(e, t, r, i) {
  return arguments.length === 1 ? Lb(e) : new Jn(e, t, r, i ?? 1);
}
function Jn(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
Ls(Jn, l5, il(zo, {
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
    return new Jn(qy(this.h), Pc(this.s), Pc(this.l), fu(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = fu(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${qy(this.h)}, ${Pc(this.s) * 100}%, ${Pc(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function qy(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Pc(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function lp(e, t, r) {
  return (e < 60 ? t + (r - t) * e / 60 : e < 180 ? r : e < 240 ? t + (r - t) * (240 - e) / 60 : t) * 255;
}
const Fb = Math.PI / 180, Hb = 180 / Math.PI, pu = 18, Vb = 0.96422, Bb = 1, Ub = 0.82521, Wb = 4 / 29, Ss = 6 / 29, Yb = 3 * Ss * Ss, c5 = Ss * Ss * Ss;
function Gb(e) {
  if (e instanceof xr) return new xr(e.l, e.a, e.b, e.opacity);
  if (e instanceof Fr) return Xb(e);
  e instanceof $t || (e = Hh(e));
  var t = fp(e.r), r = fp(e.g), i = fp(e.b), s = cp((0.2225045 * t + 0.7168786 * r + 0.0606169 * i) / Bb), a, l;
  return t === r && r === i ? a = l = s : (a = cp((0.4360747 * t + 0.3850649 * r + 0.1430804 * i) / Vb), l = cp((0.0139322 * t + 0.0971045 * r + 0.7141733 * i) / Ub)), new xr(116 * s - 16, 500 * (a - s), 200 * (s - l), e.opacity);
}
function u5(e, t, r, i) {
  return arguments.length === 1 ? Gb(e) : new xr(e, t, r, i ?? 1);
}
function xr(e, t, r, i) {
  this.l = +e, this.a = +t, this.b = +r, this.opacity = +i;
}
Ls(xr, u5, il(zo, {
  brighter(e) {
    return new xr(this.l + pu * (e ?? 1), this.a, this.b, this.opacity);
  },
  darker(e) {
    return new xr(this.l - pu * (e ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, r = isNaN(this.b) ? e : e - this.b / 200;
    return t = Vb * up(t), e = Bb * up(e), r = Ub * up(r), new $t(
      dp(3.1338561 * t - 1.6168667 * e - 0.4906146 * r),
      dp(-0.9787684 * t + 1.9161415 * e + 0.033454 * r),
      dp(0.0719453 * t - 0.2289914 * e + 1.4052427 * r),
      this.opacity
    );
  }
}));
function cp(e) {
  return e > c5 ? Math.pow(e, 1 / 3) : e / Yb + Wb;
}
function up(e) {
  return e > Ss ? e * e * e : Yb * (e - Wb);
}
function dp(e) {
  return 255 * (e <= 31308e-7 ? 12.92 * e : 1.055 * Math.pow(e, 1 / 2.4) - 0.055);
}
function fp(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function d5(e) {
  if (e instanceof Fr) return new Fr(e.h, e.c, e.l, e.opacity);
  if (e instanceof xr || (e = Gb(e)), e.a === 0 && e.b === 0) return new Fr(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * Hb;
  return new Fr(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function f5(e, t, r, i) {
  return arguments.length === 1 ? d5(e) : new Fr(e, t, r, i ?? 1);
}
function Fr(e, t, r, i) {
  this.h = +e, this.c = +t, this.l = +r, this.opacity = +i;
}
function Xb(e) {
  if (isNaN(e.h)) return new xr(e.l, 0, 0, e.opacity);
  var t = e.h * Fb;
  return new xr(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Ls(Fr, f5, il(zo, {
  brighter(e) {
    return new Fr(this.h, this.c, this.l + pu * (e ?? 1), this.opacity);
  },
  darker(e) {
    return new Fr(this.h, this.c, this.l - pu * (e ?? 1), this.opacity);
  },
  rgb() {
    return Xb(this).rgb();
  }
}));
var qb = -0.14861, Vh = 1.78277, Bh = -0.29227, Au = -0.90649, Ua = 1.97294, Ky = Ua * Au, Qy = Ua * Vh, Zy = Vh * Bh - Au * qb;
function p5(e) {
  if (e instanceof fi) return new fi(e.h, e.s, e.l, e.opacity);
  e instanceof $t || (e = Hh(e));
  var t = e.r / 255, r = e.g / 255, i = e.b / 255, s = (Zy * i + Ky * t - Qy * r) / (Zy + Ky - Qy), a = i - s, l = (Ua * (r - s) - Bh * a) / Au, u = Math.sqrt(l * l + a * a) / (Ua * s * (1 - s)), p = u ? Math.atan2(l, a) * Hb - 120 : NaN;
  return new fi(p < 0 ? p + 360 : p, u, s, e.opacity);
}
function qp(e, t, r, i) {
  return arguments.length === 1 ? p5(e) : new fi(e, t, r, i ?? 1);
}
function fi(e, t, r, i) {
  this.h = +e, this.s = +t, this.l = +r, this.opacity = +i;
}
Ls(fi, qp, il(zo, {
  brighter(e) {
    return e = e == null ? Ps : Math.pow(Ps, e), new fi(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? mi : Math.pow(mi, e), new fi(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = isNaN(this.h) ? 0 : (this.h + 120) * Fb, t = +this.l, r = isNaN(this.s) ? 0 : this.s * t * (1 - t), i = Math.cos(e), s = Math.sin(e);
    return new $t(
      255 * (t + r * (qb * i + Vh * s)),
      255 * (t + r * (Bh * i + Au * s)),
      255 * (t + r * (Ua * i)),
      this.opacity
    );
  }
}));
var Ou = (e) => () => e;
function Kb(e, t) {
  return function(r) {
    return e + r * t;
  };
}
function h5(e, t, r) {
  return e = Math.pow(e, r), t = Math.pow(t, r) - e, r = 1 / r, function(i) {
    return Math.pow(e + i * t, r);
  };
}
function m5(e, t) {
  var r = t - e;
  return r ? Kb(e, r > 180 || r < -180 ? r - 360 * Math.round(r / 360) : r) : Ou(isNaN(e) ? t : e);
}
function g5(e) {
  return (e = +e) == 1 ? Cs : function(t, r) {
    return r - t ? h5(t, r, e) : Ou(isNaN(t) ? r : t);
  };
}
function Cs(e, t) {
  var r = t - e;
  return r ? Kb(e, r) : Ou(isNaN(e) ? t : e);
}
var hu = (function e(t) {
  var r = g5(t);
  function i(s, a) {
    var l = r((s = Xp(s)).r, (a = Xp(a)).r), u = r(s.g, a.g), p = r(s.b, a.b), f = Cs(s.opacity, a.opacity);
    return function(m) {
      return s.r = l(m), s.g = u(m), s.b = p(m), s.opacity = f(m), s + "";
    };
  }
  return i.gamma = e, i;
})(1);
function y5(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0, i = t.slice(), s;
  return function(a) {
    for (s = 0; s < r; ++s) i[s] = e[s] * (1 - a) + t[s] * a;
    return i;
  };
}
function v5(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function x5(e, t) {
  var r = t ? t.length : 0, i = e ? Math.min(r, e.length) : 0, s = new Array(i), a = new Array(r), l;
  for (l = 0; l < i; ++l) s[l] = $a(e[l], t[l]);
  for (; l < r; ++l) a[l] = t[l];
  return function(u) {
    for (l = 0; l < i; ++l) a[l] = s[l](u);
    return a;
  };
}
function w5(e, t) {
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
function b5(e, t) {
  var r = {}, i = {}, s;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (s in t)
    s in e ? r[s] = $a(e[s], t[s]) : i[s] = t[s];
  return function(a) {
    for (s in r) i[s] = r[s](a);
    return i;
  };
}
var Kp = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, pp = new RegExp(Kp.source, "g");
function k5(e) {
  return function() {
    return e;
  };
}
function _5(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Qb(e, t) {
  var r = Kp.lastIndex = pp.lastIndex = 0, i, s, a, l = -1, u = [], p = [];
  for (e = e + "", t = t + ""; (i = Kp.exec(e)) && (s = pp.exec(t)); )
    (a = s.index) > r && (a = t.slice(r, a), u[l] ? u[l] += a : u[++l] = a), (i = i[0]) === (s = s[0]) ? u[l] ? u[l] += s : u[++l] = s : (u[++l] = null, p.push({ i: l, x: mr(i, s) })), r = pp.lastIndex;
  return r < t.length && (a = t.slice(r), u[l] ? u[l] += a : u[++l] = a), u.length < 2 ? p[0] ? _5(p[0].x) : k5(t) : (t = p.length, function(f) {
    for (var m = 0, g; m < t; ++m) u[(g = p[m]).i] = g.x(f);
    return u.join("");
  });
}
function $a(e, t) {
  var r = typeof t, i;
  return t == null || r === "boolean" ? Ou(t) : (r === "number" ? mr : r === "string" ? (i = gi(t)) ? (t = i, hu) : Qb : t instanceof gi ? hu : t instanceof Date ? w5 : v5(t) ? y5 : Array.isArray(t) ? x5 : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? b5 : mr)(e, t);
}
var Jy = 180 / Math.PI, Qp = {
  translateX: 0,
  translateY: 0,
  rotate: 0,
  skewX: 0,
  scaleX: 1,
  scaleY: 1
};
function Zb(e, t, r, i, s, a) {
  var l, u, p;
  return (l = Math.sqrt(e * e + t * t)) && (e /= l, t /= l), (p = e * r + t * i) && (r -= e * p, i -= t * p), (u = Math.sqrt(r * r + i * i)) && (r /= u, i /= u, p /= u), e * i < t * r && (e = -e, t = -t, p = -p, l = -l), {
    translateX: s,
    translateY: a,
    rotate: Math.atan2(t, e) * Jy,
    skewX: Math.atan(p) * Jy,
    scaleX: l,
    scaleY: u
  };
}
var jc;
function S5(e) {
  const t = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(e + "");
  return t.isIdentity ? Qp : Zb(t.a, t.b, t.c, t.d, t.e, t.f);
}
function C5(e) {
  return e == null || (jc || (jc = document.createElementNS("http://www.w3.org/2000/svg", "g")), jc.setAttribute("transform", e), !(e = jc.transform.baseVal.consolidate())) ? Qp : (e = e.matrix, Zb(e.a, e.b, e.c, e.d, e.e, e.f));
}
function Jb(e, t, r, i) {
  function s(f) {
    return f.length ? f.pop() + " " : "";
  }
  function a(f, m, g, y, v, b) {
    if (f !== g || m !== y) {
      var _ = v.push("translate(", null, t, null, r);
      b.push({ i: _ - 4, x: mr(f, g) }, { i: _ - 2, x: mr(m, y) });
    } else (g || y) && v.push("translate(" + g + t + y + r);
  }
  function l(f, m, g, y) {
    f !== m ? (f - m > 180 ? m += 360 : m - f > 180 && (f += 360), y.push({ i: g.push(s(g) + "rotate(", null, i) - 2, x: mr(f, m) })) : m && g.push(s(g) + "rotate(" + m + i);
  }
  function u(f, m, g, y) {
    f !== m ? y.push({ i: g.push(s(g) + "skewX(", null, i) - 2, x: mr(f, m) }) : m && g.push(s(g) + "skewX(" + m + i);
  }
  function p(f, m, g, y, v, b) {
    if (f !== g || m !== y) {
      var _ = v.push(s(v) + "scale(", null, ",", null, ")");
      b.push({ i: _ - 4, x: mr(f, g) }, { i: _ - 2, x: mr(m, y) });
    } else (g !== 1 || y !== 1) && v.push(s(v) + "scale(" + g + "," + y + ")");
  }
  return function(f, m) {
    var g = [], y = [];
    return f = e(f), m = e(m), a(f.translateX, f.translateY, m.translateX, m.translateY, g, y), l(f.rotate, m.rotate, g, y), u(f.skewX, m.skewX, g, y), p(f.scaleX, f.scaleY, m.scaleX, m.scaleY, g, y), f = m = null, function(v) {
      for (var b = -1, _ = y.length, k; ++b < _; ) g[(k = y[b]).i] = k.x(v);
      return g.join("");
    };
  };
}
var E5 = Jb(S5, "px, ", "px)", "deg)"), M5 = Jb(C5, ", ", ")", ")"), N5 = 1e-12;
function ev(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function P5(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function j5(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Jc = (function e(t, r, i) {
  function s(a, l) {
    var u = a[0], p = a[1], f = a[2], m = l[0], g = l[1], y = l[2], v = m - u, b = g - p, _ = v * v + b * b, k, C;
    if (_ < N5)
      C = Math.log(y / f) / t, k = function(z) {
        return [
          u + z * v,
          p + z * b,
          f * Math.exp(t * z * C)
        ];
      };
    else {
      var N = Math.sqrt(_), E = (y * y - f * f + i * _) / (2 * f * r * N), M = (y * y - f * f - i * _) / (2 * y * r * N), D = Math.log(Math.sqrt(E * E + 1) - E), P = Math.log(Math.sqrt(M * M + 1) - M);
      C = (P - D) / t, k = function(z) {
        var $ = z * C, F = ev(D), J = f / (r * N) * (F * j5(t * $ + D) - P5(D));
        return [
          u + J * v,
          p + J * b,
          f * F / ev(t * $ + D)
        ];
      };
    }
    return k.duration = Math.abs(C) * 1e3 * t / Math.SQRT2, k;
  }
  return s.rho = function(a) {
    var l = Math.max(1e-3, +a), u = l * l, p = u * u;
    return e(l, u, p);
  }, s;
})(Math.SQRT2, 2, 4);
function e2(e) {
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
e2(m5);
e2(Cs);
var js = 0, za = 0, Pa = 0, t2 = 1e3, mu, Aa, gu = 0, yi = 0, $u = 0, Wa = typeof performance == "object" && performance.now ? performance : Date, n2 = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(e) {
  setTimeout(e, 17);
};
function Uh() {
  return yi || (n2(R5), yi = Wa.now() + $u);
}
function R5() {
  yi = 0;
}
function yu() {
  this._call = this._time = this._next = null;
}
yu.prototype = r2.prototype = {
  constructor: yu,
  restart: function(e, t, r) {
    if (typeof e != "function") throw new TypeError("callback is not a function");
    r = (r == null ? Uh() : +r) + (t == null ? 0 : +t), !this._next && Aa !== this && (Aa ? Aa._next = this : mu = this, Aa = this), this._call = e, this._time = r, Zp();
  },
  stop: function() {
    this._call && (this._call = null, this._time = 1 / 0, Zp());
  }
};
function r2(e, t, r) {
  var i = new yu();
  return i.restart(e, t, r), i;
}
function I5() {
  Uh(), ++js;
  for (var e = mu, t; e; )
    (t = yi - e._time) >= 0 && e._call.call(void 0, t), e = e._next;
  --js;
}
function tv() {
  yi = (gu = Wa.now()) + $u, js = za = 0;
  try {
    I5();
  } finally {
    js = 0, D5(), yi = 0;
  }
}
function T5() {
  var e = Wa.now(), t = e - gu;
  t > t2 && ($u -= t, gu = e);
}
function D5() {
  for (var e, t = mu, r, i = 1 / 0; t; )
    t._call ? (i > t._time && (i = t._time), e = t, t = t._next) : (r = t._next, t._next = null, t = e ? e._next = r : mu = r);
  Aa = e, Zp(i);
}
function Zp(e) {
  if (!js) {
    za && (za = clearTimeout(za));
    var t = e - yi;
    t > 24 ? (e < 1 / 0 && (za = setTimeout(tv, Math.ceil(e - Wa.now() - $u) + 1)), Pa && (Pa = clearInterval(Pa))) : (Pa || (gu = Wa.now(), Pa = setInterval(T5, t2)), js = 1, n2(tv));
  }
}
function nv(e, t, r) {
  var i = new yu();
  return t = t == null ? 0 : +t, i.restart((s) => {
    i.stop(), e(s + t);
  }, t, r), i;
}
function z5(e) {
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
function vu(e) {
  return (Math.pow(2, -10 * e) - 9765625e-10) * 1.0009775171065494;
}
var Yh = 1.70158;
(function e(t) {
  t = +t;
  function r(i) {
    return (i = +i) * i * (t * (i - 1) + i);
  }
  return r.overshoot = e, r;
})(Yh);
(function e(t) {
  t = +t;
  function r(i) {
    return --i * i * ((i + 1) * t + i) + 1;
  }
  return r.overshoot = e, r;
})(Yh);
(function e(t) {
  t = +t;
  function r(i) {
    return ((i *= 2) < 1 ? i * i * ((t + 1) * i - t) : (i -= 2) * i * ((t + 1) * i + t) + 2) / 2;
  }
  return r.overshoot = e, r;
})(Yh);
var Rs = 2 * Math.PI, Gh = 1, Xh = 0.3;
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
})(Gh, Xh);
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
})(Gh, Xh);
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
})(Gh, Xh);
var A5 = Du("start", "end", "cancel", "interrupt"), O5 = [], o2 = 0, rv = 1, Jp = 2, eu = 3, ov = 4, eh = 5, tu = 6;
function Lu(e, t, r, i, s, a) {
  var l = e.__transition;
  if (!l) e.__transition = {};
  else if (r in l) return;
  $5(e, r, {
    name: t,
    index: i,
    // For context during callback.
    group: s,
    // For context during callback.
    on: A5,
    tween: O5,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: o2
  });
}
function qh(e, t) {
  var r = ir(e, t);
  if (r.state > o2) throw new Error("too late; already scheduled");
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
function $5(e, t, r) {
  var i = e.__transition, s;
  i[t] = r, r.timer = r2(a, 0, r.time);
  function a(f) {
    r.state = rv, r.timer.restart(l, r.delay, r.time), r.delay <= f && l(f - r.delay);
  }
  function l(f) {
    var m, g, y, v;
    if (r.state !== rv) return p();
    for (m in i)
      if (v = i[m], v.name === r.name) {
        if (v.state === eu) return nv(l);
        v.state === ov ? (v.state = tu, v.timer.stop(), v.on.call("interrupt", e, e.__data__, v.index, v.group), delete i[m]) : +m < t && (v.state = tu, v.timer.stop(), v.on.call("cancel", e, e.__data__, v.index, v.group), delete i[m]);
      }
    if (nv(function() {
      r.state === eu && (r.state = ov, r.timer.restart(u, r.delay, r.time), u(f));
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
function L5(e) {
  return this.each(function() {
    nu(this, e);
  });
}
function F5(e, t) {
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
function H5(e, t, r) {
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
function V5(e, t) {
  var r = this._id;
  if (e += "", arguments.length < 2) {
    for (var i = ir(this.node(), r).tween, s = 0, a = i.length, l; s < a; ++s)
      if ((l = i[s]).name === e)
        return l.value;
    return null;
  }
  return this.each((t == null ? F5 : H5)(r, e, t));
}
function Kh(e, t, r) {
  var i = e._id;
  return e.each(function() {
    var s = _r(this, i);
    (s.value || (s.value = {}))[t] = r.apply(this, arguments);
  }), function(s) {
    return ir(s, i).value[t];
  };
}
function i2(e, t) {
  var r;
  return (typeof t == "number" ? mr : t instanceof gi ? hu : (r = gi(t)) ? (t = r, hu) : Qb)(e, t);
}
function B5(e) {
  return function() {
    this.removeAttribute(e);
  };
}
function U5(e) {
  return function() {
    this.removeAttributeNS(e.space, e.local);
  };
}
function W5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var l = this.getAttribute(e);
    return l === s ? null : l === i ? a : a = t(i = l, r);
  };
}
function Y5(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var l = this.getAttributeNS(e.space, e.local);
    return l === s ? null : l === i ? a : a = t(i = l, r);
  };
}
function G5(e, t, r) {
  var i, s, a;
  return function() {
    var l, u = r(this), p;
    return u == null ? void this.removeAttribute(e) : (l = this.getAttribute(e), p = u + "", l === p ? null : l === i && p === s ? a : (s = p, a = t(i = l, u)));
  };
}
function X5(e, t, r) {
  var i, s, a;
  return function() {
    var l, u = r(this), p;
    return u == null ? void this.removeAttributeNS(e.space, e.local) : (l = this.getAttributeNS(e.space, e.local), p = u + "", l === p ? null : l === i && p === s ? a : (s = p, a = t(i = l, u)));
  };
}
function q5(e, t) {
  var r = zu(e), i = r === "transform" ? M5 : i2;
  return this.attrTween(e, typeof t == "function" ? (r.local ? X5 : G5)(r, i, Kh(this, "attr." + e, t)) : t == null ? (r.local ? U5 : B5)(r) : (r.local ? Y5 : W5)(r, i, t));
}
function K5(e, t) {
  return function(r) {
    this.setAttribute(e, t.call(this, r));
  };
}
function Q5(e, t) {
  return function(r) {
    this.setAttributeNS(e.space, e.local, t.call(this, r));
  };
}
function Z5(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && Q5(e, a)), r;
  }
  return s._value = t, s;
}
function J5(e, t) {
  var r, i;
  function s() {
    var a = t.apply(this, arguments);
    return a !== i && (r = (i = a) && K5(e, a)), r;
  }
  return s._value = t, s;
}
function ej(e, t) {
  var r = "attr." + e;
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != "function") throw new Error();
  var i = zu(e);
  return this.tween(r, (i.local ? Z5 : J5)(i, t));
}
function tj(e, t) {
  return function() {
    qh(this, e).delay = +t.apply(this, arguments);
  };
}
function nj(e, t) {
  return t = +t, function() {
    qh(this, e).delay = t;
  };
}
function rj(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? tj : nj)(t, e)) : ir(this.node(), t).delay;
}
function oj(e, t) {
  return function() {
    _r(this, e).duration = +t.apply(this, arguments);
  };
}
function ij(e, t) {
  return t = +t, function() {
    _r(this, e).duration = t;
  };
}
function sj(e) {
  var t = this._id;
  return arguments.length ? this.each((typeof e == "function" ? oj : ij)(t, e)) : ir(this.node(), t).duration;
}
function aj(e, t) {
  if (typeof t != "function") throw new Error();
  return function() {
    _r(this, e).ease = t;
  };
}
function lj(e) {
  var t = this._id;
  return arguments.length ? this.each(aj(t, e)) : ir(this.node(), t).ease;
}
function cj(e, t) {
  return function() {
    var r = t.apply(this, arguments);
    if (typeof r != "function") throw new Error();
    _r(this, e).ease = r;
  };
}
function uj(e) {
  if (typeof e != "function") throw new Error();
  return this.each(cj(this._id, e));
}
function dj(e) {
  typeof e != "function" && (e = Eb(e));
  for (var t = this._groups, r = t.length, i = new Array(r), s = 0; s < r; ++s)
    for (var a = t[s], l = a.length, u = i[s] = [], p, f = 0; f < l; ++f)
      (p = a[f]) && e.call(p, p.__data__, f, a) && u.push(p);
  return new Yr(i, this._parents, this._name, this._id);
}
function fj(e) {
  if (e._id !== this._id) throw new Error();
  for (var t = this._groups, r = e._groups, i = t.length, s = r.length, a = Math.min(i, s), l = new Array(i), u = 0; u < a; ++u)
    for (var p = t[u], f = r[u], m = p.length, g = l[u] = new Array(m), y, v = 0; v < m; ++v)
      (y = p[v] || f[v]) && (g[v] = y);
  for (; u < i; ++u)
    l[u] = t[u];
  return new Yr(l, this._parents, this._name, this._id);
}
function pj(e) {
  return (e + "").trim().split(/^|\s+/).every(function(t) {
    var r = t.indexOf(".");
    return r >= 0 && (t = t.slice(0, r)), !t || t === "start";
  });
}
function hj(e, t, r) {
  var i, s, a = pj(t) ? qh : _r;
  return function() {
    var l = a(this, e), u = l.on;
    u !== i && (s = (i = u).copy()).on(t, r), l.on = s;
  };
}
function mj(e, t) {
  var r = this._id;
  return arguments.length < 2 ? ir(this.node(), r).on.on(e) : this.each(hj(r, e, t));
}
function gj(e) {
  return function() {
    var t = this.parentNode;
    for (var r in this.__transition) if (+r !== e) return;
    t && t.removeChild(this);
  };
}
function yj() {
  return this.on("end.remove", gj(this._id));
}
function vj(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Lh(e));
  for (var i = this._groups, s = i.length, a = new Array(s), l = 0; l < s; ++l)
    for (var u = i[l], p = u.length, f = a[l] = new Array(p), m, g, y = 0; y < p; ++y)
      (m = u[y]) && (g = e.call(m, m.__data__, y, u)) && ("__data__" in m && (g.__data__ = m.__data__), f[y] = g, Lu(f[y], t, r, y, f, ir(m, r)));
  return new Yr(a, this._parents, t, r);
}
function xj(e) {
  var t = this._name, r = this._id;
  typeof e != "function" && (e = Cb(e));
  for (var i = this._groups, s = i.length, a = [], l = [], u = 0; u < s; ++u)
    for (var p = i[u], f = p.length, m, g = 0; g < f; ++g)
      if (m = p[g]) {
        for (var y = e.call(m, m.__data__, g, p), v, b = ir(m, r), _ = 0, k = y.length; _ < k; ++_)
          (v = y[_]) && Lu(v, t, r, _, y, b);
        a.push(y), l.push(m);
      }
  return new Yr(a, l, t, r);
}
var wj = ol.prototype.constructor;
function bj() {
  return new wj(this._groups, this._parents);
}
function kj(e, t) {
  var r, i, s;
  return function() {
    var a = Ns(this, e), l = (this.style.removeProperty(e), Ns(this, e));
    return a === l ? null : a === r && l === i ? s : s = t(r = a, i = l);
  };
}
function s2(e) {
  return function() {
    this.style.removeProperty(e);
  };
}
function _j(e, t, r) {
  var i, s = r + "", a;
  return function() {
    var l = Ns(this, e);
    return l === s ? null : l === i ? a : a = t(i = l, r);
  };
}
function Sj(e, t, r) {
  var i, s, a;
  return function() {
    var l = Ns(this, e), u = r(this), p = u + "";
    return u == null && (p = u = (this.style.removeProperty(e), Ns(this, e))), l === p ? null : l === i && p === s ? a : (s = p, a = t(i = l, u));
  };
}
function Cj(e, t) {
  var r, i, s, a = "style." + t, l = "end." + a, u;
  return function() {
    var p = _r(this, e), f = p.on, m = p.value[a] == null ? u || (u = s2(t)) : void 0;
    (f !== r || s !== m) && (i = (r = f).copy()).on(l, s = m), p.on = i;
  };
}
function Ej(e, t, r) {
  var i = (e += "") == "transform" ? E5 : i2;
  return t == null ? this.styleTween(e, kj(e, i)).on("end.style." + e, s2(e)) : typeof t == "function" ? this.styleTween(e, Sj(e, i, Kh(this, "style." + e, t))).each(Cj(this._id, e)) : this.styleTween(e, _j(e, i, t), r).on("end.style." + e, null);
}
function Mj(e, t, r) {
  return function(i) {
    this.style.setProperty(e, t.call(this, i), r);
  };
}
function Nj(e, t, r) {
  var i, s;
  function a() {
    var l = t.apply(this, arguments);
    return l !== s && (i = (s = l) && Mj(e, l, r)), i;
  }
  return a._value = t, a;
}
function Pj(e, t, r) {
  var i = "style." + (e += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (t == null) return this.tween(i, null);
  if (typeof t != "function") throw new Error();
  return this.tween(i, Nj(e, t, r ?? ""));
}
function jj(e) {
  return function() {
    this.textContent = e;
  };
}
function Rj(e) {
  return function() {
    var t = e(this);
    this.textContent = t ?? "";
  };
}
function Ij(e) {
  return this.tween("text", typeof e == "function" ? Rj(Kh(this, "text", e)) : jj(e == null ? "" : e + ""));
}
function Tj(e) {
  return function(t) {
    this.textContent = e.call(this, t);
  };
}
function Dj(e) {
  var t, r;
  function i() {
    var s = e.apply(this, arguments);
    return s !== r && (t = (r = s) && Tj(s)), t;
  }
  return i._value = e, i;
}
function zj(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != "function") throw new Error();
  return this.tween(t, Dj(e));
}
function Aj() {
  for (var e = this._name, t = this._id, r = a2(), i = this._groups, s = i.length, a = 0; a < s; ++a)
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
function Oj() {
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
var $j = 0;
function Yr(e, t, r, i) {
  this._groups = e, this._parents = t, this._name = r, this._id = i;
}
function a2() {
  return ++$j;
}
var Ar = ol.prototype;
Yr.prototype = {
  constructor: Yr,
  select: vj,
  selectAll: xj,
  selectChild: Ar.selectChild,
  selectChildren: Ar.selectChildren,
  filter: dj,
  merge: fj,
  selection: bj,
  transition: Aj,
  call: Ar.call,
  nodes: Ar.nodes,
  node: Ar.node,
  size: Ar.size,
  empty: Ar.empty,
  each: Ar.each,
  on: mj,
  attr: q5,
  attrTween: ej,
  style: Ej,
  styleTween: Pj,
  text: Ij,
  textTween: zj,
  remove: yj,
  tween: V5,
  delay: rj,
  duration: sj,
  ease: lj,
  easeVarying: uj,
  end: Oj,
  [Symbol.iterator]: Ar[Symbol.iterator]
};
var Lj = {
  time: null,
  // Set on use.
  delay: 0,
  duration: 250,
  ease: z5
};
function Fj(e, t) {
  for (var r; !(r = e.__transition) || !(r = r[t]); )
    if (!(e = e.parentNode))
      throw new Error(`transition ${t} not found`);
  return r;
}
function Hj(e) {
  var t, r;
  e instanceof Yr ? (t = e._id, e = e._name) : (t = a2(), (r = Lj).time = Uh(), e = e == null ? null : e + "");
  for (var i = this._groups, s = i.length, a = 0; a < s; ++a)
    for (var l = i[a], u = l.length, p, f = 0; f < u; ++f)
      (p = l[f]) && Lu(p, e, t, f, l, r || Fj(p, t));
  return new Yr(i, this._parents, e, t);
}
ol.prototype.interrupt = L5;
ol.prototype.transition = Hj;
var Rc = (e) => () => e;
function Vj(e, {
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
l2.prototype = Hr.prototype;
function l2(e) {
  for (; !e.__zoom; ) if (!(e = e.parentNode)) return Fu;
  return e.__zoom;
}
function hp(e) {
  e.stopImmediatePropagation();
}
function ja(e) {
  e.preventDefault(), e.stopImmediatePropagation();
}
function Bj(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function Uj() {
  var e = this;
  return e instanceof SVGElement ? (e = e.ownerSVGElement || e, e.hasAttribute("viewBox") ? (e = e.viewBox.baseVal, [[e.x, e.y], [e.x + e.width, e.y + e.height]]) : [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]]) : [[0, 0], [e.clientWidth, e.clientHeight]];
}
function iv() {
  return this.__zoom || Fu;
}
function Wj(e) {
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * (e.ctrlKey ? 10 : 1);
}
function Yj() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function Gj(e, t, r) {
  var i = e.invertX(t[0][0]) - r[0][0], s = e.invertX(t[1][0]) - r[1][0], a = e.invertY(t[0][1]) - r[0][1], l = e.invertY(t[1][1]) - r[1][1];
  return e.translate(
    s > i ? (i + s) / 2 : Math.min(0, i) || Math.max(0, s),
    l > a ? (a + l) / 2 : Math.min(0, a) || Math.max(0, l)
  );
}
function c2() {
  var e = Bj, t = Uj, r = Gj, i = Wj, s = Yj, a = [0, 1 / 0], l = [[-1 / 0, -1 / 0], [1 / 0, 1 / 0]], u = 250, p = Jc, f = Du("start", "zoom", "end"), m, g, y, v = 500, b = 150, _ = 0, k = 10;
  function C(R) {
    R.property("__zoom", iv).on("wheel.zoom", $, { passive: !1 }).on("mousedown.zoom", F).on("dblclick.zoom", J).filter(s).on("touchstart.zoom", Y).on("touchmove.zoom", te).on("touchend.zoom touchcancel.zoom", W).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  C.transform = function(R, V, H, U) {
    var T = R.selection ? R.selection() : R;
    T.property("__zoom", iv), R !== T ? D(R, V, H, U) : T.interrupt().each(function() {
      P(this, arguments).event(U).start().zoom(null, typeof V == "function" ? V.apply(this, arguments) : V).end();
    });
  }, C.scaleBy = function(R, V, H, U) {
    C.scaleTo(R, function() {
      var T = this.__zoom.k, L = typeof V == "function" ? V.apply(this, arguments) : V;
      return T * L;
    }, H, U);
  }, C.scaleTo = function(R, V, H, U) {
    C.transform(R, function() {
      var T = t.apply(this, arguments), L = this.__zoom, O = H == null ? M(T) : typeof H == "function" ? H.apply(this, arguments) : H, I = L.invert(O), A = typeof V == "function" ? V.apply(this, arguments) : V;
      return r(E(N(L, A), O, I), T, l);
    }, H, U);
  }, C.translateBy = function(R, V, H, U) {
    C.transform(R, function() {
      return r(this.__zoom.translate(
        typeof V == "function" ? V.apply(this, arguments) : V,
        typeof H == "function" ? H.apply(this, arguments) : H
      ), t.apply(this, arguments), l);
    }, null, U);
  }, C.translateTo = function(R, V, H, U, T) {
    C.transform(R, function() {
      var L = t.apply(this, arguments), O = this.__zoom, I = U == null ? M(L) : typeof U == "function" ? U.apply(this, arguments) : U;
      return r(Fu.translate(I[0], I[1]).scale(O.k).translate(
        typeof V == "function" ? -V.apply(this, arguments) : -V,
        typeof H == "function" ? -H.apply(this, arguments) : -H
      ), L, l);
    }, U, T);
  };
  function N(R, V) {
    return V = Math.max(a[0], Math.min(a[1], V)), V === R.k ? R : new Hr(V, R.x, R.y);
  }
  function E(R, V, H) {
    var U = V[0] - H[0] * R.k, T = V[1] - H[1] * R.k;
    return U === R.x && T === R.y ? R : new Hr(R.k, U, T);
  }
  function M(R) {
    return [(+R[0][0] + +R[1][0]) / 2, (+R[0][1] + +R[1][1]) / 2];
  }
  function D(R, V, H, U) {
    R.on("start.zoom", function() {
      P(this, arguments).event(U).start();
    }).on("interrupt.zoom end.zoom", function() {
      P(this, arguments).event(U).end();
    }).tween("zoom", function() {
      var T = this, L = arguments, O = P(T, L).event(U), I = t.apply(T, L), A = H == null ? M(I) : typeof H == "function" ? H.apply(T, L) : H, ne = Math.max(I[1][0] - I[0][0], I[1][1] - I[0][1]), q = T.__zoom, X = typeof V == "function" ? V.apply(T, L) : V, Q = p(q.invert(A).concat(ne / q.k), X.invert(A).concat(ne / X.k));
      return function(ae) {
        if (ae === 1) ae = X;
        else {
          var K = Q(ae), ie = ne / K[2];
          ae = new Hr(ie, A[0] - K[0] * ie, A[1] - K[1] * ie);
        }
        O.zoom(null, ae);
      };
    });
  }
  function P(R, V, H) {
    return !H && R.__zooming || new z(R, V);
  }
  function z(R, V) {
    this.that = R, this.args = V, this.active = 0, this.sourceEvent = null, this.extent = t.apply(R, V), this.taps = 0;
  }
  z.prototype = {
    event: function(R) {
      return R && (this.sourceEvent = R), this;
    },
    start: function() {
      return ++this.active === 1 && (this.that.__zooming = this, this.emit("start")), this;
    },
    zoom: function(R, V) {
      return this.mouse && R !== "mouse" && (this.mouse[1] = V.invert(this.mouse[0])), this.touch0 && R !== "touch" && (this.touch0[1] = V.invert(this.touch0[0])), this.touch1 && R !== "touch" && (this.touch1[1] = V.invert(this.touch1[0])), this.that.__zoom = V, this.emit("zoom"), this;
    },
    end: function() {
      return --this.active === 0 && (delete this.that.__zooming, this.emit("end")), this;
    },
    emit: function(R) {
      var V = Mn(this.that).datum();
      f.call(
        R,
        this.that,
        new Vj(R, {
          sourceEvent: this.sourceEvent,
          target: C,
          transform: this.that.__zoom,
          dispatch: f
        }),
        V
      );
    }
  };
  function $(R, ...V) {
    if (!e.apply(this, arguments)) return;
    var H = P(this, V).event(R), U = this.__zoom, T = Math.max(a[0], Math.min(a[1], U.k * Math.pow(2, i.apply(this, arguments)))), L = Zn(R);
    if (H.wheel)
      (H.mouse[0][0] !== L[0] || H.mouse[0][1] !== L[1]) && (H.mouse[1] = U.invert(H.mouse[0] = L)), clearTimeout(H.wheel);
    else {
      if (U.k === T) return;
      H.mouse = [L, U.invert(L)], nu(this), H.start();
    }
    ja(R), H.wheel = setTimeout(O, b), H.zoom("mouse", r(E(N(U, T), H.mouse[0], H.mouse[1]), H.extent, l));
    function O() {
      H.wheel = null, H.end();
    }
  }
  function F(R, ...V) {
    if (y || !e.apply(this, arguments)) return;
    var H = R.currentTarget, U = P(this, V, !0).event(R), T = Mn(R.view).on("mousemove.zoom", A, !0).on("mouseup.zoom", ne, !0), L = Zn(R, H), O = R.clientX, I = R.clientY;
    Ab(R.view), hp(R), U.mouse = [L, this.__zoom.invert(L)], nu(this), U.start();
    function A(q) {
      if (ja(q), !U.moved) {
        var X = q.clientX - O, Q = q.clientY - I;
        U.moved = X * X + Q * Q > _;
      }
      U.event(q).zoom("mouse", r(E(U.that.__zoom, U.mouse[0] = Zn(q, H), U.mouse[1]), U.extent, l));
    }
    function ne(q) {
      T.on("mousemove.zoom mouseup.zoom", null), Ob(q.view, U.moved), ja(q), U.event(q).end();
    }
  }
  function J(R, ...V) {
    if (e.apply(this, arguments)) {
      var H = this.__zoom, U = Zn(R.changedTouches ? R.changedTouches[0] : R, this), T = H.invert(U), L = H.k * (R.shiftKey ? 0.5 : 2), O = r(E(N(H, L), U, T), t.apply(this, V), l);
      ja(R), u > 0 ? Mn(this).transition().duration(u).call(D, O, U, R) : Mn(this).call(C.transform, O, U, R);
    }
  }
  function Y(R, ...V) {
    if (e.apply(this, arguments)) {
      var H = R.touches, U = H.length, T = P(this, V, R.changedTouches.length === U).event(R), L, O, I, A;
      for (hp(R), O = 0; O < U; ++O)
        I = H[O], A = Zn(I, this), A = [A, this.__zoom.invert(A), I.identifier], T.touch0 ? !T.touch1 && T.touch0[2] !== A[2] && (T.touch1 = A, T.taps = 0) : (T.touch0 = A, L = !0, T.taps = 1 + !!m);
      m && (m = clearTimeout(m)), L && (T.taps < 2 && (g = A[0], m = setTimeout(function() {
        m = null;
      }, v)), nu(this), T.start());
    }
  }
  function te(R, ...V) {
    if (this.__zooming) {
      var H = P(this, V).event(R), U = R.changedTouches, T = U.length, L, O, I, A;
      for (ja(R), L = 0; L < T; ++L)
        O = U[L], I = Zn(O, this), H.touch0 && H.touch0[2] === O.identifier ? H.touch0[0] = I : H.touch1 && H.touch1[2] === O.identifier && (H.touch1[0] = I);
      if (O = H.that.__zoom, H.touch1) {
        var ne = H.touch0[0], q = H.touch0[1], X = H.touch1[0], Q = H.touch1[1], ae = (ae = X[0] - ne[0]) * ae + (ae = X[1] - ne[1]) * ae, K = (K = Q[0] - q[0]) * K + (K = Q[1] - q[1]) * K;
        O = N(O, Math.sqrt(ae / K)), I = [(ne[0] + X[0]) / 2, (ne[1] + X[1]) / 2], A = [(q[0] + Q[0]) / 2, (q[1] + Q[1]) / 2];
      } else if (H.touch0) I = H.touch0[0], A = H.touch0[1];
      else return;
      H.zoom("touch", r(E(O, I, A), H.extent, l));
    }
  }
  function W(R, ...V) {
    if (this.__zooming) {
      var H = P(this, V).event(R), U = R.changedTouches, T = U.length, L, O;
      for (hp(R), y && clearTimeout(y), y = setTimeout(function() {
        y = null;
      }, v), L = 0; L < T; ++L)
        O = U[L], H.touch0 && H.touch0[2] === O.identifier ? delete H.touch0 : H.touch1 && H.touch1[2] === O.identifier && delete H.touch1;
      if (H.touch1 && !H.touch0 && (H.touch0 = H.touch1, delete H.touch1), H.touch0) H.touch0[1] = this.__zoom.invert(H.touch0[0]);
      else if (H.end(), H.taps === 2 && (O = Zn(O, this), Math.hypot(g[0] - O[0], g[1] - O[1]) < k)) {
        var I = Mn(this).on("dblclick.zoom");
        I && I.apply(this, arguments);
      }
    }
  }
  return C.wheelDelta = function(R) {
    return arguments.length ? (i = typeof R == "function" ? R : Rc(+R), C) : i;
  }, C.filter = function(R) {
    return arguments.length ? (e = typeof R == "function" ? R : Rc(!!R), C) : e;
  }, C.touchable = function(R) {
    return arguments.length ? (s = typeof R == "function" ? R : Rc(!!R), C) : s;
  }, C.extent = function(R) {
    return arguments.length ? (t = typeof R == "function" ? R : Rc([[+R[0][0], +R[0][1]], [+R[1][0], +R[1][1]]]), C) : t;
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
    return arguments.length ? (_ = (R = +R) * R, C) : Math.sqrt(_);
  }, C.tapDistance = function(R) {
    return arguments.length ? (k = +R, C) : k;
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
}, Ya = [
  [Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY],
  [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]
], u2 = ["Enter", " ", "Escape"], d2 = {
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
var Ga;
(function(e) {
  e.Partial = "partial", e.Full = "full";
})(Ga || (Ga = {}));
const f2 = {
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
const sv = {
  [ze.Left]: ze.Right,
  [ze.Right]: ze.Left,
  [ze.Top]: ze.Bottom,
  [ze.Bottom]: ze.Top
}, p2 = (e) => !!e && typeof e == "object" && "id" in e && "source" in e && "target" in e, Xj = (e) => !!e && typeof e == "object" && "id" in e && "position" in e && !("source" in e) && !("target" in e), Qh = (e) => !!e && typeof e == "object" && "id" in e && "internals" in e && !("source" in e) && !("target" in e), sl = (e, t = [0, 0]) => {
  const { width: r, height: i } = sr(e), s = e.origin ?? t, a = r * s[0], l = i * s[1];
  return {
    x: e.position.x - a,
    y: e.position.y - l
  };
}, qj = (e, t = { nodeOrigin: [0, 0] }) => {
  if (e.length === 0)
    return { x: 0, y: 0, width: 0, height: 0 };
  let r = !1;
  const i = e.reduce((s, a) => {
    const l = typeof a == "string";
    let u = !t.nodeLookup && !l ? a : void 0;
    return t.nodeLookup && (u = l ? t.nodeLookup.get(a) : Qh(a) ? a : t.nodeLookup.get(a.id)), u ? (r = !0, Hu(s, wu(u, t.nodeOrigin))) : s;
  }, { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 });
  return r ? Vu(i) : { x: 0, y: 0, width: 0, height: 0 };
}, al = (e, t = {}) => {
  let r = { x: 1 / 0, y: 1 / 0, x2: -1 / 0, y2: -1 / 0 }, i = !1;
  return e.forEach((s) => {
    (t.filter === void 0 || t.filter(s)) && (r = Hu(r, wu(s)), i = !0);
  }), i ? Vu(r) : { x: 0, y: 0, width: 0, height: 0 };
}, Zh = (e, t, [r, i, s] = [0, 0, 1], a = !1, l = !1) => {
  const u = (t.x - r) / s, p = (t.y - i) / s, f = t.width / s, m = t.height / s, g = [];
  for (const y of e.values()) {
    const { measured: v, selectable: b = !0, hidden: _ = !1 } = y;
    if (l && !b || _)
      continue;
    const k = v.width ?? y.width ?? y.initialWidth ?? 0, C = v.height ?? y.height ?? y.initialHeight ?? 0, { x: N, y: E } = y.internals.positionAbsolute, M = y2(u, p, f, m, N, E, k, C), D = k * C, P = a && M > 0;
    (!y.internals.handleBounds || P || M >= D || y.dragging) && g.push(y);
  }
  return g;
}, Kj = (e, t) => {
  const r = /* @__PURE__ */ new Set();
  return e.forEach((i) => {
    r.add(i.id);
  }), t.filter((i) => r.has(i.source) || r.has(i.target));
};
function Qj(e, t) {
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
async function Zj({ nodes: e, width: t, height: r, panZoom: i, minZoom: s, maxZoom: a }, l) {
  if (e.size === 0)
    return !0;
  const u = Qj(e, l), p = al(u), f = em(p, t, r, (l == null ? void 0 : l.minZoom) ?? s, (l == null ? void 0 : l.maxZoom) ?? a, (l == null ? void 0 : l.padding) ?? 0.1);
  return await i.setViewport(f, {
    duration: l == null ? void 0 : l.duration,
    ease: l == null ? void 0 : l.ease,
    interpolate: l == null ? void 0 : l.interpolate
  }), !0;
}
function h2({ nodeId: e, nextPosition: t, nodeLookup: r, nodeOrigin: i = [0, 0], nodeExtent: s, onError: a }) {
  const l = r.get(e), u = l.parentId ? r.get(l.parentId) : void 0, { x: p, y: f } = u ? u.internals.positionAbsolute : { x: 0, y: 0 }, m = l.origin ?? i;
  let g = l.extent || s;
  if (l.extent === "parent" && !l.expandParent)
    if (!u)
      a == null || a("005", rr.error005());
    else {
      const { width: v, height: b } = sr(u);
      v && b && (g = [
        [p, f],
        [p + v, f + b]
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
async function Jj({ nodesToRemove: e = [], edgesToRemove: t = [], nodes: r, edges: i, onBeforeDelete: s }) {
  const a = new Set(e.map((y) => y.id)), l = [];
  for (const y of r) {
    if (y.deletable === !1)
      continue;
    const v = a.has(y.id), b = !v && y.parentId && l.find((_) => _.id === y.parentId);
    (v || b) && l.push(y);
  }
  const u = new Set(t.map((y) => y.id)), p = i.filter((y) => y.deletable !== !1), m = Kj(l, p);
  for (const y of p)
    u.has(y.id) && !m.find((b) => b.id === y.id) && m.push(y);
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
function m2(e, t, r) {
  const { width: i, height: s } = sr(r), { x: a, y: l } = r.internals.positionAbsolute;
  return vi(e, [
    [a, l],
    [a + i, l + s]
  ], t);
}
const av = (e, t, r) => e < t ? Ts(Math.abs(e - t), 1, t) / t : e > r ? -Ts(Math.abs(e - r), 1, t) / t : 0, Jh = (e, t, r = 15, i = 40) => {
  const s = av(e.x, i, t.width - i) * r, a = av(e.y, i, t.height - i) * r;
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
}), Xa = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Qh(e) ? e.internals.positionAbsolute : sl(e, t);
  return {
    x: r,
    y: i,
    width: ((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0,
    height: ((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0
  };
}, wu = (e, t = [0, 0]) => {
  var s, a;
  const { x: r, y: i } = Qh(e) ? e.internals.positionAbsolute : sl(e, t);
  return {
    x: r,
    y: i,
    x2: r + (((s = e.measured) == null ? void 0 : s.width) ?? e.width ?? e.initialWidth ?? 0),
    y2: i + (((a = e.measured) == null ? void 0 : a.height) ?? e.height ?? e.initialHeight ?? 0)
  };
}, g2 = (e, t) => Vu(Hu(th(e), th(t))), y2 = (e, t, r, i, s, a, l, u) => {
  const p = Math.max(0, Math.min(e + r, s + l) - Math.max(e, s)), f = Math.max(0, Math.min(t + i, a + u) - Math.max(t, a));
  return Math.ceil(p * f);
}, bu = (e, t) => y2(e.x, e.y, e.width, e.height, t.x, t.y, t.width, t.height), lv = (e) => er(e.width) && er(e.height) && er(e.x) && er(e.y), er = (e) => !isNaN(e) && isFinite(e), v2 = (e, t) => (r, i) => {
}, ll = (e, t = [1, 1]) => ({
  x: t[0] * Math.round(e.x / t[0]),
  y: t[1] * Math.round(e.y / t[1])
}), cl = ({ x: e, y: t }, [r, i, s], a = !1, l = [1, 1]) => {
  const u = {
    x: (e - r) / s,
    y: (t - i) / s
  };
  return a ? ll(u, l) : u;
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
function eR(e, t, r) {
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
function tR(e, t, r, i, s, a) {
  const { x: l, y: u } = Ds(e, [t, r, i]), { x: p, y: f } = Ds({ x: e.x + e.width, y: e.y + e.height }, [t, r, i]), m = s - p, g = a - f;
  return {
    left: Math.floor(l),
    top: Math.floor(u),
    right: Math.floor(m),
    bottom: Math.floor(g)
  };
}
const em = (e, t, r, i, s, a) => {
  const l = eR(a, t, r), u = (t - l.x) / e.width, p = (r - l.y) / e.height, f = Math.min(u, p), m = Ts(f, i, s), g = e.x + e.width / 2, y = e.y + e.height / 2, v = t / 2 - g * m, b = r / 2 - y * m, _ = tR(e, v, b, m, t, r), k = {
    left: Math.min(_.left - l.left, 0),
    top: Math.min(_.top - l.top, 0),
    right: Math.min(_.right - l.right, 0),
    bottom: Math.min(_.bottom - l.bottom, 0)
  };
  return {
    x: v - k.left + k.right,
    y: b - k.top + k.bottom,
    zoom: m
  };
}, qa = () => {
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
function x2(e) {
  var t, r;
  return (((t = e.measured) == null ? void 0 : t.width) ?? e.width ?? e.initialWidth) !== void 0 && (((r = e.measured) == null ? void 0 : r.height) ?? e.height ?? e.initialHeight) !== void 0;
}
function w2(e, t = { width: 0, height: 0 }, r, i, s) {
  const a = { ...e }, l = i.get(r);
  if (l) {
    const u = l.origin || s;
    a.x += l.internals.positionAbsolute.x - (t.width ?? 0) * u[0], a.y += l.internals.positionAbsolute.y - (t.height ?? 0) * u[1];
  }
  return a;
}
function cv(e, t) {
  if (e.size !== t.size)
    return !1;
  for (const r of e)
    if (!t.has(r))
      return !1;
  return !0;
}
function nR() {
  let e, t;
  return { promise: new Promise((i, s) => {
    e = i, t = s;
  }), resolve: e, reject: t };
}
function rR(e) {
  return { ...d2, ...e || {} };
}
function b2(e) {
  return e === null ? null : e ? "valid" : "invalid";
}
function La(e, { snapGrid: t = [0, 0], snapToGrid: r = !1, transform: i, containerBounds: s }) {
  const { x: a, y: l } = tr(e), u = cl({ x: a - ((s == null ? void 0 : s.left) ?? 0), y: l - ((s == null ? void 0 : s.top) ?? 0) }, i), { x: p, y: f } = r ? ll(u, t) : u;
  return {
    xSnapped: p,
    ySnapped: f,
    ...u
  };
}
const tm = (e) => ({
  width: e.offsetWidth,
  height: e.offsetHeight
}), k2 = (e) => {
  var t;
  return ((t = e == null ? void 0 : e.getRootNode) == null ? void 0 : t.call(e)) || (window == null ? void 0 : window.document);
}, oR = ["INPUT", "SELECT", "TEXTAREA"];
function _2(e) {
  var i, s;
  const t = ((s = (i = e.composedPath) == null ? void 0 : i.call(e)) == null ? void 0 : s[0]) || e.target;
  return (t == null ? void 0 : t.nodeType) !== 1 ? !1 : oR.includes(t.nodeName) || t.hasAttribute("contenteditable") || !!t.closest(".nokey");
}
const S2 = (e) => "clientX" in e, tr = (e, t) => {
  var a, l;
  const r = S2(e), i = r ? e.clientX : (a = e.touches) == null ? void 0 : a[0].clientX, s = r ? e.clientY : (l = e.touches) == null ? void 0 : l[0].clientY;
  return {
    x: i - ((t == null ? void 0 : t.left) ?? 0),
    y: s - ((t == null ? void 0 : t.top) ?? 0)
  };
}, uv = (e, t, r, i, s) => {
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
      ...tm(l)
    };
  });
};
function C2({ sourceX: e, sourceY: t, targetX: r, targetY: i, sourceControlX: s, sourceControlY: a, targetControlX: l, targetControlY: u }) {
  const p = e * 0.125 + s * 0.375 + l * 0.375 + r * 0.125, f = t * 0.125 + a * 0.375 + u * 0.375 + i * 0.125, m = Math.abs(p - e), g = Math.abs(f - t);
  return [p, f, m, g];
}
function Ic(e, t) {
  return e >= 0 ? 0.5 * e : t * 25 * Math.sqrt(-e);
}
function dv({ pos: e, x1: t, y1: r, x2: i, y2: s, c: a }) {
  switch (e) {
    case ze.Left:
      return [t - Ic(t - i, a), r];
    case ze.Right:
      return [t + Ic(i - t, a), r];
    case ze.Top:
      return [t, r - Ic(r - s, a)];
    case ze.Bottom:
      return [t, r + Ic(s - r, a)];
  }
}
function nm({ sourceX: e, sourceY: t, sourcePosition: r = ze.Bottom, targetX: i, targetY: s, targetPosition: a = ze.Top, curvature: l = 0.25 }) {
  const [u, p] = dv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s,
    c: l
  }), [f, m] = dv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t,
    c: l
  }), [g, y, v, b] = C2({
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
    b
  ];
}
function E2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const s = Math.abs(r - e) / 2, a = r < e ? r + s : r - s, l = Math.abs(i - t) / 2, u = i < t ? i + l : i - l;
  return [a, u, s, l];
}
function iR({ sourceNode: e, targetNode: t, selected: r = !1, zIndex: i = 0, elevateOnSelect: s = !1, zIndexMode: a = "basic" }) {
  if (a === "manual")
    return i;
  const l = s && r ? i + 1e3 : i, u = Math.max(e.parentId || s && e.selected ? e.internals.z : 0, t.parentId || s && t.selected ? t.internals.z : 0);
  return l + u;
}
function sR({ sourceNode: e, targetNode: t, width: r, height: i, transform: s }) {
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
const aR = ({ source: e, sourceHandle: t, target: r, targetHandle: i }) => `xy-edge__${e}${t || ""}-${r}${i || ""}`, lR = (e, t) => t.some((r) => r.source === e.source && r.target === e.target && (r.sourceHandle === e.sourceHandle || !r.sourceHandle && !e.sourceHandle) && (r.targetHandle === e.targetHandle || !r.targetHandle && !e.targetHandle)), cR = (e, t, r = {}) => {
  var a;
  if (!e.source || !e.target)
    return (a = r.onError) == null || a.call(r, "006", rr.error006()), t;
  const i = r.getEdgeId || aR;
  let s;
  return p2(e) ? s = { ...e } : s = {
    ...e,
    id: i(e)
  }, lR(s, t) ? t : (s.sourceHandle === null && delete s.sourceHandle, s.targetHandle === null && delete s.targetHandle, t.concat(s));
};
function M2({ sourceX: e, sourceY: t, targetX: r, targetY: i }) {
  const [s, a, l, u] = E2({
    sourceX: e,
    sourceY: t,
    targetX: r,
    targetY: i
  });
  return [`M ${e},${t}L ${r},${i}`, s, a, l, u];
}
const fv = {
  [ze.Left]: { x: -1, y: 0 },
  [ze.Right]: { x: 1, y: 0 },
  [ze.Top]: { x: 0, y: -1 },
  [ze.Bottom]: { x: 0, y: 1 }
}, uR = ({ source: e, sourcePosition: t = ze.Bottom, target: r }) => t === ze.Left || t === ze.Right ? e.x < r.x ? { x: 1, y: 0 } : { x: -1, y: 0 } : e.y < r.y ? { x: 0, y: 1 } : { x: 0, y: -1 }, pv = (e, t) => Math.sqrt(Math.pow(t.x - e.x, 2) + Math.pow(t.y - e.y, 2)), dR = (e, t, r) => e.x === t.x && t.x === r.x && (t.y - e.y) * (r.y - t.y) >= 0 || e.y === t.y && t.y === r.y && (t.x - e.x) * (r.x - t.x) >= 0;
function fR({ source: e, sourcePosition: t = ze.Bottom, target: r, targetPosition: i = ze.Top, center: s, offset: a, stepPosition: l }) {
  const u = fv[t], p = fv[i], f = { x: e.x + u.x * a, y: e.y + u.y * a }, m = { x: r.x + p.x * a, y: r.y + p.y * a }, g = uR({
    source: f,
    sourcePosition: t,
    target: m
  }), y = g.x !== 0 ? "x" : "y", v = g[y];
  let b = [], _, k;
  const C = { x: 0, y: 0 }, N = { x: 0, y: 0 }, [, , E, M] = E2({
    sourceX: e.x,
    sourceY: e.y,
    targetX: r.x,
    targetY: r.y
  });
  if (u[y] * p[y] === -1) {
    y === "x" ? (_ = s.x ?? f.x + (m.x - f.x) * l, k = s.y ?? (f.y + m.y) / 2) : (_ = s.x ?? (f.x + m.x) / 2, k = s.y ?? f.y + (m.y - f.y) * l);
    const $ = [
      { x: _, y: f.y },
      { x: _, y: m.y }
    ], F = [
      { x: f.x, y: k },
      { x: m.x, y: k }
    ];
    u[y] === v ? b = y === "x" ? $ : F : b = y === "x" ? F : $;
  } else {
    const $ = [{ x: f.x, y: m.y }], F = [{ x: m.x, y: f.y }];
    if (y === "x" ? b = u.x === v ? F : $ : b = u.y === v ? $ : F, t === i) {
      const R = Math.abs(e[y] - r[y]);
      if (R <= a) {
        const V = Math.min(a - 1, a - R);
        u[y] === v ? C[y] = (f[y] > e[y] ? -1 : 1) * V : N[y] = (m[y] > r[y] ? -1 : 1) * V;
      }
    }
    if (t !== i) {
      const R = y === "x" ? "y" : "x", V = u[y] === p[R], H = f[R] > m[R], U = f[R] < m[R];
      (u[y] === 1 && (!V && H || V && U) || u[y] !== 1 && (!V && U || V && H)) && (b = y === "x" ? $ : F);
    }
    const J = { x: f.x + C.x, y: f.y + C.y }, Y = { x: m.x + N.x, y: m.y + N.y }, te = Math.max(Math.abs(J.x - b[0].x), Math.abs(Y.x - b[0].x)), W = Math.max(Math.abs(J.y - b[0].y), Math.abs(Y.y - b[0].y));
    te >= W ? (_ = (J.x + Y.x) / 2, k = b[0].y) : (_ = b[0].x, k = (J.y + Y.y) / 2);
  }
  const D = { x: f.x + C.x, y: f.y + C.y }, P = { x: m.x + N.x, y: m.y + N.y }, z = [];
  for (const $ of [e, D, ...b, P, r]) {
    const [F, J] = z.slice(-2);
    J && dR(F, J, $) && z.pop(), z.push($);
  }
  return [z, _, k, E, M];
}
function pR(e, t, r, i) {
  const s = Math.min(pv(e, t) / 2, pv(t, r) / 2, i), { x: a, y: l } = t;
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
  const [g, y, v, b, _] = fR({
    source: { x: e, y: t },
    sourcePosition: r,
    target: { x: i, y: s },
    targetPosition: a,
    center: { x: u, y: p },
    offset: f,
    stepPosition: m
  });
  let k = `M${g[0].x} ${g[0].y}`;
  for (let C = 1; C < g.length - 1; C++)
    k += pR(g[C - 1], g[C], g[C + 1], l);
  return k += `L${g[g.length - 1].x} ${g[g.length - 1].y}`, [k, y, v, b, _];
}
function hv(e) {
  var t;
  return e && !!(e.internals.handleBounds || (t = e.handles) != null && t.length) && !!(e.measured.width || e.width || e.initialWidth);
}
function hR(e) {
  var g;
  const { sourceNode: t, targetNode: r } = e;
  if (!hv(t) || !hv(r))
    return null;
  const i = t.internals.handleBounds || mv(t.handles), s = r.internals.handleBounds || mv(r.handles), a = gv((i == null ? void 0 : i.source) ?? [], e.sourceHandle), l = gv(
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
function mv(e) {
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
function gv(e, t) {
  return e && (t ? e.find((r) => r.id === t) : e[0]) || null;
}
function rh(e, t) {
  return e ? typeof e == "string" ? e : `${t ? `${t}__` : ""}${Object.keys(e).sort().map((i) => `${i}=${e[i]}`).join("&")}` : "";
}
function mR(e, { id: t, defaultColor: r, defaultMarkerStart: i, defaultMarkerEnd: s }) {
  const a = /* @__PURE__ */ new Set();
  return e.reduce((l, u) => ([u.markerStart || i, u.markerEnd || s].forEach((p) => {
    if (p && typeof p == "object") {
      const f = rh(p, t);
      a.has(f) || (l.push({ id: f, color: p.color || r, ...p }), a.add(f));
    }
  }), l), []).sort((l, u) => l.id.localeCompare(u.id));
}
const N2 = 1e3, gR = 10, rm = {
  nodeOrigin: [0, 0],
  nodeExtent: Ya,
  elevateNodesOnSelect: !0,
  zIndexMode: "basic",
  defaults: {}
}, yR = {
  ...rm,
  checkEquality: !0
};
function om(e, t) {
  const r = { ...e };
  for (const i in t)
    t[i] !== void 0 && (r[i] = t[i]);
  return r;
}
function vR(e, t, r) {
  const i = om(rm, r);
  for (const s of e.values())
    if (s.parentId)
      sm(s, e, t, i);
    else {
      const a = sl(s, i.nodeOrigin), l = xi(s.extent) ? s.extent : i.nodeExtent, u = vi(a, l, sr(s));
      s.internals.positionAbsolute = u;
    }
}
function xR(e, t) {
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
function im(e) {
  return e === "manual";
}
function oh(e, t, r, i = {}) {
  var m, g;
  const s = om(yR, i), a = { i: 0 }, l = new Map(t), u = s != null && s.elevateNodesOnSelect && !im(s.zIndexMode) ? N2 : 0;
  let p = e.length > 0, f = !1;
  t.clear(), r.clear();
  for (const y of e) {
    let v = l.get(y.id);
    if (s.checkEquality && y === (v == null ? void 0 : v.internals.userNode))
      t.set(y.id, v);
    else {
      const b = sl(y, s.nodeOrigin), _ = xi(y.extent) ? y.extent : s.nodeExtent, k = vi(b, _, sr(y));
      v = {
        ...s.defaults,
        ...y,
        measured: {
          width: (m = y.measured) == null ? void 0 : m.width,
          height: (g = y.measured) == null ? void 0 : g.height
        },
        internals: {
          positionAbsolute: k,
          // if user re-initializes the node or removes `measured` for whatever reason, we reset the handleBounds so that the node gets re-measured
          handleBounds: xR(y, v),
          z: P2(y, u, s.zIndexMode),
          userNode: y
        }
      }, t.set(y.id, v);
    }
    (v.measured === void 0 || v.measured.width === void 0 || v.measured.height === void 0) && !v.hidden && (p = !1), y.parentId && sm(v, t, r, i, a), f || (f = y.selected ?? !1);
  }
  return { nodesInitialized: p, hasSelectedNodes: f };
}
function wR(e, t) {
  if (!e.parentId)
    return;
  const r = t.get(e.parentId);
  r ? r.set(e.id, e) : t.set(e.parentId, /* @__PURE__ */ new Map([[e.id, e]]));
}
function sm(e, t, r, i, s) {
  const { elevateNodesOnSelect: a, nodeOrigin: l, nodeExtent: u, zIndexMode: p } = om(rm, i), f = e.parentId, m = t.get(f);
  if (!m) {
    console.warn(`Parent node ${f} not found. Please make sure that parent nodes are in front of their child nodes in the nodes array.`);
    return;
  }
  wR(e, r), s && !m.parentId && m.internals.rootParentIndex === void 0 && p === "auto" && (m.internals.rootParentIndex = ++s.i, m.internals.z = m.internals.z + s.i * gR), s && m.internals.rootParentIndex !== void 0 && (s.i = m.internals.rootParentIndex);
  const g = a && !im(p) ? N2 : 0, { x: y, y: v, z: b } = bR(e, m, l, u, g, p), { positionAbsolute: _ } = e.internals, k = y !== _.x || v !== _.y;
  (k || b !== e.internals.z) && t.set(e.id, {
    ...e,
    internals: {
      ...e.internals,
      positionAbsolute: k ? { x: y, y: v } : _,
      z: b
    }
  });
}
function P2(e, t, r) {
  const i = er(e.zIndex) ? e.zIndex : 0;
  return im(r) ? i : i + (e.selected ? t : 0);
}
function bR(e, t, r, i, s, a) {
  const { x: l, y: u } = t.internals.positionAbsolute, p = sr(e), f = sl(e, r), m = xi(e.extent) ? vi(f, e.extent, p) : f;
  let g = vi({ x: l + m.x, y: u + m.y }, i, p);
  e.extent === "parent" && (g = m2(g, p, t));
  const y = P2(e, s, a), v = t.internals.z ?? 0;
  return {
    x: g.x,
    y: g.y,
    z: v >= y ? v + 1 : y
  };
}
function am(e, t, r, i = [0, 0]) {
  var l;
  const s = [], a = /* @__PURE__ */ new Map();
  for (const u of e) {
    const p = t.get(u.parentId);
    if (!p)
      continue;
    const f = ((l = a.get(u.parentId)) == null ? void 0 : l.expandedRect) ?? Xa(p), m = g2(f, u.rect);
    a.set(u.parentId, { expandedRect: m, parent: p });
  }
  return a.size > 0 && a.forEach(({ expandedRect: u, parent: p }, f) => {
    var E;
    const m = p.internals.positionAbsolute, g = sr(p), y = p.origin ?? i, v = u.x < m.x ? Math.round(Math.abs(m.x - u.x)) : 0, b = u.y < m.y ? Math.round(Math.abs(m.y - u.y)) : 0, _ = Math.max(g.width, Math.round(u.width)), k = Math.max(g.height, Math.round(u.height)), C = (_ - g.width) * y[0], N = (k - g.height) * y[1];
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
function kR(e, t, r, i, s, a, l) {
  const u = i == null ? void 0 : i.querySelector(".xyflow__viewport");
  let p = !1;
  if (!u)
    return { changes: [], updatedInternals: p };
  const f = [], m = window.getComputedStyle(u), { m22: g } = new window.DOMMatrixReadOnly(m.transform), y = [];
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
    const _ = tm(v.nodeElement), k = b.measured.width !== _.width || b.measured.height !== _.height;
    if (!!(_.width && _.height && (k || !b.internals.handleBounds || v.force))) {
      const N = v.nodeElement.getBoundingClientRect(), E = xi(b.extent) ? b.extent : a;
      let { positionAbsolute: M } = b.internals;
      if (b.parentId && b.extent === "parent") {
        const P = t.get(b.parentId);
        P && (M = m2(M, _, P));
      } else E && (M = vi(M, E, _));
      const D = {
        ...b,
        measured: _,
        internals: {
          ...b.internals,
          positionAbsolute: M,
          handleBounds: {
            source: uv("source", v.nodeElement, N, g, b.id),
            target: uv("target", v.nodeElement, N, g, b.id)
          }
        }
      };
      t.set(b.id, D), b.parentId && sm(D, t, r, { nodeOrigin: s, zIndexMode: l }), p = !0, k && (f.push({
        id: b.id,
        type: "dimensions",
        dimensions: _
      }), b.expandParent && b.parentId && y.push({
        id: b.id,
        parentId: b.parentId,
        rect: Xa(D, s)
      }));
    }
  }
  if (y.length > 0) {
    const v = am(y, t, r, s);
    f.push(...v);
  }
  return { changes: f, updatedInternals: p };
}
async function _R({ delta: e, panZoom: t, transform: r, translateExtent: i, width: s, height: a }) {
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
function yv(e, t, r, i, s, a) {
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
function j2(e, t, r) {
  e.clear(), t.clear();
  for (const i of r) {
    const { source: s, target: a, sourceHandle: l = null, targetHandle: u = null } = i, p = { edgeId: i.id, source: s, target: a, sourceHandle: l, targetHandle: u }, f = `${s}-${l}--${a}-${u}`, m = `${a}-${u}--${s}-${l}`;
    yv("source", p, m, e, s, l), yv("target", p, f, e, a, u), t.set(i.id, i);
  }
}
function R2(e, t) {
  if (!e.parentId)
    return !1;
  const r = t.get(e.parentId);
  return r ? r.selected ? !0 : R2(r, t) : !1;
}
function vv(e, t, r) {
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
function SR(e, t, r, i, s) {
  const a = /* @__PURE__ */ new Map();
  for (const [l, u] of e)
    if ((s ? u.id === i : u.selected || u.id === i) && (s || !u.parentId || !R2(u, e)) && (u.draggable || t && typeof u.draggable > "u")) {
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
function CR({ dragItems: e, snapGrid: t, x: r, y: i }) {
  const s = e.values().next().value;
  if (!s)
    return null;
  const a = {
    x: r - s.distance.x,
    y: i - s.distance.y
  }, l = ll(a, t);
  return {
    x: l.x - a.x,
    y: l.y - a.y
  };
}
function ER({ onNodeMouseDown: e, getStoreItems: t, onDragStart: r, onDrag: i, onDragStop: s }) {
  let a = { x: null, y: null }, l = 0, u = /* @__PURE__ */ new Map(), p = !1, f = { x: 0, y: 0 }, m = null, g = !1, y = null, v = !1, b = !1, _ = null;
  function k({ noDragClassName: N, handleSelector: E, domNode: M, isSelectable: D, nodeId: P, nodeClickDistance: z = 0 }) {
    y = Mn(M);
    function $({ x: te, y: W }) {
      const { nodeLookup: R, nodeExtent: V, snapGrid: H, snapToGrid: U, nodeOrigin: T, onNodeDrag: L, onSelectionDrag: O, onError: I, updateNodePositions: A } = t();
      a = { x: te, y: W };
      let ne = !1;
      const q = u.size > 1, X = q && V ? th(al(u)) : null, Q = q && U ? CR({
        dragItems: u,
        snapGrid: H,
        x: te,
        y: W
      }) : null;
      for (const [ae, K] of u) {
        if (!R.has(ae))
          continue;
        let ie = { x: te - K.distance.x, y: W - K.distance.y };
        U && (ie = Q ? {
          x: Math.round(ie.x + Q.x),
          y: Math.round(ie.y + Q.y)
        } : ll(ie, H));
        let Z = null;
        if (q && V && !K.extent && X) {
          const { positionAbsolute: fe } = K.internals, ce = fe.x - X.x + V[0][0], ye = fe.x + K.measured.width - X.x2 + V[1][0], Re = fe.y - X.y + V[0][1], Ae = fe.y + K.measured.height - X.y2 + V[1][1];
          Z = [
            [ce, Re],
            [ye, Ae]
          ];
        }
        const { position: ue, positionAbsolute: le } = h2({
          nodeId: ae,
          nextPosition: ie,
          nodeLookup: R,
          nodeExtent: Z || V,
          nodeOrigin: T,
          onError: I
        });
        ne = ne || K.position.x !== ue.x || K.position.y !== ue.y, K.position = ue, K.internals.positionAbsolute = le;
      }
      if (b = b || ne, !!ne && (A(u, !0), _ && (i || L || !P && O))) {
        const [ae, K] = mp({
          nodeId: P,
          dragItems: u,
          nodeLookup: R
        });
        i == null || i(_, u, ae, K), L == null || L(_, ae, K), P || O == null || O(_, K);
      }
    }
    async function F() {
      if (!m)
        return;
      const { transform: te, panBy: W, autoPanSpeed: R, autoPanOnNodeDrag: V } = t();
      if (!V) {
        p = !1, cancelAnimationFrame(l);
        return;
      }
      const [H, U] = Jh(f, m, R);
      (H !== 0 || U !== 0) && (a.x = (a.x ?? 0) - H / te[2], a.y = (a.y ?? 0) - U / te[2], await W({ x: H, y: U }) && $(a)), l = requestAnimationFrame(F);
    }
    function J(te) {
      var X, Q;
      const { nodeLookup: W, multiSelectionActive: R, nodesDraggable: V, transform: H, snapGrid: U, snapToGrid: T, selectNodesOnDrag: L, onNodeDragStart: O, onSelectionDragStart: I, unselectNodesAndEdges: A } = t();
      g = !0;
      const ne = !!P && !R && !((X = W.get(P)) != null && X.selected);
      (!L || !D) && !R && P && ((Q = W.get(P)) != null && Q.selected || A()), D && L && P && (e == null || e(P));
      const q = La(te.sourceEvent, { transform: H, snapGrid: U, snapToGrid: T, containerBounds: m });
      if (a = q, u = SR(W, V, q, P, ne), u.size > 0 && (r || O || !P && I)) {
        const [ae, K] = mp({
          nodeId: P,
          dragItems: u,
          nodeLookup: W
        });
        r == null || r(te.sourceEvent, u, ae, K), O == null || O(te.sourceEvent, ae, K), P || I == null || I(te.sourceEvent, K);
      }
    }
    const Y = $b().clickDistance(z).on("start", (te) => {
      const { domNode: W, nodeDragThreshold: R, transform: V, snapGrid: H, snapToGrid: U } = t();
      m = (W == null ? void 0 : W.getBoundingClientRect()) || null, v = !1, b = !1, _ = te.sourceEvent, R === 0 && J(te), a = La(te.sourceEvent, { transform: V, snapGrid: H, snapToGrid: U, containerBounds: m }), f = tr(te.sourceEvent, m);
    }).on("drag", (te) => {
      const { autoPanOnNodeDrag: W, transform: R, snapGrid: V, snapToGrid: H, nodeDragThreshold: U, nodeLookup: T } = t(), L = La(te.sourceEvent, { transform: R, snapGrid: V, snapToGrid: H, containerBounds: m });
      if (_ = te.sourceEvent, (te.sourceEvent.type === "touchmove" && te.sourceEvent.touches.length > 1 || // if user deletes a node while dragging, we need to abort the drag to prevent errors
      P && !T.has(P)) && (v = !0), !v) {
        if (!p && W && g && (p = !0, F()), !g) {
          const O = tr(te.sourceEvent, m), I = O.x - f.x, A = O.y - f.y;
          Math.sqrt(I * I + A * A) > U && J(te);
        }
        (a.x !== L.xSnapped || a.y !== L.ySnapped) && u && g && (f = tr(te.sourceEvent, m), $(L));
      }
    }).on("end", (te) => {
      if (!g || v) {
        v && u.size > 0 && t().updateNodePositions(u, !1);
        return;
      }
      if (p = !1, g = !1, cancelAnimationFrame(l), u.size > 0) {
        const { nodeLookup: W, updateNodePositions: R, onNodeDragStop: V, onSelectionDragStop: H } = t();
        if (b && (R(u, !1), b = !1), s || V || !P && H) {
          const [U, T] = mp({
            nodeId: P,
            dragItems: u,
            nodeLookup: W,
            dragging: !1
          });
          s == null || s(te.sourceEvent, u, U, T), V == null || V(te.sourceEvent, U, T), P || H == null || H(te.sourceEvent, T);
        }
      }
    }).filter((te) => {
      const W = te.target;
      return !te.button && (!N || !vv(W, `.${N}`, M)) && (!E || vv(W, E, M));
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
function MR(e, t, r) {
  const i = [], s = {
    x: e.x - r,
    y: e.y - r,
    width: r * 2,
    height: r * 2
  };
  for (const a of t.values())
    bu(s, Xa(a)) > 0 && i.push(a);
  return i;
}
const NR = 250;
function PR(e, t, r, i) {
  var u, p;
  let s = [], a = 1 / 0;
  const l = MR(e, r, t + NR);
  for (const f of l) {
    const m = [...((u = f.internals.handleBounds) == null ? void 0 : u.source) ?? [], ...((p = f.internals.handleBounds) == null ? void 0 : p.target) ?? []];
    for (const g of m) {
      if (i.nodeId === g.nodeId && i.type === g.type && i.id === g.id)
        continue;
      const { x: y, y: v } = wi(f, g, g.position, !0), b = Math.sqrt(Math.pow(y - e.x, 2) + Math.pow(v - e.y, 2));
      b > t || (b < a ? (s = [{ ...g, x: y, y: v }], a = b) : b === a && s.push({ ...g, x: y, y: v }));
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
function I2(e, t, r, i, s, a = !1) {
  var f, m, g;
  const l = i.get(e);
  if (!l)
    return null;
  const u = s === "strict" ? (f = l.internals.handleBounds) == null ? void 0 : f[t] : [...((m = l.internals.handleBounds) == null ? void 0 : m.source) ?? [], ...((g = l.internals.handleBounds) == null ? void 0 : g.target) ?? []], p = (r ? u == null ? void 0 : u.find((y) => y.id === r) : u == null ? void 0 : u[0]) ?? null;
  return p && a ? { ...p, ...wi(l, p, p.position, !0) } : p;
}
function T2(e, t) {
  return e || (t != null && t.classList.contains("target") ? "target" : t != null && t.classList.contains("source") ? "source" : null);
}
function jR(e, t) {
  let r = null;
  return t ? r = !0 : e && !t && (r = !1), r;
}
const D2 = () => !0;
function RR(e, { connectionMode: t, connectionRadius: r, handleId: i, nodeId: s, edgeUpdaterType: a, isTarget: l, domNode: u, nodeLookup: p, lib: f, autoPanOnConnect: m, flowId: g, panBy: y, cancelConnection: v, onConnectStart: b, onConnect: _, onConnectEnd: k, isValidConnection: C = D2, onReconnectEnd: N, updateConnection: E, getTransform: M, getFromHandle: D, autoPanSpeed: P, dragThreshold: z = 1, handleDomNode: $ }) {
  const F = k2(e.target);
  let J = 0, Y;
  const { x: te, y: W } = tr(e), R = T2(a, $), V = u == null ? void 0 : u.getBoundingClientRect();
  let H = !1;
  if (!V || !R)
    return;
  const U = I2(s, R, i, p, t);
  if (!U)
    return;
  let T = tr(e, V), L = !1, O = null, I = !1, A = null;
  function ne() {
    if (!m || !V)
      return;
    const [ue, le] = Jh(T, V, P);
    y({ x: ue, y: le }), J = requestAnimationFrame(ne);
  }
  const q = {
    ...U,
    nodeId: s,
    type: R,
    position: U.position
  }, X = p.get(s);
  let ae = {
    inProgress: !0,
    isValid: null,
    from: wi(X, q, ze.Left, !0),
    fromHandle: q,
    fromPosition: q.position,
    fromNode: X,
    to: T,
    toHandle: null,
    toPosition: sv[q.position],
    toNode: null,
    pointer: T
  };
  function K() {
    H = !0, E(ae), b == null || b(e, { nodeId: s, handleId: i, handleType: R });
  }
  z === 0 && K();
  function ie(ue) {
    if (!H) {
      const { x: Ae, y: Je } = tr(ue), Qe = Ae - te, ot = Je - W;
      if (!(Qe * Qe + ot * ot > z * z))
        return;
      K();
    }
    if (!D() || !q) {
      Z(ue);
      return;
    }
    const le = M();
    T = tr(ue, V), Y = PR(cl(T, le, !1, [1, 1]), r, p, q), L || (ne(), L = !0);
    const fe = z2(ue, {
      handle: Y,
      connectionMode: t,
      fromNodeId: s,
      fromHandleId: i,
      fromType: l ? "target" : "source",
      isValidConnection: C,
      doc: F,
      lib: f,
      flowId: g,
      nodeLookup: p
    });
    A = fe.handleDomNode, O = fe.connection, I = jR(!!Y, fe.isValid);
    const ce = p.get(s), ye = ce ? wi(ce, q, ze.Left, !0) : ae.from, Re = {
      ...ae,
      from: ye,
      isValid: I,
      to: fe.toHandle && I ? Ds({ x: fe.toHandle.x, y: fe.toHandle.y }, le) : T,
      toHandle: fe.toHandle,
      toPosition: I && fe.toHandle ? fe.toHandle.position : sv[q.position],
      toNode: fe.toHandle ? p.get(fe.toHandle.nodeId) : null,
      pointer: T
    };
    E(Re), ae = Re;
  }
  function Z(ue) {
    if (!("touches" in ue && ue.touches.length > 0)) {
      if (H) {
        (Y || A) && O && I && (_ == null || _(O));
        const { inProgress: le, ...fe } = ae, ce = {
          ...fe,
          toPosition: ae.toHandle ? ae.toPosition : null
        };
        k == null || k(ue, ce), a && (N == null || N(ue, ce));
      }
      v(), cancelAnimationFrame(J), L = !1, I = !1, O = null, A = null, F.removeEventListener("mousemove", ie), F.removeEventListener("mouseup", Z), F.removeEventListener("touchmove", ie), F.removeEventListener("touchend", Z);
    }
  }
  F.addEventListener("mousemove", ie), F.addEventListener("mouseup", Z), F.addEventListener("touchmove", ie), F.addEventListener("touchend", Z);
}
function z2(e, { handle: t, connectionMode: r, fromNodeId: i, fromHandleId: s, fromType: a, doc: l, lib: u, flowId: p, isValidConnection: f = D2, nodeLookup: m }) {
  const g = a === "target", y = t ? l.querySelector(`.${u}-flow__handle[data-id="${p}-${t == null ? void 0 : t.nodeId}-${t == null ? void 0 : t.id}-${t == null ? void 0 : t.type}"]`) : null, { x: v, y: b } = tr(e), _ = l.elementFromPoint(v, b), k = _ != null && _.classList.contains(`${u}-flow__handle`) ? _ : y, C = {
    handleDomNode: k,
    isValid: !1,
    connection: null,
    toHandle: null
  };
  if (k) {
    const N = T2(void 0, k), E = k.getAttribute("data-nodeid"), M = k.getAttribute("data-handleid"), D = k.classList.contains("connectable"), P = k.classList.contains("connectableend");
    if (!E || !N)
      return C;
    const z = {
      source: g ? E : i,
      sourceHandle: g ? M : s,
      target: g ? i : E,
      targetHandle: g ? s : M
    };
    C.connection = z;
    const F = D && P && (r === Is.Strict ? g && N === "source" || !g && N === "target" : E !== i || M !== s);
    C.isValid = F && f(z), C.toHandle = I2(E, N, M, m, r, !0);
  }
  return C;
}
const ih = {
  onPointerDown: RR,
  isValid: z2
};
function IR({ domNode: e, panZoom: t, getTransform: r, getViewScale: i }) {
  const s = Mn(e);
  function a({ translateExtent: u, width: p, height: f, zoomStep: m = 1, pannable: g = !0, zoomable: y = !0, inversePan: v = !1 }) {
    const b = (E) => {
      if (E.sourceEvent.type !== "wheel" || !t)
        return;
      const M = r(), D = E.sourceEvent.ctrlKey && qa() ? 10 : 1, P = -E.sourceEvent.deltaY * (E.sourceEvent.deltaMode === 1 ? 0.05 : E.sourceEvent.deltaMode ? 1 : 2e-3) * m, z = M[2] * Math.pow(2, P * D);
      t.scaleTo(z);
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
      const D = [
        E.sourceEvent.clientX ?? E.sourceEvent.touches[0].clientX,
        E.sourceEvent.clientY ?? E.sourceEvent.touches[0].clientY
      ], P = [D[0] - _[0], D[1] - _[1]];
      _ = D;
      const z = i() * Math.max(M[2], Math.log(M[2])) * (v ? -1 : 1), $ = {
        x: M[0] - P[0] * z,
        y: M[1] - P[1] * z
      }, F = [
        [0, 0],
        [p, f]
      ];
      t.setViewportConstrained({
        x: $.x,
        y: $.y,
        zoom: M[2]
      }, F, u);
    }, N = c2().on("start", k).on("zoom", g ? C : null).on("zoom.wheel", y ? b : null);
    s.call(N, {});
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
}), gp = ({ x: e, y: t, zoom: r }) => Fu.translate(e, t).scale(r), Mo = (e, t) => e.target.closest(`.${t}`), A2 = (e, t) => t === 2 && Array.isArray(e) && e.includes(2), TR = (e) => ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2, yp = (e, t = 0, r = TR, i = () => {
}) => {
  const s = typeof t == "number" && t > 0;
  return s || i(), s ? e.transition().duration(t).ease(r).on("end", i) : e;
}, O2 = (e) => {
  const t = e.ctrlKey && qa() ? 10 : 1;
  return -e.deltaY * (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 2e-3) * t;
};
function DR({ zoomPanValues: e, noWheelClassName: t, d3Selection: r, d3Zoom: i, panOnScrollMode: s, panOnScrollSpeed: a, zoomOnPinch: l, onPanZoomStart: u, onPanZoom: p, onPanZoomEnd: f }) {
  return (m) => {
    if (Mo(m, t))
      return m.ctrlKey && m.preventDefault(), !1;
    m.preventDefault(), m.stopImmediatePropagation();
    const g = r.property("__zoom").k || 1;
    if (m.ctrlKey && l) {
      const k = Zn(m), C = O2(m), N = g * Math.pow(2, C);
      i.scaleTo(r, N, k, m);
      return;
    }
    const y = m.deltaMode === 1 ? 20 : 1;
    let v = s === pi.Vertical ? 0 : m.deltaX * y, b = s === pi.Horizontal ? 0 : m.deltaY * y;
    !qa() && m.shiftKey && s !== pi.Vertical && (v = m.deltaY * y, b = 0), i.translateBy(
      r,
      -(v / g) * a,
      -(b / g) * a,
      // @ts-ignore
      { internal: !0 }
    );
    const _ = Bu(r.property("__zoom"));
    clearTimeout(e.panScrollTimeout), e.isPanScrolling ? p == null || p(m, _) : (e.isPanScrolling = !0, u == null || u(m, _)), e.panScrollTimeout = setTimeout(() => {
      f == null || f(m, _), e.isPanScrolling = !1;
    }, 150);
  };
}
function zR({ noWheelClassName: e, preventScrolling: t, d3ZoomHandler: r }) {
  return function(i, s) {
    const a = i.type === "wheel", l = !t && a && !i.ctrlKey, u = Mo(i, e);
    if (i.ctrlKey && a && u && i.preventDefault(), l || u)
      return null;
    i.preventDefault(), r.call(this, i, s);
  };
}
function AR({ zoomPanValues: e, onDraggingChange: t, onPanZoomStart: r }) {
  return (i) => {
    var a, l, u;
    if ((a = i.sourceEvent) != null && a.internal)
      return;
    const s = Bu(i.transform);
    e.mouseButton = ((l = i.sourceEvent) == null ? void 0 : l.button) || 0, e.isZoomingOrPanning = !0, e.prevViewport = s, ((u = i.sourceEvent) == null ? void 0 : u.type) === "mousedown" && t(!0), r && (r == null || r(i.sourceEvent, s));
  };
}
function OR({ zoomPanValues: e, panOnDrag: t, onPaneContextMenu: r, onTransformChange: i, onPanZoom: s }) {
  return (a) => {
    var l, u;
    e.usedRightMouseButton = !!(r && A2(t, e.mouseButton ?? 0)), (l = a.sourceEvent) != null && l.sync || i([a.transform.x, a.transform.y, a.transform.k]), s && !((u = a.sourceEvent) != null && u.internal) && (s == null || s(a.sourceEvent, Bu(a.transform)));
  };
}
function $R({ zoomPanValues: e, panOnDrag: t, panOnScroll: r, onDraggingChange: i, onPanZoomEnd: s, onPaneContextMenu: a }) {
  return (l) => {
    var u;
    if (!((u = l.sourceEvent) != null && u.internal) && (e.isZoomingOrPanning = !1, a && A2(t, e.mouseButton ?? 0) && !e.usedRightMouseButton && l.sourceEvent && a(l.sourceEvent), e.usedRightMouseButton = !1, i(!1), s)) {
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
function LR({ panActivationKeyPressed: e, zoomActivationKeyPressed: t, zoomOnScroll: r, zoomOnPinch: i, panOnDrag: s, panOnScroll: a, zoomOnDoubleClick: l, userSelectionActive: u, noWheelClassName: p, noPanClassName: f, lib: m, connectionInProgress: g }) {
  return (y) => {
    var C;
    const v = t || r, b = i && y.ctrlKey, _ = y.type === "wheel";
    if (y.button === 1 && y.type === "mousedown" && (Mo(y, `${m}-flow__node`) || Mo(y, `${m}-flow__edge`) || Mo(y, `${m}-flow__selection`) || Mo(y, `${m}-flow__nodesselection`)))
      return !0;
    if (!s && !v && !a && !l && !i || u || g && !_ || Mo(y, p) && _ || Mo(y, f) && (!_ || a && _ && !t) || !i && y.ctrlKey && _)
      return !1;
    if (!i && y.type === "touchstart" && ((C = y.touches) == null ? void 0 : C.length) > 1)
      return y.preventDefault(), !1;
    if (!v && !a && !b && _ || !s && (y.type === "mousedown" || y.type === "touchstart") || Array.isArray(s) && !s.includes(y.button) && y.type === "mousedown")
      return !1;
    const k = Array.isArray(s) && s.includes(y.button) || !y.button || y.button <= 1;
    return (!y.ctrlKey || _ || e) && k;
  };
}
function FR({ domNode: e, minZoom: t, maxZoom: r, translateExtent: i, viewport: s, onPanZoom: a, onPanZoomStart: l, onPanZoomEnd: u, onDraggingChange: p }) {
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
  const v = c2().extent(() => g).scaleExtent([t, r]).translateExtent(i), b = Mn(e).call(v);
  M({
    x: s.x,
    y: s.y,
    zoom: Ts(s.zoom, t, r)
  }, [
    [0, 0],
    [m.width, m.height]
  ], i);
  const _ = b.on("wheel.zoom"), k = b.on("dblclick.zoom");
  v.wheelDelta(O2);
  async function C(W, R) {
    return b ? new Promise((V) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? $a : Jc).transform(yp(b, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => V(!0)), W);
    }) : !1;
  }
  function N({ noWheelClassName: W, noPanClassName: R, onPaneContextMenu: V, userSelectionActive: H, panOnScroll: U, panOnDrag: T, panOnScrollMode: L, panOnScrollSpeed: O, preventScrolling: I, zoomOnPinch: A, zoomOnScroll: ne, zoomOnDoubleClick: q, panActivationKeyPressed: X = !1, zoomActivationKeyPressed: Q, lib: ae, onTransformChange: K, connectionInProgress: ie, paneClickDistance: Z, selectionOnDrag: ue }) {
    H && !f.isZoomingOrPanning && v.on("zoom", null);
    const le = U && !Q && !H;
    v.clickDistance(ue ? 1 / 0 : !er(Z) || Z < 0 ? 0 : Z);
    const fe = le ? DR({
      zoomPanValues: f,
      noWheelClassName: W,
      d3Selection: b,
      d3Zoom: v,
      panOnScrollMode: L,
      panOnScrollSpeed: O,
      zoomOnPinch: A,
      onPanZoomStart: l,
      onPanZoom: a,
      onPanZoomEnd: u
    }) : zR({
      noWheelClassName: W,
      preventScrolling: I,
      d3ZoomHandler: _
    });
    b.on("wheel.zoom", fe, { passive: !1 });
    const ce = AR({
      zoomPanValues: f,
      onDraggingChange: p,
      onPanZoomStart: l
    });
    v.on("start", ce);
    const ye = OR({
      zoomPanValues: f,
      panOnDrag: T,
      onPaneContextMenu: !!V,
      onPanZoom: a,
      onTransformChange: K
    });
    v.on("zoom", ye);
    const Re = $R({
      zoomPanValues: f,
      panOnDrag: T,
      panOnScroll: U,
      onPaneContextMenu: V,
      onPanZoomEnd: u,
      onDraggingChange: p
    });
    v.on("end", Re);
    const Ae = LR({
      panActivationKeyPressed: X,
      zoomActivationKeyPressed: Q,
      panOnDrag: T,
      zoomOnScroll: ne,
      panOnScroll: U,
      zoomOnDoubleClick: q,
      zoomOnPinch: A,
      userSelectionActive: H,
      noPanClassName: R,
      noWheelClassName: W,
      lib: ae,
      connectionInProgress: ie
    });
    v.filter(Ae), q ? b.on("dblclick.zoom", k) : b.on("dblclick.zoom", null);
  }
  function E() {
    v.on("zoom", null), y == null || y.disconnect();
  }
  async function M(W, R, V) {
    const H = gp(W), U = v == null ? void 0 : v.constrain()(H, R, V);
    return U && await C(U), U;
  }
  async function D(W, R) {
    const V = gp(W);
    return await C(V, R), V;
  }
  function P(W) {
    if (b) {
      const R = gp(W), V = b.property("__zoom");
      (V.k !== W.zoom || V.x !== W.x || V.y !== W.y) && (v == null || v.transform(b, R, null, { sync: !0 }));
    }
  }
  function z() {
    const W = b ? l2(b.node()) : { x: 0, y: 0, k: 1 };
    return { x: W.x, y: W.y, zoom: W.k };
  }
  async function $(W, R) {
    return b ? new Promise((V) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? $a : Jc).scaleTo(yp(b, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => V(!0)), W);
    }) : !1;
  }
  async function F(W, R) {
    return b ? new Promise((V) => {
      v == null || v.interpolate((R == null ? void 0 : R.interpolate) === "linear" ? $a : Jc).scaleBy(yp(b, R == null ? void 0 : R.duration, R == null ? void 0 : R.ease, () => V(!0)), W);
    }) : !1;
  }
  function J(W) {
    v == null || v.scaleExtent(W);
  }
  function Y(W) {
    v == null || v.translateExtent(W);
  }
  function te(W) {
    const R = !er(W) || W < 0 ? 0 : W;
    v == null || v.clickDistance(R);
  }
  return {
    update: N,
    destroy: E,
    setViewport: D,
    setViewportConstrained: M,
    getViewport: z,
    scaleTo: $,
    scaleBy: F,
    setScaleExtent: J,
    setTranslateExtent: Y,
    syncViewport: P,
    setClickDistance: te
  };
}
var bi;
(function(e) {
  e.Line = "line", e.Handle = "handle";
})(bi || (bi = {}));
const HR = ["top-left", "top-right", "bottom-left", "bottom-right"], VR = ["top", "right", "bottom", "left"];
function BR({ width: e, prevWidth: t, height: r, prevHeight: i, affectsX: s, affectsY: a }) {
  const l = e - t, u = r - i, p = [l > 0 ? 1 : l < 0 ? -1 : 0, u > 0 ? 1 : u < 0 ? -1 : 0];
  return l && s && (p[0] = p[0] * -1), u && a && (p[1] = p[1] * -1), p;
}
function xv(e) {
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
function Tc(e, t, r) {
  return Math.max(0, t - e, e - r);
}
function wv(e, t) {
  return e ? !t : t;
}
function UR(e, t, r, i, s, a, l, u) {
  let { affectsX: p, affectsY: f } = t;
  const { isHorizontal: m, isVertical: g } = t, y = m && g, { xSnapped: v, ySnapped: b } = r, { minWidth: _, maxWidth: k, minHeight: C, maxHeight: N } = i, { x: E, y: M, width: D, height: P, aspectRatio: z } = e;
  let $ = Math.floor(m ? v - e.pointerX : 0), F = Math.floor(g ? b - e.pointerY : 0);
  const J = D + (p ? -$ : $), Y = P + (f ? -F : F), te = -a[0] * D, W = -a[1] * P;
  let R = Tc(J, _, k), V = Tc(Y, C, N);
  if (l) {
    let T = 0, L = 0;
    p && $ < 0 ? T = So(E + $ + te, l[0][0]) : !p && $ > 0 && (T = Co(E + J + te, l[1][0])), f && F < 0 ? L = So(M + F + W, l[0][1]) : !f && F > 0 && (L = Co(M + Y + W, l[1][1])), R = Math.max(R, T), V = Math.max(V, L);
  }
  if (u) {
    let T = 0, L = 0;
    p && $ > 0 ? T = Co(E + $, u[0][0]) : !p && $ < 0 && (T = So(E + J, u[1][0])), f && F > 0 ? L = Co(M + F, u[0][1]) : !f && F < 0 && (L = So(M + Y, u[1][1])), R = Math.max(R, T), V = Math.max(V, L);
  }
  if (s) {
    if (m) {
      const T = Tc(J / z, C, N) * z;
      if (R = Math.max(R, T), l) {
        let L = 0;
        !p && !f || p && !f && y ? L = Co(M + W + J / z, l[1][1]) * z : L = So(M + W + (p ? $ : -$) / z, l[0][1]) * z, R = Math.max(R, L);
      }
      if (u) {
        let L = 0;
        !p && !f || p && !f && y ? L = So(M + J / z, u[1][1]) * z : L = Co(M + (p ? $ : -$) / z, u[0][1]) * z, R = Math.max(R, L);
      }
    }
    if (g) {
      const T = Tc(Y * z, _, k) / z;
      if (V = Math.max(V, T), l) {
        let L = 0;
        !p && !f || f && !p && y ? L = Co(E + Y * z + te, l[1][0]) / z : L = So(E + (f ? F : -F) * z + te, l[0][0]) / z, V = Math.max(V, L);
      }
      if (u) {
        let L = 0;
        !p && !f || f && !p && y ? L = So(E + Y * z, u[1][0]) / z : L = Co(E + (f ? F : -F) * z, u[0][0]) / z, V = Math.max(V, L);
      }
    }
  }
  F = F + (F < 0 ? V : -V), $ = $ + ($ < 0 ? R : -R), s && (y ? J > Y * z ? F = (wv(p, f) ? -$ : $) / z : $ = (wv(p, f) ? -F : F) * z : m ? (F = $ / z, f = p) : ($ = F * z, p = f));
  const H = p ? E + $ : E, U = f ? M + F : M;
  return {
    width: D + (p ? -$ : $),
    height: P + (f ? -F : F),
    x: a[0] * $ * (p ? -1 : 1) + H,
    y: a[1] * F * (f ? -1 : 1) + U
  };
}
const $2 = { width: 0, height: 0, x: 0, y: 0 }, WR = {
  ...$2,
  pointerX: 0,
  pointerY: 0,
  aspectRatio: 1
};
function YR(e, t, r) {
  const i = t.position.x + e.position.x, s = t.position.y + e.position.y, a = e.measured.width ?? 0, l = e.measured.height ?? 0, u = r[0] * a, p = r[1] * l;
  return [
    [i - u, s - p],
    [i + a - u, s + l - p]
  ];
}
function GR({ domNode: e, nodeId: t, getStoreItems: r, onChange: i, onEnd: s }) {
  const a = Mn(e);
  let l = {
    controlDirection: xv("bottom-right"),
    boundaries: {
      minWidth: 0,
      minHeight: 0,
      maxWidth: Number.MAX_VALUE,
      maxHeight: Number.MAX_VALUE
    },
    resizeDirection: void 0,
    keepAspectRatio: !1
  };
  function u({ controlPosition: f, boundaries: m, keepAspectRatio: g, resizeDirection: y, onResizeStart: v, onResize: b, onResizeEnd: _, shouldResize: k }) {
    let C = { ...$2 }, N = { ...WR };
    l = {
      boundaries: m,
      resizeDirection: y,
      keepAspectRatio: g,
      controlDirection: xv(f)
    };
    let E, M = null, D = [], P, z, $;
    const F = $b().on("start", (J) => {
      const { nodeLookup: Y, transform: te, snapGrid: W, snapToGrid: R, nodeOrigin: V, paneDomNode: H } = r();
      if (E = Y.get(t), !E)
        return;
      M = (H == null ? void 0 : H.getBoundingClientRect()) ?? null;
      const { xSnapped: U, ySnapped: T } = La(J.sourceEvent, {
        transform: te,
        snapGrid: W,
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
        pointerX: U,
        pointerY: T,
        aspectRatio: C.width / C.height
      }, P = void 0, z = xi(E.extent) ? E.extent : void 0, E.parentId && (E.extent === "parent" || E.expandParent) && (P = Y.get(E.parentId)), P && E.extent === "parent" && (z = [
        [0, 0],
        [P.measured.width, P.measured.height]
      ]), D = [], $ = void 0;
      for (const [L, O] of Y)
        if (O.parentId === t && (D.push({
          id: L,
          position: { ...O.position },
          extent: O.extent
        }), O.extent === "parent" || O.expandParent)) {
          const I = YR(O, E, O.origin ?? V);
          $ ? $ = [
            [Math.min(I[0][0], $[0][0]), Math.min(I[0][1], $[0][1])],
            [Math.max(I[1][0], $[1][0]), Math.max(I[1][1], $[1][1])]
          ] : $ = I;
        }
      v == null || v(J, { ...C });
    }).on("drag", (J) => {
      const { transform: Y, snapGrid: te, snapToGrid: W, nodeOrigin: R } = r(), V = La(J.sourceEvent, {
        transform: Y,
        snapGrid: te,
        snapToGrid: W,
        containerBounds: M
      }), H = [];
      if (!E)
        return;
      const { x: U, y: T, width: L, height: O } = C, I = {}, A = E.origin ?? R, { width: ne, height: q, x: X, y: Q } = UR(N, l.controlDirection, V, l.boundaries, l.keepAspectRatio, A, z, $), ae = ne !== L, K = q !== O, ie = X !== U && ae, Z = Q !== T && K;
      if (!ie && !Z && !ae && !K)
        return;
      const ue = {
        prevValues: { ...C },
        startX: N.x,
        startY: N.y,
        childNodes: D.map((ye) => ({
          ...ye,
          position: { ...ye.position }
        }))
      };
      if ((ie || Z || A[0] === 1 || A[1] === 1) && (I.x = ie ? X : C.x, I.y = Z ? Q : C.y, C.x = I.x, C.y = I.y, D.length > 0)) {
        const ye = X - U, Re = Q - T;
        for (const Ae of D)
          Ae.position = {
            x: Ae.position.x - ye + A[0] * (ne - L),
            y: Ae.position.y - Re + A[1] * (q - O)
          }, H.push(Ae);
      }
      if ((ae || K) && (I.width = ae && (!l.resizeDirection || l.resizeDirection === "horizontal") ? ne : C.width, I.height = K && (!l.resizeDirection || l.resizeDirection === "vertical") ? q : C.height, C.width = I.width, C.height = I.height), P && E.expandParent) {
        const ye = A[0] * (I.width ?? 0);
        I.x && I.x < ye && (C.x = ye, N.x = N.x - (I.x - ye));
        const Re = A[1] * (I.height ?? 0);
        I.y && I.y < Re && (C.y = Re, N.y = N.y - (I.y - Re));
      }
      const le = BR({
        width: C.width,
        prevWidth: L,
        height: C.height,
        prevHeight: O,
        affectsX: l.controlDirection.affectsX,
        affectsY: l.controlDirection.affectsY
      }), fe = { ...C, direction: le };
      if ((k == null ? void 0 : k(J, fe)) === !1) {
        C = ue.prevValues, N.x = ue.startX, N.y = ue.startY, D.forEach((ye, Re) => {
          ye.position = ue.childNodes[Re].position;
        });
        return;
      }
      b == null || b(J, fe), i(I, H);
    }).on("end", (J) => {
      _ == null || _(J, { ...C }), s == null || s({ ...C });
    });
    a.call(F);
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
var bv;
function XR() {
  if (bv) return bp;
  bv = 1;
  var e = rl();
  function t(g, y) {
    return g === y && (g !== 0 || 1 / g === 1 / y) || g !== g && y !== y;
  }
  var r = typeof Object.is == "function" ? Object.is : t, i = e.useState, s = e.useEffect, a = e.useLayoutEffect, l = e.useDebugValue;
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
var kv;
function qR() {
  return kv || (kv = 1, wp.exports = XR()), wp.exports;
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
var _v;
function KR() {
  if (_v) return xp;
  _v = 1;
  var e = rl(), t = qR();
  function r(f, m) {
    return f === m && (f !== 0 || 1 / f === 1 / m) || f !== f && m !== m;
  }
  var i = typeof Object.is == "function" ? Object.is : r, s = t.useSyncExternalStore, a = e.useRef, l = e.useEffect, u = e.useMemo, p = e.useDebugValue;
  return xp.useSyncExternalStoreWithSelector = function(f, m, g, y, v) {
    var b = a(null);
    if (b.current === null) {
      var _ = { hasValue: !1, value: null };
      b.current = _;
    } else _ = b.current;
    b = u(
      function() {
        function C(P) {
          if (!N) {
            if (N = !0, E = P, P = y(P), v !== void 0 && _.hasValue) {
              var z = _.value;
              if (v(z, P))
                return M = z;
            }
            return M = P;
          }
          if (z = M, i(E, P)) return z;
          var $ = y(P);
          return v !== void 0 && v(z, $) ? (E = P, z) : (E = P, M = $);
        }
        var N = !1, E, M, D = g === void 0 ? null : g;
        return [
          function() {
            return C(m());
          },
          D === null ? void 0 : function() {
            return C(D());
          }
        ];
      },
      [m, g, y, v]
    );
    var k = s(f, b[0], b[1]);
    return l(
      function() {
        _.hasValue = !0, _.value = k;
      },
      [k]
    ), p(k), k;
  }, xp;
}
var Sv;
function QR() {
  return Sv || (Sv = 1, vp.exports = KR()), vp.exports;
}
var ZR = QR();
const JR = /* @__PURE__ */ Gx(ZR), e3 = {}, Cv = (e) => {
  let t;
  const r = /* @__PURE__ */ new Set(), i = (m, g) => {
    const y = typeof m == "function" ? m(t) : m;
    if (!Object.is(y, t)) {
      const v = t;
      t = g ?? (typeof y != "object" || y === null) ? y : Object.assign({}, t, y), r.forEach((b) => b(t, v));
    }
  }, s = () => t, p = { setState: i, getState: s, getInitialState: () => f, subscribe: (m) => (r.add(m), () => r.delete(m)), destroy: () => {
    (e3 ? "production" : void 0) !== "production" && console.warn(
      "[DEPRECATED] The `destroy` method will be unsupported in a future version. Instead use unsubscribe function returned by subscribe. Everything will be garbage-collected if store is garbage-collected."
    ), r.clear();
  } }, f = t = e(i, s, p);
  return p;
}, t3 = (e) => e ? Cv(e) : Cv, { useDebugValue: n3 } = qx, { useSyncExternalStoreWithSelector: r3 } = JR, o3 = (e) => e;
function L2(e, t = o3, r) {
  const i = r3(
    e.subscribe,
    e.getState,
    e.getServerState || e.getInitialState,
    t,
    r
  );
  return n3(i), i;
}
const Ev = (e, t) => {
  const r = t3(e), i = (s, a = t) => L2(r, s, a);
  return Object.assign(i, r), i;
}, i3 = (e, t) => e ? Ev(e, t) : Ev;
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
var Fs = Xx();
const Uu = w.createContext(null), s3 = Uu.Provider, F2 = rr.error001("react");
function We(e, t) {
  const r = w.useContext(Uu);
  if (r === null)
    throw new Error(F2);
  return L2(r, e, t);
}
function rt() {
  const e = w.useContext(Uu);
  if (e === null)
    throw new Error(F2);
  return w.useMemo(() => ({
    getState: e.getState,
    setState: e.setState,
    subscribe: e.subscribe
  }), [e]);
}
const Mv = { display: "none" }, a3 = {
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  border: 0,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0px, 0px, 0px, 0px)",
  clipPath: "inset(100%)"
}, H2 = "react-flow__node-desc", V2 = "react-flow__edge-desc", l3 = "react-flow__aria-live", c3 = (e) => e.ariaLiveMessage, u3 = (e) => e.ariaLabelConfig;
function d3({ rfId: e }) {
  const t = We(c3);
  return h.jsx("div", { id: `${l3}-${e}`, "aria-live": "assertive", "aria-atomic": "true", style: a3, children: t });
}
function f3({ rfId: e, disableKeyboardA11y: t }) {
  const r = We(u3);
  return h.jsxs(h.Fragment, { children: [h.jsx("div", { id: `${H2}-${e}`, style: Mv, children: t ? r["node.a11yDescription.default"] : r["node.a11yDescription.keyboardDisabled"] }), h.jsx("div", { id: `${V2}-${e}`, style: Mv, children: r["edge.a11yDescription.default"] }), !t && h.jsx(d3, { rfId: e })] });
}
const Wu = w.forwardRef(({ position: e = "top-left", children: t, className: r, style: i, ...s }, a) => {
  const l = `${e}`.split("-");
  return h.jsx("div", { className: St(["react-flow__panel", r, ...l]), style: i, ref: a, ...s, children: t });
});
Wu.displayName = "Panel";
const Nv = "https://reactflow.dev?utm_source=attribution";
function p3({ proOptions: e, position: t = "bottom-right" }) {
  return w.useEffect(() => {
  }, []), e != null && e.hideAttribution ? null : h.jsx(Wu, { position: t, className: "react-flow__attribution", "data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Nv}`, children: h.jsx("a", { href: Nv, target: "_blank", rel: "noopener noreferrer", "aria-label": "React Flow attribution", children: "React Flow" }) });
}
const h3 = (e) => {
  const t = [], r = [];
  for (const [, i] of e.nodeLookup)
    i.selected && t.push(i.internals.userNode);
  for (const [, i] of e.edgeLookup)
    i.selected && r.push(i);
  return { selectedNodes: t, selectedEdges: r };
}, Dc = (e) => e.id;
function m3(e, t) {
  return pt(e.selectedNodes.map(Dc), t.selectedNodes.map(Dc)) && pt(e.selectedEdges.map(Dc), t.selectedEdges.map(Dc));
}
function g3({ onSelectionChange: e }) {
  const t = rt(), { selectedNodes: r, selectedEdges: i } = We(h3, m3);
  return w.useEffect(() => {
    const s = { nodes: r, edges: i };
    e == null || e(s), t.getState().onSelectionChangeHandlers.forEach((a) => a(s));
  }, [r, i, e]), null;
}
const y3 = (e) => !!e.onSelectionChangeHandlers;
function v3({ onSelectionChange: e }) {
  const t = We(y3);
  return e || t ? h.jsx(g3, { onSelectionChange: e }) : null;
}
const B2 = [0, 0], x3 = { x: 0, y: 0, zoom: 1 }, w3 = [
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
], Pv = [...w3, "rfId"], b3 = (e) => ({
  setNodes: e.setNodes,
  setEdges: e.setEdges,
  setMinZoom: e.setMinZoom,
  setMaxZoom: e.setMaxZoom,
  setTranslateExtent: e.setTranslateExtent,
  setNodeExtent: e.setNodeExtent,
  reset: e.reset,
  setDefaultNodesAndEdges: e.setDefaultNodesAndEdges
}), jv = {
  /*
   * these are values that are also passed directly to other components
   * than the StoreUpdater. We can reduce the number of setStore calls
   * by setting the same values here as prev fields.
   */
  translateExtent: Ya,
  nodeOrigin: B2,
  minZoom: 0.5,
  maxZoom: 2,
  elementsSelectable: !0,
  noPanClassName: "nopan",
  rfId: "1"
};
function k3(e) {
  const { setNodes: t, setEdges: r, setMinZoom: i, setMaxZoom: s, setTranslateExtent: a, setNodeExtent: l, reset: u, setDefaultNodesAndEdges: p } = We(b3, pt), f = rt();
  w.useEffect(() => (p(e.defaultNodes, e.defaultEdges), () => {
    m.current = jv, u();
  }), []);
  const m = w.useRef(jv);
  return w.useEffect(
    () => {
      for (const g of Pv) {
        const y = e[g], v = m.current[g];
        y !== v && (typeof e[g] > "u" || (g === "nodes" ? t(y) : g === "edges" ? r(y) : g === "minZoom" ? i(y) : g === "maxZoom" ? s(y) : g === "translateExtent" ? a(y) : g === "nodeExtent" ? l(y) : g === "ariaLabelConfig" ? f.setState({ ariaLabelConfig: rR(y) }) : g === "fitView" ? f.setState({ fitViewQueued: y }) : g === "fitViewOptions" ? f.setState({ fitViewOptions: y }) : f.setState({ [g]: y })));
      }
      m.current = e;
    },
    // Only re-run the effect if one of the fields we track changes
    Pv.map((g) => e[g])
  ), null;
}
function Rv() {
  return typeof window > "u" || !window.matchMedia ? null : window.matchMedia("(prefers-color-scheme: dark)");
}
function _3(e) {
  var i;
  const [t, r] = w.useState(e === "system" ? null : e);
  return w.useEffect(() => {
    if (e !== "system") {
      r(e);
      return;
    }
    const s = Rv(), a = () => r(s != null && s.matches ? "dark" : "light");
    return a(), s == null || s.addEventListener("change", a), () => {
      s == null || s.removeEventListener("change", a);
    };
  }, [e]), t !== null ? t : (i = Rv()) != null && i.matches ? "dark" : "light";
}
const Iv = typeof document < "u" ? document : null;
function Ka(e = null, t = { target: Iv, actInsideInputWithModifier: !0 }) {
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
    const p = (t == null ? void 0 : t.target) ?? Iv, f = (t == null ? void 0 : t.actInsideInputWithModifier) ?? !0;
    if (e !== null) {
      const m = (v) => {
        var k, C;
        if (s.current = v.ctrlKey || v.metaKey || v.shiftKey || v.altKey, (!s.current || s.current && !f) && _2(v))
          return !1;
        const _ = Dv(v.code, u);
        if (a.current.add(v[_]), Tv(l, a.current, !1)) {
          const N = ((C = (k = v.composedPath) == null ? void 0 : k.call(v)) == null ? void 0 : C[0]) || v.target, E = (N == null ? void 0 : N.nodeName) === "BUTTON" || (N == null ? void 0 : N.nodeName) === "A";
          t.preventDefault !== !1 && (s.current || !E) && v.preventDefault(), i(!0);
        }
      }, g = (v) => {
        const b = Dv(v.code, u);
        Tv(l, a.current, !0) ? (i(!1), a.current.clear()) : a.current.delete(v[b]), v.key === "Meta" && a.current.clear(), s.current = !1;
      }, y = () => {
        a.current.clear(), i(!1);
      };
      return p == null || p.addEventListener("keydown", m), p == null || p.addEventListener("keyup", g), window.addEventListener("blur", y), window.addEventListener("contextmenu", y), () => {
        p == null || p.removeEventListener("keydown", m), p == null || p.removeEventListener("keyup", g), window.removeEventListener("blur", y), window.removeEventListener("contextmenu", y);
      };
    }
  }, [e, i]), r;
}
function Tv(e, t, r) {
  return e.filter((i) => r || i.length === t.size).some((i) => i.every((s) => t.has(s)));
}
function Dv(e, t) {
  return t.includes(e) ? "code" : "key";
}
const S3 = () => {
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
      const { width: i, height: s, minZoom: a, maxZoom: l, panZoom: u } = e.getState(), p = em(t, i, s, a, l, (r == null ? void 0 : r.padding) ?? 0.1);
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
      return cl(f, i, g, m);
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
function U2(e, t) {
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
      C3(p, u);
    r.push(u);
  }
  return s.length && s.forEach((a) => {
    a.index !== void 0 ? r.splice(a.index, 0, { ...a.item }) : r.push({ ...a.item });
  }), r;
}
function C3(e, t) {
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
function W2(e, t) {
  return U2(e, t);
}
function Y2(e, t) {
  return U2(e, t);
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
function zv({ items: e = [], lookup: t }) {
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
function Av(e) {
  return {
    id: e.id,
    type: "remove"
  };
}
const E3 = v2();
function G2(e, t, r = {}) {
  return cR(e, t, {
    ...r,
    onError: r.onError ?? E3
  });
}
const Ov = (e) => Xj(e), M3 = (e) => p2(e);
function X2(e) {
  return w.forwardRef(e);
}
const q2 = typeof window < "u" ? w.useLayoutEffect : w.useEffect;
function $v(e) {
  const [t, r] = w.useState(BigInt(0)), [i] = w.useState(() => N3(() => r((s) => s + BigInt(1))));
  return q2(() => {
    const s = i.get();
    s.length && (e(s), i.reset());
  }, [t]), i;
}
function N3(e) {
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
const K2 = w.createContext(null);
function P3({ children: e }) {
  const t = rt(), r = w.useCallback((u) => {
    const { nodes: p = [], setNodes: f, hasDefaultNodes: m, onNodesChange: g, nodeLookup: y, fitViewQueued: v, onNodesChangeMiddlewareMap: b } = t.getState();
    let _ = p;
    for (const C of u)
      _ = typeof C == "function" ? C(_) : C;
    let k = zv({
      items: _,
      lookup: y
    });
    for (const C of b.values())
      k = C(k);
    m && f(_), k.length > 0 ? g == null || g(k) : v && window.requestAnimationFrame(() => {
      const { fitViewQueued: C, nodes: N, setNodes: E } = t.getState();
      C && E(N);
    });
  }, []), i = $v(r), s = w.useCallback((u) => {
    const { edges: p = [], setEdges: f, hasDefaultEdges: m, onEdgesChange: g, edgeLookup: y } = t.getState();
    let v = p;
    for (const b of u)
      v = typeof b == "function" ? b(v) : b;
    m ? f(v) : g && g(zv({
      items: v,
      lookup: y
    }));
  }, []), a = $v(s), l = w.useMemo(() => ({ nodeQueue: i, edgeQueue: a }), []);
  return h.jsx(K2.Provider, { value: l, children: e });
}
function j3() {
  const e = w.useContext(K2);
  if (!e)
    throw new Error("useBatchContext must be used within a BatchProvider");
  return e;
}
const R3 = (e) => !!e.panZoom;
function Ao() {
  const e = S3(), t = rt(), r = j3(), i = We(R3), s = w.useMemo(() => {
    const a = (g) => t.getState().nodeLookup.get(g), l = (g) => {
      r.nodeQueue.push(g);
    }, u = (g) => {
      r.edgeQueue.push(g);
    }, p = (g) => {
      var C, N;
      const { nodeLookup: y, nodeOrigin: v } = t.getState(), b = Ov(g) ? g : y.get(g.id), _ = b.parentId ? w2(b.position, b.measured, b.parentId, y, v) : b.position, k = {
        ...b,
        position: _,
        width: ((C = b.measured) == null ? void 0 : C.width) ?? b.width,
        height: ((N = b.measured) == null ? void 0 : N.height) ?? b.height
      };
      return Xa(k, b.parentId ? void 0 : v);
    }, f = (g, y, v = { replace: !1 }) => {
      l((b) => b.map((_) => {
        if (_.id === g) {
          const k = typeof y == "function" ? y(_) : y;
          return v.replace && Ov(k) ? k : { ..._, ...k };
        }
        return _;
      }));
    }, m = (g, y, v = { replace: !1 }) => {
      u((b) => b.map((_) => {
        if (_.id === g) {
          const k = typeof y == "function" ? y(_) : y;
          return v.replace && M3(k) ? k : { ..._, ...k };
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
        const { nodes: v, edges: b, onNodesDelete: _, onEdgesDelete: k, triggerNodeChanges: C, triggerEdgeChanges: N, onDelete: E, onBeforeDelete: M } = t.getState(), { nodes: D, edges: P } = await Jj({
          nodesToRemove: g,
          edgesToRemove: y,
          nodes: v,
          edges: b,
          onBeforeDelete: M
        }), z = P.length > 0, $ = D.length > 0;
        if (z) {
          const F = P.map(Av);
          k == null || k(P), N(F);
        }
        if ($) {
          const F = D.map(Av);
          _ == null || _(D), C(F);
        }
        return ($ || z) && (E == null || E({ nodes: D, edges: P })), { deletedNodes: D, deletedEdges: P };
      },
      /**
       * Partial is defined as "the 2 nodes/areas are intersecting partially".
       * If a is contained in b or b is contained in a, they are both
       * considered fully intersecting.
       */
      getIntersectingNodes: (g, y = !0, v) => {
        const b = lv(g), _ = b ? g : p(g), k = v !== void 0;
        if (!_)
          return [];
        const { nodeOrigin: C } = t.getState();
        return (v || t.getState().nodes).filter((N) => {
          const E = t.getState().nodeLookup.get(N.id);
          if (E && !b && (N.id === g.id || !E.internals.positionAbsolute))
            return !1;
          const M = Xa(k ? N : E, C), D = bu(M, _);
          return y && D > 0 || D >= M.width * M.height || D >= _.width * _.height;
        });
      },
      isNodeIntersecting: (g, y, v = !0) => {
        const _ = lv(g) ? g : p(g);
        if (!_)
          return !1;
        const k = bu(_, y);
        return v && k > 0 || k >= y.width * y.height || k >= _.width * _.height;
      },
      updateNode: f,
      updateNodeData: (g, y, v = { replace: !1 }) => {
        f(g, (b) => {
          const _ = typeof y == "function" ? y(b) : y;
          return v.replace ? { ...b, data: _ } : { ...b, data: { ...b.data, ..._ } };
        }, v);
      },
      updateEdge: m,
      updateEdgeData: (g, y, v = { replace: !1 }) => {
        m(g, (b) => {
          const _ = typeof y == "function" ? y(b) : y;
          return v.replace ? { ...b, data: _ } : { ...b, data: { ...b.data, ..._ } };
        }, v);
      },
      getNodesBounds: (g) => {
        const { nodeLookup: y, nodeOrigin: v } = t.getState();
        return qj(g, { nodeLookup: y, nodeOrigin: v });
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
        const y = t.getState().fitViewResolver ?? nR();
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
const Lv = (e) => e.selected, I3 = typeof window < "u" ? window : void 0;
function T3({ deleteKeyCode: e, multiSelectionKeyCode: t }) {
  const r = rt(), { deleteElements: i } = Ao(), s = Ka(e, { actInsideInputWithModifier: !1 }), a = Ka(t, { target: I3 });
  w.useEffect(() => {
    if (s) {
      const { edges: l, nodes: u } = r.getState();
      i({ nodes: u.filter(Lv), edges: l.filter(Lv) }), r.setState({ nodesSelectionActive: !1 });
    }
  }, [s]), w.useEffect(() => {
    r.setState({ multiSelectionActive: a });
  }, [a]);
}
function D3(e) {
  const t = rt();
  w.useEffect(() => {
    const r = () => {
      var s, a, l, u;
      if (!e.current || !(((a = (s = e.current).checkVisibility) == null ? void 0 : a.call(s)) ?? !0))
        return !1;
      const i = tm(e.current);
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
}, z3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  lib: e.lib,
  connectionInProgress: e.connection.inProgress
});
function A3({ onPaneContextMenu: e, zoomOnScroll: t = !0, zoomOnPinch: r = !0, panOnScroll: i = !1, panActivationKeyPressed: s, panOnScrollSpeed: a = 0.5, panOnScrollMode: l = pi.Free, zoomOnDoubleClick: u = !0, panOnDrag: p = !0, defaultViewport: f, translateExtent: m, minZoom: g, maxZoom: y, zoomActivationKeyCode: v, preventScrolling: b = !0, children: _, noWheelClassName: k, noPanClassName: C, onViewportChange: N, isControlledViewport: E, paneClickDistance: M, selectionOnDrag: D }) {
  const P = rt(), z = w.useRef(null), { userSelectionActive: $, lib: F, connectionInProgress: J } = We(z3, pt), Y = Ka(v), te = w.useRef();
  D3(z);
  const W = w.useCallback((R) => {
    N == null || N({ x: R[0], y: R[1], zoom: R[2] }), E || P.setState({ transform: R });
  }, [N, E]);
  return w.useEffect(() => {
    if (z.current) {
      te.current = FR({
        domNode: z.current,
        minZoom: g,
        maxZoom: y,
        translateExtent: m,
        viewport: f,
        onDraggingChange: (U) => P.setState((T) => T.paneDragging === U ? T : { paneDragging: U }),
        onPanZoomStart: (U, T) => {
          const { onViewportChangeStart: L, onMoveStart: O } = P.getState();
          O == null || O(U, T), L == null || L(T);
        },
        onPanZoom: (U, T) => {
          const { onViewportChange: L, onMove: O } = P.getState();
          O == null || O(U, T), L == null || L(T);
        },
        onPanZoomEnd: (U, T) => {
          const { onViewportChangeEnd: L, onMoveEnd: O } = P.getState();
          O == null || O(U, T), L == null || L(T);
        }
      });
      const { x: R, y: V, zoom: H } = te.current.getViewport();
      return P.setState({
        panZoom: te.current,
        transform: [R, V, H],
        domNode: z.current.closest(".react-flow")
      }), () => {
        var U;
        (U = te.current) == null || U.destroy();
      };
    }
  }, []), w.useEffect(() => {
    var R;
    (R = te.current) == null || R.update({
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
      preventScrolling: b,
      noPanClassName: C,
      userSelectionActive: $,
      noWheelClassName: k,
      lib: F,
      onTransformChange: W,
      connectionInProgress: J,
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
    l,
    u,
    p,
    Y,
    b,
    C,
    $,
    k,
    F,
    W,
    J,
    D,
    M
  ]), h.jsx("div", { className: "react-flow__renderer", ref: z, style: Yu, children: _ });
}
const O3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  userSelectionRect: e.userSelectionRect
});
function $3() {
  const { userSelectionActive: e, userSelectionRect: t } = We(O3, pt);
  return e && t ? h.jsx("div", { className: "react-flow__selection react-flow__container", style: {
    width: t.width,
    height: t.height,
    transform: `translate(${t.x}px, ${t.y}px)`
  } }) : null;
}
const kp = (e, t) => (r) => {
  r.target === t.current && (e == null || e(r));
}, L3 = (e) => ({
  userSelectionActive: e.userSelectionActive,
  elementsSelectable: e.elementsSelectable,
  dragging: e.paneDragging,
  panBy: e.panBy,
  autoPanSpeed: e.autoPanSpeed
});
function F3({ isSelecting: e, selectionKeyPressed: t, selectionMode: r = Ga.Full, panOnDrag: i, autoPanOnSelection: s, paneClickDistance: a, selectionOnDrag: l, onSelectionStart: u, onSelectionEnd: p, onPaneClick: f, onPaneContextMenu: m, onPaneScroll: g, onPaneMouseEnter: y, onPaneMouseMove: v, onPaneMouseLeave: b, children: _ }) {
  const k = w.useRef(0), C = rt(), { userSelectionActive: N, elementsSelectable: E, dragging: M, panBy: D, autoPanSpeed: P } = We(L3, pt), z = E && (e || N), $ = w.useRef(null), F = w.useRef(), J = w.useRef(/* @__PURE__ */ new Set()), Y = w.useRef(/* @__PURE__ */ new Set()), te = w.useRef(!1), W = w.useRef(!1), R = w.useRef({ x: 0, y: 0 }), V = w.useRef(!1), H = (K) => {
    if (W.current || te.current || C.getState().connection.inProgress) {
      W.current = !1, te.current = !1;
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
  }, T = g ? (K) => g(K) : void 0, L = (K) => {
    W.current && (K.stopPropagation(), W.current = !1);
  }, O = (K) => {
    var Ae, Je;
    if (K.pointerType === "touch" && i !== !1 && !t)
      return;
    const { domNode: ie, transform: Z } = C.getState();
    if (F.current = ie == null ? void 0 : ie.getBoundingClientRect(), !F.current)
      return;
    const ue = K.target === $.current;
    if (!ue && !!K.target.closest(".nokey") || !e || !(l && ue || t) || K.button !== 0 || !K.isPrimary)
      return;
    (Je = (Ae = K.target) == null ? void 0 : Ae.setPointerCapture) == null || Je.call(Ae, K.pointerId), W.current = !1;
    const { x: ce, y: ye } = tr(K.nativeEvent, F.current), Re = cl({ x: ce, y: ye }, Z);
    C.setState({
      userSelectionRect: {
        width: 0,
        height: 0,
        startX: Re.x,
        startY: Re.y,
        x: ce,
        y: ye
      }
    }), ue || (K.stopPropagation(), K.preventDefault());
  };
  function I(K, ie) {
    const { userSelectionRect: Z } = C.getState();
    if (!Z)
      return;
    const { transform: ue, nodeLookup: le, edgeLookup: fe, connectionLookup: ce, triggerNodeChanges: ye, triggerEdgeChanges: Re, defaultEdgeOptions: Ae } = C.getState(), Je = { x: Z.startX, y: Z.startY }, { x: Qe, y: ot } = Ds(Je, ue), tt = {
      startX: Je.x,
      startY: Je.y,
      x: K < Qe ? K : Qe,
      y: ie < ot ? ie : ot,
      width: Math.abs(K - Qe),
      height: Math.abs(ie - ot)
    }, mt = J.current, gn = Y.current;
    J.current = new Set(Zh(le, tt, ue, r === Ga.Partial, !0).map((Wt) => Wt.id)), Y.current = /* @__PURE__ */ new Set();
    const on = (Ae == null ? void 0 : Ae.selectable) ?? !0;
    for (const Wt of J.current) {
      const bt = ce.get(Wt);
      if (bt)
        for (const { edgeId: Zt } of bt.values()) {
          const sn = fe.get(Zt);
          sn && (sn.selectable ?? on) && Y.current.add(Zt);
        }
    }
    if (!cv(mt, J.current)) {
      const Wt = vs(le, J.current);
      ye(Wt);
    }
    if (!cv(gn, Y.current)) {
      const Wt = vs(fe, Y.current);
      Re(Wt);
    }
    C.setState({
      userSelectionRect: tt,
      userSelectionActive: !0,
      nodesSelectionActive: !1
    });
  }
  function A() {
    if (!s || !F.current)
      return;
    const [K, ie] = Jh(R.current, F.current, P);
    D({ x: K, y: ie }).then((Z) => {
      if (!W.current || !Z) {
        k.current = requestAnimationFrame(A);
        return;
      }
      const { x: ue, y: le } = R.current;
      I(ue, le), k.current = requestAnimationFrame(A);
    });
  }
  const ne = () => {
    cancelAnimationFrame(k.current), k.current = 0, V.current = !1;
  };
  w.useEffect(() => () => ne(), []);
  const q = (K) => {
    const { userSelectionRect: ie, transform: Z, resetSelectedElements: ue } = C.getState();
    if (!F.current || !ie)
      return;
    const { x: le, y: fe } = tr(K.nativeEvent, F.current);
    R.current = { x: le, y: fe };
    const ce = Ds({ x: ie.startX, y: ie.startY }, Z);
    if (!W.current) {
      const ye = t ? 0 : a;
      if (Math.hypot(le - ce.x, fe - ce.y) <= ye)
        return;
      ue(), u == null || u(K);
    }
    W.current = !0, V.current || (A(), V.current = !0), I(le, fe);
  }, X = (K) => {
    var ie, Z;
    if (!z) {
      K.target === $.current && C.getState().connection.inProgress && (te.current = !0);
      return;
    }
    K.button === 0 && ((Z = (ie = K.target) == null ? void 0 : ie.releasePointerCapture) == null || Z.call(ie, K.pointerId), !N && K.target === $.current && C.getState().userSelectionRect && (H == null || H(K)), C.setState({
      userSelectionActive: !1,
      userSelectionRect: null
    }), W.current && (p == null || p(K), C.setState({
      nodesSelectionActive: J.current.size > 0
    })), ne());
  }, Q = (K) => {
    var ie, Z;
    (Z = (ie = K.target) == null ? void 0 : ie.releasePointerCapture) == null || Z.call(ie, K.pointerId), ne();
  }, ae = i === !0 || Array.isArray(i) && i.includes(0);
  return h.jsxs("div", { className: St(["react-flow__pane", { draggable: ae, dragging: M, selection: e }]), onClick: z ? void 0 : kp(H, $), onContextMenu: kp(U, $), onWheel: kp(T, $), onPointerEnter: z ? void 0 : y, onPointerMove: z ? q : v, onPointerUp: X, onPointerCancel: z ? Q : void 0, onPointerDownCapture: z ? O : void 0, onClickCapture: z ? L : void 0, onPointerLeave: b, ref: $, style: Yu, children: [_, h.jsx($3, {})] });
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
function Q2({ nodeRef: e, disabled: t = !1, noDragClassName: r, handleSelector: i, nodeId: s, isSelectable: a, nodeClickDistance: l }) {
  const u = rt(), [p, f] = w.useState(!1), m = w.useRef();
  return w.useEffect(() => {
    if (!t)
      return m.current = ER({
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
const H3 = (e) => (t) => t.selected && (t.draggable || e && typeof t.draggable > "u");
function Z2() {
  const e = rt();
  return w.useCallback((r) => {
    const { nodeExtent: i, snapToGrid: s, snapGrid: a, nodesDraggable: l, onError: u, updateNodePositions: p, nodeLookup: f, nodeOrigin: m } = e.getState(), g = /* @__PURE__ */ new Map(), y = H3(l), v = s ? a[0] : 5, b = s ? a[1] : 5, _ = r.direction.x * v * r.factor, k = r.direction.y * b * r.factor;
    for (const [, C] of f) {
      if (!y(C))
        continue;
      let N = {
        x: C.internals.positionAbsolute.x + _,
        y: C.internals.positionAbsolute.y + k
      };
      s && (N = ll(N, a));
      const { position: E, positionAbsolute: M } = h2({
        nodeId: C.id,
        nextPosition: N,
        nodeLookup: f,
        nodeExtent: i,
        nodeOrigin: m,
        onError: u
      });
      C.position = E, C.internals.positionAbsolute = M, g.set(C.id, C);
    }
    p(g);
  }, []);
}
const lm = w.createContext(null), V3 = lm.Provider;
lm.Consumer;
const J2 = () => w.useContext(lm), B3 = (e) => ({
  connectOnClick: e.connectOnClick,
  noPanClassName: e.noPanClassName,
  rfId: e.rfId
}), ek = w.createContext(null);
function U3({ children: e }) {
  const t = We(B3, pt);
  return h.jsx(ek.Provider, { value: t, children: e });
}
function W3() {
  const e = w.useContext(ek);
  if (!e)
    throw new Error("useHandleConfig must be used within a HandleConfigProvider");
  return e;
}
const Y3 = {
  connectingFrom: !1,
  connectingTo: !1,
  clickConnecting: !1,
  isPossibleEndHandle: !0,
  connectionInProcess: !1,
  clickConnectionInProcess: !1,
  valid: !1
}, G3 = (e, t, r) => (i) => {
  const { connectionClickStartHandle: s, connectionMode: a, connection: l } = i, { fromHandle: u, toHandle: p, isValid: f } = l;
  if (!u && !s)
    return Y3;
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
function X3({ type: e = "source", position: t = ze.Top, isValidConnection: r, isConnectable: i = !0, isConnectableStart: s = !0, isConnectableEnd: a = !0, id: l, onConnect: u, children: p, className: f, onMouseDown: m, onTouchStart: g, ...y }, v) {
  var V, H;
  const b = l || null, _ = e === "target", k = rt(), C = J2(), { connectOnClick: N, noPanClassName: E, rfId: M } = W3(), { connectingFrom: D, connectingTo: P, clickConnecting: z, isPossibleEndHandle: $, connectionInProcess: F, clickConnectionInProcess: J, valid: Y } = We(G3(C, b, e), pt);
  C || (H = (V = k.getState()).onError) == null || H.call(V, "010", rr.error010());
  const te = (U) => {
    const { defaultEdgeOptions: T, onConnect: L, hasDefaultEdges: O } = k.getState(), I = {
      ...T,
      ...U
    };
    if (O) {
      const { edges: A, setEdges: ne, onError: q } = k.getState();
      ne(G2(I, A, { onError: q }));
    }
    L == null || L(I), u == null || u(I);
  }, W = (U) => {
    if (!C)
      return;
    const T = S2(U.nativeEvent);
    if (s && (T && U.button === 0 || !T)) {
      const L = k.getState();
      ih.onPointerDown(U.nativeEvent, {
        handleDomNode: U.currentTarget,
        autoPanOnConnect: L.autoPanOnConnect,
        connectionMode: L.connectionMode,
        connectionRadius: L.connectionRadius,
        domNode: L.domNode,
        nodeLookup: L.nodeLookup,
        lib: L.lib,
        isTarget: _,
        handleId: b,
        nodeId: C,
        flowId: L.rfId,
        panBy: L.panBy,
        cancelConnection: L.cancelConnection,
        onConnectStart: L.onConnectStart,
        onConnectEnd: (...O) => {
          var I, A;
          return (A = (I = k.getState()).onConnectEnd) == null ? void 0 : A.call(I, ...O);
        },
        updateConnection: L.updateConnection,
        onConnect: te,
        isValidConnection: r || ((...O) => {
          var I, A;
          return ((A = (I = k.getState()).isValidConnection) == null ? void 0 : A.call(I, ...O)) ?? !0;
        }),
        getTransform: () => k.getState().transform,
        getFromHandle: () => k.getState().connection.fromHandle,
        autoPanSpeed: L.autoPanSpeed,
        dragThreshold: L.connectionDragThreshold
      });
    }
    T ? m == null || m(U) : g == null || g(U);
  }, R = (U) => {
    const { onClickConnectStart: T, onClickConnectEnd: L, connectionClickStartHandle: O, connectionMode: I, isValidConnection: A, lib: ne, rfId: q, nodeLookup: X, connection: Q } = k.getState();
    if (!C || !O && !s)
      return;
    if (!O) {
      T == null || T(U.nativeEvent, { nodeId: C, handleId: b, handleType: e }), k.setState({ connectionClickStartHandle: { nodeId: C, type: e, id: b } });
      return;
    }
    const ae = k2(U.target), K = r || A, { connection: ie, isValid: Z } = ih.isValid(U.nativeEvent, {
      handle: {
        nodeId: C,
        id: b,
        type: e
      },
      connectionMode: I,
      fromNodeId: O.nodeId,
      fromHandleId: O.id || null,
      fromType: O.type,
      isValidConnection: K,
      flowId: q,
      doc: ae,
      lib: ne,
      nodeLookup: X
    });
    Z && ie && te(ie);
    const ue = structuredClone(Q);
    delete ue.inProgress, ue.toPosition = ue.toHandle ? ue.toHandle.position : null, L == null || L(U, ue), k.setState({ connectionClickStartHandle: null });
  };
  return h.jsx("div", { "data-handleid": b, "data-nodeid": C, "data-handlepos": t, "data-id": `${M}-${C}-${b}-${e}`, className: St([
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
      clickconnecting: z,
      connectingfrom: D,
      connectingto: P,
      valid: Y,
      /*
       * shows where you can start a connection from
       * and where you can end it while connecting
       */
      connectionindicator: i && (!F || $) && (F || J ? a : s)
    }
  ]), onMouseDown: W, onTouchStart: W, onClick: N ? R : void 0, ref: v, ...y, children: p });
}
const Qa = w.memo(X2(X3));
function q3({ data: e, isConnectable: t, sourcePosition: r = ze.Bottom }) {
  return h.jsxs(h.Fragment, { children: [e == null ? void 0 : e.label, h.jsx(Qa, { type: "source", position: r, isConnectable: t })] });
}
function K3({ data: e, isConnectable: t, targetPosition: r = ze.Top, sourcePosition: i = ze.Bottom }) {
  return h.jsxs(h.Fragment, { children: [h.jsx(Qa, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label, h.jsx(Qa, { type: "source", position: i, isConnectable: t })] });
}
function Q3() {
  return null;
}
function Z3({ data: e, isConnectable: t, targetPosition: r = ze.Top }) {
  return h.jsxs(h.Fragment, { children: [h.jsx(Qa, { type: "target", position: r, isConnectable: t }), e == null ? void 0 : e.label] });
}
const ku = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }
}, Fv = {
  input: q3,
  default: K3,
  output: Z3,
  group: Q3
};
function J3(e) {
  var t, r, i, s;
  return e.internals.handleBounds === void 0 ? {
    width: e.width ?? e.initialWidth ?? ((t = e.style) == null ? void 0 : t.width),
    height: e.height ?? e.initialHeight ?? ((r = e.style) == null ? void 0 : r.height)
  } : {
    width: e.width ?? ((i = e.style) == null ? void 0 : i.width),
    height: e.height ?? ((s = e.style) == null ? void 0 : s.height)
  };
}
const eI = (e) => {
  const { width: t, height: r, x: i, y: s } = al(e.nodeLookup, {
    filter: (a) => !!a.selected
  });
  return {
    width: er(t) ? t : null,
    height: er(r) ? r : null,
    userSelectionActive: e.userSelectionActive,
    transformString: `translate(${e.transform[0]}px,${e.transform[1]}px) scale(${e.transform[2]}) translate(${i}px,${s}px)`
  };
};
function tI({ onSelectionContextMenu: e, noPanClassName: t, disableKeyboardA11y: r }) {
  const i = rt(), { width: s, height: a, transformString: l, userSelectionActive: u } = We(eI, pt), p = Z2(), f = w.useRef(null);
  w.useEffect(() => {
    var v;
    r || (v = f.current) == null || v.focus({
      preventScroll: !0
    });
  }, [r]);
  const m = !u && s !== null && a !== null;
  if (Q2({
    nodeRef: f,
    disabled: !m
  }), !m)
    return null;
  const g = e ? (v) => {
    const b = i.getState().nodes.filter((_) => _.selected);
    e(v, b);
  } : void 0, y = (v) => {
    Object.prototype.hasOwnProperty.call(ku, v.key) && (v.preventDefault(), p({
      direction: ku[v.key],
      factor: v.shiftKey ? 4 : 1
    }));
  };
  return h.jsx("div", { className: St(["react-flow__nodesselection", "react-flow__container", t]), style: {
    transform: l
  }, children: h.jsx("div", { ref: f, className: "react-flow__nodesselection-rect", onContextMenu: g, tabIndex: r ? void 0 : -1, onKeyDown: r ? void 0 : y, style: {
    width: s,
    height: a
  } }) });
}
const Hv = typeof window < "u" ? window : void 0, nI = (e) => ({ nodesSelectionActive: e.nodesSelectionActive, userSelectionActive: e.userSelectionActive });
function tk({ children: e, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: l, paneClickDistance: u, deleteKeyCode: p, selectionKeyCode: f, selectionOnDrag: m, selectionMode: g, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: b, panActivationKeyCode: _, zoomActivationKeyCode: k, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: M, panOnScrollSpeed: D, panOnScrollMode: P, zoomOnDoubleClick: z, panOnDrag: $, autoPanOnSelection: F, defaultViewport: J, translateExtent: Y, minZoom: te, maxZoom: W, preventScrolling: R, onSelectionContextMenu: V, noWheelClassName: H, noPanClassName: U, disableKeyboardA11y: T, onViewportChange: L, isControlledViewport: O }) {
  const { nodesSelectionActive: I, userSelectionActive: A } = We(nI, pt), ne = Ka(f, { target: Hv }), q = Ka(_, { target: Hv }), X = q || $, Q = q || M, ae = m && X !== !0, K = ne || A || ae;
  return T3({ deleteKeyCode: p, multiSelectionKeyCode: b }), h.jsx(A3, { onPaneContextMenu: a, elementsSelectable: C, zoomOnScroll: N, zoomOnPinch: E, panOnScroll: Q, panActivationKeyPressed: q, panOnScrollSpeed: D, panOnScrollMode: P, zoomOnDoubleClick: z, panOnDrag: !ne && X, defaultViewport: J, translateExtent: Y, minZoom: te, maxZoom: W, zoomActivationKeyCode: k, preventScrolling: R, noWheelClassName: H, noPanClassName: U, onViewportChange: L, isControlledViewport: O, paneClickDistance: u, selectionOnDrag: ae, children: h.jsxs(F3, { onSelectionStart: y, onSelectionEnd: v, onPaneClick: t, onPaneMouseEnter: r, onPaneMouseMove: i, onPaneMouseLeave: s, onPaneContextMenu: a, onPaneScroll: l, panOnDrag: X, autoPanOnSelection: F, isSelecting: !!K, selectionMode: g, selectionKeyPressed: ne, paneClickDistance: u, selectionOnDrag: ae, children: [e, I && h.jsx(tI, { onSelectionContextMenu: V, noPanClassName: U, disableKeyboardA11y: T })] }) });
}
tk.displayName = "FlowRenderer";
const rI = w.memo(tk), oI = (e) => (t) => e ? Zh(t.nodeLookup, { x: 0, y: 0, width: t.width, height: t.height }, t.transform, !0).map((r) => r.id) : Array.from(t.nodeLookup.keys());
function iI(e) {
  return We(w.useCallback(oI(e), [e]), pt);
}
const sI = (e) => e.updateNodeInternals;
function aI() {
  const e = We(sI), [t] = w.useState(() => typeof ResizeObserver > "u" ? null : new ResizeObserver((r) => {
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
function lI({ node: e, nodeType: t, hasDimensions: r, resizeObserver: i }) {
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
function cI({ id: e, onClick: t, onMouseEnter: r, onMouseMove: i, onMouseLeave: s, onContextMenu: a, onDoubleClick: l, nodesDraggable: u, elementsSelectable: p, nodesConnectable: f, nodesFocusable: m, resizeObserver: g, noDragClassName: y, noPanClassName: v, disableKeyboardA11y: b, rfId: _, nodeTypes: k, nodeClickDistance: C, onError: N }) {
  const { node: E, internals: M, isParent: D } = We((K) => {
    const ie = K.nodeLookup.get(e), Z = K.parentLookup.has(e);
    return {
      node: ie,
      internals: ie.internals,
      isParent: Z
    };
  }, pt);
  let P = E.type || "default", z = (k == null ? void 0 : k[P]) || Fv[P];
  z === void 0 && (N == null || N("003", rr.error003(P)), P = "default", z = (k == null ? void 0 : k.default) || Fv.default);
  const $ = !!(E.draggable || u && typeof E.draggable > "u"), F = !!(E.selectable || p && typeof E.selectable > "u"), J = !!(E.connectable || f && typeof E.connectable > "u"), Y = !!(E.focusable || m && typeof E.focusable > "u"), te = rt(), W = x2(E), R = lI({ node: E, nodeType: P, hasDimensions: W, resizeObserver: g }), V = Q2({
    nodeRef: R,
    disabled: E.hidden || !$,
    noDragClassName: y,
    handleSelector: E.dragHandle,
    nodeId: e,
    isSelectable: F,
    nodeClickDistance: C
  }), H = Z2();
  if (E.hidden)
    return null;
  const U = sr(E), T = J3(E), L = F || $ || t || r || i || s, O = r ? (K) => r(K, { ...M.userNode }) : void 0, I = i ? (K) => i(K, { ...M.userNode }) : void 0, A = s ? (K) => s(K, { ...M.userNode }) : void 0, ne = a ? (K) => a(K, { ...M.userNode }) : void 0, q = l ? (K) => l(K, { ...M.userNode }) : void 0, X = (K) => {
    const { selectNodesOnDrag: ie, nodeDragThreshold: Z } = te.getState();
    F && (!ie || !$ || Z > 0) && sh({
      id: e,
      store: te,
      nodeRef: R
    }), t && t(K, { ...M.userNode });
  }, Q = (K) => {
    if (!(_2(K.nativeEvent) || b)) {
      if (u2.includes(K.key) && F) {
        const ie = K.key === "Escape";
        sh({
          id: e,
          store: te,
          unselect: ie,
          nodeRef: R
        });
      } else if ($ && E.selected && Object.prototype.hasOwnProperty.call(ku, K.key)) {
        K.preventDefault();
        const { ariaLabelConfig: ie } = te.getState();
        te.setState({
          ariaLiveMessage: ie["node.a11yDescription.ariaLiveMessage"]({
            direction: K.key.replace("Arrow", "").toLowerCase(),
            x: ~~M.positionAbsolute.x,
            y: ~~M.positionAbsolute.y
          })
        }), H({
          direction: ku[K.key],
          factor: K.shiftKey ? 4 : 1
        });
      }
    }
  }, ae = () => {
    var ce;
    if (b || !((ce = R.current) != null && ce.matches(":focus-visible")))
      return;
    const { transform: K, width: ie, height: Z, autoPanOnNodeFocus: ue, setCenter: le } = te.getState();
    if (!ue)
      return;
    Zh(/* @__PURE__ */ new Map([[e, E]]), { x: 0, y: 0, width: ie, height: Z }, K, !0).length > 0 || le(E.position.x + U.width / 2, E.position.y + U.height / 2, {
      zoom: K[2]
    });
  };
  return h.jsx("div", { className: St([
    "react-flow__node",
    `react-flow__node-${P}`,
    {
      // this is overwritable by passing `nopan` as a class name
      [v]: $
    },
    E.className,
    {
      selected: E.selected,
      selectable: F,
      parent: D,
      draggable: $,
      dragging: V
    }
  ]), ref: R, style: {
    zIndex: M.z,
    transform: `translate(${M.positionAbsolute.x}px,${M.positionAbsolute.y}px)`,
    pointerEvents: L ? "all" : "none",
    visibility: W ? "visible" : "hidden",
    ...E.style,
    ...T
  }, "data-id": e, "data-testid": `rf__node-${e}`, onMouseEnter: O, onMouseMove: I, onMouseLeave: A, onContextMenu: ne, onClick: X, onDoubleClick: q, onKeyDown: Y ? Q : void 0, tabIndex: Y ? 0 : void 0, onFocus: Y ? ae : void 0, role: E.ariaRole ?? (Y ? "group" : void 0), "aria-roledescription": "node", "aria-describedby": b ? void 0 : `${H2}-${_}`, "aria-label": E.ariaLabel, ...E.domAttributes, children: h.jsx(V3, { value: e, children: h.jsx(z, { id: e, data: E.data, type: P, positionAbsoluteX: M.positionAbsolute.x, positionAbsoluteY: M.positionAbsolute.y, selected: E.selected ?? !1, selectable: F, draggable: $, deletable: E.deletable ?? !0, isConnectable: J, sourcePosition: E.sourcePosition, targetPosition: E.targetPosition, dragging: V, dragHandle: E.dragHandle, zIndex: M.z, parentId: E.parentId, ...U }) }) });
}
var uI = w.memo(cI);
const dI = (e) => ({
  nodesConnectable: e.nodesConnectable,
  nodesFocusable: e.nodesFocusable,
  elementsSelectable: e.elementsSelectable,
  onError: e.onError
});
function nk(e) {
  const { nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, onError: s } = We(dI, pt), a = iI(e.onlyRenderVisibleElements), l = aI();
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
    h.jsx(uI, { id: u, nodeTypes: e.nodeTypes, nodeExtent: e.nodeExtent, onClick: e.onNodeClick, onMouseEnter: e.onNodeMouseEnter, onMouseMove: e.onNodeMouseMove, onMouseLeave: e.onNodeMouseLeave, onContextMenu: e.onNodeContextMenu, onDoubleClick: e.onNodeDoubleClick, noDragClassName: e.noDragClassName, noPanClassName: e.noPanClassName, rfId: e.rfId, disableKeyboardA11y: e.disableKeyboardA11y, resizeObserver: l, nodesDraggable: e.nodesDraggable ?? !0, nodesConnectable: t, nodesFocusable: r, elementsSelectable: i, nodeClickDistance: e.nodeClickDistance, onError: s }, u)
  )) });
}
nk.displayName = "NodeRenderer";
const fI = w.memo(nk);
function pI(e) {
  return We(w.useCallback((r) => {
    if (!e)
      return r.edges.map((s) => s.id);
    const i = [];
    if (r.width && r.height)
      for (const s of r.edges) {
        const a = r.nodeLookup.get(s.source), l = r.nodeLookup.get(s.target);
        a && l && sR({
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
const hI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e }
  };
  return h.jsx("polyline", { className: "arrow", style: r, strokeLinecap: "round", fill: "none", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4" });
}, mI = ({ color: e = "none", strokeWidth: t = 1 }) => {
  const r = {
    strokeWidth: t,
    ...e && { stroke: e, fill: e }
  };
  return h.jsx("polyline", { className: "arrowclosed", style: r, strokeLinecap: "round", strokeLinejoin: "round", points: "-5,-4 0,0 -5,4 -5,-4" });
}, Vv = {
  [xu.Arrow]: hI,
  [xu.ArrowClosed]: mI
};
function gI(e) {
  const t = rt();
  return w.useMemo(() => {
    var s, a;
    return Object.prototype.hasOwnProperty.call(Vv, e) ? Vv[e] : ((a = (s = t.getState()).onError) == null || a.call(s, "009", rr.error009(e)), null);
  }, [e]);
}
const yI = ({ id: e, type: t, color: r, width: i = 12.5, height: s = 12.5, markerUnits: a = "strokeWidth", strokeWidth: l, orient: u = "auto-start-reverse" }) => {
  const p = gI(t);
  return p ? h.jsx("marker", { className: "react-flow__arrowhead", id: e, markerWidth: `${i}`, markerHeight: `${s}`, viewBox: "-10 -10 20 20", markerUnits: a, orient: u, refX: "0", refY: "0", children: h.jsx(p, { color: r, strokeWidth: l }) }) : null;
}, rk = ({ defaultColor: e, rfId: t }) => {
  const r = We((a) => a.edges), i = We((a) => a.defaultEdgeOptions), s = w.useMemo(() => mR(r, {
    id: t,
    defaultColor: e,
    defaultMarkerStart: i == null ? void 0 : i.markerStart,
    defaultMarkerEnd: i == null ? void 0 : i.markerEnd
  }), [r, i, t, e]);
  return s.length ? h.jsx("svg", { className: "react-flow__marker", "aria-hidden": "true", children: h.jsx("defs", { children: s.map((a) => h.jsx(yI, { id: a.id, type: a.type, color: a.color, width: a.width, height: a.height, markerUnits: a.markerUnits, strokeWidth: a.strokeWidth, orient: a.orient }, a.id)) }) }) : null;
};
rk.displayName = "MarkerDefinitions";
var vI = w.memo(rk);
function ok({ x: e, y: t, label: r, labelStyle: i, labelShowBg: s = !0, labelBgStyle: a, labelBgPadding: l = [2, 4], labelBgBorderRadius: u = 2, children: p, className: f, ...m }) {
  const [g, y] = w.useState({ x: 1, y: 0, width: 0, height: 0 }), v = St(["react-flow__edge-textwrapper", f]), b = w.useRef(null);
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
  }, [r]), r ? h.jsxs("g", { transform: `translate(${e - g.width / 2} ${t - g.height / 2})`, className: v, visibility: g.width ? "visible" : "hidden", ...m, children: [s && h.jsx("rect", { width: g.width + 2 * l[0], x: -l[0], y: -l[1], height: g.height + 2 * l[1], className: "react-flow__edge-textbg", style: a, rx: u, ry: u }), h.jsx("text", { className: "react-flow__edge-text", y: g.height / 2, dy: "0.3em", ref: b, style: i, children: r }), p] }) : null;
}
ok.displayName = "EdgeText";
const xI = w.memo(ok);
function ul({ path: e, labelX: t, labelY: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: p, interactionWidth: f = 20, ...m }) {
  return h.jsxs(h.Fragment, { children: [h.jsx("path", { ...m, d: e, fill: "none", className: St(["react-flow__edge-path", m.className]) }), f ? h.jsx("path", { d: e, fill: "none", strokeOpacity: 0, strokeWidth: f, className: "react-flow__edge-interaction" }) : null, i && er(t) && er(r) ? h.jsx(xI, { x: t, y: r, label: i, labelStyle: s, labelShowBg: a, labelBgStyle: l, labelBgPadding: u, labelBgBorderRadius: p }) : null] });
}
function Bv({ pos: e, x1: t, y1: r, x2: i, y2: s }) {
  return e === ze.Left || e === ze.Right ? [0.5 * (t + i), r] : [t, 0.5 * (r + s)];
}
function ik({ sourceX: e, sourceY: t, sourcePosition: r = ze.Bottom, targetX: i, targetY: s, targetPosition: a = ze.Top }) {
  const [l, u] = Bv({
    pos: r,
    x1: e,
    y1: t,
    x2: i,
    y2: s
  }), [p, f] = Bv({
    pos: a,
    x1: i,
    y1: s,
    x2: e,
    y2: t
  }), [m, g, y, v] = C2({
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
function sk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: l, targetPosition: u, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: _, markerStart: k, interactionWidth: C }) => {
    const [N, E, M] = ik({
      sourceX: r,
      sourceY: i,
      sourcePosition: l,
      targetX: s,
      targetY: a,
      targetPosition: u
    }), D = e.isInternal ? void 0 : t;
    return h.jsx(ul, { id: D, path: N, labelX: E, labelY: M, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: _, markerStart: k, interactionWidth: C });
  });
}
const wI = sk({ isInternal: !1 }), ak = sk({ isInternal: !0 });
wI.displayName = "SimpleBezierEdge";
ak.displayName = "SimpleBezierEdgeInternal";
function lk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: l, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: g, style: y, sourcePosition: v = ze.Bottom, targetPosition: b = ze.Top, markerEnd: _, markerStart: k, pathOptions: C, interactionWidth: N }) => {
    const [E, M, D] = nh({
      sourceX: r,
      sourceY: i,
      sourcePosition: v,
      targetX: s,
      targetY: a,
      targetPosition: b,
      borderRadius: C == null ? void 0 : C.borderRadius,
      offset: C == null ? void 0 : C.offset,
      stepPosition: C == null ? void 0 : C.stepPosition
    }), P = e.isInternal ? void 0 : t;
    return h.jsx(ul, { id: P, path: E, labelX: M, labelY: D, label: l, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: g, style: y, markerEnd: _, markerStart: k, interactionWidth: N });
  });
}
const ck = lk({ isInternal: !1 }), uk = lk({ isInternal: !0 });
ck.displayName = "SmoothStepEdge";
uk.displayName = "SmoothStepEdgeInternal";
function dk(e) {
  return w.memo(({ id: t, ...r }) => {
    var s;
    const i = e.isInternal ? void 0 : t;
    return h.jsx(ck, { ...r, id: i, pathOptions: w.useMemo(() => {
      var a;
      return { borderRadius: 0, offset: (a = r.pathOptions) == null ? void 0 : a.offset };
    }, [(s = r.pathOptions) == null ? void 0 : s.offset]) });
  });
}
const bI = dk({ isInternal: !1 }), fk = dk({ isInternal: !0 });
bI.displayName = "StepEdge";
fk.displayName = "StepEdgeInternal";
function pk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, label: l, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: g, style: y, markerEnd: v, markerStart: b, interactionWidth: _ }) => {
    const [k, C, N] = M2({ sourceX: r, sourceY: i, targetX: s, targetY: a }), E = e.isInternal ? void 0 : t;
    return h.jsx(ul, { id: E, path: k, labelX: C, labelY: N, label: l, labelStyle: u, labelShowBg: p, labelBgStyle: f, labelBgPadding: m, labelBgBorderRadius: g, style: y, markerEnd: v, markerStart: b, interactionWidth: _ });
  });
}
const kI = pk({ isInternal: !1 }), hk = pk({ isInternal: !0 });
kI.displayName = "StraightEdge";
hk.displayName = "StraightEdgeInternal";
function mk(e) {
  return w.memo(({ id: t, sourceX: r, sourceY: i, targetX: s, targetY: a, sourcePosition: l = ze.Bottom, targetPosition: u = ze.Top, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: _, markerStart: k, pathOptions: C, interactionWidth: N }) => {
    const [E, M, D] = nm({
      sourceX: r,
      sourceY: i,
      sourcePosition: l,
      targetX: s,
      targetY: a,
      targetPosition: u,
      curvature: C == null ? void 0 : C.curvature
    }), P = e.isInternal ? void 0 : t;
    return h.jsx(ul, { id: P, path: E, labelX: M, labelY: D, label: p, labelStyle: f, labelShowBg: m, labelBgStyle: g, labelBgPadding: y, labelBgBorderRadius: v, style: b, markerEnd: _, markerStart: k, interactionWidth: N });
  });
}
const _I = mk({ isInternal: !1 }), gk = mk({ isInternal: !0 });
_I.displayName = "BezierEdge";
gk.displayName = "BezierEdgeInternal";
const Uv = {
  default: gk,
  straight: hk,
  step: fk,
  smoothstep: uk,
  simplebezier: ak
}, Wv = {
  sourceX: null,
  sourceY: null,
  targetX: null,
  targetY: null,
  sourcePosition: null,
  targetPosition: null,
  zIndex: void 0
}, SI = (e, t, r) => r === ze.Left ? e - t : r === ze.Right ? e + t : e, CI = (e, t, r) => r === ze.Top ? e - t : r === ze.Bottom ? e + t : e, Yv = "react-flow__edgeupdater";
function Gv({ position: e, centerX: t, centerY: r, radius: i = 10, onMouseDown: s, onMouseEnter: a, onMouseOut: l, type: u }) {
  return h.jsx("circle", { onMouseDown: s, onMouseEnter: a, onMouseOut: l, className: St([Yv, `${Yv}-${u}`]), cx: SI(t, i, e), cy: CI(r, i, e), r: i, stroke: "transparent", fill: "transparent" });
}
function EI({ isReconnectable: e, reconnectRadius: t, edge: r, sourceX: i, sourceY: s, targetX: a, targetY: l, sourcePosition: u, targetPosition: p, onReconnect: f, onReconnectStart: m, onReconnectEnd: g, setReconnecting: y, setUpdateHover: v }) {
  const b = rt(), _ = (M, D) => {
    if (M.button !== 0)
      return;
    const { autoPanOnConnect: P, domNode: z, connectionMode: $, connectionRadius: F, lib: J, onConnectStart: Y, cancelConnection: te, nodeLookup: W, rfId: R, panBy: V, updateConnection: H } = b.getState(), U = D.type === "target", T = (I, A) => {
      y(!1), g == null || g(I, r, D.type, A);
    }, L = (I) => f == null ? void 0 : f(r, I), O = (I, A) => {
      y(!0), m == null || m(M, r, D.type), Y == null || Y(I, A);
    };
    ih.onPointerDown(M.nativeEvent, {
      autoPanOnConnect: P,
      connectionMode: $,
      connectionRadius: F,
      domNode: z,
      handleId: D.id,
      nodeId: D.nodeId,
      nodeLookup: W,
      isTarget: U,
      edgeUpdaterType: D.type,
      lib: J,
      flowId: R,
      cancelConnection: te,
      panBy: V,
      isValidConnection: (...I) => {
        var A, ne;
        return ((ne = (A = b.getState()).isValidConnection) == null ? void 0 : ne.call(A, ...I)) ?? !0;
      },
      onConnect: L,
      onConnectStart: O,
      onConnectEnd: (...I) => {
        var A, ne;
        return (ne = (A = b.getState()).onConnectEnd) == null ? void 0 : ne.call(A, ...I);
      },
      onReconnectEnd: T,
      updateConnection: H,
      getTransform: () => b.getState().transform,
      getFromHandle: () => b.getState().connection.fromHandle,
      dragThreshold: b.getState().connectionDragThreshold,
      handleDomNode: M.currentTarget
    });
  }, k = (M) => _(M, { nodeId: r.target, id: r.targetHandle ?? null, type: "target" }), C = (M) => _(M, { nodeId: r.source, id: r.sourceHandle ?? null, type: "source" }), N = () => v(!0), E = () => v(!1);
  return h.jsxs(h.Fragment, { children: [(e === !0 || e === "source") && h.jsx(Gv, { position: u, centerX: i, centerY: s, radius: t, onMouseDown: k, onMouseEnter: N, onMouseOut: E, type: "source" }), (e === !0 || e === "target") && h.jsx(Gv, { position: p, centerX: a, centerY: l, radius: t, onMouseDown: C, onMouseEnter: N, onMouseOut: E, type: "target" })] });
}
function MI({ id: e, edgesFocusable: t, edgesReconnectable: r, elementsSelectable: i, onClick: s, onDoubleClick: a, onContextMenu: l, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, reconnectRadius: m, onReconnect: g, onReconnectStart: y, onReconnectEnd: v, rfId: b, edgeTypes: _, noPanClassName: k, onError: C, disableKeyboardA11y: N }) {
  let E = We((le) => le.edgeLookup.get(e));
  const M = We((le) => le.defaultEdgeOptions);
  E = M ? { ...M, ...E } : E;
  let D = E.type || "default", P = (_ == null ? void 0 : _[D]) || Uv[D];
  P === void 0 && (C == null || C("011", rr.error011(D)), D = "default", P = (_ == null ? void 0 : _.default) || Uv.default);
  const z = !!(E.focusable || t && typeof E.focusable > "u"), $ = typeof g < "u" && (E.reconnectable || r && typeof E.reconnectable > "u"), F = !!(E.selectable || i && typeof E.selectable > "u"), J = w.useRef(null), [Y, te] = w.useState(!1), [W, R] = w.useState(!1), V = rt(), { zIndex: H = E.zIndex, sourceX: U, sourceY: T, targetX: L, targetY: O, sourcePosition: I, targetPosition: A } = We(w.useCallback((le) => {
    const fe = le.nodeLookup.get(E.source), ce = le.nodeLookup.get(E.target);
    if (!fe || !ce)
      return Wv;
    const ye = hR({
      id: e,
      sourceNode: fe,
      targetNode: ce,
      sourceHandle: E.sourceHandle || null,
      targetHandle: E.targetHandle || null,
      connectionMode: le.connectionMode,
      onError: C
    }), Re = iR({
      selected: E.selected,
      zIndex: E.zIndex,
      sourceNode: fe,
      targetNode: ce,
      elevateOnSelect: le.elevateEdgesOnSelect,
      zIndexMode: le.zIndexMode
    });
    return {
      ...ye || Wv,
      zIndex: Re
    };
  }, [E.source, E.target, E.sourceHandle, E.targetHandle, E.selected, E.zIndex, C]), pt), ne = w.useMemo(() => E.markerStart ? `url('#${rh(E.markerStart, b)}')` : void 0, [E.markerStart, b]), q = w.useMemo(() => E.markerEnd ? `url('#${rh(E.markerEnd, b)}')` : void 0, [E.markerEnd, b]);
  if (E.hidden || U === null || T === null || L === null || O === null)
    return null;
  const X = (le) => {
    var Re;
    const { addSelectedEdges: fe, unselectNodesAndEdges: ce, multiSelectionActive: ye } = V.getState();
    F && (V.setState({ nodesSelectionActive: !1 }), E.selected && ye ? (ce({ nodes: [], edges: [E] }), (Re = J.current) == null || Re.blur()) : fe([e])), s && s(le, E);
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
    if (!N && u2.includes(le.key) && F) {
      const { unselectNodesAndEdges: ce, addSelectedEdges: ye } = V.getState();
      le.key === "Escape" ? ((fe = J.current) == null || fe.blur(), ce({ edges: [E] })) : ye([e]);
    }
  };
  return h.jsx("svg", { style: { zIndex: H }, children: h.jsxs("g", { className: St([
    "react-flow__edge",
    `react-flow__edge-${D}`,
    E.className,
    k,
    {
      selected: E.selected,
      animated: E.animated,
      inactive: !F && !s,
      updating: Y,
      selectable: F
    }
  ]), onClick: X, onDoubleClick: Q, onContextMenu: ae, onMouseEnter: K, onMouseMove: ie, onMouseLeave: Z, onKeyDown: z ? ue : void 0, tabIndex: z ? 0 : void 0, role: E.ariaRole ?? (z ? "group" : "img"), "aria-roledescription": "edge", "data-id": e, "data-testid": `rf__edge-${e}`, "aria-label": E.ariaLabel === null ? void 0 : E.ariaLabel || `Edge from ${E.source} to ${E.target}`, "aria-describedby": z ? `${V2}-${b}` : void 0, ref: J, ...E.domAttributes, children: [!W && h.jsx(P, { id: e, source: E.source, target: E.target, type: E.type, selected: E.selected, animated: E.animated, selectable: F, deletable: E.deletable ?? !0, label: E.label, labelStyle: E.labelStyle, labelShowBg: E.labelShowBg, labelBgStyle: E.labelBgStyle, labelBgPadding: E.labelBgPadding, labelBgBorderRadius: E.labelBgBorderRadius, sourceX: U, sourceY: T, targetX: L, targetY: O, sourcePosition: I, targetPosition: A, data: E.data, style: E.style, sourceHandleId: E.sourceHandle, targetHandleId: E.targetHandle, markerStart: ne, markerEnd: q, pathOptions: "pathOptions" in E ? E.pathOptions : void 0, interactionWidth: E.interactionWidth }), $ && h.jsx(EI, { edge: E, isReconnectable: $, reconnectRadius: m, onReconnect: g, onReconnectStart: y, onReconnectEnd: v, sourceX: U, sourceY: T, targetX: L, targetY: O, sourcePosition: I, targetPosition: A, setUpdateHover: te, setReconnecting: R })] }) });
}
var NI = w.memo(MI);
const PI = (e) => ({
  edgesFocusable: e.edgesFocusable,
  edgesReconnectable: e.edgesReconnectable,
  elementsSelectable: e.elementsSelectable,
  connectionMode: e.connectionMode,
  onError: e.onError
});
function yk({ defaultMarkerColor: e, onlyRenderVisibleElements: t, rfId: r, edgeTypes: i, noPanClassName: s, onReconnect: a, onEdgeContextMenu: l, onEdgeMouseEnter: u, onEdgeMouseMove: p, onEdgeMouseLeave: f, onEdgeClick: m, reconnectRadius: g, onEdgeDoubleClick: y, onReconnectStart: v, onReconnectEnd: b, disableKeyboardA11y: _ }) {
  const { edgesFocusable: k, edgesReconnectable: C, elementsSelectable: N, onError: E } = We(PI, pt), M = pI(t);
  return h.jsxs("div", { className: "react-flow__edges", children: [h.jsx(vI, { defaultColor: e, rfId: r }), M.map((D) => h.jsx(NI, { id: D, edgesFocusable: k, edgesReconnectable: C, elementsSelectable: N, noPanClassName: s, onReconnect: a, onContextMenu: l, onMouseEnter: u, onMouseMove: p, onMouseLeave: f, onClick: m, reconnectRadius: g, onDoubleClick: y, onReconnectStart: v, onReconnectEnd: b, rfId: r, onError: E, edgeTypes: i, disableKeyboardA11y: _ }, D))] });
}
yk.displayName = "EdgeRenderer";
const jI = w.memo(yk), Xv = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
function RI({ children: e }) {
  const t = rt(), r = w.useRef(null), [i] = w.useState(() => t.getState().transform);
  return q2(() => {
    let s = null;
    const a = () => {
      const l = t.getState().transform;
      s && l[0] === s[0] && l[1] === s[1] && l[2] === s[2] || (s = l, r.current && (r.current.style.transform = Xv(l)));
    };
    return a(), t.subscribe(a);
  }, [t]), h.jsx("div", { ref: r, className: "react-flow__viewport xyflow__viewport react-flow__container", style: { transform: Xv(i) }, children: e });
}
function II(e) {
  const t = Ao(), r = w.useRef(!1);
  w.useEffect(() => {
    !r.current && t.viewportInitialized && e && (setTimeout(() => e(t), 1), r.current = !0);
  }, [e, t.viewportInitialized]);
}
const TI = (e) => {
  var t;
  return (t = e.panZoom) == null ? void 0 : t.syncViewport;
};
function DI(e) {
  const t = We(TI), r = rt();
  return w.useEffect(() => {
    e && (t == null || t(e), r.setState({ transform: [e.x, e.y, e.zoom] }));
  }, [e, t]), null;
}
function zI(e) {
  return e.connection.inProgress ? { ...e.connection, to: cl(e.connection.to, e.transform) } : { ...e.connection };
}
function AI(e) {
  return zI;
}
function OI(e) {
  const t = AI();
  return We(t, pt);
}
const $I = (e) => ({
  nodesConnectable: e.nodesConnectable,
  isValid: e.connection.isValid,
  inProgress: e.connection.inProgress,
  width: e.width,
  height: e.height
});
function LI({ containerStyle: e, style: t, type: r, component: i }) {
  const { nodesConnectable: s, width: a, height: l, isValid: u, inProgress: p } = We($I, pt);
  return !(a && s && p) ? null : h.jsx("svg", { style: e, width: a, height: l, className: "react-flow__connectionline react-flow__container", children: h.jsx("g", { className: St(["react-flow__connection", b2(u)]), children: h.jsx(vk, { style: t, type: r, CustomComponent: i, isValid: u }) }) });
}
const vk = ({ style: e, type: t = No.Bezier, CustomComponent: r, isValid: i }) => {
  const { inProgress: s, from: a, fromNode: l, fromHandle: u, fromPosition: p, to: f, toNode: m, toHandle: g, toPosition: y, pointer: v } = OI();
  if (!s)
    return;
  if (r)
    return h.jsx(r, { connectionLineType: t, connectionLineStyle: e, fromNode: l, fromHandle: u, fromX: a.x, fromY: a.y, toX: f.x, toY: f.y, fromPosition: p, toPosition: y, connectionStatus: b2(i), toNode: m, toHandle: g, pointer: v });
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
      [b] = nm(_);
      break;
    case No.SimpleBezier:
      [b] = ik(_);
      break;
    case No.Step:
      [b] = nh({
        ..._,
        borderRadius: 0
      });
      break;
    case No.SmoothStep:
      [b] = nh(_);
      break;
    default:
      [b] = M2(_);
  }
  return h.jsx("path", { d: b, fill: "none", className: "react-flow__connection-path", style: e });
};
vk.displayName = "ConnectionLine";
const FI = {};
function qv(e = FI) {
  w.useRef(e), rt(), w.useEffect(() => {
  }, [e]);
}
function HI() {
  rt(), w.useRef(!1), w.useEffect(() => {
  }, []);
}
function xk({ nodeTypes: e, edgeTypes: t, onInit: r, onNodeClick: i, onEdgeClick: s, onNodeDoubleClick: a, onEdgeDoubleClick: l, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, onSelectionContextMenu: g, onSelectionStart: y, onSelectionEnd: v, connectionLineType: b, connectionLineStyle: _, connectionLineComponent: k, connectionLineContainerStyle: C, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, multiSelectionKeyCode: D, panActivationKeyCode: P, zoomActivationKeyCode: z, deleteKeyCode: $, onlyRenderVisibleElements: F, elementsSelectable: J, defaultViewport: Y, translateExtent: te, minZoom: W, maxZoom: R, preventScrolling: V, defaultMarkerColor: H, zoomOnScroll: U, zoomOnPinch: T, panOnScroll: L, panOnScrollSpeed: O, panOnScrollMode: I, zoomOnDoubleClick: A, panOnDrag: ne, autoPanOnSelection: q, onPaneClick: X, onPaneMouseEnter: Q, onPaneMouseMove: ae, onPaneMouseLeave: K, onPaneScroll: ie, onPaneContextMenu: Z, paneClickDistance: ue, nodeClickDistance: le, onEdgeContextMenu: fe, onEdgeMouseEnter: ce, onEdgeMouseMove: ye, onEdgeMouseLeave: Re, reconnectRadius: Ae, onReconnect: Je, onReconnectStart: Qe, onReconnectEnd: ot, noDragClassName: tt, noWheelClassName: mt, noPanClassName: gn, disableKeyboardA11y: on, nodeExtent: Wt, rfId: bt, viewport: Zt, onViewportChange: sn, nodesDraggable: Jr }) {
  return qv(e), qv(t), HI(), II(r), DI(Zt), h.jsx(rI, { onPaneClick: X, onPaneMouseEnter: Q, onPaneMouseMove: ae, onPaneMouseLeave: K, onPaneContextMenu: Z, onPaneScroll: ie, paneClickDistance: ue, deleteKeyCode: $, selectionKeyCode: N, selectionOnDrag: E, selectionMode: M, onSelectionStart: y, onSelectionEnd: v, multiSelectionKeyCode: D, panActivationKeyCode: P, zoomActivationKeyCode: z, elementsSelectable: J, zoomOnScroll: U, zoomOnPinch: T, zoomOnDoubleClick: A, panOnScroll: L, panOnScrollSpeed: O, panOnScrollMode: I, panOnDrag: ne, autoPanOnSelection: q, defaultViewport: Y, translateExtent: te, minZoom: W, maxZoom: R, onSelectionContextMenu: g, preventScrolling: V, noDragClassName: tt, noWheelClassName: mt, noPanClassName: gn, disableKeyboardA11y: on, onViewportChange: sn, isControlledViewport: !!Zt, children: h.jsxs(RI, { children: [h.jsx(jI, { edgeTypes: t, onEdgeClick: s, onEdgeDoubleClick: l, onReconnect: Je, onReconnectStart: Qe, onReconnectEnd: ot, onlyRenderVisibleElements: F, onEdgeContextMenu: fe, onEdgeMouseEnter: ce, onEdgeMouseMove: ye, onEdgeMouseLeave: Re, reconnectRadius: Ae, defaultMarkerColor: H, noPanClassName: gn, disableKeyboardA11y: on, rfId: bt }), h.jsx(LI, { style: _, type: b, component: k, containerStyle: C }), h.jsx("div", { className: "react-flow__edgelabel-renderer" }), h.jsx(fI, { nodeTypes: e, onNodeClick: i, onNodeDoubleClick: a, onNodeMouseEnter: u, onNodeMouseMove: p, onNodeMouseLeave: f, onNodeContextMenu: m, nodeClickDistance: le, onlyRenderVisibleElements: F, noPanClassName: gn, noDragClassName: tt, disableKeyboardA11y: on, nodeExtent: Wt, rfId: bt, nodesDraggable: Jr }), h.jsx("div", { className: "react-flow__viewport-portal" })] }) });
}
xk.displayName = "GraphView";
const VI = w.memo(xk), BI = v2(), Kv = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: l, fitViewOptions: u, minZoom: p = 0.5, maxZoom: f = 2, nodeOrigin: m, nodeExtent: g, zIndexMode: y = "basic" } = {}) => {
  const v = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map(), C = i ?? t ?? [], N = r ?? e ?? [], E = m ?? [0, 0], M = g ?? Ya;
  j2(_, k, C);
  const { nodesInitialized: D } = oh(N, v, b, {
    nodeOrigin: E,
    nodeExtent: M,
    zIndexMode: y
  });
  let P = [0, 0, 1];
  if (l && s && a) {
    const z = al(v, {
      filter: (Y) => !!((Y.width || Y.initialWidth) && (Y.height || Y.initialHeight))
    }), { x: $, y: F, zoom: J } = em(z, s, a, p, f, (u == null ? void 0 : u.padding) ?? 0.1);
    P = [$, F, J];
  }
  return {
    rfId: "1",
    width: s ?? 0,
    height: a ?? 0,
    transform: P,
    nodes: N,
    nodesInitialized: D,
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
    translateExtent: Ya,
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
    fitViewQueued: l ?? !1,
    fitViewOptions: u,
    fitViewResolver: null,
    connection: { ...f2 },
    connectionClickStartHandle: null,
    connectOnClick: !0,
    ariaLiveMessage: "",
    autoPanOnConnect: !0,
    autoPanOnNodeDrag: !0,
    autoPanOnNodeFocus: !0,
    autoPanSpeed: 15,
    connectionRadius: 20,
    onError: BI,
    isValidConnection: void 0,
    onSelectionChangeHandlers: [],
    lib: "react",
    debug: !1,
    ariaLabelConfig: d2,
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
}, UI = ({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, width: s, height: a, fitView: l, fitViewOptions: u, minZoom: p, maxZoom: f, nodeOrigin: m, nodeExtent: g, zIndexMode: y }) => i3((v, b) => {
  async function _() {
    const { nodeLookup: k, panZoom: C, fitViewOptions: N, fitViewResolver: E, width: M, height: D, minZoom: P, maxZoom: z } = b();
    C && (await Zj({
      nodes: k,
      width: M,
      height: D,
      panZoom: C,
      minZoom: P,
      maxZoom: z
    }, N), E == null || E.resolve(!0), v({ fitViewResolver: null }));
  }
  return {
    ...Kv({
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
    setNodes: (k) => {
      const { nodeLookup: C, parentLookup: N, nodeOrigin: E, nodeExtent: M, elevateNodesOnSelect: D, fitViewQueued: P, zIndexMode: z, nodesSelectionActive: $ } = b(), { nodesInitialized: F, hasSelectedNodes: J } = oh(k, C, N, {
        nodeOrigin: E,
        nodeExtent: M,
        elevateNodesOnSelect: D,
        checkEquality: !0,
        zIndexMode: z
      }), Y = $ && J;
      P && F ? (_(), v({
        nodes: k,
        nodesInitialized: F,
        fitViewQueued: !1,
        fitViewOptions: void 0,
        nodesSelectionActive: Y
      })) : v({ nodes: k, nodesInitialized: F, nodesSelectionActive: Y });
    },
    setEdges: (k) => {
      const { connectionLookup: C, edgeLookup: N } = b();
      j2(C, N, k), v({ edges: k });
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
      const { triggerNodeChanges: C, nodeLookup: N, parentLookup: E, domNode: M, nodeOrigin: D, nodeExtent: P, debug: z, fitViewQueued: $, zIndexMode: F } = b(), { changes: J, updatedInternals: Y } = kR(k, N, E, M, D, P, F);
      Y && (vR(N, E, { nodeOrigin: D, nodeExtent: P, zIndexMode: F }), $ ? (_(), v({ fitViewQueued: !1, fitViewOptions: void 0 })) : v({}), (J == null ? void 0 : J.length) > 0 && (z && console.log("React Flow: trigger node changes", J), C == null || C(J)));
    },
    updateNodePositions: (k, C = !1) => {
      const N = [];
      let E = [];
      const { nodeLookup: M, triggerNodeChanges: D, connection: P, updateConnection: z, onNodesChangeMiddlewareMap: $ } = b();
      for (const [F, J] of k) {
        const Y = M.get(F), te = !!(Y != null && Y.expandParent && (Y != null && Y.parentId) && (J != null && J.position)), W = {
          id: F,
          type: "position",
          position: te ? {
            x: Math.max(0, J.position.x),
            y: Math.max(0, J.position.y)
          } : J.position,
          dragging: C
        };
        if (Y && P.inProgress && P.fromNode.id === Y.id) {
          const R = wi(Y, P.fromHandle, ze.Left, !0);
          z({ ...P, from: R });
        }
        te && Y.parentId && N.push({
          id: F,
          parentId: Y.parentId,
          rect: {
            ...J.internals.positionAbsolute,
            width: J.measured.width ?? 0,
            height: J.measured.height ?? 0
          }
        }), E.push(W);
      }
      if (N.length > 0) {
        const { parentLookup: F, nodeOrigin: J } = b(), Y = am(N, M, F, J);
        E.push(...Y);
      }
      for (const F of $.values())
        E = F(E);
      D(E);
    },
    triggerNodeChanges: (k) => {
      const { onNodesChange: C, setNodes: N, nodes: E, hasDefaultNodes: M, debug: D } = b();
      if (k != null && k.length) {
        if (M) {
          const P = W2(k, E);
          N(P);
        }
        D && console.log("React Flow: trigger node changes", k), C == null || C(k);
      }
    },
    triggerEdgeChanges: (k) => {
      const { onEdgesChange: C, setEdges: N, edges: E, hasDefaultEdges: M, debug: D } = b();
      if (k != null && k.length) {
        if (M) {
          const P = Y2(k, E);
          N(P);
        }
        D && console.log("React Flow: trigger edge changes", k), C == null || C(k);
      }
    },
    addSelectedNodes: (k) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: D } = b();
      if (C) {
        const P = k.map((z) => ci(z, !0));
        M(P);
        return;
      }
      M(vs(E, /* @__PURE__ */ new Set([...k]))), D(vs(N));
    },
    addSelectedEdges: (k) => {
      const { multiSelectionActive: C, edgeLookup: N, nodeLookup: E, triggerNodeChanges: M, triggerEdgeChanges: D } = b();
      if (C) {
        const P = k.map((z) => ci(z, !0));
        D(P);
        return;
      }
      D(vs(N, /* @__PURE__ */ new Set([...k]))), M(vs(E, /* @__PURE__ */ new Set()));
    },
    unselectNodesAndEdges: ({ nodes: k, edges: C } = {}) => {
      const { edges: N, nodes: E, nodeLookup: M, triggerNodeChanges: D, triggerEdgeChanges: P } = b(), z = k || E, $ = C || N, F = [];
      for (const Y of z)
        Y.selected && F.push(ci(Y.id, !1));
      const J = [];
      for (const Y of $)
        Y.selected && J.push(ci(Y.id, !1));
      D(F), P(J);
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
      const D = C.reduce((z, $) => $.selected ? [...z, ci($.id, !1)] : z, []), P = k.reduce((z, $) => $.selected ? [...z, ci($.id, !1)] : z, []);
      N(D), E(P);
    },
    setNodeExtent: (k) => {
      const { nodes: C, nodeLookup: N, parentLookup: E, nodeOrigin: M, elevateNodesOnSelect: D, nodeExtent: P, zIndexMode: z } = b();
      k[0][0] === P[0][0] && k[0][1] === P[0][1] && k[1][0] === P[1][0] && k[1][1] === P[1][1] || (oh(C, N, E, {
        nodeOrigin: M,
        nodeExtent: k,
        elevateNodesOnSelect: D,
        checkEquality: !1,
        zIndexMode: z
      }), v({ nodeExtent: k }));
    },
    panBy: (k) => {
      const { transform: C, width: N, height: E, panZoom: M, translateExtent: D } = b();
      return _R({ delta: k, panZoom: M, transform: C, translateExtent: D, width: N, height: E });
    },
    setCenter: async (k, C, N) => {
      const { width: E, height: M, maxZoom: D, panZoom: P } = b();
      if (!P)
        return !1;
      const z = typeof (N == null ? void 0 : N.zoom) < "u" ? N.zoom : D;
      return await P.setViewport({
        x: E / 2 - k * z,
        y: M / 2 - C * z,
        zoom: z
      }, { duration: N == null ? void 0 : N.duration, ease: N == null ? void 0 : N.ease, interpolate: N == null ? void 0 : N.interpolate }), !0;
    },
    cancelConnection: () => {
      v({
        connection: { ...f2 }
      });
    },
    updateConnection: (k) => {
      v({ connection: k });
    },
    reset: () => v({ ...Kv() })
  };
}, Object.is);
function wk({ initialNodes: e, initialEdges: t, defaultNodes: r, defaultEdges: i, initialWidth: s, initialHeight: a, initialMinZoom: l, initialMaxZoom: u, initialFitViewOptions: p, fitView: f, nodeOrigin: m, nodeExtent: g, zIndexMode: y, children: v }) {
  const [b] = w.useState(() => UI({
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
  return h.jsx(s3, { value: b, children: h.jsx(P3, { children: h.jsx(U3, { children: v }) }) });
}
function WI({ children: e, nodes: t, edges: r, defaultNodes: i, defaultEdges: s, width: a, height: l, fitView: u, fitViewOptions: p, minZoom: f, maxZoom: m, nodeOrigin: g, nodeExtent: y, zIndexMode: v }) {
  return w.useContext(Uu) ? h.jsx(h.Fragment, { children: e }) : h.jsx(wk, { initialNodes: t, initialEdges: r, defaultNodes: i, defaultEdges: s, initialWidth: a, initialHeight: l, fitView: u, initialFitViewOptions: p, initialMinZoom: f, initialMaxZoom: m, nodeOrigin: g, nodeExtent: y, zIndexMode: v, children: e });
}
const YI = {
  width: "100%",
  height: "100%",
  overflow: "hidden",
  position: "relative",
  zIndex: 0
};
function GI({ nodes: e, edges: t, defaultNodes: r, defaultEdges: i, className: s, nodeTypes: a, edgeTypes: l, onNodeClick: u, onEdgeClick: p, onInit: f, onMove: m, onMoveStart: g, onMoveEnd: y, onConnect: v, onConnectStart: b, onConnectEnd: _, onClickConnectStart: k, onClickConnectEnd: C, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: D, onNodeDoubleClick: P, onNodeDragStart: z, onNodeDrag: $, onNodeDragStop: F, onNodesDelete: J, onEdgesDelete: Y, onDelete: te, onSelectionChange: W, onSelectionDragStart: R, onSelectionDrag: V, onSelectionDragStop: H, onSelectionContextMenu: U, onSelectionStart: T, onSelectionEnd: L, onBeforeDelete: O, connectionMode: I, connectionLineType: A = No.Bezier, connectionLineStyle: ne, connectionLineComponent: q, connectionLineContainerStyle: X, deleteKeyCode: Q = "Backspace", selectionKeyCode: ae = "Shift", selectionOnDrag: K = !1, selectionMode: ie = Ga.Full, panActivationKeyCode: Z = "Space", multiSelectionKeyCode: ue = qa() ? "Meta" : "Control", zoomActivationKeyCode: le = qa() ? "Meta" : "Control", snapToGrid: fe, snapGrid: ce, onlyRenderVisibleElements: ye = !1, selectNodesOnDrag: Re, nodesDraggable: Ae, autoPanOnNodeFocus: Je, nodesConnectable: Qe, nodesFocusable: ot, nodeOrigin: tt = B2, edgesFocusable: mt, edgesReconnectable: gn, elementsSelectable: on = !0, defaultViewport: Wt = x3, minZoom: bt = 0.5, maxZoom: Zt = 2, translateExtent: sn = Ya, preventScrolling: Jr = !0, nodeExtent: yn, defaultMarkerColor: Hn = "#b1b1b7", zoomOnScroll: Gs = !0, zoomOnPinch: Ho = !0, panOnScroll: Vo = !1, panOnScrollSpeed: Xs = 0.5, panOnScrollMode: Jt = pi.Free, zoomOnDoubleClick: Bo = !0, panOnDrag: Uo = !0, onPaneClick: Wo, onPaneMouseEnter: eo, onPaneMouseMove: Vn, onPaneMouseLeave: Bn, onPaneScroll: Ii, onPaneContextMenu: Ti, paneClickDistance: Di = 1, nodeClickDistance: to = 0, children: zi, onReconnect: no, onReconnectStart: ar, onReconnectEnd: vn, onEdgeContextMenu: ro, onEdgeDoubleClick: lr, onEdgeMouseEnter: Ai, onEdgeMouseMove: oe, onEdgeMouseLeave: he, reconnectRadius: xe = 10, onNodesChange: be, onEdgesChange: Ie, noDragClassName: Fe = "nodrag", noWheelClassName: lt = "nowheel", noPanClassName: Xe = "nopan", fitView: Tt, fitViewOptions: Ct, connectOnClick: Yt, attributionPosition: gt, proOptions: Ft, defaultEdgeOptions: Gt, elevateNodesOnSelect: en = !0, elevateEdgesOnSelect: Me = !1, disableKeyboardA11y: Te = !1, autoPanOnConnect: Ne, autoPanOnNodeDrag: tn, autoPanOnSelection: an = !0, autoPanSpeed: yt, connectionRadius: Er, isValidConnection: qs, onError: kl, style: Oi, id: xn, nodeDragThreshold: yd, connectionDragThreshold: wn, viewport: vd, onViewportChange: xd, width: wd, height: $i, colorMode: Li = "light", debug: Yo, onScroll: Mr, ariaLabelConfig: bd, zIndexMode: _l = "basic", ...Ks }, Sl) {
  const Go = xn || "1", Xo = _3(Li), kd = w.useCallback((Fi) => {
    Fi.currentTarget.scrollTo({ top: 0, left: 0, behavior: "instant" }), Mr == null || Mr(Fi);
  }, [Mr]);
  return h.jsx("div", { "data-testid": "rf__wrapper", ...Ks, onScroll: kd, style: { ...Oi, ...YI }, ref: Sl, className: St(["react-flow", s, Xo]), id: xn, role: "application", children: h.jsxs(WI, { nodes: e, edges: t, width: wd, height: $i, fitView: Tt, fitViewOptions: Ct, minZoom: bt, maxZoom: Zt, nodeOrigin: tt, nodeExtent: yn, zIndexMode: _l, children: [h.jsx(k3, { nodes: e, edges: t, defaultNodes: r, defaultEdges: i, onConnect: v, onConnectStart: b, onConnectEnd: _, onClickConnectStart: k, onClickConnectEnd: C, nodesDraggable: Ae, autoPanOnNodeFocus: Je, nodesConnectable: Qe, nodesFocusable: ot, edgesFocusable: mt, edgesReconnectable: gn, elementsSelectable: on, elevateNodesOnSelect: en, elevateEdgesOnSelect: Me, minZoom: bt, maxZoom: Zt, nodeExtent: yn, onNodesChange: be, onEdgesChange: Ie, snapToGrid: fe, snapGrid: ce, connectionMode: I, translateExtent: sn, connectOnClick: Yt, defaultEdgeOptions: Gt, fitView: Tt, fitViewOptions: Ct, onNodesDelete: J, onEdgesDelete: Y, onDelete: te, onNodeDragStart: z, onNodeDrag: $, onNodeDragStop: F, onSelectionDrag: V, onSelectionDragStart: R, onSelectionDragStop: H, onMove: m, onMoveStart: g, onMoveEnd: y, noPanClassName: Xe, nodeOrigin: tt, rfId: Go, autoPanOnConnect: Ne, autoPanOnNodeDrag: tn, autoPanSpeed: yt, onError: kl, connectionRadius: Er, isValidConnection: qs, selectNodesOnDrag: Re, nodeDragThreshold: yd, connectionDragThreshold: wn, onBeforeDelete: O, debug: Yo, ariaLabelConfig: bd, zIndexMode: _l }), h.jsx(VI, { onInit: f, onNodeClick: u, onEdgeClick: p, onNodeMouseEnter: N, onNodeMouseMove: E, onNodeMouseLeave: M, onNodeContextMenu: D, onNodeDoubleClick: P, nodeTypes: a, edgeTypes: l, connectionLineType: A, connectionLineStyle: ne, connectionLineComponent: q, connectionLineContainerStyle: X, selectionKeyCode: ae, selectionOnDrag: K, selectionMode: ie, deleteKeyCode: Q, multiSelectionKeyCode: ue, panActivationKeyCode: Z, zoomActivationKeyCode: le, onlyRenderVisibleElements: ye, defaultViewport: Wt, translateExtent: sn, minZoom: bt, maxZoom: Zt, preventScrolling: Jr, zoomOnScroll: Gs, zoomOnPinch: Ho, zoomOnDoubleClick: Bo, panOnScroll: Vo, panOnScrollSpeed: Xs, panOnScrollMode: Jt, panOnDrag: Uo, autoPanOnSelection: an, onPaneClick: Wo, onPaneMouseEnter: eo, onPaneMouseMove: Vn, onPaneMouseLeave: Bn, onPaneScroll: Ii, onPaneContextMenu: Ti, paneClickDistance: Di, nodeClickDistance: to, onSelectionContextMenu: U, onSelectionStart: T, onSelectionEnd: L, onReconnect: no, onReconnectStart: ar, onReconnectEnd: vn, onEdgeContextMenu: ro, onEdgeDoubleClick: lr, onEdgeMouseEnter: Ai, onEdgeMouseMove: oe, onEdgeMouseLeave: he, reconnectRadius: xe, defaultMarkerColor: Hn, noDragClassName: Fe, noWheelClassName: lt, noPanClassName: Xe, rfId: Go, disableKeyboardA11y: Te, nodeExtent: yn, viewport: vd, onViewportChange: xd, nodesDraggable: Ae }), h.jsx(v3, { onSelectionChange: W }), zi, h.jsx(p3, { proOptions: Ft, position: gt }), h.jsx(f3, { rfId: Go, disableKeyboardA11y: Te })] }) });
}
var XI = X2(GI);
const qI = (e) => {
  var t;
  return (t = e.domNode) == null ? void 0 : t.querySelector(".react-flow__edgelabel-renderer");
};
function KI({ children: e }) {
  const t = We(qI);
  return t ? Fs.createPortal(e, t) : null;
}
function QI() {
  const e = rt();
  return w.useCallback((t) => {
    const { domNode: r, updateNodeInternals: i } = e.getState(), s = Array.isArray(t) ? t : [t], a = /* @__PURE__ */ new Map();
    s.forEach((l) => {
      const u = r == null ? void 0 : r.querySelector(`.react-flow__node[data-id="${l}"]`);
      u && a.set(l, { id: l, nodeElement: u, force: !0 });
    }), requestAnimationFrame(() => i(a, { triggerFitView: !1 }));
  }, []);
}
function ZI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => W2(s, a)), []);
  return [t, r, i];
}
function JI(e) {
  const [t, r] = w.useState(e), i = w.useCallback((s) => r((a) => Y2(s, a)), []);
  return [t, r, i];
}
function eT({ dimensions: e, lineWidth: t, variant: r, className: i }) {
  return h.jsx("path", { strokeWidth: t, d: `M${e[0] / 2} 0 V${e[1]} M0 ${e[1] / 2} H${e[0]}`, className: St(["react-flow__background-pattern", r, i]) });
}
function tT({ radius: e, className: t }) {
  return h.jsx("circle", { cx: e, cy: e, r: e, className: St(["react-flow__background-pattern", "dots", t]) });
}
var Br;
(function(e) {
  e.Lines = "lines", e.Dots = "dots", e.Cross = "cross";
})(Br || (Br = {}));
const nT = {
  [Br.Dots]: 1,
  [Br.Lines]: 1,
  [Br.Cross]: 6
}, rT = (e) => ({ transform: e.transform, patternId: `pattern-${e.rfId}` });
function bk({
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
  const g = w.useRef(null), { transform: y, patternId: v } = We(rT, pt), b = i || nT[t], _ = t === Br.Dots, k = t === Br.Cross, C = Array.isArray(r) ? r : [r, r], N = [C[0] * y[2] || 1, C[1] * y[2] || 1], E = b * y[2], M = Array.isArray(a) ? a : [a, a], D = k ? [E, E] : N, P = [
    M[0] * y[2] + D[0] / 2,
    M[1] * y[2] + D[1] / 2
  ], z = `${v}${e || ""}`;
  return h.jsxs("svg", { className: St(["react-flow__background", f]), style: {
    ...p,
    ...Yu,
    "--xy-background-color-props": u,
    "--xy-background-pattern-color-props": l
  }, ref: g, "data-testid": "rf__background", children: [h.jsx("pattern", { id: z, x: y[0] % N[0], y: y[1] % N[1], width: N[0], height: N[1], patternUnits: "userSpaceOnUse", patternTransform: `translate(-${P[0]},-${P[1]})`, children: _ ? h.jsx(tT, { radius: E / 2, className: m }) : h.jsx(eT, { dimensions: D, lineWidth: s, variant: t, className: m }) }), h.jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: `url(#${z})` })] });
}
bk.displayName = "Background";
const oT = w.memo(bk);
function iT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 32", children: h.jsx("path", { d: "M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z" }) });
}
function sT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 5", children: h.jsx("path", { d: "M0 0h32v4.2H0z" }) });
}
function aT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 32 30", children: h.jsx("path", { d: "M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z" }) });
}
function lT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: h.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z" }) });
}
function cT() {
  return h.jsx("svg", { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 25 32", children: h.jsx("path", { d: "M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z" }) });
}
function zc({ children: e, className: t, ...r }) {
  return h.jsx("button", { type: "button", className: St(["react-flow__controls-button", t]), ...r, children: e });
}
const uT = (e) => ({
  isInteractive: e.nodesDraggable || e.nodesConnectable || e.elementsSelectable,
  minZoomReached: e.transform[2] <= e.minZoom,
  maxZoomReached: e.transform[2] >= e.maxZoom,
  ariaLabelConfig: e.ariaLabelConfig
});
function kk({ style: e, showZoom: t = !0, showFitView: r = !0, showInteractive: i = !0, fitViewOptions: s, onZoomIn: a, onZoomOut: l, onFitView: u, onInteractiveChange: p, className: f, children: m, position: g = "bottom-left", orientation: y = "vertical", "aria-label": v }) {
  const b = rt(), { isInteractive: _, minZoomReached: k, maxZoomReached: C, ariaLabelConfig: N } = We(uT, pt), { zoomIn: E, zoomOut: M, fitView: D } = Ao(), P = () => {
    E(), a == null || a();
  }, z = () => {
    M(), l == null || l();
  }, $ = () => {
    D(s), u == null || u();
  }, F = () => {
    b.setState({
      nodesDraggable: !_,
      nodesConnectable: !_,
      elementsSelectable: !_
    }), p == null || p(!_);
  }, J = y === "horizontal" ? "horizontal" : "vertical";
  return h.jsxs(Wu, { className: St(["react-flow__controls", J, f]), position: g, style: e, "data-testid": "rf__controls", "aria-label": v ?? N["controls.ariaLabel"], children: [t && h.jsxs(h.Fragment, { children: [h.jsx(zc, { onClick: P, className: "react-flow__controls-zoomin", title: N["controls.zoomIn.ariaLabel"], "aria-label": N["controls.zoomIn.ariaLabel"], disabled: C, children: h.jsx(iT, {}) }), h.jsx(zc, { onClick: z, className: "react-flow__controls-zoomout", title: N["controls.zoomOut.ariaLabel"], "aria-label": N["controls.zoomOut.ariaLabel"], disabled: k, children: h.jsx(sT, {}) })] }), r && h.jsx(zc, { className: "react-flow__controls-fitview", onClick: $, title: N["controls.fitView.ariaLabel"], "aria-label": N["controls.fitView.ariaLabel"], children: h.jsx(aT, {}) }), i && h.jsx(zc, { className: "react-flow__controls-interactive", onClick: F, title: N["controls.interactive.ariaLabel"], "aria-label": N["controls.interactive.ariaLabel"], children: _ ? h.jsx(cT, {}) : h.jsx(lT, {}) }), m] });
}
kk.displayName = "Controls";
const dT = w.memo(kk);
function fT({ id: e, x: t, y: r, width: i, height: s, style: a, color: l, strokeColor: u, strokeWidth: p, className: f, borderRadius: m, shapeRendering: g, selected: y, onClick: v }) {
  const { background: b, backgroundColor: _ } = a || {}, k = l || b || _;
  return h.jsx("rect", { className: St(["react-flow__minimap-node", { selected: y }, f]), x: t, y: r, rx: m, ry: m, width: i, height: s, style: {
    fill: k,
    stroke: u,
    strokeWidth: p
  }, shapeRendering: g, onClick: v ? (C) => v(C, e) : void 0 });
}
const pT = w.memo(fT), hT = (e) => e.nodes.map((t) => t.id), _p = (e) => e instanceof Function ? e : () => e;
function mT({
  nodeStrokeColor: e,
  nodeColor: t,
  nodeClassName: r = "",
  nodeBorderRadius: i = 5,
  nodeStrokeWidth: s,
  /*
   * We need to rename the prop to be `CapitalCase` so that JSX will render it as
   * a component properly.
   */
  nodeComponent: a = pT,
  onClick: l
}) {
  const u = We(hT, pt), p = _p(t), f = _p(e), m = _p(r), g = typeof window > "u" || window.chrome ? "crispEdges" : "geometricPrecision";
  return h.jsx(h.Fragment, { children: u.map((y) => (
    /*
     * The split of responsibilities between MiniMapNodes and
     * NodeComponentWrapper may appear weird. However, it’s designed to
     * minimize the cost of updates when individual nodes change.
     *
     * For more details, see a similar commit in `NodeRenderer/index.tsx`.
     */
    h.jsx(yT, { id: y, nodeColorFunc: p, nodeStrokeColorFunc: f, nodeClassNameFunc: m, nodeBorderRadius: i, nodeStrokeWidth: s, NodeComponent: a, onClick: l, shapeRendering: g }, y)
  )) });
}
function gT({ id: e, nodeColorFunc: t, nodeStrokeColorFunc: r, nodeClassNameFunc: i, nodeBorderRadius: s, nodeStrokeWidth: a, shapeRendering: l, NodeComponent: u, onClick: p }) {
  const { node: f, x: m, y: g, width: y, height: v } = We((b) => {
    const _ = b.nodeLookup.get(e);
    if (!_)
      return { node: void 0, x: 0, y: 0, width: 0, height: 0 };
    const k = _.internals.userNode, { x: C, y: N } = _.internals.positionAbsolute, { width: E, height: M } = sr(k);
    return {
      node: k,
      x: C,
      y: N,
      width: E,
      height: M
    };
  }, pt);
  return !f || f.hidden || !x2(f) ? null : h.jsx(u, { x: m, y: g, width: y, height: v, style: f.style, selected: !!f.selected, className: i(f), color: t(f), borderRadius: s, strokeColor: r(f), strokeWidth: a, shapeRendering: l, onClick: p, id: f.id });
}
const yT = w.memo(gT);
var vT = w.memo(mT);
const xT = 200, wT = 150, bT = (e) => !e.hidden, kT = (e) => {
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
    boundingRect: r ? g2(al(e.nodeLookup, { filter: bT }), t) : t,
    rfId: e.rfId,
    panZoom: e.panZoom,
    translateExtent: e.translateExtent,
    flowWidth: e.width,
    flowHeight: e.height,
    ariaLabelConfig: e.ariaLabelConfig
  };
}, Qv = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height, _T = (e, t) => Qv(e.viewBB, t.viewBB) && Qv(e.boundingRect, t.boundingRect) && e.rfId === t.rfId && e.panZoom === t.panZoom && e.translateExtent === t.translateExtent && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight && e.ariaLabelConfig === t.ariaLabelConfig, ST = "react-flow__minimap-desc";
function _k({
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
  onNodeClick: b,
  pannable: _ = !1,
  zoomable: k = !1,
  ariaLabel: C,
  inversePan: N,
  zoomStep: E = 1,
  offsetScale: M = 5
}) {
  const D = rt(), P = w.useRef(null), { boundingRect: z, panZoom: $, viewBB: F, rfId: J, translateExtent: Y, flowWidth: te, flowHeight: W, ariaLabelConfig: R } = We(kT, _T), V = (e == null ? void 0 : e.width) ?? xT, H = (e == null ? void 0 : e.height) ?? wT, U = z.width / V, T = z.height / H, L = Math.max(U, T), O = L * V, I = L * H, A = M * L, ne = z.x - (O - z.width) / 2 - A, q = z.y - (I - z.height) / 2 - A, X = O + A * 2, Q = I + A * 2, ae = `${ST}-${J}`, K = w.useRef(0), ie = w.useRef();
  K.current = L, w.useEffect(() => {
    const ce = D.getState().panZoom;
    if (P.current && ce)
      return ie.current = IR({
        domNode: P.current,
        panZoom: ce,
        getTransform: () => D.getState().transform,
        getViewScale: () => K.current
      }), () => {
        var ye;
        (ye = ie.current) == null || ye.destroy();
      };
  }, [$]), w.useEffect(() => {
    var ce;
    (ce = ie.current) == null || ce.update({
      translateExtent: Y,
      width: te,
      height: W,
      inversePan: N,
      pannable: _,
      zoomStep: E,
      zoomable: k
    });
  }, [_, k, N, E, Y, te, W]);
  const Z = v ? (ce) => {
    var Ae;
    const [ye, Re] = ((Ae = ie.current) == null ? void 0 : Ae.pointer(ce)) || [0, 0];
    v(ce, { x: ye, y: Re });
  } : void 0, ue = w.useCallback((ce, ye) => {
    const Re = D.getState().nodeLookup.get(ye).internals.userNode;
    b == null || b(ce, Re);
  }, [b]), le = b ? ue : void 0, fe = C ?? R["minimap.ariaLabel"];
  return h.jsx(Wu, { position: y, style: {
    ...e,
    "--xy-minimap-background-color-props": typeof p == "string" ? p : void 0,
    "--xy-minimap-mask-background-color-props": typeof f == "string" ? f : void 0,
    "--xy-minimap-mask-stroke-color-props": typeof m == "string" ? m : void 0,
    "--xy-minimap-mask-stroke-width-props": typeof g == "number" ? g * L : void 0,
    "--xy-minimap-node-background-color-props": typeof i == "string" ? i : void 0,
    "--xy-minimap-node-stroke-color-props": typeof r == "string" ? r : void 0,
    "--xy-minimap-node-stroke-width-props": typeof l == "number" ? l : void 0
  }, className: St(["react-flow__minimap", t]), "data-testid": "rf__minimap", children: h.jsxs("svg", { width: V, height: H, viewBox: `${ne} ${q} ${X} ${Q}`, className: "react-flow__minimap-svg", role: "img", "aria-labelledby": ae, ref: P, onClick: Z, children: [fe && h.jsx("title", { id: ae, children: fe }), h.jsx(vT, { onClick: le, nodeColor: i, nodeStrokeColor: r, nodeBorderRadius: a, nodeClassName: s, nodeStrokeWidth: l, nodeComponent: u }), h.jsx("path", { className: "react-flow__minimap-mask", d: `M${ne - A},${q - A}h${X + A * 2}v${Q + A * 2}h${-X - A * 2}z
        M${F.x},${F.y}h${F.width}v${F.height}h${-F.width}z`, fillRule: "evenodd", pointerEvents: "none" })] }) });
}
_k.displayName = "MiniMap";
const CT = w.memo(_k), ET = (e) => (t) => e ? `${Math.max(1 / t.transform[2], 1)}` : void 0, MT = {
  [bi.Line]: "right",
  [bi.Handle]: "bottom-right"
};
function NT({ nodeId: e, position: t, variant: r = bi.Handle, className: i, style: s = void 0, children: a, color: l, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: g = !1, resizeDirection: y, autoScale: v = !0, shouldResize: b, onResizeStart: _, onResize: k, onResizeEnd: C }) {
  const N = J2(), E = typeof e == "string" ? e : N, M = rt(), D = w.useRef(null), P = r === bi.Handle, z = We(w.useCallback(ET(P && v), [P, v]), pt), $ = w.useRef(null), F = t ?? MT[r];
  w.useEffect(() => {
    if (!(!D.current || !E))
      return $.current || ($.current = GR({
        domNode: D.current,
        nodeId: E,
        getStoreItems: () => {
          const { nodeLookup: Y, transform: te, snapGrid: W, snapToGrid: R, nodeOrigin: V, domNode: H } = M.getState();
          return {
            nodeLookup: Y,
            transform: te,
            snapGrid: W,
            snapToGrid: R,
            nodeOrigin: V,
            paneDomNode: H
          };
        },
        onChange: (Y, te) => {
          const { triggerNodeChanges: W, nodeLookup: R, parentLookup: V, nodeOrigin: H } = M.getState(), U = [], T = { x: Y.x, y: Y.y }, L = R.get(E);
          if (L && L.expandParent && L.parentId) {
            const O = L.origin ?? H, I = Y.width ?? L.measured.width ?? 0, A = Y.height ?? L.measured.height ?? 0, ne = {
              id: L.id,
              parentId: L.parentId,
              rect: {
                width: I,
                height: A,
                ...w2({
                  x: Y.x ?? L.position.x,
                  y: Y.y ?? L.position.y
                }, { width: I, height: A }, L.parentId, R, O)
              }
            }, q = am([ne], R, V, H);
            U.push(...q), T.x = Y.x ? Math.max(O[0] * I, Y.x) : void 0, T.y = Y.y ? Math.max(O[1] * A, Y.y) : void 0;
          }
          if (T.x !== void 0 && T.y !== void 0) {
            const O = {
              id: E,
              type: "position",
              position: { ...T }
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
          for (const O of te) {
            const I = {
              ...O,
              type: "position"
            };
            U.push(I);
          }
          W(U);
        },
        onEnd: ({ width: Y, height: te }) => {
          const W = {
            id: E,
            type: "dimensions",
            resizing: !1,
            dimensions: {
              width: Y,
              height: te
            }
          };
          M.getState().triggerNodeChanges([W]);
        }
      })), $.current.update({
        controlPosition: F,
        boundaries: {
          minWidth: u,
          minHeight: p,
          maxWidth: f,
          maxHeight: m
        },
        keepAspectRatio: g,
        resizeDirection: y,
        onResizeStart: _,
        onResize: k,
        onResizeEnd: C,
        shouldResize: b
      }), () => {
        var Y;
        (Y = $.current) == null || Y.destroy();
      };
  }, [
    F,
    u,
    p,
    f,
    m,
    g,
    _,
    k,
    C,
    b
  ]);
  const J = F.split("-");
  return h.jsx("div", { className: St(["react-flow__resize-control", "nodrag", ...J, r, i]), ref: D, style: {
    ...s,
    scale: z,
    ...l && { [P ? "backgroundColor" : "borderColor"]: l }
  }, children: a });
}
const Zv = w.memo(NT);
function PT({ nodeId: e, isVisible: t = !0, handleClassName: r, handleStyle: i, lineClassName: s, lineStyle: a, color: l, minWidth: u = 10, minHeight: p = 10, maxWidth: f = Number.MAX_VALUE, maxHeight: m = Number.MAX_VALUE, keepAspectRatio: g = !1, autoScale: y = !0, shouldResize: v, onResizeStart: b, onResize: _, onResizeEnd: k }) {
  return t ? h.jsxs(h.Fragment, { children: [VR.map((C) => h.jsx(Zv, { className: s, style: a, nodeId: e, position: C, variant: bi.Line, color: l, minWidth: u, minHeight: p, maxWidth: f, maxHeight: m, onResizeStart: b, keepAspectRatio: g, autoScale: y, shouldResize: v, onResize: _, onResizeEnd: k }, C)), HR.map((C) => h.jsx(Zv, { className: r, style: i, nodeId: e, position: C, color: l, minWidth: u, minHeight: p, maxWidth: f, maxHeight: m, onResizeStart: b, keepAspectRatio: g, autoScale: y, shouldResize: v, onResize: _, onResizeEnd: k }, C))] }) : null;
}
function Sk(e) {
  var t, r, i = "";
  if (typeof e == "string" || typeof e == "number") i += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Sk(e[t])) && (i && (i += " "), i += r);
  } else for (r in e) e[r] && (i && (i += " "), i += r);
  return i;
}
function Ck() {
  for (var e, t, r = 0, i = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Sk(e)) && (i && (i += " "), i += t);
  return i;
}
const jT = (e, t) => {
  const r = new Array(e.length + t.length);
  for (let i = 0; i < e.length; i++)
    r[i] = e[i];
  for (let i = 0; i < t.length; i++)
    r[e.length + i] = t[i];
  return r;
}, RT = (e, t) => ({
  classGroupId: e,
  validator: t
}), Ek = (e = /* @__PURE__ */ new Map(), t = null, r) => ({
  nextPart: e,
  validators: t,
  classGroupId: r
}), _u = "-", Jv = [], IT = "arbitrary..", TT = (e) => {
  const t = zT(e), {
    conflictingClassGroups: r,
    conflictingClassGroupModifiers: i
  } = e;
  return {
    getClassGroupId: (l) => {
      if (l.startsWith("[") && l.endsWith("]"))
        return DT(l);
      const u = l.split(_u), p = u[0] === "" && u.length > 1 ? 1 : 0;
      return Mk(u, p, t);
    },
    getConflictingClassGroupIds: (l, u) => {
      if (u) {
        const p = i[l], f = r[l];
        return p ? f ? jT(f, p) : p : f || Jv;
      }
      return r[l] || Jv;
    }
  };
}, Mk = (e, t, r) => {
  if (e.length - t === 0)
    return r.classGroupId;
  const s = e[t], a = r.nextPart.get(s);
  if (a) {
    const f = Mk(e, t + 1, a);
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
}, DT = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const t = e.slice(1, -1), r = t.indexOf(":"), i = t.slice(0, r);
  return i ? IT + i : void 0;
})(), zT = (e) => {
  const {
    theme: t,
    classGroups: r
  } = e;
  return AT(r, t);
}, AT = (e, t) => {
  const r = Ek();
  for (const i in e) {
    const s = e[i];
    cm(s, r, i, t);
  }
  return r;
}, cm = (e, t, r, i) => {
  const s = e.length;
  for (let a = 0; a < s; a++) {
    const l = e[a];
    OT(l, t, r, i);
  }
}, OT = (e, t, r, i) => {
  if (typeof e == "string") {
    $T(e, t, r);
    return;
  }
  if (typeof e == "function") {
    LT(e, t, r, i);
    return;
  }
  FT(e, t, r, i);
}, $T = (e, t, r) => {
  const i = e === "" ? t : Nk(t, e);
  i.classGroupId = r;
}, LT = (e, t, r, i) => {
  if (HT(e)) {
    cm(e(i), t, r, i);
    return;
  }
  t.validators === null && (t.validators = []), t.validators.push(RT(r, e));
}, FT = (e, t, r, i) => {
  const s = Object.entries(e), a = s.length;
  for (let l = 0; l < a; l++) {
    const [u, p] = s[l];
    cm(p, Nk(t, u), r, i);
  }
}, Nk = (e, t) => {
  let r = e;
  const i = t.split(_u), s = i.length;
  for (let a = 0; a < s; a++) {
    const l = i[a];
    let u = r.nextPart.get(l);
    u || (u = Ek(), r.nextPart.set(l, u)), r = u;
  }
  return r;
}, HT = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, VT = (e) => {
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
}, Oa = "!", ex = ":", BT = [], tx = (e, t, r, i, s) => ({
  modifiers: e,
  hasImportantModifier: t,
  baseClassName: r,
  maybePostfixModifierPosition: i,
  isExternal: s
}), UT = (e) => {
  const {
    prefix: t,
    experimentalParseClassName: r
  } = e;
  let i = (s) => {
    const a = [];
    let l = 0, u = 0, p = 0, f;
    const m = s.length;
    for (let k = 0; k < m; k++) {
      const C = s[k];
      if (l === 0 && u === 0) {
        if (C === ex) {
          a.push(s.slice(p, k)), p = k + 1;
          continue;
        }
        if (C === "/") {
          f = k;
          continue;
        }
      }
      if (C === "[") l++;
      else if (C === "]") l--;
      else if (C === "(") u++;
      else if (C === ")") u--;
      else if (C === "\\") k++;
      else if (C === '"' || C === "'")
        for (; ++k < m; ) {
          const N = s[k];
          if (N === "\\") k++;
          else if (N === C) break;
        }
    }
    const g = a.length === 0 ? s : s.slice(p);
    let y = g, v = !1;
    g.endsWith(Oa) ? (y = g.slice(0, -1), v = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      g.startsWith(Oa) && (y = g.slice(1), v = !0)
    );
    const b = v && g.startsWith(Oa) ? Oa.length : 0, _ = f && f > p ? f - p - b : void 0;
    return tx(a, v, y, _);
  };
  if (t) {
    const s = t + ex, a = i;
    i = (l) => l.startsWith(s) ? a(l.slice(s.length)) : tx(BT, !1, l, void 0, !0);
  }
  if (r) {
    const s = i;
    i = (a) => r({
      className: a,
      parseClassName: s
    });
  }
  return i;
}, WT = (e) => {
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
}, YT = (e) => ({
  cache: VT(e.cacheSize),
  parseClassName: UT(e),
  sortModifiers: WT(e),
  postfixLookupClassGroupIds: GT(e),
  ...TT(e)
}), GT = (e) => {
  const t = /* @__PURE__ */ Object.create(null), r = e.postfixLookupClassGroups;
  if (r)
    for (let i = 0; i < r.length; i++)
      t[r[i]] = !0;
  return t;
}, XT = /\s+/, qT = (e, t) => {
  const {
    parseClassName: r,
    getClassGroupId: i,
    getConflictingClassGroupIds: s,
    sortModifiers: a,
    postfixLookupClassGroupIds: l
  } = t, u = [], p = e.trim().split(XT);
  let f = "";
  for (let m = p.length - 1; m >= 0; m -= 1) {
    const g = p[m], {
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
      const z = _.substring(0, k);
      N = i(z);
      const $ = N && l[N] ? i(_) : void 0;
      $ && $ !== N && (N = $, C = !1);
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
    const E = v.length === 0 ? "" : v.length === 1 ? v[0] : a(v).join(":"), M = b ? E + Oa : E, D = M + N;
    if (u.indexOf(D) > -1)
      continue;
    u.push(D);
    const P = s(N, C);
    for (let z = 0; z < P.length; ++z) {
      const $ = P[z];
      u.push(M + $);
    }
    f = g + (f.length > 0 ? " " + f : f);
  }
  return f;
}, KT = (...e) => {
  let t = 0, r, i, s = "";
  for (; t < e.length; )
    (r = e[t++]) && (i = Pk(r)) && (s && (s += " "), s += i);
  return s;
}, Pk = (e) => {
  if (typeof e == "string")
    return e;
  let t, r = "";
  for (let i = 0; i < e.length; i++)
    e[i] && (t = Pk(e[i])) && (r && (r += " "), r += t);
  return r;
}, QT = (e, ...t) => {
  let r, i, s, a;
  const l = (p) => {
    const f = t.reduce((m, g) => g(m), e());
    return r = YT(f), i = r.cache.get, s = r.cache.set, a = u, u(p);
  }, u = (p) => {
    const f = i(p);
    if (f)
      return f;
    const m = qT(p, r);
    return s(p, m), m;
  };
  return a = l, (...p) => a(KT(...p));
}, ZT = [], Nt = (e) => {
  const t = (r) => r[e] || ZT;
  return t.isThemeGetter = !0, t.themeKey = e, t;
}, jk = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Rk = /^\((?:(\w[\w-]*):)?(.+)\)$/i, JT = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, eD = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, tD = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, Ik = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, nD = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, rD = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, oD = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Eo = (e) => JT.test(e), Be = (e) => !!e && !Number.isNaN(Number(e)), pr = (e) => !!e && Number.isInteger(Number(e)), Sp = (e) => e.endsWith("%") && Be(e.slice(0, -1)), Or = (e) => eD.test(e), Tk = () => !0, iD = (e) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  tD.test(e) && !Ik.test(e)
), sD = (e) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  nD.test(e) && !Ik.test(e)
), um = () => !1, aD = (e) => rD.test(e), lD = (e) => oD.test(e), cD = (e) => !_e(e) && !Ce(e), uD = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), dD = (e) => Kr(e, Ak, um), _e = (e) => jk.test(e), ai = (e) => Kr(e, Ok, iD), fD = (e) => Kr(e, $k, sD), pD = (e) => Kr(e, _D, Be), hD = (e) => Kr(e, Fk, Tk), mD = (e) => Kr(e, Lk, um), gD = (e) => Kr(e, Dk, um), yD = (e) => Kr(e, zk, lD), Ac = (e) => Kr(e, Hk, aD), Ce = (e) => Rk.test(e), ds = (e) => Oo(e, Ok), vD = (e) => Oo(e, $k, !0), xD = (e) => Oo(e, Lk), nx = (e) => Oo(e, Dk), wD = (e) => Oo(e, Ak), bD = (e) => Oo(e, zk), Oc = (e) => Oo(e, Hk, !0), kD = (e) => Oo(e, Fk, !0), Kr = (e, t, r) => {
  const i = jk.exec(e);
  return i ? i[1] ? t(i[1]) : r(i[2]) : !1;
}, Oo = (e, t, r = !1) => {
  const i = Rk.exec(e);
  return i ? i[1] ? t(i[1]) : r : !1;
}, Dk = (e) => e === "position" || e === "percentage", zk = (e) => e === "image" || e === "url", Ak = (e) => e === "length" || e === "size" || e === "bg-size", Ok = (e) => e === "length", $k = (e) => e !== "color", _D = (e) => e === "number", Lk = (e) => e === "family-name", Fk = (e) => e === "number" || e === "weight", Hk = (e) => e === "shadow", SD = () => {
  const e = Nt("color"), t = Nt("font"), r = Nt("text"), i = Nt("font-weight"), s = Nt("tracking"), a = Nt("leading"), l = Nt("breakpoint"), u = Nt("container"), p = Nt("spacing"), f = Nt("radius"), m = Nt("shadow"), g = Nt("inset-shadow"), y = Nt("text-shadow"), v = Nt("drop-shadow"), b = Nt("blur"), _ = Nt("perspective"), k = Nt("aspect"), C = Nt("ease"), N = Nt("animate"), E = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], M = () => [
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
  ], D = () => [...M(), Ce, _e], P = () => ["auto", "hidden", "clip", "visible", "scroll"], z = () => ["auto", "contain", "none"], $ = () => [Ce, _e, p], F = () => [Eo, "full", "auto", ...$()], J = () => [pr, "none", "subgrid", Ce, _e], Y = () => ["auto", {
    span: ["full", pr, Ce, _e]
  }, pr, Ce, _e], te = () => [pr, "auto", Ce, _e], W = () => ["auto", "min", "max", "fr", Ce, _e], R = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], V = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], H = () => ["auto", ...$()], U = () => [Eo, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...$()], T = () => [u, Eo, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...$()], L = () => [Eo, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...$()], O = () => [e, Ce, _e], I = () => [...M(), nx, gD, {
    position: [Ce, _e]
  }], A = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], ne = () => ["auto", "cover", "contain", wD, dD, {
    size: [Ce, _e]
  }], q = () => [Sp, ds, ai], X = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    f,
    Ce,
    _e
  ], Q = () => ["", Be, ds, ai], ae = () => ["solid", "dashed", "dotted", "double"], K = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], ie = () => [Be, Sp, vD, fD], Z = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    b,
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
      color: [Tk],
      container: [Or],
      "drop-shadow": [Or],
      ease: ["in", "out", "in-out"],
      font: [cD],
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
      "container-named": [uD],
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
        object: D()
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
        inset: F()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": F()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": F()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": F(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: F()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": F(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: F()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": F()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": F()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: F()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: F()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: F()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: F()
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
        "col-start": te()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": te()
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
        "row-start": te()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": te()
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
        content: ["normal", ...R()]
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
        "place-content": R()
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
        m: H()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: H()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: H()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: H()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: H()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: H()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: H()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: H()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: H()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: H()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: H()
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
        inline: ["auto", ...T()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...T()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...T()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...L()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...L()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...L()]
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
        font: [i, kD, hD]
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
        font: [xD, mD, t]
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
        decoration: [Be, "from-font", "auto", ds, nx, ai]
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
        bg: A()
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
        }, bD, yD]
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
        from: q()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: q()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: q()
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
        rounded: X()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": X()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": X()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": X()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": X()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": X()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": X()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": X()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": X()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": X()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": X()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": X()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": X()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": X()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": X()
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
          Oc,
          Ac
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
        "inset-shadow": ["none", g, Oc, Ac]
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
        "text-shadow": ["none", y, Oc, Ac]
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
        "mask-radial-at": M()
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
        mask: A()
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
          Oc,
          Ac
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
        "perspective-origin": D()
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
        stroke: [Be, ds, ai, pD]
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
}, CD = /* @__PURE__ */ QT(SD), Ve = (...e) => CD(Ck(e)), ut = () => Math.random().toString(36).slice(2, 10);
let dm = null;
const ah = /* @__PURE__ */ new Set();
function ED(e) {
  dm = e, ah.forEach((t) => t());
}
const MD = (e) => (ah.add(e), () => void ah.delete(e));
function $n(e) {
  return w.useSyncExternalStore(MD, () => e(dm));
}
const Cn = (e) => dm.callWS(e), Qn = (e) => (e == null ? void 0 : e.message) ?? String(e), zs = {
  sensor: { label: "Capteur", description: "Une valeur calculée : nombre ou texte.", icon: Iu },
  binary_sensor: { label: "Capteur binaire", description: "Vrai ou faux selon vos conditions.", icon: zh },
  number: { label: "Nombre", description: "Un réglage numérique qui peut agir.", icon: cu },
  switch: { label: "Interrupteur", description: "Marche / arrêt avec vos actions.", icon: uu },
  button: { label: "Bouton", description: "Lance des actions à l'appui.", icon: kw },
  select: { label: "Liste", description: "Un choix parmi des options.", icon: Up },
  text: { label: "Texte", description: "Un champ texte modifiable.", icon: Ha }
}, Vk = {
  label: "Automatisation",
  description: "Réagit à un changement, une heure ou une condition, puis agit.",
  icon: BM
}, fm = (e) => e === "automation" ? Vk : zs[e], Bk = {
  number: "#3b82f6",
  bool: "#10b981",
  text: "#f59e0b",
  list: "#8b5cf6",
  any: "#94a3b8",
  exec: "#f43f5e"
}, pm = {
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
const Uk = { µs: 1e-6, ms: 1e-3, s: 1, min: 60, h: 3600, d: 86400, j: 86400, w: 604800 }, hm = (e) => !!e && Object.prototype.hasOwnProperty.call(Uk, e);
function Wk(e, t) {
  const r = Math.abs(e) * Uk[t], i = e < 0 && r > 0 ? "−" : "", s = (f) => String(Math.round(f * 10) / 10).replace(".", ",");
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
function Yk(e, t) {
  const r = typeof e == "number" ? e : typeof e == "string" && e.trim() ? Number(e) : NaN;
  if (!Number.isFinite(r)) return hn(e);
  if (hm(t)) return Wk(r, t);
  const i = hn(r);
  return t ? `${i} ${t}` : i;
}
function As(e, t) {
  const r = Number(e);
  return !e.trim() || !Number.isFinite(r) ? e : Yk(Math.round(r * 100) / 100, t);
}
function ND(e, t) {
  const r = URL.createObjectURL(new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }));
  Object.assign(document.createElement("a"), { href: r, download: `${e}.json` }).click(), URL.revokeObjectURL(r);
}
function mm(e, t = Date.now() / 1e3) {
  const r = Math.max(0, t - e);
  return r < 60 ? "à l'instant" : r < 3600 ? `il y a ${Math.floor(r / 60)} min` : r < 86400 ? `il y a ${Math.floor(r / 3600)} h` : new Date(e * 1e3).toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}
const rx = (e) => new Date(e * 1e3).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
var PD = Object.defineProperty, Hs = (e, t) => PD(e, "name", { value: t, configurable: !0 }), Gk = !!(typeof window < "u" && window.document && window.document.createElement);
function De(e, t, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Hs(function(s) {
    if (e == null || e(s), r === !1 || !s || !s.defaultPrevented)
      return t == null ? void 0 : t(s);
  }, "handleEvent");
}
Hs(De, "composeEventHandlers");
function jD(e) {
  var t;
  if (!Gk)
    throw new Error("Cannot access window outside of the DOM");
  return ((t = e == null ? void 0 : e.ownerDocument) == null ? void 0 : t.defaultView) ?? window;
}
Hs(jD, "getOwnerWindow");
function lh(e) {
  if (!Gk)
    throw new Error("Cannot access document outside of the DOM");
  return (e == null ? void 0 : e.ownerDocument) ?? document;
}
Hs(lh, "getOwnerDocument");
function Xk(e, t = !1) {
  const { activeElement: r } = lh(e);
  if (!(r != null && r.nodeName))
    return null;
  if (qk(r) && r.contentDocument)
    return Xk(r.contentDocument.body, t);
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
Hs(Xk, "getActiveElement");
function qk(e) {
  return e.tagName === "IFRAME";
}
Hs(qk, "isFrame");
var RD = Object.defineProperty, gm = (e, t) => RD(e, "name", { value: t, configurable: !0 });
function ch(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
gm(ch, "setRef");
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
gm(ki, "composeRefs");
function Ye(...e) {
  return w.useCallback(ki(...e), e);
}
gm(Ye, "useComposedRefs");
var ID = Object.defineProperty, On = (e, t) => ID(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function TD(e, t) {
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
On(TD, "createContext");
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
      const { scope: y, children: v, ...b } = g, _ = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, k = w.useMemo(() => b, Object.values(b));
      return /* @__PURE__ */ h.jsx(_.Provider, { value: k, children: v });
    }, "Provider");
    f.displayName = a + "Provider";
    function m(g, y, v = {}) {
      var C;
      const { optional: b = !1 } = v, _ = ((C = y == null ? void 0 : y[e]) == null ? void 0 : C[p]) || u, k = w.useContext(_);
      if (k) return k;
      if (l !== void 0) return l;
      if (!b)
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
  return s.scopeName = e, [i, Kk(s, ...t)];
}
On(Fn, "createContextScope");
function Kk(...e) {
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
On(Kk, "composeContextScopes");
var wt = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {
}, DD = Object.defineProperty, zD = (e, t) => DD(e, "name", { value: t, configurable: !0 }), AD = Mi[" useId ".trim().toString()] || (() => {
}), OD = 0;
function It(e) {
  const [t, r] = w.useState(AD());
  return wt(() => {
    e || r((i) => i ?? String(OD++));
  }, [e]), e || (t ? `radix-${t}` : "");
}
zD(It, "useId");
var $D = Object.defineProperty, LD = (e, t) => $D(e, "name", { value: t, configurable: !0 }), ox = Mi[" useEffectEvent ".trim().toString()], ix = Mi[" useInsertionEffect ".trim().toString()];
function Qk(e) {
  if (typeof ox == "function")
    return ox(e);
  const t = w.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof ix == "function" ? ix(() => {
    t.current = e;
  }) : wt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
LD(Qk, "useEffectEvent");
var FD = Object.defineProperty, dl = (e, t) => FD(e, "name", { value: t, configurable: !0 }), HD = Mi[" useInsertionEffect ".trim().toString()] || wt;
function Gr({
  prop: e,
  defaultProp: t,
  onChange: r = /* @__PURE__ */ dl(() => {
  }, "onChange"),
  caller: i
}) {
  const [s, a, l] = Zk({
    defaultProp: t,
    onChange: r
  }), u = e !== void 0, p = u ? e : s, f = w.useCallback(
    (m) => {
      var g;
      if (u) {
        const y = Jk(m) ? m(e) : m;
        y !== e && ((g = l.current) == null || g.call(l, y));
      } else
        a(m);
    },
    [u, e, a, l]
  );
  return [p, f];
}
dl(Gr, "useControllableState");
function Zk({
  defaultProp: e,
  onChange: t
}) {
  const [r, i] = w.useState(e), s = w.useRef(r), a = w.useRef(t);
  return HD(() => {
    a.current = t;
  }, [t]), w.useEffect(() => {
    var l;
    s.current !== r && ((l = a.current) == null || l.call(a, r), s.current = r);
  }, [r, s]), [r, i, a];
}
dl(Zk, "useUncontrolledState");
function Jk(e) {
  return typeof e == "function";
}
dl(Jk, "isFunction");
var sx = Symbol("RADIX:SYNC_STATE");
function VD(e, t, r, i) {
  const { prop: s, defaultProp: a, onChange: l, caller: u } = t, p = s !== void 0, f = Qk(l), m = [{ ...r, state: a }];
  i && m.push(i);
  const [g, y] = w.useReducer(
    (k, C) => {
      if (C.type === sx)
        return { ...k, state: C.state };
      const N = e(k, C);
      return p && !Object.is(N.state, k.state) && f(N.state), N;
    },
    ...m
  ), v = g.state, b = w.useRef(v);
  w.useEffect(() => {
    b.current !== v && (b.current = v, p || f(v));
  }, [v, b, p]);
  const _ = w.useMemo(() => s !== void 0 ? { ...g, state: s } : g, [g, s]);
  return w.useEffect(() => {
    p && !Object.is(s, g.state) && y({ type: sx, state: s });
  }, [s, g.state, p]), [_, y];
}
dl(VD, "useControllableStateReducer");
var BD = Object.defineProperty, Pn = (e, t) => BD(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function or(e) {
  const t = w.forwardRef((r, i) => {
    let { children: s, ...a } = r, l = null, u = !1;
    const p = [];
    s = s_(s), w.Children.forEach(s, (y) => {
      var v;
      if (o_(y)) {
        u = !0;
        const b = y;
        let _ = "child" in b.props ? b.props.child : b.props.children;
        for (; ym(_) && typeof Su == "function"; )
          _ = Su(_._payload);
        l = WD(b, _), p.push((v = l == null ? void 0 : l.props) == null ? void 0 : v.children);
      } else
        p.push(y);
    }), l ? l = w.cloneElement(l, void 0, p) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !u && w.Children.count(s) === 1 && w.isValidElement(s) && (l = s)
    );
    const f = l ? r_(l) : void 0, m = Ye(i, f);
    if (!l) {
      if (s || s === 0)
        throw new Error(
          u ? XD(e) : GD(e)
        );
      return s;
    }
    const g = n_(a, l.props ?? {});
    return l.type !== w.Fragment && (g.ref = i ? m : f), w.cloneElement(l, g);
  });
  return t.displayName = `${e}.Slot`, t;
}
Pn(or, "createSlot");
var UD = /* @__PURE__ */ or("Slot"), e_ = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function t_(e) {
  const t = /* @__PURE__ */ Pn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return t.displayName = `${e}.Slottable`, t.__radixId = e_, t;
}
Pn(t_, "createSlottable");
var WD = /* @__PURE__ */ Pn((e, t) => "child" in e.props ? w.isValidElement(t) ? w.cloneElement(t, void 0, e.props.children(t.props.children)) : null : w.isValidElement(t) ? t : null, "getSlottableElementFromSlottable");
function n_(e, t) {
  const r = { ...t };
  for (const i in t) {
    const s = e[i], a = t[i];
    /^on[A-Z]/.test(i) ? s && a ? r[i] = (...u) => {
      const p = a(...u);
      return s(...u), p;
    } : s && (r[i] = s) : i === "style" ? r[i] = { ...s, ...a } : i === "className" ? r[i] = [s, a].filter(Boolean).join(" ") : i === "aria-describedby" && (r[i] = a_(a, s));
  }
  return { ...e, ...r };
}
Pn(n_, "mergeProps");
function r_(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Pn(r_, "getElementRef");
function o_(e) {
  return w.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === e_;
}
Pn(o_, "isSlottable");
var YD = Symbol.for("react.lazy");
function ym(e) {
  return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === YD && "_payload" in e && i_(e._payload);
}
Pn(ym, "isLazyComponent");
function i_(e) {
  return typeof e == "object" && e !== null && "then" in e;
}
Pn(i_, "isPromiseLike");
function s_(e) {
  let t = e;
  for (; ym(t) && typeof Su == "function"; )
    t = Su(t._payload);
  return t;
}
Pn(s_, "useUnwrappedLazy");
function a_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Pn(a_, "concatAriaDescribedby");
var GD = /* @__PURE__ */ Pn((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), XD = /* @__PURE__ */ Pn((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Su = Mi[" use ".trim().toString()], qD = Object.defineProperty, KD = (e, t) => qD(e, "name", { value: t, configurable: !0 }), QD = [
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
], Ge = QD.reduce((e, t) => {
  const r = /* @__PURE__ */ or(`Primitive.${t}`), i = w.forwardRef((s, a) => {
    const { asChild: l, ...u } = s, p = l ? r : t;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(p, { ...u, ref: a });
  });
  return i.displayName = `Primitive.${t}`, { ...e, [t]: i };
}, {});
function vm(e, t) {
  e && Fs.flushSync(() => e.dispatchEvent(t));
}
KD(vm, "dispatchDiscreteCustomEvent");
var ZD = Object.defineProperty, JD = (e, t) => ZD(e, "name", { value: t, configurable: !0 }), ax = Mi[" useInsertionEffect ".trim().toString()];
function Ln(e) {
  const t = w.useRef(e);
  return typeof ax == "function" ? ax(() => {
    t.current = e;
  }) : wt(() => {
    t.current = e;
  }), w.useMemo(() => ((...r) => {
    var i;
    return (i = t.current) == null ? void 0 : i.call(t, ...r);
  }), []);
}
JD(Ln, "useCallbackRef");
var ez = Object.defineProperty, Ot = (e, t) => ez(e, "name", { value: t, configurable: !0 }), uh = "dismissableLayer.update", tz = "dismissableLayer.pointerDownOutside", nz = "dismissableLayer.focusOutside", lx, l_ = w.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), fl = /* @__PURE__ */ w.forwardRef(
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
    } = t, g = w.useContext(l_), [y, v] = w.useState(null), b = (y == null ? void 0 : y.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = w.useState({}), k = Ye(r, v), C = Array.from(g.layers), [N] = [
      ...g.layersWithOutsidePointerEventsDisabled
    ].slice(-1), E = N ? C.indexOf(N) : -1, M = y ? C.indexOf(y) : -1, D = g.layersWithOutsidePointerEventsDisabled.size > 0, P = M >= E, z = w.useRef(!1), $ = u_(
      (te) => {
        l == null || l(te), p == null || p(te), te.defaultPrevented || f == null || f();
      },
      {
        ownerDocument: b,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: z,
        dismissableSurfaces: g.dismissableSurfaces,
        shouldHandlePointerDownOutside: w.useCallback(
          (te) => {
            if (!(te instanceof Node))
              return !1;
            const W = [...g.branches].some(
              (R) => R.contains(te)
            );
            return P && !W;
          },
          [g.branches, P]
        )
      }
    ), F = d_((te) => {
      if (s && z.current)
        return;
      const W = te.target;
      [...g.branches].some((V) => V.contains(W)) || (u == null || u(te), p == null || p(te), te.defaultPrevented || f == null || f());
    }, b), J = y ? M === C.length - 1 : !1, Y = Ln((te) => {
      te.key === "Escape" && (a == null || a(te), !te.defaultPrevented && f && (te.preventDefault(), f()));
    });
    return w.useEffect(() => {
      if (J)
        return b.addEventListener("keydown", Y, { capture: !0 }), () => b.removeEventListener("keydown", Y, { capture: !0 });
    }, [b, J, Y]), w.useEffect(() => {
      if (y)
        return i && (g.layersWithOutsidePointerEventsDisabled.size === 0 && (lx = b.body.style.pointerEvents, b.body.style.pointerEvents = "none"), g.layersWithOutsidePointerEventsDisabled.add(y)), g.layers.add(y), dh(), () => {
          i && (g.layersWithOutsidePointerEventsDisabled.delete(y), g.layersWithOutsidePointerEventsDisabled.size === 0 && (b.body.style.pointerEvents = lx));
        };
    }, [y, b, i, g]), w.useEffect(() => () => {
      y && (g.layers.delete(y), g.layersWithOutsidePointerEventsDisabled.delete(y), dh());
    }, [y, g]), w.useEffect(() => {
      const te = /* @__PURE__ */ Ot(() => _({}), "handleUpdate");
      return document.addEventListener(uh, te), () => document.removeEventListener(uh, te);
    }, []), /* @__PURE__ */ h.jsx(
      Ge.div,
      {
        ...m,
        ref: k,
        style: {
          pointerEvents: D ? P ? "auto" : "none" : void 0,
          ...t.style
        },
        onFocusCapture: De(t.onFocusCapture, F.onFocusCapture),
        onBlurCapture: De(t.onBlurCapture, F.onBlurCapture),
        onPointerDownCapture: De(
          t.onPointerDownCapture,
          $.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
);
function c_() {
  const e = w.useContext(l_), [t, r] = w.useState(null);
  return w.useEffect(() => {
    if (t)
      return e.dismissableSurfaces.add(t), () => {
        e.dismissableSurfaces.delete(t);
      };
  }, [t, e.dismissableSurfaces]), r;
}
Ot(c_, "useDismissableLayerSurface");
var rz = /* @__PURE__ */ Ot(() => !0, "IS_TRUE");
function u_(e, t) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: a,
    shouldHandlePointerDownOutside: l = rz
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
    function b(E) {
      if (!f.current)
        return;
      const M = E.target;
      M instanceof Node && [...a].some((P) => P.contains(M)) || m.current.set(E.type, !0), E.type === "click" && window.setTimeout(() => {
        f.current && g.current();
      }, 0);
    }
    Ot(b, "handleInteractionCapture");
    function _(E) {
      f.current && m.current.set(E.type, !1);
    }
    Ot(_, "handleInteractionBubble");
    const k = /* @__PURE__ */ Ot((E) => {
      if (E.target && !p.current) {
        let M = function() {
          r.removeEventListener("click", g.current);
          const P = v();
          y(), P || xm(
            tz,
            u,
            D,
            { discrete: !0 }
          );
        };
        if (Ot(M, "handleAndDispatchPointerDownOutsideEvent"), !l(E.target)) {
          r.removeEventListener("click", g.current), y(), p.current = !1;
          return;
        }
        const D = { originalEvent: E };
        f.current = !0, s.current = i && E.button === 0, m.current.clear(), !i || E.button !== 0 ? M() : (r.removeEventListener("click", g.current), g.current = M, r.addEventListener("click", g.current, { once: !0 }));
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
    l
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ Ot(() => p.current = !0, "onPointerDownCapture")
  };
}
Ot(u_, "usePointerDownOutside");
function d_(e, t = globalThis == null ? void 0 : globalThis.document) {
  const r = Ln(e), i = w.useRef(!1);
  return w.useEffect(() => {
    const s = /* @__PURE__ */ Ot((a) => {
      a.target && !i.current && xm(nz, r, { originalEvent: a }, {
        discrete: !1
      });
    }, "handleFocus");
    return t.addEventListener("focusin", s), () => t.removeEventListener("focusin", s);
  }, [t, r]), {
    onFocusCapture: /* @__PURE__ */ Ot(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Ot(() => i.current = !1, "onBlurCapture")
  };
}
Ot(d_, "useFocusOutside");
function dh() {
  const e = new CustomEvent(uh);
  document.dispatchEvent(e);
}
Ot(dh, "dispatchUpdate");
function xm(e, t, r, { discrete: i }) {
  const s = r.originalEvent.target, a = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: r });
  t && s.addEventListener(e, t, { once: !0 }), i ? vm(s, a) : s.dispatchEvent(a);
}
Ot(xm, "handleAndDispatchCustomEvent");
var oz = Object.defineProperty, _t = (e, t) => oz(e, "name", { value: t, configurable: !0 }), Cp = "focusScope.autoFocusOnMount", Ep = "focusScope.autoFocusOnUnmount", cx = { bubbles: !1, cancelable: !0 }, Gu = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ _t(function(t, r) {
    const {
      loop: i = !1,
      trapped: s = !1,
      branches: a,
      onMountAutoFocus: l,
      onUnmountAutoFocus: u,
      ...p
    } = t, [f, m] = w.useState(null), g = Ln(l), y = Ln(u), v = w.useRef(null), b = Ye(r, m), _ = w.useRef(a);
    w.useEffect(() => {
      _.current = a;
    });
    const k = w.useCallback(
      (E) => {
        var M;
        return E ? f != null && f.contains(E) ? !0 : !!((M = _.current) != null && M.some((D) => D.contains(E))) : !1;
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
          const $ = z.target;
          k($) ? v.current = $ : $r(v.current, { select: !0 });
        }, M = function(z) {
          if (C.paused || !f) return;
          const $ = z.relatedTarget;
          $ !== null && (k($) || $r(v.current, { select: !0 }));
        }, D = function(z) {
          if (document.activeElement === document.body)
            for (const F of z)
              F.removedNodes.length > 0 && $r(f);
        };
        _t(E, "handleFocusIn"), _t(M, "handleFocusOut"), _t(D, "handleMutations"), document.addEventListener("focusin", E), document.addEventListener("focusout", M);
        const P = new MutationObserver(D);
        return f && P.observe(f, { childList: !0, subtree: !0 }), () => {
          document.removeEventListener("focusin", E), document.removeEventListener("focusout", M), P.disconnect();
        };
      }
    }, [s, f, C.paused, k]), w.useEffect(() => {
      if (f) {
        ux.add(C);
        const E = document.activeElement;
        if (!f.contains(E)) {
          const D = new CustomEvent(Cp, cx);
          f.addEventListener(Cp, g), f.dispatchEvent(D), D.defaultPrevented || (p_(v_(wm(f)), { select: !0 }), document.activeElement === E && $r(f));
        }
        return () => {
          f.removeEventListener(Cp, g);
          const D = f.ownerDocument, P = CustomEvent;
          setTimeout(() => {
            const z = new P(Ep, cx);
            f.addEventListener(Ep, y), f.dispatchEvent(z), z.defaultPrevented || $r(E ?? D.body, { select: !0 }), f.removeEventListener(Ep, y), ux.remove(C);
          }, 0);
        };
      }
    }, [f, g, y, C]);
    const N = w.useCallback(
      (E) => {
        if (!i && !s || C.paused) return;
        const M = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, D = document.activeElement;
        if (M && D) {
          const P = E.currentTarget, [z, $] = h_(P);
          z && $ ? !E.shiftKey && D === $ ? (E.preventDefault(), i && $r(z, { select: !0 })) : E.shiftKey && D === z && (E.preventDefault(), i && $r($, { select: !0 })) : D === P && E.preventDefault();
        }
      },
      [i, s, C.paused]
    );
    return /* @__PURE__ */ h.jsx(Ge.div, { tabIndex: -1, ...p, ref: b, onKeyDown: N });
  }, "FocusScope")
), f_ = w.createContext(null);
function Xu({ registry: e, children: t }) {
  return e ? /* @__PURE__ */ h.jsx(f_.Provider, { value: e, children: t }) : t;
}
_t(Xu, "FocusScopeBranchProvider");
function qu() {
  const [e, t] = w.useState([]), r = w.useMemo(
    () => ({
      add: /* @__PURE__ */ _t((i) => t((s) => s.includes(i) ? s : [...s, i]), "add"),
      remove: /* @__PURE__ */ _t((i) => t((s) => s.filter((a) => a !== i)), "remove")
    }),
    []
  );
  return { nodes: e, registry: r };
}
_t(qu, "useFocusScopeBranchRegistry");
function Ku(e) {
  const t = w.useContext(f_);
  w.useEffect(() => {
    if (!(!e || !t))
      return t.add(e), () => t.remove(e);
  }, [e, t]);
}
_t(Ku, "useFocusScopeBranch");
function p_(e, { select: t = !1 } = {}) {
  const r = document.activeElement;
  for (const i of e)
    if ($r(i, { select: t }), document.activeElement !== r) return;
}
_t(p_, "focusFirst");
function h_(e) {
  const t = wm(e), r = fh(t, e), i = fh(t.reverse(), e);
  return [r, i];
}
_t(h_, "getTabbableEdges");
function wm(e) {
  const t = [], i = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ _t((s) => {
      const a = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || a ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; i.nextNode(); )
    t.push(i.currentNode);
  return t;
}
_t(wm, "getTabbableCandidates");
function fh(e, t) {
  const r = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of e)
    if (!(r ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : m_(i, { upTo: t })))
      return i;
}
_t(fh, "findVisible");
function m_(e, { upTo: t }) {
  if (getComputedStyle(e).visibility === "hidden") return !0;
  for (; e; ) {
    if (t !== void 0 && e === t) return !1;
    if (getComputedStyle(e).display === "none") return !0;
    e = e.parentElement;
  }
  return !1;
}
_t(m_, "isHidden");
function g_(e) {
  return e.tagName === "INPUT" && typeof e.select == "function";
}
_t(g_, "isSelectableInput");
function $r(e, { select: t = !1 } = {}) {
  if (e && e.focus) {
    const i = (e.ownerDocument ?? document).activeElement;
    e.focus({ preventScroll: !0 }), e !== i && g_(e) && t && e.select();
  }
}
_t($r, "focus");
var ux = y_();
function y_() {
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
_t(y_, "createFocusScopesStack");
function ph(e, t) {
  const r = [...e], i = r.indexOf(t);
  return i !== -1 && r.splice(i, 1), r;
}
_t(ph, "arrayRemove");
function v_(e) {
  return e.filter((t) => t.tagName !== "A");
}
_t(v_, "removeLinks");
var iz = Object.defineProperty, sz = (e, t) => iz(e, "name", { value: t, configurable: !0 }), pl = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ sz(function(t, r) {
    var p;
    const { container: i, ...s } = t, [a, l] = w.useState(!1);
    wt(() => l(!0), []);
    const u = i || a && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
    return u ? Fs.createPortal(/* @__PURE__ */ h.jsx(Ge.div, { ...s, ref: r }), u) : null;
  }, "Portal")
), az = Object.defineProperty, Xr = (e, t) => az(e, "name", { value: t, configurable: !0 });
function x_(e, t) {
  return w.useReducer((r, i) => t[r][i] ?? r, e);
}
Xr(x_, "useStateMachine");
var Sr = /* @__PURE__ */ Xr((e) => {
  const { present: t, children: r } = e, i = w_(t), s = typeof r == "function" ? r({ present: i.isPresent }) : w.Children.only(r), a = b_(i.ref, k_(s));
  return typeof r == "function" || i.isPresent ? w.cloneElement(s, { ref: a }) : null;
}, "Presence");
function w_(e) {
  const [t, r] = w.useState(), i = w.useRef(null), s = w.useRef(e), a = w.useRef("none"), l = w.useRef(void 0), u = e ? "mounted" : "unmounted", [p, f] = x_(u, {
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
  }, [p]), wt(() => {
    const m = i.current, g = s.current;
    if (g !== e) {
      const v = a.current, b = ms(m);
      e ? (l.current = b, f("MOUNT")) : b === "none" || (m == null ? void 0 : m.display) === "none" ? f("UNMOUNT") : f(g && v !== b ? "ANIMATION_OUT" : "UNMOUNT"), s.current = e;
    }
  }, [e, f]), wt(() => {
    if (t) {
      let m;
      const g = t.ownerDocument.defaultView ?? window, y = /* @__PURE__ */ Xr((b) => {
        const k = ms(i.current).includes(CSS.escape(b.animationName));
        if (b.target === t && k && (f("ANIMATION_END"), !s.current)) {
          const C = t.style.animationFillMode;
          t.style.animationFillMode = "forwards", m = g.setTimeout(() => {
            t.style.animationFillMode === "forwards" && (t.style.animationFillMode = C);
          });
        }
      }, "handleAnimationEnd"), v = /* @__PURE__ */ Xr((b) => {
        b.target === t && (a.current = ms(i.current));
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
Xr(w_, "usePresence");
function hh(e, t) {
  if (typeof e == "function")
    return e(t);
  e != null && (e.current = t);
}
Xr(hh, "setRef");
function b_(...e) {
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
Xr(b_, "useStableComposedRefs");
function ms(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
Xr(ms, "getAnimationName");
function k_(e) {
  var i, s;
  let t = (i = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : i.get, r = t && "isReactWarning" in t && t.isReactWarning;
  return r ? e.ref : (t = (s = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : s.get, r = t && "isReactWarning" in t && t.isReactWarning, r ? e.props.ref : e.props.ref || e.ref);
}
Xr(k_, "getElementRef");
var lz = Object.defineProperty, bm = (e, t) => lz(e, "name", { value: t, configurable: !0 }), $c = 0, hr = null;
function cz(e) {
  return Vs(), e.children;
}
bm(cz, "FocusGuards");
function Vs() {
  w.useEffect(() => {
    hr || (hr = { start: mh(), end: mh() });
    const { start: e, end: t } = hr;
    return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), $c++, () => {
      $c === 1 && (hr == null || hr.start.remove(), hr == null || hr.end.remove(), hr = null), $c = Math.max(0, $c - 1);
    };
  }, []);
}
bm(Vs, "useFocusGuards");
function mh() {
  const e = document.createElement("span");
  return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
bm(mh, "createFocusGuard");
var gr = function() {
  return gr = Object.assign || function(t) {
    for (var r, i = 1, s = arguments.length; i < s; i++) {
      r = arguments[i];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a]);
    }
    return t;
  }, gr.apply(this, arguments);
};
function __(e, t) {
  var r = {};
  for (var i in e) Object.prototype.hasOwnProperty.call(e, i) && t.indexOf(i) < 0 && (r[i] = e[i]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, i = Object.getOwnPropertySymbols(e); s < i.length; s++)
      t.indexOf(i[s]) < 0 && Object.prototype.propertyIsEnumerable.call(e, i[s]) && (r[i[s]] = e[i[s]]);
  return r;
}
function uz(e, t, r) {
  if (r || arguments.length === 2) for (var i = 0, s = t.length, a; i < s; i++)
    (a || !(i in t)) && (a || (a = Array.prototype.slice.call(t, 0, i)), a[i] = t[i]);
  return e.concat(a || Array.prototype.slice.call(t));
}
var ru = "right-scroll-bar-position", ou = "width-before-scroll-bar", dz = "with-scroll-bars-hidden", fz = "--removed-body-scroll-bar-size";
function Mp(e, t) {
  return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
function pz(e, t) {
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
var hz = typeof window < "u" ? w.useLayoutEffect : w.useEffect, dx = /* @__PURE__ */ new WeakMap();
function mz(e, t) {
  var r = pz(null, function(i) {
    return e.forEach(function(s) {
      return Mp(s, i);
    });
  });
  return hz(function() {
    var i = dx.get(r);
    if (i) {
      var s = new Set(i), a = new Set(e), l = r.current;
      s.forEach(function(u) {
        a.has(u) || Mp(u, null);
      }), a.forEach(function(u) {
        s.has(u) || Mp(u, l);
      });
    }
    dx.set(r, e);
  }, [e]), r;
}
function gz(e) {
  return e;
}
function yz(e, t) {
  t === void 0 && (t = gz);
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
function vz(e) {
  e === void 0 && (e = {});
  var t = yz(null);
  return t.options = gr({ async: !0, ssr: !1 }, e), t;
}
var S_ = function(e) {
  var t = e.sideCar, r = __(e, ["sideCar"]);
  if (!t)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = t.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return w.createElement(i, gr({}, r));
};
S_.isSideCarExport = !0;
function xz(e, t) {
  return e.useMedium(t), S_;
}
var C_ = vz(), Np = function() {
}, Qu = w.forwardRef(function(e, t) {
  var r = w.useRef(null), i = w.useState({
    onScrollCapture: Np,
    onWheelCapture: Np,
    onTouchMoveCapture: Np
  }), s = i[0], a = i[1], l = e.forwardProps, u = e.children, p = e.className, f = e.removeScrollBar, m = e.enabled, g = e.shards, y = e.sideCar, v = e.noRelative, b = e.noIsolation, _ = e.inert, k = e.allowPinchZoom, C = e.as, N = C === void 0 ? "div" : C, E = e.gapMode, M = __(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), D = y, P = mz([r, t]), z = gr(gr({}, M), s);
  return w.createElement(
    w.Fragment,
    null,
    m && w.createElement(D, { sideCar: C_, removeScrollBar: f, shards: g, noRelative: v, noIsolation: b, inert: _, setCallbacks: a, allowPinchZoom: !!k, lockRef: r, gapMode: E }),
    l ? w.cloneElement(w.Children.only(u), gr(gr({}, z), { ref: P })) : w.createElement(N, gr({}, z, { className: p, ref: P }), u)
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
var wz = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function bz() {
  if (!document)
    return null;
  var e = document.createElement("style");
  e.type = "text/css";
  var t = wz();
  return t && e.setAttribute("nonce", t), e;
}
function kz(e, t) {
  e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function _z(e) {
  var t = document.head || document.getElementsByTagName("head")[0];
  t.appendChild(e);
}
var Sz = function() {
  var e = 0, t = null;
  return {
    add: function(r) {
      e == 0 && (t = bz()) && (kz(t, r), _z(t)), e++;
    },
    remove: function() {
      e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
    }
  };
}, Cz = function() {
  var e = Sz();
  return function(t, r) {
    w.useEffect(function() {
      return e.add(t), function() {
        e.remove();
      };
    }, [t && r]);
  };
}, E_ = function() {
  var e = Cz(), t = function(r) {
    var i = r.styles, s = r.dynamic;
    return e(i, s), null;
  };
  return t;
}, Ez = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Pp = function(e) {
  return parseInt(e || "", 10) || 0;
}, Mz = function(e) {
  var t = window.getComputedStyle(document.body), r = t[e === "padding" ? "paddingLeft" : "marginLeft"], i = t[e === "padding" ? "paddingTop" : "marginTop"], s = t[e === "padding" ? "paddingRight" : "marginRight"];
  return [Pp(r), Pp(i), Pp(s)];
}, Nz = function(e) {
  if (e === void 0 && (e = "margin"), typeof window > "u")
    return Ez;
  var t = Mz(e), r = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: t[0],
    top: t[1],
    right: t[2],
    gap: Math.max(0, i - r + t[2] - t[0])
  };
}, Pz = E_(), Es = "data-scroll-locked", jz = function(e, t, r, i) {
  var s = e.left, a = e.top, l = e.right, u = e.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(dz, ` {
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
    `).concat(fz, ": ").concat(u, `px;
  }
`);
}, fx = function() {
  var e = parseInt(document.body.getAttribute(Es) || "0", 10);
  return isFinite(e) ? e : 0;
}, Rz = function() {
  w.useEffect(function() {
    return document.body.setAttribute(Es, (fx() + 1).toString()), function() {
      var e = fx() - 1;
      e <= 0 ? document.body.removeAttribute(Es) : document.body.setAttribute(Es, e.toString());
    };
  }, []);
}, Iz = function(e) {
  var t = e.noRelative, r = e.noImportant, i = e.gapMode, s = i === void 0 ? "margin" : i;
  Rz();
  var a = w.useMemo(function() {
    return Nz(s);
  }, [s]);
  return w.createElement(Pz, { styles: jz(a, !t, s, r ? "" : "!important") });
}, gh = !1;
if (typeof window < "u")
  try {
    var Lc = Object.defineProperty({}, "passive", {
      get: function() {
        return gh = !0, !0;
      }
    });
    window.addEventListener("test", Lc, Lc), window.removeEventListener("test", Lc, Lc);
  } catch {
    gh = !1;
  }
var fs = gh ? { passive: !1 } : !1, Tz = function(e) {
  return e.tagName === "TEXTAREA";
}, M_ = function(e, t) {
  if (!(e instanceof Element))
    return !1;
  var r = window.getComputedStyle(e);
  return (
    // not-not-scrollable
    r[t] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !Tz(e) && r[t] === "visible")
  );
}, Dz = function(e) {
  return M_(e, "overflowY");
}, zz = function(e) {
  return M_(e, "overflowX");
}, px = function(e, t) {
  var r = t.ownerDocument, i = t;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var s = N_(e, i);
    if (s) {
      var a = P_(e, i), l = a[1], u = a[2];
      if (l > u)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== r.body);
  return !1;
}, Az = function(e) {
  var t = e.scrollTop, r = e.scrollHeight, i = e.clientHeight;
  return [
    t,
    r,
    i
  ];
}, Oz = function(e) {
  var t = e.scrollLeft, r = e.scrollWidth, i = e.clientWidth;
  return [
    t,
    r,
    i
  ];
}, N_ = function(e, t) {
  return e === "v" ? Dz(t) : zz(t);
}, P_ = function(e, t) {
  return e === "v" ? Az(t) : Oz(t);
}, $z = function(e, t) {
  return e === "h" && t === "rtl" ? -1 : 1;
}, Lz = function(e, t, r, i, s) {
  var a = $z(e, window.getComputedStyle(t).direction), l = a * i, u = r.target, p = t.contains(u), f = !1, m = l > 0, g = 0, y = 0;
  do {
    if (!u)
      break;
    var v = P_(e, u), b = v[0], _ = v[1], k = v[2], C = _ - k - a * b;
    (b || C) && N_(e, u) && (g += C, y += b);
    var N = u.parentNode;
    u = N && N.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? N.host : N;
  } while (
    // portaled content
    !p && u !== document.body || // self content
    p && (t.contains(u) || t === u)
  );
  return (m && Math.abs(g) < 1 || !m && Math.abs(y) < 1) && (f = !0), f;
}, Fc = function(e) {
  return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, hx = function(e) {
  return [e.deltaX, e.deltaY];
}, mx = function(e) {
  return e && "current" in e ? e.current : e;
}, Fz = function(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}, Hz = function(e) {
  return `
  .block-interactivity-`.concat(e, ` {pointer-events: none;}
  .allow-interactivity-`).concat(e, ` {pointer-events: all;}
`);
}, Vz = 0, ps = [];
function Bz(e) {
  var t = w.useRef([]), r = w.useRef([0, 0]), i = w.useRef(), s = w.useState(Vz++)[0], a = w.useState(E_)[0], l = w.useRef(e);
  w.useEffect(function() {
    l.current = e;
  }, [e]), w.useEffect(function() {
    if (e.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var _ = uz([e.lockRef.current], (e.shards || []).map(mx), !0).filter(Boolean);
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
      return !l.current.allowPinchZoom;
    var C = Fc(_), N = r.current, E = "deltaX" in _ ? _.deltaX : N[0] - C[0], M = "deltaY" in _ ? _.deltaY : N[1] - C[1], D, P = _.target, z = Math.abs(E) > Math.abs(M) ? "h" : "v";
    if ("touches" in _ && z === "h" && P.type === "range")
      return !1;
    var $ = window.getSelection(), F = $ && $.anchorNode, J = F ? F === P || F.contains(P) : !1;
    if (J)
      return !1;
    var Y = px(z, P);
    if (!Y)
      return !0;
    if (Y ? D = z : (D = z === "v" ? "h" : "v", Y = px(z, P)), !Y)
      return !1;
    if (!i.current && "changedTouches" in _ && (E || M) && (i.current = D), !D)
      return !0;
    var te = i.current || D;
    return Lz(te, k, _, te === "h" ? E : M);
  }, []), p = w.useCallback(function(_) {
    var k = _;
    if (!(!ps.length || ps[ps.length - 1] !== a)) {
      var C = "deltaY" in k ? hx(k) : Fc(k), N = t.current.filter(function(D) {
        return D.name === k.type && (D.target === k.target || k.target === D.shadowParent) && Fz(D.delta, C);
      })[0];
      if (N && N.should) {
        k.cancelable && k.preventDefault();
        return;
      }
      if (!N) {
        var E = (l.current.shards || []).map(mx).filter(Boolean).filter(function(D) {
          return D.contains(k.target);
        }), M = E.length > 0 ? u(k, E[0]) : !l.current.noIsolation;
        M && k.cancelable && k.preventDefault();
      }
    }
  }, []), f = w.useCallback(function(_, k, C, N) {
    var E = { name: _, delta: k, target: C, should: N, shadowParent: Uz(C) };
    t.current.push(E), setTimeout(function() {
      t.current = t.current.filter(function(M) {
        return M !== E;
      });
    }, 1);
  }, []), m = w.useCallback(function(_) {
    r.current = Fc(_), i.current = void 0;
  }, []), g = w.useCallback(function(_) {
    f(_.type, hx(_), _.target, u(_, e.lockRef.current));
  }, []), y = w.useCallback(function(_) {
    f(_.type, Fc(_), _.target, u(_, e.lockRef.current));
  }, []);
  w.useEffect(function() {
    return ps.push(a), e.setCallbacks({
      onScrollCapture: g,
      onWheelCapture: g,
      onTouchMoveCapture: y
    }), document.addEventListener("wheel", p, fs), document.addEventListener("touchmove", p, fs), document.addEventListener("touchstart", m, fs), function() {
      ps = ps.filter(function(_) {
        return _ !== a;
      }), document.removeEventListener("wheel", p, fs), document.removeEventListener("touchmove", p, fs), document.removeEventListener("touchstart", m, fs);
    };
  }, []);
  var v = e.removeScrollBar, b = e.inert;
  return w.createElement(
    w.Fragment,
    null,
    b ? w.createElement(a, { styles: Hz(s) }) : null,
    v ? w.createElement(Iz, { noRelative: e.noRelative, gapMode: e.gapMode }) : null
  );
}
function Uz(e) {
  for (var t = null; e !== null; )
    e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
  return t;
}
const Wz = xz(C_, Bz);
var hl = w.forwardRef(function(e, t) {
  return w.createElement(Qu, gr({}, e, { ref: t, sideCar: Wz }));
});
hl.classNames = Qu.classNames;
var Yz = function(e) {
  if (typeof document > "u")
    return null;
  var t = Array.isArray(e) ? e[0] : e;
  return t.ownerDocument.body;
}, hs = /* @__PURE__ */ new WeakMap(), Hc = /* @__PURE__ */ new WeakMap(), Vc = {}, jp = 0, j_ = function(e) {
  return e && (e.host || j_(e.parentNode));
}, Gz = function(e, t) {
  return t.map(function(r) {
    if (e.contains(r))
      return r;
    var i = j_(r);
    return i && e.contains(i) ? i : (console.error("aria-hidden", r, "in not contained inside", e, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, Xz = function(e, t, r, i) {
  var s = Gz(t, Array.isArray(e) ? e : [e]);
  Vc[r] || (Vc[r] = /* @__PURE__ */ new WeakMap());
  var a = Vc[r], l = [], u = /* @__PURE__ */ new Set(), p = new Set(s), f = function(g) {
    !g || u.has(g) || (u.add(g), f(g.parentNode));
  };
  s.forEach(f);
  var m = function(g) {
    !g || p.has(g) || Array.prototype.forEach.call(g.children, function(y) {
      if (u.has(y))
        m(y);
      else
        try {
          var v = y.getAttribute(i), b = v !== null && v !== "false", _ = (hs.get(y) || 0) + 1, k = (a.get(y) || 0) + 1;
          hs.set(y, _), a.set(y, k), l.push(y), _ === 1 && b && Hc.set(y, !0), k === 1 && y.setAttribute(r, "true"), b || y.setAttribute(i, "true");
        } catch (C) {
          console.error("aria-hidden: cannot operate on ", y, C);
        }
    });
  };
  return m(t), u.clear(), jp++, function() {
    l.forEach(function(g) {
      var y = hs.get(g) - 1, v = a.get(g) - 1;
      hs.set(g, y), a.set(g, v), y || (Hc.has(g) || g.removeAttribute(i), Hc.delete(g)), v || g.removeAttribute(r);
    }), jp--, jp || (hs = /* @__PURE__ */ new WeakMap(), hs = /* @__PURE__ */ new WeakMap(), Hc = /* @__PURE__ */ new WeakMap(), Vc = {});
  };
}, Zu = function(e, t, r) {
  r === void 0 && (r = "data-aria-hidden");
  var i = Array.from(Array.isArray(e) ? e : [e]), s = Yz(e);
  return s ? (i.push.apply(i, Array.from(s.querySelectorAll("[aria-live], script"))), Xz(i, s, r, "aria-hidden")) : function() {
    return null;
  };
}, qz = Object.defineProperty, jn = (e, t) => qz(e, "name", { value: t, configurable: !0 }), km = "Dialog", [R_, jL] = /* @__PURE__ */ Fn(km), [Kz, Cr] = R_(km), I_ = /* @__PURE__ */ jn((e) => {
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
    caller: km
  }), [v, b] = w.useState(0), [_, k] = w.useState(0);
  return /* @__PURE__ */ h.jsx(
    Kz,
    {
      scope: t,
      triggerRef: u,
      contentRef: p,
      contentId: It(),
      titleId: It(),
      descriptionId: It(),
      titlePresent: v > 0,
      descriptionPresent: _ > 0,
      setTitleCount: b,
      setDescriptionCount: k,
      open: g,
      onOpenChange: y,
      onOpenToggle: w.useCallback(() => y((C) => !C), [y]),
      modal: l,
      branchNodes: f,
      branchRegistry: m,
      children: r
    }
  );
}, "Dialog"), T_ = "DialogPortal", [Qz, D_] = R_(T_, {
  forceMount: void 0
}), z_ = /* @__PURE__ */ jn((e) => {
  const { __scopeDialog: t, forceMount: r, children: i, container: s } = e, a = Cr(T_, t);
  return /* @__PURE__ */ h.jsx(Qz, { scope: t, forceMount: r, children: w.Children.map(i, (l) => /* @__PURE__ */ h.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ h.jsx(pl, { asChild: !0, container: s, children: l }) })) });
}, "DialogPortal"), yh = "DialogOverlay", A_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jn(function(t, r) {
    const i = D_(yh, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, l = Cr(yh, t.__scopeDialog);
    return l.modal ? /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: /* @__PURE__ */ h.jsx(Jz, { ...a, ref: r }) }) : null;
  }, "DialogOverlay")
), Zz = /* @__PURE__ */ or("DialogOverlay.RemoveScroll"), Jz = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr(yh, i), l = c_(), u = Ye(r, l);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ h.jsx(
        hl,
        {
          as: Zz,
          allowPinchZoom: !0,
          shards: w.useMemo(
            () => [a.contentRef, ...a.branchNodes.map((p) => ({ current: p }))],
            [a.contentRef, a.branchNodes]
          ),
          children: /* @__PURE__ */ h.jsx(
            Ge.div,
            {
              "data-state": _m(a.open),
              ...s,
              ref: u,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Za = "DialogContent", O_ = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jn(function(t, r) {
    const i = D_(Za, t.__scopeDialog), { forceMount: s = i.forceMount, ...a } = t, l = Cr(Za, t.__scopeDialog);
    return /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: l.modal ? /* @__PURE__ */ h.jsx(eA, { ...a, ref: r }) : /* @__PURE__ */ h.jsx(tA, { ...a, ref: r }) });
  }, "DialogContent")
), eA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const i = Cr(Za, t.__scopeDialog), s = w.useRef(null), a = Ye(r, i.contentRef, s);
    return w.useEffect(() => {
      const l = s.current;
      if (l) return Zu(l);
    }, []), /* @__PURE__ */ h.jsx(
      $_,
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
), tA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const i = Cr(Za, t.__scopeDialog), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      $_,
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
), $_ = /* @__PURE__ */ w.forwardRef(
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
    } = t, m = Cr(Za, i);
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
          fl,
          {
            role: "dialog",
            id: m.contentId,
            "aria-labelledby": m.titlePresent ? m.titleId : void 0,
            "aria-describedby": m.descriptionPresent ? L_(u, m.descriptionId) : u,
            "data-state": _m(m.open),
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
), nA = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr("DialogTitle", i), { setTitleCount: l } = a;
    return wt(() => (l((u) => u + 1), () => l((u) => u - 1)), [l]), /* @__PURE__ */ h.jsx(Ge.h2, { id: a.titleId, ...s, ref: r });
  }, "DialogTitle")
), rA = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ jn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr("DialogDescription", i), { setDescriptionCount: l } = a;
    return wt(() => (l((u) => u + 1), () => l((u) => u - 1)), [l]), /* @__PURE__ */ h.jsx(Ge.p, { id: a.descriptionId, ...s, ref: r });
  }, "DialogDescription")
), oA = "DialogClose", iA = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ jn(function(t, r) {
    const { __scopeDialog: i, ...s } = t, a = Cr(oA, i);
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
function L_(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
jn(L_, "concatAriaDescribedby");
function _m(e) {
  return e ? "open" : "closed";
}
jn(_m, "getState");
var sA = Object.defineProperty, jt = (e, t) => sA(e, "name", { value: t, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Ju(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Fn(t), [s, a] = r(
    t,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), l = /* @__PURE__ */ jt((_) => {
    const { scope: k, children: C } = _, N = w.useRef(null), E = w.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ h.jsx(s, { scope: k, itemMap: E, collectionRef: N, children: C });
  }, "CollectionProvider");
  l.displayName = t;
  const u = e + "CollectionSlot", p = /* @__PURE__ */ or(u), f = w.forwardRef(
    (_, k) => {
      const { scope: C, children: N } = _, E = a(u, C), M = Ye(k, E.collectionRef);
      return /* @__PURE__ */ h.jsx(p, { ref: M, children: N });
    }
  );
  f.displayName = u;
  const m = e + "CollectionItemSlot", g = "data-radix-collection-item", y = /* @__PURE__ */ or(m), v = w.forwardRef(
    (_, k) => {
      const { scope: C, children: N, ...E } = _, M = w.useRef(null), D = Ye(k, M), P = a(m, C);
      return w.useEffect(() => (P.itemMap.set(M, { ref: M, ...E }), () => void P.itemMap.delete(M))), /* @__PURE__ */ h.jsx(y, { [g]: "", ref: D, children: N });
    }
  );
  v.displayName = m;
  function b(_) {
    const k = a(e + "CollectionConsumer", _);
    return w.useCallback(() => {
      const N = k.collectionRef.current;
      if (!N) return [];
      const E = Array.from(N.querySelectorAll(`[${g}]`));
      return Array.from(k.itemMap.values()).sort(
        (P, z) => E.indexOf(P.ref.current) - E.indexOf(z.ref.current)
      );
    }, [k.collectionRef, k.itemMap]);
  }
  return jt(b, "useCollection"), [
    { Provider: l, Slot: f, ItemSlot: v },
    b,
    i
  ];
}
jt(Ju, "createCollection");
var gx = /* @__PURE__ */ new WeakMap(), xt, En, Bc = (En = class extends Map {
  constructor(r) {
    super(r);
    Ny(this, xt);
    ep(this, xt, [...super.keys()]), gx.set(this, !0);
  }
  set(r, i) {
    return gx.get(this) && !this.has(r) && Bt(this, xt).push(r), super.set(r, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, i, s) {
    const a = this.has(i), l = a ? this.size : this.size + 1, u = Sm(r), p = u >= 0 ? Math.min(u, l - 1) : Math.max(l + u, 0);
    if (a ? Bt(this, xt).indexOf(i) === p : p === this.size)
      return this.set(i, s), this;
    const f = Bt(this, xt).filter((g) => g !== i);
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
    const i = Bt(this, xt).indexOf(r) - 1;
    if (!(i < 0))
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, i, s) {
    const a = Bt(this, xt).indexOf(r);
    if (a === -1)
      return this;
    const l = Bt(this, xt).indexOf(i), u = l !== -1 && l < a ? a - 1 : a;
    return this.insert(u, i, s);
  }
  after(r) {
    let i = Bt(this, xt).indexOf(r);
    if (i = i === -1 || i === this.size - 1 ? -1 : i + 1, i !== -1)
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, i, s) {
    const a = Bt(this, xt).indexOf(r);
    if (a === -1)
      return this;
    const l = Bt(this, xt).indexOf(i), u = l !== -1 && l <= a ? a : a + 1;
    return this.insert(u, i, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return ep(this, xt, []), super.clear();
  }
  delete(r) {
    const i = super.delete(r);
    return i && Bt(this, xt).splice(Bt(this, xt).indexOf(r), 1), i;
  }
  deleteAt(r) {
    const i = this.keyAt(r);
    return i !== void 0 ? this.delete(i) : !1;
  }
  at(r) {
    const i = iu(Bt(this, xt), r);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(r) {
    const i = iu(Bt(this, xt), r);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(r) {
    return Bt(this, xt).indexOf(r);
  }
  keyAt(r) {
    return iu(Bt(this, xt), r);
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
    for (const a of Bt(this, xt).slice(r, i))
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
}, xt = new WeakMap(), jt(En, "OrderedDict"), En);
function iu(e, t) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(e, t);
  const r = F_(e, t);
  return r === -1 ? void 0 : e[r];
}
jt(iu, "at");
function F_(e, t) {
  const r = e.length, i = Sm(t), s = i >= 0 ? i : r + i;
  return s < 0 || s >= r ? -1 : s;
}
jt(F_, "toSafeIndex");
function Sm(e) {
  return e !== e || e === 0 ? 0 : Math.trunc(e);
}
jt(Sm, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function aA(e) {
  const t = e + "CollectionProvider", [r, i] = /* @__PURE__ */ Fn(t), [s, a] = r(t);
  s.displayName = e + "CollectionStableContextProvider";
  const [l, u] = r(t);
  l.displayName = e + "CollectionStatefulContextProvider";
  const p = /* @__PURE__ */ jt(({ state: P, ...z }) => P ? /* @__PURE__ */ h.jsx(m, { ...z, state: P }) : /* @__PURE__ */ h.jsx(f, { ...z }), "CollectionProvider");
  p.displayName = t;
  const f = /* @__PURE__ */ jt((P) => {
    const z = N();
    return /* @__PURE__ */ h.jsx(m, { ...P, state: z });
  }, "CollectionInit");
  f.displayName = e + "CollectionInit";
  const m = /* @__PURE__ */ jt((P) => {
    const { scope: z, children: $, state: F } = P, J = w.useRef(null), [Y, te] = w.useState(
      null
    ), W = Ye(J, te), [R, V] = F, H = w.useRef(
      new Bc()
    ), U = w.useCallback(() => {
      const T = H.current;
      return B_(T) || T.sort(su), T;
    }, []);
    return w.useEffect(() => {
      if (!Y)
        return;
      const T = U_(() => {
        V((L) => {
          const O = L.toSorted(su);
          return O.some(([A], ne) => L.keyAt(ne) !== A) ? O : L;
        });
      });
      return T.observe(Y, {
        childList: !0,
        subtree: !0
      }), () => {
        T.disconnect();
      };
    }, [Y, V]), /* @__PURE__ */ h.jsx(
      s,
      {
        scope: z,
        collectionElementRef: W,
        collectionElementRefObject: J,
        getCollection: U,
        setCollection: V,
        registryRef: H,
        children: /* @__PURE__ */ h.jsx(
          l,
          {
            scope: z,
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
    (P, z) => {
      const { scope: $, children: F } = P, J = a(g, $), Y = Ye(z, J.collectionElementRef);
      return /* @__PURE__ */ h.jsx(y, { ref: Y, children: F });
    }
  );
  v.displayName = g;
  const b = e + "CollectionItemSlot", _ = "data-radix-collection-item", k = /* @__PURE__ */ or(b), C = w.forwardRef(
    (P, z) => {
      const { scope: $, children: F, ...J } = P, Y = w.useRef(null), te = a(b, $), { setCollection: W, registryRef: R } = te, V = w.useRef(J);
      H_(V.current, J) || (V.current = J);
      const H = V.current, U = w.useCallback(
        (O) => {
          const I = R.current;
          O ? I.set(O, {
            ...V.current,
            element: O
          }) : Y.current && I.delete(Y.current);
        },
        [R]
      ), T = Ye(z, U, Y);
      wt(() => {
        const O = Y.current, I = R.current;
        O && I.has(O) && I.set(O, { ...H, element: O });
      }, [H, R]);
      const L = w.useRef(null);
      return w.useEffect(() => {
        const O = Y.current, I = L.current;
        ((I == null ? void 0 : I.element) ?? null) === O && (!O || (I == null ? void 0 : I.itemData) === H) || (L.current = O ? { element: O, itemData: H } : null, W((A) => {
          const ne = new Bc(A);
          return I && I.element !== O && ne.delete(I.element), O && ne.set(O, { ...H, element: O }), ne.sort(su);
        }));
      }), w.useEffect(() => () => {
        const O = L.current;
        L.current = null, O && W((I) => {
          if (!I.has(O.element))
            return I;
          const A = new Bc(I);
          return A.delete(O.element), A;
        });
      }, [W]), /* @__PURE__ */ h.jsx(k, { [_]: "", ref: T, children: F });
    }
  );
  C.displayName = b;
  function N() {
    return w.useState(new Bc());
  }
  jt(N, "useInitCollection");
  function E(P) {
    const { collection: z } = u(e + "CollectionConsumer", P);
    return z;
  }
  jt(E, "useCollection");
  function M(P) {
    const { getCollection: z } = a(e + "CollectionConsumer", P);
    return z;
  }
  return jt(M, "useGetCollection"), [
    { Provider: p, Slot: v, ItemSlot: C },
    {
      createCollectionScope: i,
      useCollection: E,
      useGetCollection: M,
      useInitCollection: N
    }
  ];
}
jt(aA, "createCollection");
function H_(e, t) {
  if (e === t) return !0;
  if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
  const r = Object.keys(e), i = Object.keys(t);
  if (r.length !== i.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(t, s) || e[s] !== t[s]) return !1;
  return !0;
}
jt(H_, "shallowEqual");
function V_(e, t) {
  return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
jt(V_, "isElementPreceding");
function B_(e) {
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
jt(B_, "isInDocumentOrder");
function su(e, t) {
  return !e[1].element || !t[1].element ? 0 : V_(e[1].element, t[1].element) ? -1 : 1;
}
jt(su, "sortByDocumentPosition");
function U_(e) {
  return new MutationObserver((r) => {
    for (const i of r)
      if (i.type === "childList") {
        e();
        return;
      }
  });
}
jt(U_, "getChildListObserver");
var lA = Object.defineProperty, cA = (e, t) => lA(e, "name", { value: t, configurable: !0 }), uA = {
  LTR: "ltr"
}, dA = w.createContext(void 0);
function ed(e) {
  const t = w.useContext(dA);
  return e || t || uA.LTR;
}
cA(ed, "useDirection");
const fA = ["top", "right", "bottom", "left"], Ro = Math.min, Ur = Math.max, Cu = Math.round, Uc = Math.floor, Wr = (e) => ({
  x: e,
  y: e
}), pA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function W_(e, t, r) {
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
function Cm(e) {
  return e === "x" ? "y" : "x";
}
function Em(e) {
  return e === "y" ? "height" : "width";
}
function yr(e) {
  const t = e[0];
  return t === "t" || t === "b" ? "y" : "x";
}
function Mm(e) {
  return Cm(yr(e));
}
function hA(e, t, r) {
  r === void 0 && (r = !1);
  const i = Bs(e), s = Mm(e), a = Em(s);
  let l = s === "x" ? i === (r ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return t.reference[a] > t.floating[a] && (l = Eu(l)), [l, Eu(l)];
}
function mA(e) {
  const t = Eu(e);
  return [vh(e), t, vh(t)];
}
function vh(e) {
  return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
const yx = ["left", "right"], vx = ["right", "left"], gA = ["top", "bottom"], yA = ["bottom", "top"];
function vA(e, t, r) {
  switch (e) {
    case "top":
    case "bottom":
      return r ? t ? vx : yx : t ? yx : vx;
    case "left":
    case "right":
      return t ? gA : yA;
    default:
      return [];
  }
}
function xA(e, t, r, i) {
  const s = Bs(e);
  let a = vA(Io(e), r === "start", i);
  return s && (a = a.map((l) => l + "-" + s), t && (a = a.concat(a.map(vh)))), a;
}
function Eu(e) {
  const t = Io(e);
  return pA[t] + e.slice(t.length);
}
function wA(e) {
  var t, r, i, s;
  return {
    top: (t = e.top) != null ? t : 0,
    right: (r = e.right) != null ? r : 0,
    bottom: (i = e.bottom) != null ? i : 0,
    left: (s = e.left) != null ? s : 0
  };
}
function Y_(e) {
  return typeof e != "number" ? wA(e) : {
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
function xx(e, t, r) {
  let {
    reference: i,
    floating: s
  } = e;
  const a = yr(t), l = Mm(t), u = Em(l), p = Io(t), f = a === "y", m = i.x + i.width / 2 - s.width / 2, g = i.y + i.height / 2 - s.height / 2, y = i[u] / 2 - s[u] / 2;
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
  const b = Bs(t);
  return b && (v[l] += y * (b === "end" ? 1 : -1) * (r && f ? -1 : 1)), v;
}
async function bA(e, t) {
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
  } = qr(t, e), b = Y_(v), k = u[y ? g === "floating" ? "reference" : "floating" : g], C = Mu(await a.getClippingRect({
    element: (r = await (a.isElement == null ? void 0 : a.isElement(k))) == null || r ? k : k.contextElement || await (a.getDocumentElement == null ? void 0 : a.getDocumentElement(u.floating)),
    boundary: f,
    rootBoundary: m,
    strategy: p
  })), N = g === "floating" ? {
    x: i,
    y: s,
    width: l.floating.width,
    height: l.floating.height
  } : l.reference, E = await (a.getOffsetParent == null ? void 0 : a.getOffsetParent(u.floating)), M = await (a.isElement == null ? void 0 : a.isElement(E)) && await (a.getScale == null ? void 0 : a.getScale(E)) || {
    x: 1,
    y: 1
  }, D = Mu(a.convertOffsetParentRelativeRectToViewportRelativeRect ? await a.convertOffsetParentRelativeRectToViewportRelativeRect({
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
const kA = 50, _A = async (e, t, r) => {
  const {
    placement: i = "bottom",
    strategy: s = "absolute",
    middleware: a = [],
    platform: l
  } = r, u = l.detectOverflow ? l : {
    ...l,
    detectOverflow: bA
  }, p = await (l.isRTL == null ? void 0 : l.isRTL(t));
  let f = await l.getElementRects({
    reference: e,
    floating: t,
    strategy: s
  }), {
    x: m,
    y: g
  } = xx(f, i, p), y = i, v = 0;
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
      data: D,
      reset: P
    } = await N({
      x: m,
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
    m = E ?? m, g = M ?? g, b[C] = {
      ...b[C],
      ...D
    }, P && v < kA && (v++, typeof P == "object" && (P.placement && (y = P.placement), P.rects && (f = P.rects === !0 ? await l.getElementRects({
      reference: e,
      floating: t,
      strategy: s
    }) : P.rects), {
      x: m,
      y: g
    } = xx(f, y, p)), _ = -1);
  }
  return {
    x: m,
    y: g,
    placement: y,
    strategy: s,
    middlewareData: b
  };
}, SA = (e) => ({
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
    const g = Y_(m), y = {
      x: r,
      y: i
    }, v = Mm(s), b = Em(v), _ = await l.getDimensions(f), k = v === "y", C = k ? "top" : "left", N = k ? "bottom" : "right", E = k ? "clientHeight" : "clientWidth", M = a.reference[b] + a.reference[v] - y[v] - a.floating[b], D = y[v] - a.reference[v], P = await (l.getOffsetParent == null ? void 0 : l.getOffsetParent(f));
    let z = P ? P[E] : 0;
    (!z || !await (l.isElement == null ? void 0 : l.isElement(P))) && (z = u.floating[E] || a.floating[b]);
    const $ = M / 2 - D / 2, F = z / 2 - _[b] / 2 - 1, J = Ro(g[C], F), Y = Ro(g[N], F), te = z - _[b] - Y, W = z / 2 - _[b] / 2 + $, R = W_(J, W, te), V = !p.arrow && Bs(s) != null && W !== R && a.reference[b] / 2 - (W < J ? J : Y) - _[b] / 2 < 0, H = V ? W < J ? W - J : W - te : 0;
    return {
      [v]: y[v] + H,
      data: {
        [v]: R,
        centerOffset: W - R - H,
        ...V && {
          alignmentOffset: H
        }
      },
      reset: V
    };
  }
}), CA = function(e) {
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
        fallbackAxisSideDirection: b = "none",
        flipAlignment: _ = !0,
        ...k
      } = qr(e, t);
      if ((r = a.arrow) != null && r.alignmentOffset)
        return {};
      const C = Io(s), N = yr(u), E = Io(u) === u, M = await (p.isRTL == null ? void 0 : p.isRTL(f.floating)), D = y || (E || !_ ? [Eu(u)] : mA(u)), P = b !== "none";
      !y && P && D.push(...xA(u, _, b, M));
      const z = [u, ...D], $ = await p.detectOverflow(t, k), F = [];
      let J = ((i = a.flip) == null ? void 0 : i.overflows) || [];
      if (m && F.push($[C]), g) {
        const R = hA(s, l, M);
        F.push($[R[0]], $[R[1]]);
      }
      if (J = [...J, {
        placement: s,
        overflows: F
      }], !F.every((R) => R <= 0)) {
        var Y, te;
        const R = (((Y = a.flip) == null ? void 0 : Y.index) || 0) + 1, V = z[R];
        if (V && (!(g === "alignment" ? N !== yr(V) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        J.every((T) => yr(T.placement) === N ? T.overflows[0] > 0 : !0)))
          return {
            data: {
              index: R,
              overflows: J
            },
            reset: {
              placement: V
            }
          };
        let H = (te = J.filter((U) => U.overflows[0] <= 0).sort((U, T) => U.overflows[1] - T.overflows[1])[0]) == null ? void 0 : te.placement;
        if (!H)
          switch (v) {
            case "bestFit": {
              var W;
              const U = (W = J.filter((T) => {
                if (P) {
                  const L = yr(T.placement);
                  return L === N || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  L === "y";
                }
                return !0;
              }).map((T) => [T.placement, T.overflows.filter((L) => L > 0).reduce((L, O) => L + O, 0)]).sort((T, L) => T[1] - L[1])[0]) == null ? void 0 : W[0];
              U && (H = U);
              break;
            }
            case "initialPlacement":
              H = u;
              break;
          }
        if (s !== H)
          return {
            reset: {
              placement: H
            }
          };
      }
      return {};
    }
  };
};
function wx(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width
  };
}
function bx(e) {
  return fA.some((t) => e[t] >= 0);
}
const EA = function(e) {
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
          }), u = wx(l, r.reference);
          return {
            data: {
              referenceHiddenOffsets: u,
              referenceHidden: bx(u)
            }
          };
        }
        case "escaped": {
          const l = await i.detectOverflow(t, {
            ...a,
            altBoundary: !0
          }), u = wx(l, r.floating);
          return {
            data: {
              escapedOffsets: u,
              escaped: bx(u)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, G_ = /* @__PURE__ */ new Set(["left", "top"]);
async function MA(e, t) {
  const {
    placement: r,
    platform: i,
    elements: s
  } = e, a = await (i.isRTL == null ? void 0 : i.isRTL(s.floating)), l = Io(r), u = Bs(r), p = yr(r) === "y", f = G_.has(l) ? -1 : 1, m = a && p ? -1 : 1, g = qr(t, e);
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
    x: v * m,
    y: y * f
  } : {
    x: y * f,
    y: v * m
  };
}
const NA = function(e) {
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
      } = t, p = await MA(t, e);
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
}, PA = function(e) {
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
      } = qr(e, t), m = {
        x: r,
        y: i
      }, g = await a.detectOverflow(t, f), y = yr(s), v = Cm(y);
      let b = m[v], _ = m[y];
      const k = (N, E) => W_(E + g[N === "y" ? "top" : "left"], E, E - g[N === "y" ? "bottom" : "right"]);
      l && (b = k(v, b)), u && (_ = k(y, _));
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
            [v]: l,
            [y]: u
          }
        }
      };
    }
  };
}, jA = function(e) {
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
      }, v = yr(l), b = Cm(v);
      let _ = y[b], k = y[v];
      const C = qr(f, t), N = typeof C == "number" ? {
        mainAxis: C,
        crossAxis: 0
      } : {
        mainAxis: (r = C.mainAxis) != null ? r : 0,
        crossAxis: (i = C.crossAxis) != null ? i : 0
      };
      if (m) {
        const D = b === "y" ? "height" : "width", P = u.reference[b] - u.floating[D] + N.mainAxis, z = u.reference[b] + u.reference[D] - N.mainAxis;
        _ < P ? _ = P : _ > z && (_ = z);
      }
      if (g) {
        var E, M;
        const D = b === "y" ? "width" : "height", P = G_.has(Io(l)), z = u.reference[v] - u.floating[D] + (P && ((E = p.offset) == null ? void 0 : E[v]) || 0) + (P ? 0 : N.crossAxis), $ = u.reference[v] + u.reference[D] + (P ? 0 : ((M = p.offset) == null ? void 0 : M[v]) || 0) - (P ? N.crossAxis : 0);
        k < z ? k = z : k > $ && (k = $);
      }
      return {
        [b]: _,
        [v]: k
      };
    }
  };
}, RA = function(e) {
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
      let b, _;
      f === "top" || f === "bottom" ? (b = f, _ = m === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (_ = f, b = m === "end" ? "top" : "bottom");
      const k = v - p.top - p.bottom, C = y - p.left - p.right, N = Ro(v - p[b], k), E = Ro(y - p[_], C), M = t.middlewareData.shift, D = !M;
      let P = N, z = E;
      M != null && M.enabled.x && (z = C), M != null && M.enabled.y && (P = k), D && !m && (g ? z = y - 2 * Ur(p.left, p.right) : P = v - 2 * Ur(p.top, p.bottom)), await l({
        ...t,
        availableWidth: z,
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
  return X_(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function mn(e) {
  var t;
  return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Qr(e) {
  var t;
  return (t = (X_(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement;
}
function X_(e) {
  return td() ? e instanceof Node || e instanceof mn(e).Node : !1;
}
function wr(e) {
  return td() ? e instanceof Element || e instanceof mn(e).Element : !1;
}
function $o(e) {
  return td() ? e instanceof HTMLElement || e instanceof mn(e).HTMLElement : !1;
}
function kx(e) {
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
function IA(e) {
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
const TA = /transform|translate|scale|rotate|perspective|filter/, DA = /paint|layout|strict|content/, li = (e) => !!e && e !== "none";
let Rp;
function Nm(e) {
  const t = wr(e) ? br(e) : e;
  return li(t.transform) || li(t.translate) || li(t.scale) || li(t.rotate) || li(t.perspective) || !Pm() && (li(t.backdropFilter) || li(t.filter)) || TA.test(t.willChange || "") || DA.test(t.contain || "");
}
function zA(e) {
  let t = _i(e);
  for (; $o(t) && !Ja(t); ) {
    if (Nm(t))
      return t;
    if (rd(t))
      return null;
    t = _i(t);
  }
  return null;
}
function Pm() {
  return Rp == null && (Rp = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Rp;
}
function Ja(e) {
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
    kx(e) && e.host || // Fallback.
    Qr(e)
  );
  return kx(t) ? t.host : t;
}
function q_(e) {
  const t = _i(e);
  return Ja(t) ? (e.ownerDocument || e).body : $o(t) && nd(t) ? t : q_(t);
}
function el(e, t, r) {
  var i;
  t === void 0 && (t = []), r === void 0 && (r = !0);
  const s = q_(e), a = s === ((i = e.ownerDocument) == null ? void 0 : i.body), l = mn(s);
  if (a) {
    const u = xh(l);
    return t.concat(l, l.visualViewport || [], nd(s) ? s : [], u && r ? el(u) : []);
  } else
    return t.concat(s, el(s, [], r));
}
function xh(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function K_(e) {
  const t = br(e);
  let r = parseFloat(t.width) || 0, i = parseFloat(t.height) || 0;
  const s = $o(e), a = s ? e.offsetWidth : r, l = s ? e.offsetHeight : i, u = Cu(r) !== a || Cu(i) !== l;
  return u && (r = a, i = l), {
    width: r,
    height: i,
    $: u
  };
}
function jm(e) {
  return wr(e) ? e : e.contextElement;
}
function Ms(e) {
  const t = jm(e);
  if (!$o(t))
    return Wr(1);
  const r = t.getBoundingClientRect(), {
    width: i,
    height: s,
    $: a
  } = K_(t);
  let l = (a ? Cu(r.width) : r.width) / i, u = (a ? Cu(r.height) : r.height) / s;
  return (!l || !Number.isFinite(l)) && (l = 1), (!u || !Number.isFinite(u)) && (u = 1), {
    x: l,
    y: u
  };
}
const AA = /* @__PURE__ */ Wr(0);
function Q_(e) {
  const t = mn(e);
  return !Pm() || !t.visualViewport ? AA : {
    x: t.visualViewport.offsetLeft,
    y: t.visualViewport.offsetTop
  };
}
function OA(e, t, r) {
  return t === void 0 && (t = !1), !!r && t && r === mn(e);
}
function Si(e, t, r, i) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  const s = e.getBoundingClientRect(), a = jm(e);
  let l = Wr(1);
  t && (i ? wr(i) && (l = Ms(i)) : l = Ms(e));
  const u = OA(a, r, i) ? Q_(a) : Wr(0);
  let p = (s.left + u.x) / l.x, f = (s.top + u.y) / l.y, m = s.width / l.x, g = s.height / l.y;
  if (a && i) {
    const y = mn(a), v = wr(i) ? mn(i) : i;
    let b = y, _ = xh(b);
    for (; _ && v !== b; ) {
      const k = Ms(_), C = _.getBoundingClientRect(), N = br(_), E = C.left + (_.clientLeft + parseFloat(N.paddingLeft)) * k.x, M = C.top + (_.clientTop + parseFloat(N.paddingTop)) * k.y;
      p *= k.x, f *= k.y, m *= k.x, g *= k.y, p += E, f += M, b = mn(_), _ = xh(b);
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
function Z_(e, t) {
  const r = e.getBoundingClientRect(), i = r.left + t.scrollLeft - id(e, r), s = r.top + t.scrollTop;
  return {
    x: i,
    y: s
  };
}
function $A(e) {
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
  const y = l && !g && !a ? Z_(l, p) : Wr(0);
  return {
    width: r.width * f.x,
    height: r.height * f.y,
    x: r.x * f.x - p.scrollLeft * f.x + m.x + y.x,
    y: r.y * f.y - p.scrollTop * f.y + m.y + y.y
  };
}
function LA(e) {
  return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function FA(e) {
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
const HA = 25;
function VA(e, t, r) {
  r === void 0 && (r = "viewport");
  const i = r === "layoutViewport", s = mn(e), a = Qr(e), l = s.visualViewport;
  let u = a.clientWidth, p = a.clientHeight, f = 0, m = 0;
  if (l) {
    const y = !Pm() || t === "fixed";
    i ? y || (f = -l.offsetLeft, m = -l.offsetTop) : (u = l.width, p = l.height, y && (f = l.offsetLeft, m = l.offsetTop));
  }
  if (id(a) <= 0) {
    const y = a.ownerDocument, v = y.body, b = getComputedStyle(v), _ = y.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0, k = Math.abs(a.clientWidth - v.clientWidth - _), C = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? k / 2 : k;
    C <= HA && (u -= C);
  }
  return {
    width: u,
    height: p,
    x: f,
    y: m
  };
}
function BA(e, t) {
  const r = Si(e, !0, t === "fixed"), i = r.top + e.clientTop, s = r.left + e.clientLeft, a = Ms(e), l = e.clientWidth * a.x, u = e.clientHeight * a.y, p = s * a.x, f = i * a.y;
  return {
    width: l,
    height: u,
    x: p,
    y: f
  };
}
function _x(e, t, r) {
  let i;
  if (t === "viewport" || t === "layoutViewport")
    i = VA(e, r, t);
  else if (t === "document")
    i = FA(Qr(e));
  else if (wr(t))
    i = BA(t, r);
  else {
    const s = Q_(e);
    i = {
      x: t.x - s.x,
      y: t.y - s.y,
      width: t.width,
      height: t.height
    };
  }
  return Mu(i);
}
function UA(e, t) {
  const r = t.get(e);
  if (r)
    return r;
  let i = el(e, [], !1).filter((u) => wr(u) && Us(u) !== "body"), s = null;
  const a = br(e).position === "fixed";
  let l = a ? _i(e) : e;
  for (; wr(l) && !Ja(l); ) {
    const u = br(l), p = Nm(l), f = s ? s.position : a ? "fixed" : "";
    !p && (f === "fixed" || f === "absolute" && u.position === "static") ? i = i.filter((g) => g !== l) : s = u, l = _i(l);
  }
  return t.set(e, i), i;
}
function WA(e) {
  let {
    element: t,
    boundary: r,
    rootBoundary: i,
    strategy: s
  } = e;
  const l = [...r === "clippingAncestors" ? rd(t) ? [] : UA(t, this._c) : [].concat(r), i], u = _x(t, l[0], s);
  let p = u.top, f = u.right, m = u.bottom, g = u.left;
  for (let y = 1; y < l.length; y++) {
    const v = _x(t, l[y], s);
    p = Ur(v.top, p), f = Ro(v.right, f), m = Ro(v.bottom, m), g = Ur(v.left, g);
  }
  return {
    width: f - g,
    height: m - p,
    x: g,
    y: p
  };
}
function YA(e) {
  const {
    width: t,
    height: r
  } = K_(e);
  return {
    width: t,
    height: r
  };
}
function GA(e, t, r) {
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
  const f = s && !i && !a ? Z_(s, u) : Wr(0), m = l.left + u.scrollLeft - p.x - f.x, g = l.top + u.scrollTop - p.y - f.y;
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
function Sx(e, t) {
  if (!$o(e) || br(e).position === "fixed")
    return null;
  if (t)
    return t(e);
  let r = e.offsetParent;
  return Qr(e) === r && (r = r.ownerDocument.body), r;
}
function J_(e, t) {
  const r = mn(e);
  if (rd(e))
    return r;
  if (!$o(e)) {
    let s = _i(e);
    for (; s && !Ja(s); ) {
      if (wr(s) && !Ip(s))
        return s;
      s = _i(s);
    }
    return r;
  }
  let i = Sx(e, t);
  for (; i && IA(i) && Ip(i); )
    i = Sx(i, t);
  return i && Ja(i) && Ip(i) && !Nm(i) ? r : i || zA(e) || r;
}
const XA = async function(e) {
  const t = this.getOffsetParent || J_, r = this.getDimensions, i = await r(e.floating);
  return {
    reference: GA(e.reference, await t(e.floating), e.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function qA(e) {
  return br(e).direction === "rtl";
}
const KA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: $A,
  getDocumentElement: Qr,
  getClippingRect: WA,
  getOffsetParent: J_,
  getElementRects: XA,
  getClientRects: LA,
  getDimensions: YA,
  getScale: Ms,
  isElement: wr,
  isRTL: qA
};
function eS(e, t) {
  return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function QA(e, t, r) {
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
      top: b,
      width: _,
      height: k
    } = y;
    if (m || t(), !_ || !k)
      return;
    const C = Uc(b), N = Uc(a.clientWidth - (v + _)), E = Uc(a.clientHeight - (b + k)), M = Uc(v), P = {
      rootMargin: -C + "px " + -N + "px " + -E + "px " + -M + "px",
      threshold: Ur(0, Ro(1, g)) || 1
    };
    let z = !0;
    function $(F) {
      const J = F[0].intersectionRatio;
      if (!eS(y, e.getBoundingClientRect()))
        return u();
      if (J !== g) {
        if (!z)
          return u();
        J ? u(!1, J) : s = setTimeout(() => {
          u(!1, 1e-7);
        }, 1e3);
      }
      z = !1;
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
function ZA(e, t, r, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: a = !0,
    elementResize: l = typeof ResizeObserver == "function",
    layoutShift: u = typeof IntersectionObserver == "function",
    animationFrame: p = !1
  } = i, f = jm(e), m = s || a ? [...f ? el(f) : [], ...t ? el(t) : []] : [];
  m.forEach((C) => {
    s && C.addEventListener("scroll", r), a && C.addEventListener("resize", r);
  });
  const g = f && u ? QA(f, r, a) : null;
  let y = -1, v = null;
  l && (v = new ResizeObserver((C) => {
    let [N] = C;
    N && N.target === f && v && t && (v.unobserve(t), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
      var E;
      (E = v) == null || E.observe(t);
    })), r();
  }), f && !p && v.observe(f), t && v.observe(t));
  let b, _ = p ? Si(e) : null;
  p && k();
  function k() {
    const C = Si(e);
    _ && !eS(_, C) && r(), _ = C, b = requestAnimationFrame(k);
  }
  return r(), () => {
    var C;
    m.forEach((N) => {
      s && N.removeEventListener("scroll", r), a && N.removeEventListener("resize", r);
    }), g == null || g(), (C = v) == null || C.disconnect(), v = null, p && cancelAnimationFrame(b);
  };
}
const JA = NA, eO = PA, tO = CA, nO = RA, rO = EA, Cx = SA, oO = jA, iO = (e, t, r) => {
  const i = /* @__PURE__ */ new Map(), s = r ?? {}, a = {
    ...KA,
    ...s.platform,
    _c: i
  };
  return _A(e, t, {
    ...s,
    platform: a
  });
};
var sO = typeof document < "u", aO = function() {
}, au = sO ? w.useLayoutEffect : aO;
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
function tS(e) {
  return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Ex(e, t) {
  const r = tS(e);
  return Math.round(t * r) / r;
}
function Tp(e) {
  const t = w.useRef(e);
  return au(() => {
    t.current = e;
  }), t;
}
function lO(e) {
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
  const [b, _] = w.useState(null), [k, C] = w.useState(null), N = w.useCallback((T) => {
    T !== P.current && (P.current = T, _(T));
  }, []), E = w.useCallback((T) => {
    T !== z.current && (z.current = T, C(T));
  }, []), M = a || b, D = l || k, P = w.useRef(null), z = w.useRef(null), $ = w.useRef(m), F = p != null, J = Tp(p), Y = Tp(s), te = Tp(f), W = w.useCallback(() => {
    if (!P.current || !z.current)
      return;
    const T = {
      placement: t,
      strategy: r,
      middleware: y
    };
    Y.current && (T.platform = Y.current), iO(P.current, z.current, T).then((L) => {
      const O = {
        ...L,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: te.current !== !1
      };
      R.current && !Nu($.current, O) && ($.current = O, Fs.flushSync(() => {
        g(O);
      }));
    });
  }, [y, t, r, Y, te]);
  au(() => {
    f === !1 && $.current.isPositioned && ($.current.isPositioned = !1, g((T) => ({
      ...T,
      isPositioned: !1
    })));
  }, [f]);
  const R = w.useRef(!1);
  au(() => (R.current = !0, () => {
    R.current = !1;
  }), []), au(() => {
    if (M && (P.current = M), D && (z.current = D), M && D) {
      if (J.current)
        return J.current(M, D, W);
      W();
    }
  }, [M, D, W, J, F]);
  const V = w.useMemo(() => ({
    reference: P,
    floating: z,
    setReference: N,
    setFloating: E
  }), [N, E]), H = w.useMemo(() => ({
    reference: M,
    floating: D
  }), [M, D]), U = w.useMemo(() => {
    const T = {
      position: r,
      left: 0,
      top: 0
    };
    if (!H.floating)
      return T;
    const L = Ex(H.floating, m.x), O = Ex(H.floating, m.y);
    return u ? {
      ...T,
      transform: "translate(" + L + "px, " + O + "px)",
      ...tS(H.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: L,
      top: O
    };
  }, [r, u, H.floating, m.x, m.y]);
  return w.useMemo(() => ({
    ...m,
    update: W,
    refs: V,
    elements: H,
    floatingStyles: U
  }), [m, W, V, H, U]);
}
const cO = (e) => {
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
      return i && t(i) ? i.current != null ? Cx({
        element: i.current,
        padding: s
      }).fn(r) : {} : i ? Cx({
        element: i,
        padding: s
      }).fn(r) : {};
    }
  };
}, uO = (e, t) => {
  const r = JA(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, dO = (e, t) => {
  const r = eO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, fO = (e, t) => ({
  fn: oO(e).fn,
  options: [e, t]
}), pO = (e, t) => {
  const r = tO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, hO = (e, t) => {
  const r = nO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, mO = (e, t) => {
  const r = rO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
}, gO = (e, t) => {
  const r = cO(e);
  return {
    name: r.name,
    fn: r.fn,
    options: [e, t]
  };
};
var yO = Object.defineProperty, vO = (e, t) => yO(e, "name", { value: t, configurable: !0 });
function Rm(e) {
  const [t, r] = w.useState(void 0);
  return wt(() => {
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
vO(Rm, "useSize");
var xO = Object.defineProperty, Po = (e, t) => xO(e, "name", { value: t, configurable: !0 }), Mx = {
  Partial: "partial"
}, Nx = {
  Optimized: "optimized",
  Always: "always"
}, nS = "Popper", [rS, Lo] = /* @__PURE__ */ Fn(nS), [wO, oS] = rS(nS), sd = /* @__PURE__ */ Po((e) => {
  const { __scopePopper: t, children: r } = e, [i, s] = w.useState(null), [a, l] = w.useState(void 0);
  return /* @__PURE__ */ h.jsx(
    wO,
    {
      scope: t,
      anchor: i,
      onAnchorChange: s,
      placementState: a,
      setPlacementState: l,
      children: r
    }
  );
}, "Popper"), bO = "PopperAnchor", ad = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Po(function(t, r) {
    const { __scopePopper: i, virtualRef: s, ...a } = t, l = oS(bO, i), u = w.useRef(null), p = l.onAnchorChange, f = w.useCallback(
      (_) => {
        u.current = _, _ && p(_);
      },
      [p]
    ), m = Ye(r, f), g = w.useRef(null);
    w.useEffect(() => {
      if (!s)
        return;
      const _ = g.current;
      g.current = s.current, _ !== g.current && p(g.current);
    });
    const y = l.placementState && cd(l.placementState), v = y == null ? void 0 : y[0], b = y == null ? void 0 : y[1];
    return s ? null : /* @__PURE__ */ h.jsx(
      Ge.div,
      {
        "data-radix-popper-side": v,
        "data-radix-popper-align": b,
        ...a,
        ref: m
      }
    );
  }, "PopperAnchor")
), iS = "PopperContent", [kO, RL] = rS(iS), ld = /* @__PURE__ */ w.forwardRef(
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
      sticky: y = Mx.Partial,
      hideWhenDetached: v = !1,
      updatePositionStrategy: b = Nx.Optimized,
      onPlaced: _,
      ...k
    } = t, C = oS(iS, i), [N, E] = w.useState(null), M = Ye(r, E), [D, P] = w.useState(null), z = Rm(D), $ = (z == null ? void 0 : z.width) ?? 0, F = (z == null ? void 0 : z.height) ?? 0, J = s + (l !== "center" ? "-" + l : ""), Y = typeof g == "number" ? g : { top: 0, right: 0, bottom: 0, left: 0, ...g }, te = Array.isArray(m) ? m : [m], W = te.length > 0, R = {
      padding: Y,
      boundary: te.filter(sS),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: W
    }, { refs: V, floatingStyles: H, placement: U, isPositioned: T, middlewareData: L } = lO({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: J,
      whileElementsMounted: /* @__PURE__ */ Po((...Re) => ZA(...Re, {
        animationFrame: b === Nx.Always
      }), "whileElementsMounted"),
      elements: {
        reference: C.anchor
      },
      middleware: [
        uO({ mainAxis: a + F, alignmentAxis: u }),
        f && dO({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...y === Mx.Partial ? { limiter: fO() } : {},
          ...R
        }),
        f && pO({ ...R }),
        hO({
          ...R,
          apply: /* @__PURE__ */ Po(({ elements: Re, rects: Ae, availableWidth: Je, availableHeight: Qe }) => {
            const { width: ot, height: tt } = Ae.reference, mt = Re.floating.style;
            mt.setProperty("--radix-popper-available-width", `${Je}px`), mt.setProperty("--radix-popper-available-height", `${Qe}px`), mt.setProperty("--radix-popper-anchor-width", `${ot}px`), mt.setProperty("--radix-popper-anchor-height", `${tt}px`);
          }, "apply")
        }),
        D && gO({ element: D, padding: p }),
        _O({ arrowWidth: $, arrowHeight: F }),
        v && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        mO(
          W ? { strategy: "referenceHidden", ...R } : {
            strategy: "referenceHidden",
            padding: R.padding,
            altBoundary: R.altBoundary
          }
        )
      ]
    }), O = C.setPlacementState;
    wt(() => (O(U), () => {
      O(void 0);
    }), [U, O]);
    const [I, A] = cd(U), ne = Ln(_);
    wt(() => {
      T && (ne == null || ne());
    }, [T, ne]);
    const q = (ie = L.arrow) == null ? void 0 : ie.x, X = (Z = L.arrow) == null ? void 0 : Z.y, Q = ((ue = L.arrow) == null ? void 0 : ue.centerOffset) !== 0, [ae, K] = w.useState();
    return wt(() => {
      N && K(window.getComputedStyle(N).zIndex);
    }, [N]), /* @__PURE__ */ h.jsx(
      "div",
      {
        ref: V.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...H,
          transform: T ? H.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ae,
          "--radix-popper-transform-origin": [
            (le = L.transformOrigin) == null ? void 0 : le.x,
            (fe = L.transformOrigin) == null ? void 0 : fe.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((ce = L.hide) == null ? void 0 : ce.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: t.dir,
        children: /* @__PURE__ */ h.jsx(
          kO,
          {
            scope: i,
            placedSide: I,
            placedAlign: A,
            onArrowChange: P,
            arrowX: q,
            arrowY: X,
            shouldHideArrow: Q,
            children: /* @__PURE__ */ h.jsx(
              Ge.div,
              {
                "data-side": I,
                "data-align": A,
                ...k,
                ref: M,
                style: {
                  ...k.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: T ? (ye = k.style) == null ? void 0 : ye.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function sS(e) {
  return e !== null;
}
Po(sS, "isNotNull");
var _O = /* @__PURE__ */ Po((e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var k, C, N;
    const { placement: r, rects: i, middlewareData: s } = t, l = ((k = s.arrow) == null ? void 0 : k.centerOffset) !== 0, u = l ? 0 : e.arrowWidth, p = l ? 0 : e.arrowHeight, [f, m] = cd(r), g = { start: "0%", center: "50%", end: "100%" }[m], y = (((C = s.arrow) == null ? void 0 : C.x) ?? 0) + u / 2, v = (((N = s.arrow) == null ? void 0 : N.y) ?? 0) + p / 2;
    let b = "", _ = "";
    return f === "bottom" ? (b = l ? g : `${y}px`, _ = `${-p}px`) : f === "top" ? (b = l ? g : `${y}px`, _ = `${i.floating.height + p}px`) : f === "right" ? (b = `${-p}px`, _ = l ? g : `${v}px`) : f === "left" && (b = `${i.floating.width + p}px`, _ = l ? g : `${v}px`), { data: { x: b, y: _ } };
  }
}), "transformOrigin");
function cd(e) {
  const [t, r = "center"] = e.split("-");
  return [t, r];
}
Po(cd, "getSideAndAlignFromPlacement");
var SO = Object.defineProperty, Im = (e, t) => SO(e, "name", { value: t, configurable: !0 }), Dp = !1;
function aS() {
  const [e, t] = w.useState(Dp);
  return w.useEffect(() => {
    Dp || (Dp = !0, t(!0));
  }, []), e;
}
Im(aS, "useIsHydrated");
var lS = Mi[" useSyncExternalStore ".trim().toString()];
function cS() {
  return () => {
  };
}
Im(cS, "subscribe");
function uS() {
  return lS(
    cS,
    () => !0,
    () => !1
  );
}
Im(uS, "useIsHydratedModern");
var CO = typeof lS == "function" ? uS : aS, EO = Object.defineProperty, Pi = (e, t) => EO(e, "name", { value: t, configurable: !0 }), zp = "rovingFocusGroup.onEntryFocus", MO = { bubbles: !1, cancelable: !0 }, ud = "RovingFocusGroup", [wh, dS, NO] = /* @__PURE__ */ Ju(ud), [PO, fS] = /* @__PURE__ */ Fn(
  ud,
  [NO]
), Px = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, jO = {
  RTL: "rtl"
}, [RO, IO] = PO(ud), TO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pi(function(t, r) {
    return /* @__PURE__ */ h.jsx(wh.Provider, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ h.jsx(wh.Slot, { scope: t.__scopeRovingFocusGroup, children: /* @__PURE__ */ h.jsx(DO, { ...t, ref: r }) }) });
  }, "RovingFocusGroup")
), DO = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Pi(function(t, r) {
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
  } = t, v = w.useRef(null), b = Ye(r, v), _ = ed(l), [k, C] = Gr({
    prop: u,
    defaultProp: p ?? null,
    onChange: f,
    caller: ud
  }), [N, E] = w.useState(!1), M = Ln(m), D = dS(i), P = w.useRef(!1), [z, $] = w.useState(0);
  return w.useEffect(() => {
    const F = v.current;
    if (F)
      return F.addEventListener(zp, M), () => F.removeEventListener(zp, M);
  }, [M]), /* @__PURE__ */ h.jsx(
    RO,
    {
      scope: i,
      orientation: s,
      dir: _,
      loop: a,
      currentTabStopId: k,
      onItemFocus: w.useCallback(
        (F) => C(F),
        [C]
      ),
      onItemShiftTab: w.useCallback(() => E(!0), []),
      onFocusableItemAdd: w.useCallback(
        () => $((F) => F + 1),
        []
      ),
      onFocusableItemRemove: w.useCallback(
        () => $((F) => F - 1),
        []
      ),
      children: /* @__PURE__ */ h.jsx(
        Ge.div,
        {
          tabIndex: N || z === 0 ? -1 : 0,
          "data-orientation": s,
          ...y,
          ref: b,
          style: { outline: "none", ...t.style },
          onMouseDown: De(t.onMouseDown, () => {
            P.current = !0;
          }),
          onFocus: De(t.onFocus, (F) => {
            const J = !P.current;
            if (F.target === F.currentTarget && J && !N) {
              const Y = new CustomEvent(zp, MO);
              if (F.currentTarget.dispatchEvent(Y), !Y.defaultPrevented) {
                const te = D().filter((U) => U.focusable), W = te.find((U) => U.active), R = te.find((U) => U.id === k), H = [W, R, ...te].filter(
                  Boolean
                ).map((U) => U.ref.current);
                Tm(H, g);
              }
            }
            P.current = !1;
          }),
          onBlur: De(t.onBlur, () => E(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), zO = "RovingFocusGroupItem", AO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pi(function(t, r) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: s = !0,
      active: a = !1,
      tabStopId: l,
      children: u,
      ...p
    } = t, f = It(), m = l || f, g = IO(zO, i), y = g.currentTabStopId === m, v = dS(i), { onFocusableItemAdd: b, onFocusableItemRemove: _, currentTabStopId: k } = g, C = CO();
    return wt(() => {
      if (!(!C || !s))
        return b(), () => _();
    }, [C, s, b, _]), w.useEffect(() => {
      if (!(C || !s))
        return b(), () => _();
    }, [C, s, b, _]), /* @__PURE__ */ h.jsx(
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
            onMouseDown: De(t.onMouseDown, (N) => {
              s ? g.onItemFocus(m) : N.preventDefault();
            }),
            onFocus: De(t.onFocus, () => g.onItemFocus(m)),
            onKeyDown: De(t.onKeyDown, (N) => {
              if (N.key === "Tab" && N.shiftKey) {
                g.onItemShiftTab();
                return;
              }
              if (N.target !== N.currentTarget) return;
              const E = hS(N, g.orientation, g.dir);
              if (E !== void 0) {
                if (N.metaKey || N.ctrlKey || N.altKey || N.shiftKey) return;
                N.preventDefault();
                let D = v().filter((P) => P.focusable).map((P) => P.ref.current);
                if (E === "last") D.reverse();
                else if (E === "prev" || E === "next") {
                  E === "prev" && D.reverse();
                  const P = D.indexOf(N.currentTarget);
                  D = g.loop ? mS(D, P + 1) : D.slice(P + 1);
                }
                setTimeout(() => Tm(D));
              }
            }),
            children: typeof u == "function" ? u({ isCurrentTabStop: y, hasTabStop: k != null }) : u
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), OO = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function pS(e, t) {
  return t !== jO.RTL ? e : e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e;
}
Pi(pS, "getDirectionAwareKey");
function hS(e, t, r) {
  const i = pS(e.key, r);
  if (!(t === Px.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(t === Px.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return OO[i];
}
Pi(hS, "getFocusIntent");
function Tm(e, t = !1) {
  const r = document.activeElement;
  for (const i of e)
    if (i === r || (i.focus({ preventScroll: t }), document.activeElement !== r)) return;
}
Pi(Tm, "focusFirst");
function mS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
Pi(mS, "wrapArray");
var $O = Object.defineProperty, at = (e, t) => $O(e, "name", { value: t, configurable: !0 }), LO = ["Enter", " "], FO = ["ArrowDown", "PageUp", "Home"], gS = ["ArrowUp", "PageDown", "End"], HO = [...FO, ...gS], dd = "Menu", [bh, VO, BO] = /* @__PURE__ */ Ju(dd), [ji, yS] = /* @__PURE__ */ Fn(dd, [
  BO,
  Lo,
  fS
]), Dm = Lo(), vS = fS(), [UO, ml] = ji(dd), [WO, zm] = ji(dd), YO = /* @__PURE__ */ at((e) => {
  const { __scopeMenu: t, open: r = !1, children: i, dir: s, onOpenChange: a, modal: l = !0 } = e, u = Dm(t), [p, f] = w.useState(null), m = w.useRef(!1), g = Ln(a), y = ed(s);
  return w.useEffect(() => {
    const v = /* @__PURE__ */ at(() => {
      m.current = !0, document.addEventListener("pointerdown", b, { capture: !0, once: !0 }), document.addEventListener("pointermove", b, { capture: !0, once: !0 });
    }, "handleKeyDown"), b = /* @__PURE__ */ at(() => m.current = !1, "handlePointer");
    return document.addEventListener("keydown", v, { capture: !0 }), () => {
      document.removeEventListener("keydown", v, { capture: !0 }), document.removeEventListener("pointerdown", b, { capture: !0 }), document.removeEventListener("pointermove", b, { capture: !0 });
    };
  }, []), w.useEffect(() => {
    if (!r)
      return;
    const v = /* @__PURE__ */ at(() => g(!1), "handleBlur");
    return window.addEventListener("blur", v), () => window.removeEventListener("blur", v);
  }, [r, g]), /* @__PURE__ */ h.jsx(sd, { ...u, children: /* @__PURE__ */ h.jsx(
    UO,
    {
      scope: t,
      open: r,
      onOpenChange: g,
      content: p,
      onContentChange: f,
      children: /* @__PURE__ */ h.jsx(
        WO,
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
}, "Menu"), GO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ at(function(t, r) {
    const { __scopeMenu: i, ...s } = t, a = Dm(i);
    return /* @__PURE__ */ h.jsx(ad, { ...a, ...s, ref: r });
  }, "MenuAnchor")
), xS = "MenuPortal", [XO, qO] = ji(xS, {
  forceMount: void 0
}), KO = /* @__PURE__ */ at((e) => {
  const { __scopeMenu: t, forceMount: r, children: i, container: s } = e, a = ml(xS, t);
  return /* @__PURE__ */ h.jsx(XO, { scope: t, forceMount: r, children: /* @__PURE__ */ h.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ h.jsx(pl, { asChild: !0, container: s, children: i }) }) });
}, "MenuPortal"), jo = "MenuContent", [QO, wS] = ji(jo), ZO = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ at(function(t, r) {
    const i = qO(jo, t.__scopeMenu), { forceMount: s = i.forceMount, ...a } = t, l = ml(jo, t.__scopeMenu), u = zm(jo, t.__scopeMenu);
    return /* @__PURE__ */ h.jsx(bh.Provider, { scope: t.__scopeMenu, children: /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: /* @__PURE__ */ h.jsx(bh.Slot, { scope: t.__scopeMenu, children: u.modal ? /* @__PURE__ */ h.jsx(JO, { ...a, ref: r }) : /* @__PURE__ */ h.jsx(e6, { ...a, ref: r }) }) }) });
  }, "MenuContent")
), JO = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ at(function(t, r) {
    const i = ml(jo, t.__scopeMenu), s = w.useRef(null), a = Ye(r, s);
    return w.useEffect(() => {
      const l = s.current;
      if (l) return Zu(l);
    }, []), /* @__PURE__ */ h.jsx(
      bS,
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
), e6 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ at(function(t, r) {
  const i = ml(jo, t.__scopeMenu);
  return /* @__PURE__ */ h.jsx(
    bS,
    {
      ...t,
      ref: r,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), t6 = /* @__PURE__ */ or("MenuContent.ScrollLock"), bS = /* @__PURE__ */ w.forwardRef(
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
      onDismiss: b,
      disableOutsideScroll: _,
      ...k
    } = t, C = ml(jo, i), N = zm(jo, i), E = Dm(i), M = vS(i), D = VO(i), [P, z] = w.useState(null), $ = w.useRef(null), [F, J] = w.useState(null);
    Ku(F);
    const { nodes: Y, registry: te } = qu(), W = !!(a || _), R = Ye(
      r,
      $,
      C.onContentChange,
      J
    ), V = w.useRef(0), H = w.useRef(""), U = w.useRef(0), T = w.useRef(null), L = w.useRef("right"), O = w.useRef(0), I = w.useMemo(
      () => _ ? [$, ...Y.map((Q) => ({ current: Q }))] : [],
      [$, Y, _]
    ), A = _ ? hl : w.Fragment, ne = _ ? {
      as: t6,
      allowPinchZoom: !0,
      shards: I
    } : void 0, q = /* @__PURE__ */ at((Q) => {
      var ye, Re;
      const ae = H.current + Q, K = D().filter((Ae) => !Ae.disabled), ie = document.activeElement, Z = (ye = K.find((Ae) => Ae.ref.current === ie)) == null ? void 0 : ye.textValue, ue = K.map((Ae) => Ae.textValue), le = ES(ue, ae, Z), fe = (Re = K.find((Ae) => Ae.textValue === le)) == null ? void 0 : Re.ref.current;
      function ce(Ae) {
        H.current = Ae, window.clearTimeout(V.current), Ae !== "" && (V.current = window.setTimeout(() => ce(""), 1e3));
      }
      at(ce, "updateSearch"), ce(ae), fe && setTimeout(() => fe.focus());
    }, "handleTypeaheadSearch");
    w.useEffect(() => () => window.clearTimeout(V.current), []), Vs();
    const X = w.useCallback((Q) => {
      var K, ie;
      return L.current === ((K = T.current) == null ? void 0 : K.side) && NS(Q, (ie = T.current) == null ? void 0 : ie.area);
    }, []);
    return /* @__PURE__ */ h.jsx(
      QO,
      {
        scope: i,
        searchRef: H,
        onItemEnter: w.useCallback(
          (Q) => {
            X(Q) && Q.preventDefault();
          },
          [X]
        ),
        onItemLeave: w.useCallback(
          (Q) => {
            var ae;
            X(Q) || ((ae = $.current) == null || ae.focus(), z(null));
          },
          [X]
        ),
        onTriggerLeave: w.useCallback(
          (Q) => {
            X(Q) && Q.preventDefault();
          },
          [X]
        ),
        pointerGraceTimerRef: U,
        onPointerGraceIntentChange: w.useCallback((Q) => {
          T.current = Q;
        }, []),
        children: /* @__PURE__ */ h.jsx(Xu, { registry: W ? te : null, children: /* @__PURE__ */ h.jsx(A, { ...ne, children: /* @__PURE__ */ h.jsx(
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
              fl,
              {
                asChild: !0,
                disableOutsidePointerEvents: p,
                onEscapeKeyDown: m,
                onPointerDownOutside: g,
                onFocusOutside: y,
                onInteractOutside: v,
                onDismiss: b,
                children: /* @__PURE__ */ h.jsx(
                  TO,
                  {
                    asChild: !0,
                    ...M,
                    dir: N.dir,
                    orientation: "vertical",
                    loop: s,
                    currentTabStopId: P,
                    onCurrentTabStopIdChange: z,
                    onEntryFocus: De(f, (Q) => {
                      N.isUsingKeyboardRef.current || Q.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ h.jsx(
                      ld,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": kS(C.open),
                        "data-radix-menu-content": "",
                        dir: N.dir,
                        ...E,
                        ...k,
                        ref: R,
                        style: { outline: "none", ...k.style },
                        onKeyDown: De(k.onKeyDown, (Q) => {
                          const K = Q.target.closest("[data-radix-menu-content]") === Q.currentTarget, ie = Q.ctrlKey || Q.altKey || Q.metaKey, Z = Q.key.length === 1;
                          K && (Q.key === "Tab" && Q.preventDefault(), !ie && Z && q(Q.key));
                          const ue = $.current;
                          if (Q.target !== ue || !HO.includes(Q.key)) return;
                          Q.preventDefault();
                          const fe = D().filter((ce) => !ce.disabled).map((ce) => ce.ref.current);
                          gS.includes(Q.key) && fe.reverse(), SS(fe);
                        }),
                        onBlur: De(t.onBlur, (Q) => {
                          Q.currentTarget.contains(Q.target) || (window.clearTimeout(V.current), H.current = "");
                        }),
                        onPointerMove: De(
                          t.onPointerMove,
                          Pu((Q) => {
                            const ae = Q.target, K = O.current !== Q.clientX;
                            if (Q.currentTarget.contains(ae) && K) {
                              const ie = Q.clientX > O.current ? "right" : "left";
                              L.current = ie, O.current = Q.clientX;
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
), kh = "MenuItem", jx = "menu.itemSelect", n6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ at(function(t, r) {
    const { disabled: i = !1, onSelect: s, ...a } = t, l = w.useRef(null), u = zm(kh, t.__scopeMenu), p = wS(kh, t.__scopeMenu), f = Ye(r, l), m = w.useRef(!1), g = /* @__PURE__ */ at(() => {
      const y = l.current;
      if (!i && y) {
        const v = new CustomEvent(jx, { bubbles: !0, cancelable: !0 });
        y.addEventListener(jx, (b) => s == null ? void 0 : s(b), { once: !0 }), vm(y, v), v.defaultPrevented ? m.current = !1 : u.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ h.jsx(
      r6,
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
          i || y.target !== y.currentTarget || p.searchRef.current !== "" && y.key === " " || LO.includes(y.key) && (y.currentTarget.click(), y.preventDefault());
        })
      }
    );
  }, "MenuItem")
), r6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ at(function(t, r) {
    const { __scopeMenu: i, disabled: s = !1, textValue: a, ...l } = t, u = wS(kh, i), p = vS(i), f = w.useRef(null), m = Ye(r, f), [g, y] = w.useState(!1), [v, b] = w.useState("");
    return w.useEffect(() => {
      const _ = f.current;
      _ && b((_.textContent ?? "").trim());
    }, [l.children]), /* @__PURE__ */ h.jsx(
      bh.ItemSlot,
      {
        scope: i,
        disabled: s,
        textValue: a ?? v,
        children: /* @__PURE__ */ h.jsx(AO, { asChild: !0, ...p, focusable: !s, children: /* @__PURE__ */ h.jsx(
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
              Pu((_) => {
                s ? u.onItemLeave(_) : (u.onItemEnter(_), _.defaultPrevented || _.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: De(
              t.onPointerLeave,
              Pu((_) => u.onItemLeave(_))
            ),
            onFocus: De(t.onFocus, () => y(!0)),
            onBlur: De(t.onBlur, () => y(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), o6 = "MenuRadioGroup", [IL, TL] = ji(
  o6,
  { value: void 0, onValueChange: /* @__PURE__ */ at(() => {
  }, "onValueChange") }
), i6 = "MenuItemIndicator", [DL, zL] = ji(
  i6,
  { checked: !1 }
), s6 = "MenuSub", [AL, OL] = ji(s6);
function kS(e) {
  return e ? "open" : "closed";
}
at(kS, "getOpenState");
function _S(e) {
  return e === "indeterminate";
}
at(_S, "isIndeterminate");
function a6(e) {
  return _S(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
at(a6, "getCheckedState");
function SS(e) {
  const t = document.activeElement;
  for (const r of e)
    if (r === t || (r.focus(), document.activeElement !== t)) return;
}
at(SS, "focusFirst");
function CS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
at(CS, "wrapArray");
function ES(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let l = CS(e, Math.max(a, 0));
  s.length === 1 && (l = l.filter((f) => f !== r));
  const p = l.find(
    (f) => f.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
at(ES, "getNextMatch");
function MS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, l = t.length - 1; a < t.length; l = a++) {
    const u = t[a], p = t[l], f = u.x, m = u.y, g = p.x, y = p.y;
    m > i != y > i && r < (g - f) * (i - m) / (y - m) + f && (s = !s);
  }
  return s;
}
at(MS, "isPointInPolygon");
function NS(e, t) {
  if (!t) return !1;
  const r = { x: e.clientX, y: e.clientY };
  return MS(r, t);
}
at(NS, "isPointerInGraceArea");
function Pu(e) {
  return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
at(Pu, "whenMouse");
var l6 = Object.defineProperty, gl = (e, t) => l6(e, "name", { value: t, configurable: !0 }), Am = "DropdownMenu", [c6, $L] = /* @__PURE__ */ Fn(
  Am,
  [yS]
), yl = yS(), [u6, PS] = c6(Am), d6 = /* @__PURE__ */ gl((e) => {
  const {
    __scopeDropdownMenu: t,
    children: r,
    dir: i,
    open: s,
    defaultOpen: a,
    onOpenChange: l,
    modal: u = !0
  } = e, p = yl(t), f = w.useRef(null), [m, g] = Gr({
    prop: s,
    defaultProp: a ?? !1,
    onChange: l,
    caller: Am
  });
  return /* @__PURE__ */ h.jsx(
    u6,
    {
      scope: t,
      triggerId: It(),
      triggerRef: f,
      contentId: It(),
      open: m,
      onOpenChange: g,
      onOpenToggle: w.useCallback(() => g((y) => !y), [g]),
      modal: u,
      children: /* @__PURE__ */ h.jsx(YO, { ...p, open: m, onOpenChange: g, dir: i, modal: u, children: r })
    }
  );
}, "DropdownMenu"), f6 = "DropdownMenuTrigger", p6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gl(function(t, r) {
    const { __scopeDropdownMenu: i, disabled: s = !1, ...a } = t, l = PS(f6, i), u = yl(i), p = Ye(r, l.triggerRef);
    return /* @__PURE__ */ h.jsx(GO, { asChild: !0, ...u, children: /* @__PURE__ */ h.jsx(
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
), h6 = /* @__PURE__ */ gl((e) => {
  const { __scopeDropdownMenu: t, ...r } = e, i = yl(t);
  return /* @__PURE__ */ h.jsx(KO, { ...i, ...r });
}, "DropdownMenuPortal"), m6 = "DropdownMenuContent", g6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gl(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = PS(m6, i), l = yl(i), u = w.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      ZO,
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
), y6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gl(function(t, r) {
    const { __scopeDropdownMenu: i, ...s } = t, a = yl(i);
    return /* @__PURE__ */ h.jsx(n6, { ...a, ...s, ref: r });
  }, "DropdownMenuItem")
), v6 = Object.defineProperty, Zr = (e, t) => v6(e, "name", { value: t, configurable: !0 }), Om = "Popover", [jS, LL] = /* @__PURE__ */ Fn(Om, [
  Lo
]), $m = Lo(), [x6, Ws] = jS(Om), w6 = /* @__PURE__ */ Zr((e) => {
  const {
    __scopePopover: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    modal: l = !1
  } = e, u = $m(t), p = w.useRef(null), [f, m] = w.useState(!1), [g, y] = w.useState(0), [v, b] = w.useState(0), [_, k] = Gr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Om
  });
  return /* @__PURE__ */ h.jsx(sd, { ...u, children: /* @__PURE__ */ h.jsx(
    x6,
    {
      scope: t,
      contentId: It(),
      titleId: It(),
      descriptionId: It(),
      titlePresent: g > 0,
      descriptionPresent: v > 0,
      setTitleCount: y,
      setDescriptionCount: b,
      triggerRef: p,
      open: _,
      onOpenChange: k,
      onOpenToggle: w.useCallback(() => k((C) => !C), [k]),
      hasCustomAnchor: f,
      onCustomAnchorAdd: w.useCallback(() => m(!0), []),
      onCustomAnchorRemove: w.useCallback(() => m(!1), []),
      modal: l,
      children: r
    }
  ) });
}, "Popover"), b6 = "PopoverTrigger", k6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Zr(function(t, r) {
    const { __scopePopover: i, ...s } = t, a = Ws(b6, i), l = $m(i), u = Ye(r, a.triggerRef), p = /* @__PURE__ */ h.jsx(
      Ge.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": a.open,
        "aria-controls": a.open ? a.contentId : void 0,
        "data-state": Lm(a.open),
        ...s,
        ref: u,
        onClick: De(t.onClick, a.onOpenToggle)
      }
    );
    return a.hasCustomAnchor ? p : /* @__PURE__ */ h.jsx(ad, { asChild: !0, ...l, children: p });
  }, "PopoverTrigger")
), RS = "PopoverPortal", [_6, S6] = jS(RS, {
  forceMount: void 0
}), C6 = /* @__PURE__ */ Zr((e) => {
  const { __scopePopover: t, forceMount: r, children: i, container: s } = e, a = Ws(RS, t);
  return /* @__PURE__ */ h.jsx(_6, { scope: t, forceMount: r, children: /* @__PURE__ */ h.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ h.jsx(pl, { asChild: !0, container: s, children: i }) }) });
}, "PopoverPortal"), tl = "PopoverContent", E6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zr(function(t, r) {
    const i = S6(tl, t.__scopePopover), { forceMount: s = i.forceMount, ...a } = t, l = Ws(tl, t.__scopePopover);
    return /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: l.modal ? /* @__PURE__ */ h.jsx(N6, { ...a, ref: r }) : /* @__PURE__ */ h.jsx(P6, { ...a, ref: r }) });
  }, "PopoverContent")
), M6 = /* @__PURE__ */ or("PopoverContent.RemoveScroll"), N6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zr(function(t, r) {
    const i = Ws(tl, t.__scopePopover), s = w.useRef(null), a = Ye(r, s), l = w.useRef(!1), { nodes: u, registry: p } = qu();
    return w.useEffect(() => {
      const f = s.current;
      if (f) return Zu(f);
    }, []), /* @__PURE__ */ h.jsx(
      hl,
      {
        as: M6,
        allowPinchZoom: !0,
        shards: w.useMemo(
          () => [s, ...u.map((f) => ({ current: f }))],
          [s, u]
        ),
        children: /* @__PURE__ */ h.jsx(
          IS,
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
), P6 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Zr(function(t, r) {
    const i = Ws(tl, t.__scopePopover), s = w.useRef(!1), a = w.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      IS,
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
), IS = /* @__PURE__ */ w.forwardRef(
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
      branchRegistry: b,
      ..._
    } = t, k = Ws(tl, i), C = $m(i), [N, E] = w.useState(null), M = Ye(r, E);
    return Ku(N), Vs(), /* @__PURE__ */ h.jsx(Xu, { registry: b, children: /* @__PURE__ */ h.jsx(
      Gu,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: v,
        onMountAutoFocus: a,
        onUnmountAutoFocus: l,
        children: /* @__PURE__ */ h.jsx(
          fl,
          {
            asChild: !0,
            disableOutsidePointerEvents: u,
            onInteractOutside: g,
            onEscapeKeyDown: p,
            onPointerDownOutside: f,
            onFocusOutside: m,
            onDismiss: () => k.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ h.jsx(
              ld,
              {
                "data-state": Lm(k.open),
                role: "dialog",
                id: k.contentId,
                "aria-labelledby": k.titlePresent ? k.titleId : void 0,
                "aria-describedby": k.descriptionPresent ? TS(y, k.descriptionId) : y,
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
Zr(Lm, "getState");
function TS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Zr(TS, "concatAriaDescribedby");
var j6 = Object.defineProperty, R6 = (e, t) => j6(e, "name", { value: t, configurable: !0 });
function _h(e, [t, r]) {
  return Math.min(r, Math.max(t, e));
}
R6(_h, "clamp");
var I6 = Object.defineProperty, T6 = (e, t) => I6(e, "name", { value: t, configurable: !0 }), DS = Object.freeze({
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
}), D6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ T6(function(t, r) {
    return /* @__PURE__ */ h.jsx(
      Ge.span,
      {
        ...t,
        ref: r,
        style: { ...DS, ...t.style }
      }
    );
  }, "VisuallyHidden")
), z6 = Object.defineProperty, et = (e, t) => z6(e, "name", { value: t, configurable: !0 }), Rx = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, A6 = {
  RTL: "rtl"
}, O6 = [" ", "Enter", "ArrowUp", "ArrowDown"], $6 = [" ", "Enter"], Os = "Select", [fd, Fm, L6] = /* @__PURE__ */ Ju(Os), [Ri, FL] = /* @__PURE__ */ Fn(Os, [
  L6,
  Lo
]), Hm = Lo(), [F6, Fo] = Ri(Os), [H6, V6] = Ri(Os);
function zS(e) {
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
    form: b,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: _
  } = e, k = Hm(t), [C, N] = w.useState(null), [E, M] = w.useState(null), [D, P] = w.useState(!1), z = ed(f), [$, F] = Gr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: a,
    caller: Os
  }), [J, Y] = Gr({
    prop: l,
    defaultProp: u,
    onChange: p,
    caller: Os
  }), te = w.useRef(null), W = w.useRef(!1), [R, V] = w.useState(null), H = /* @__PURE__ */ et((Q) => {
    V({
      value: Q,
      hasConsumerStoppedPropagation: W.current
    }), Y(Q);
  }, "handleUserSelect"), U = w.useRef(J);
  w.useEffect(() => {
    const Q = b ? C == null ? void 0 : C.ownerDocument.getElementById(b) : C == null ? void 0 : C.form;
    if (Q instanceof HTMLFormElement) {
      const ae = /* @__PURE__ */ et(() => Y(U.current), "reset");
      return Q.addEventListener("reset", ae), () => Q.removeEventListener("reset", ae);
    }
  }, [b, C, Y]);
  const T = C ? !!b || !!C.closest("form") : !0, [L, O] = w.useState(/* @__PURE__ */ new Set()), I = It(), A = Array.from(L).map((Q) => Q.props.value).join(";"), ne = w.useCallback((Q) => {
    O((ae) => new Set(ae).add(Q));
  }, []), q = w.useCallback((Q) => {
    O((ae) => {
      const K = new Set(ae);
      return K.delete(Q), K;
    });
  }, []), X = {
    required: v,
    trigger: C,
    onTriggerChange: N,
    valueNode: E,
    onValueNodeChange: M,
    valueNodeHasChildren: D,
    onValueNodeHasChildrenChange: P,
    contentId: I,
    value: J,
    onValueChange: Y,
    hasConsumerStoppedPropagationRef: W,
    userSelection: R,
    onUserSelect: H,
    open: $,
    onOpenChange: F,
    dir: z,
    triggerPointerDownPosRef: te,
    disabled: y,
    name: m,
    autoComplete: g,
    form: b,
    nativeOptions: L,
    nativeSelectKey: A,
    isFormControl: T
  };
  return /* @__PURE__ */ h.jsx(sd, { ...k, children: /* @__PURE__ */ h.jsx(F6, { scope: t, ...X, children: /* @__PURE__ */ h.jsx(fd.Provider, { scope: t, children: /* @__PURE__ */ h.jsx(
    H6,
    {
      scope: t,
      onNativeOptionAdd: ne,
      onNativeOptionRemove: q,
      children: $S(_) ? _(X) : r
    }
  ) }) }) });
}
et(zS, "SelectProvider");
var B6 = /* @__PURE__ */ et((e) => {
  const { __scopeSelect: t, children: r, ...i } = e;
  return /* @__PURE__ */ h.jsx(
    zS,
    {
      __scopeSelect: t,
      ...i,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ h.jsx(
          p8,
          {
            __scopeSelect: t
          }
        ) : null
      ] })
    }
  );
}, "Select"), U6 = "SelectTrigger", W6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, disabled: s = !1, ...a } = t, l = Hm(i), u = Fo(U6, i), p = u.disabled || s, f = Ye(r, u.onTriggerChange), m = Fm(i), g = w.useRef("touch"), [y, v, b] = Vm((k) => {
      const C = m().filter((M) => !M.disabled), N = C.find((M) => M.value === u.value), E = Bm(C, k, N);
      E !== void 0 && u.onUserSelect(E.value);
    }), _ = /* @__PURE__ */ et((k) => {
      p || (u.onOpenChange(!0), b()), k && (u.triggerPointerDownPosRef.current = {
        x: Math.round(k.pageX),
        y: Math.round(k.pageY)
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
        "data-placeholder": vl(u.value) ? "" : void 0,
        ...a,
        ref: f,
        onClick: De(a.onClick, (k) => {
          k.currentTarget.focus(), g.current !== "mouse" && _(k);
        }),
        onPointerDown: De(a.onPointerDown, (k) => {
          g.current = k.pointerType;
          const C = k.target;
          C.hasPointerCapture(k.pointerId) && C.releasePointerCapture(k.pointerId), k.button === 0 && k.ctrlKey === !1 && k.pointerType === "mouse" && (_(k), k.preventDefault());
        }),
        onKeyDown: De(a.onKeyDown, (k) => {
          const C = y.current !== "";
          !(k.ctrlKey || k.altKey || k.metaKey) && k.key.length === 1 && (u.hasConsumerStoppedPropagationRef.current = k.isPropagationStopped(), v(k.key)), !(C && k.key === " ") && O6.includes(k.key) && (_(), k.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), Y6 = "SelectValue", G6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, children: l, placeholder: u = "", ...p } = t, f = Fo(Y6, i), { onValueNodeHasChildrenChange: m } = f, g = l !== void 0, y = Ye(r, f.onValueNodeChange);
    wt(() => {
      m(g);
    }, [m, g]);
    const v = vl(f.value);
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
), X6 = "SelectPortal", [q6, K6] = Ri(X6, {
  forceMount: void 0
}), Q6 = /* @__PURE__ */ et((e) => {
  const { __scopeSelect: t, forceMount: r, ...i } = e;
  return /* @__PURE__ */ h.jsx(q6, { scope: e.__scopeSelect, forceMount: r, children: /* @__PURE__ */ h.jsx(pl, { asChild: !0, ...i }) });
}, "SelectPortal"), Ci = "SelectContent", Z6 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const i = K6(Ci, t.__scopeSelect), { forceMount: s = i.forceMount, ...a } = t, l = Fo(Ci, t.__scopeSelect), [u, p] = w.useState();
    return wt(() => {
      p(new DocumentFragment());
    }, []), /* @__PURE__ */ h.jsx(Sr, { present: s || l.open, children: ({ present: f }) => f ? /* @__PURE__ */ h.jsx(t8, { ...a, ref: r }) : /* @__PURE__ */ h.jsx(J6, { ...a, fragment: u }) });
  }, "SelectContent")
), J6 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const { __scopeSelect: i, children: s, fragment: a } = t;
  return a ? Fs.createPortal(
    /* @__PURE__ */ h.jsx(AS, { scope: i, children: /* @__PURE__ */ h.jsx(fd.Slot, { scope: i, children: /* @__PURE__ */ h.jsx("div", { ref: r, children: s }) }) }),
    a
  ) : null;
}, "SelectContentFragment")), Kn = 10, [AS, pd] = Ri(Ci), e8 = /* @__PURE__ */ or("SelectContent.RemoveScroll"), t8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i } = t, {
      position: s = Rx.ItemAligned,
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
      collisionPadding: b,
      sticky: _,
      hideWhenDetached: k,
      avoidCollisions: C,
      //
      ...N
    } = t, E = Fo(Ci, i), [M, D] = w.useState(null), [P, z] = w.useState(null), $ = Ye(r, D), [F, J] = w.useState(null), [Y, te] = w.useState(
      null
    ), W = Fm(i), [R, V] = w.useState(!1), H = w.useRef(!1), U = w.useRef(!1), T = w.useRef(!1);
    w.useEffect(() => {
      if (M) return Zu(M);
    }, [M]), Vs();
    const L = w.useCallback(
      (Z) => {
        const [ue, ...le] = W().map((ye) => ye.ref.current), [fe] = le.slice(-1), ce = document.activeElement;
        for (const ye of Z)
          if (ye === ce || (ye == null || ye.scrollIntoView({ block: "nearest" }), ye === ue && P && (P.scrollTop = 0), ye === fe && P && (P.scrollTop = P.scrollHeight), ye == null || ye.focus(), document.activeElement !== ce)) return;
      },
      [W, P]
    ), O = w.useCallback(
      () => L([F, M]),
      [L, F, M]
    );
    w.useEffect(() => {
      R && O();
    }, [R, O]);
    const { onOpenChange: I, triggerPointerDownPosRef: A } = E;
    w.useEffect(() => {
      if (M) {
        let Z = { x: 0, y: 0 };
        const ue = /* @__PURE__ */ et((fe) => {
          var ce, ye;
          Z = {
            x: Math.abs(Math.round(fe.pageX) - (((ce = A.current) == null ? void 0 : ce.x) ?? 0)),
            y: Math.abs(Math.round(fe.pageY) - (((ye = A.current) == null ? void 0 : ye.y) ?? 0))
          };
        }, "handlePointerMove"), le = /* @__PURE__ */ et((fe) => {
          Z.x <= 10 && Z.y <= 10 ? fe.preventDefault() : fe.composedPath().includes(M) || I(!1), document.removeEventListener("pointermove", ue), A.current = null;
        }, "handlePointerUp");
        return A.current !== null && (document.addEventListener("pointermove", ue), document.addEventListener("pointerup", le, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", ue), document.removeEventListener("pointerup", le, { capture: !0 });
        };
      }
    }, [M, I, A]), w.useEffect(() => {
      const Z = /* @__PURE__ */ et(() => I(!1), "close");
      return window.addEventListener("blur", Z), window.addEventListener("resize", Z), () => {
        window.removeEventListener("blur", Z), window.removeEventListener("resize", Z);
      };
    }, [I]);
    const [ne, q] = Vm((Z) => {
      const ue = W().filter((ce) => !ce.disabled), le = ue.find((ce) => ce.ref.current === document.activeElement), fe = Bm(ue, Z, le);
      fe && setTimeout(() => {
        var ce;
        return (ce = fe.ref.current) == null ? void 0 : ce.focus();
      });
    }), X = w.useCallback(
      (Z, ue, le) => {
        const fe = !U.current;
        fe && (U.current = !0);
        const ce = !H.current && !le;
        E.value !== void 0 && E.value === ue || ce ? (J(Z), ce && (H.current = !0)) : fe && J(Z);
      },
      [E.value]
    ), Q = w.useCallback(() => M == null ? void 0 : M.focus(), [M]), ae = w.useCallback(
      (Z, ue, le) => {
        if (!Z) return;
        const fe = !T.current;
        fe && (T.current = !0);
        const ce = !H.current && !le;
        (E.value !== void 0 && E.value === ue || ce || fe) && te(Z);
      },
      [E.value]
    ), K = s === Rx.Popper ? Ix : n8, ie = K === Ix ? {
      side: p,
      sideOffset: f,
      align: m,
      alignOffset: g,
      arrowPadding: y,
      collisionBoundary: v,
      collisionPadding: b,
      sticky: _,
      hideWhenDetached: k,
      avoidCollisions: C
    } : {};
    return /* @__PURE__ */ h.jsx(
      AS,
      {
        scope: i,
        content: M,
        viewport: P,
        onViewportChange: z,
        itemRefCallback: X,
        selectedItem: F,
        onItemLeave: Q,
        itemTextRefCallback: ae,
        focusSelectedItem: O,
        selectedItemText: Y,
        position: s,
        isPositioned: R,
        searchRef: ne,
        children: /* @__PURE__ */ h.jsx(hl, { as: e8, allowPinchZoom: !0, children: /* @__PURE__ */ h.jsx(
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
              fl,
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
                    ...N,
                    ...ie,
                    onPlaced: () => V(!0),
                    ref: $,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...N.style
                    },
                    onKeyDown: De(N.onKeyDown, (Z) => {
                      const ue = Z.ctrlKey || Z.altKey || Z.metaKey;
                      if (Z.key === "Tab" && Z.preventDefault(), !ue && Z.key.length === 1 && q(Z.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(Z.key)) {
                        let fe = W().filter((ce) => !ce.disabled).map((ce) => ce.ref.current);
                        if (["ArrowUp", "End"].includes(Z.key) && (fe = fe.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(Z.key)) {
                          const ce = Z.target, ye = fe.indexOf(ce);
                          fe = fe.slice(ye + 1);
                        }
                        setTimeout(() => L(fe)), Z.preventDefault();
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
), n8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const { __scopeSelect: i, onPlaced: s, ...a } = t, l = Fo(Ci, i), u = pd(Ci, i), [p, f] = w.useState(null), [m, g] = w.useState(null), y = Ye(r, g), v = Fm(i), b = w.useRef(!1), _ = w.useRef(!0), { viewport: k, selectedItem: C, selectedItemText: N, focusSelectedItem: E } = u, M = w.useCallback(() => {
    if (l.trigger && l.valueNode && p && m && k && C && N) {
      const $ = l.trigger.getBoundingClientRect(), F = m.getBoundingClientRect(), J = l.valueNode.getBoundingClientRect(), Y = N.getBoundingClientRect();
      if (l.dir !== A6.RTL) {
        const le = Y.left - F.left, fe = J.left - le, ce = $.left - fe, ye = $.width + ce, Re = Math.max(ye, F.width), Ae = window.innerWidth - Kn, Je = _h(fe, [
          Kn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Kn, Ae - Re)
        ]);
        p.style.minWidth = ye + "px", p.style.left = Je + "px";
      } else {
        const le = F.right - Y.right, fe = window.innerWidth - J.right - le, ce = window.innerWidth - $.right - fe, ye = $.width + ce, Re = Math.max(ye, F.width), Ae = window.innerWidth - Kn, Je = _h(fe, [
          Kn,
          Math.max(Kn, Ae - Re)
        ]);
        p.style.minWidth = ye + "px", p.style.right = Je + "px";
      }
      const te = v(), W = window.innerHeight - Kn * 2, R = k.scrollHeight, V = window.getComputedStyle(m), H = parseInt(V.borderTopWidth, 10), U = parseInt(V.paddingTop, 10), T = parseInt(V.borderBottomWidth, 10), L = parseInt(V.paddingBottom, 10), O = H + U + R + L + T, I = Math.min(C.offsetHeight * 5, O), A = window.getComputedStyle(k), ne = parseInt(A.paddingTop, 10), q = parseInt(A.paddingBottom, 10), X = $.top + $.height / 2 - Kn, Q = W - X, ae = C.offsetHeight / 2, K = C.offsetTop + ae, ie = H + U + K, Z = O - ie;
      if (ie <= X) {
        const le = te.length > 0 && C === te[te.length - 1].ref.current;
        p.style.bottom = "0px";
        const fe = m.clientHeight - k.offsetTop - k.offsetHeight, ce = Math.max(
          Q,
          ae + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (le ? q : 0) + fe + T
        ), ye = ie + ce;
        p.style.height = ye + "px";
      } else {
        const le = te.length > 0 && C === te[0].ref.current;
        p.style.top = "0px";
        const ce = Math.max(
          X,
          H + k.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (le ? ne : 0) + ae
        ) + Z;
        p.style.height = ce + "px", k.scrollTop = ie - X + k.offsetTop;
      }
      p.style.margin = `${Kn}px 0`, p.style.minHeight = I + "px", p.style.maxHeight = W + "px", s == null || s(), requestAnimationFrame(() => b.current = !0);
    }
  }, [
    v,
    l.trigger,
    l.valueNode,
    p,
    m,
    k,
    C,
    N,
    l.dir,
    s
  ]);
  wt(() => M(), [M]);
  const [D, P] = w.useState();
  wt(() => {
    m && P(window.getComputedStyle(m).zIndex);
  }, [m]);
  const z = w.useCallback(
    ($) => {
      $ && _.current === !0 && (M(), E == null || E(), _.current = !1);
    },
    [M, E]
  );
  return /* @__PURE__ */ h.jsx(
    r8,
    {
      scope: i,
      contentWrapper: p,
      shouldExpandOnScrollRef: b,
      onScrollButtonChange: z,
      children: /* @__PURE__ */ h.jsx(
        "div",
        {
          ref: f,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: D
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
}, "SelectItemAlignedPosition")), Ix = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ et(function(t, r) {
  const {
    __scopeSelect: i,
    align: s = "start",
    collisionPadding: a = Kn,
    ...l
  } = t, u = Hm(i);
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
}, "SelectPopperPosition")), [r8, o8] = Ri(Ci, {}), Tx = "SelectViewport", i8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, nonce: s, ...a } = t, l = pd(Tx, i), u = o8(Tx, i), p = Ye(r, l.onViewportChange), f = w.useRef(0);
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
              const b = Math.abs(f.current - g.scrollTop);
              if (b > 0) {
                const _ = window.innerHeight - Kn * 2, k = parseFloat(y.style.minHeight), C = parseFloat(y.style.height), N = Math.max(k, C);
                if (N < _) {
                  const E = N + b, M = Math.min(_, E), D = E - M;
                  y.style.height = M + "px", y.style.bottom === "0px" && (g.scrollTop = D > 0 ? D : 0, y.style.justifyContent = "flex-end");
                }
              }
            }
            f.current = g.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), s8 = "SelectGroup", [HL, VL] = Ri(s8), Sh = "SelectItem", [a8, OS] = Ri(Sh), l8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const {
      __scopeSelect: i,
      value: s,
      disabled: a = !1,
      textValue: l,
      ...u
    } = t, p = Fo(Sh, i), f = pd(Sh, i), m = p.value === s, [g, y] = w.useState(l ?? ""), [v, b] = w.useState(!1), _ = Ln(
      (M) => {
        var D;
        return (D = f.itemRefCallback) == null ? void 0 : D.call(f, M, s, a);
      }
    ), k = Ye(r, _), C = It(), N = w.useRef("touch");
    function E(M) {
      p.hasConsumerStoppedPropagationRef.current = M.isPropagationStopped(), p.onUserSelect(s), p.onOpenChange(!1);
    }
    return et(E, "handleSelect"), /* @__PURE__ */ h.jsx(
      a8,
      {
        scope: i,
        value: s,
        disabled: a,
        textId: C,
        isSelected: m,
        onItemTextChange: w.useCallback((M) => {
          y((D) => D || ((M == null ? void 0 : M.textContent) ?? "").trim());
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
                ref: k,
                onFocus: De(u.onFocus, () => b(!0)),
                onBlur: De(u.onBlur, () => b(!1)),
                onClick: De(u.onClick, (M) => {
                  a || N.current !== "mouse" && E(M);
                }),
                onPointerUp: De(u.onPointerUp, (M) => {
                  a || N.current === "mouse" && E(M);
                }),
                onPointerDown: De(u.onPointerDown, (M) => {
                  N.current = M.pointerType;
                }),
                onPointerMove: De(u.onPointerMove, (M) => {
                  var D;
                  N.current = M.pointerType, a ? (D = f.onItemLeave) == null || D.call(f) : N.current === "mouse" && M.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: De(u.onPointerLeave, (M) => {
                  var D;
                  M.currentTarget === document.activeElement && ((D = f.onItemLeave) == null || D.call(f));
                }),
                onKeyDown: De(u.onKeyDown, (M) => {
                  var P;
                  a || M.target !== M.currentTarget || ((P = f.searchRef) == null ? void 0 : P.current) !== "" && M.key === " " || ($6.includes(M.key) && E(M), M.key === " " && M.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Wc = "SelectItemText", c8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, className: s, style: a, ...l } = t, u = Fo(Wc, i), p = pd(Wc, i), f = OS(Wc, i), m = V6(Wc, i), [g, y] = w.useState(null), v = Ln(
      (E) => {
        var M;
        return (M = p.itemTextRefCallback) == null ? void 0 : M.call(p, E, f.value, f.disabled);
      }
    ), b = Ye(
      r,
      y,
      f.onItemTextChange,
      v
    ), _ = g == null ? void 0 : g.textContent, k = w.useMemo(
      () => /* @__PURE__ */ h.jsx("option", { value: f.value, disabled: f.disabled, children: _ }, f.value),
      [f.disabled, f.value, _]
    ), { onNativeOptionAdd: C, onNativeOptionRemove: N } = m;
    return wt(() => (C(k), () => N(k)), [C, N, k]), /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
      /* @__PURE__ */ h.jsx(Ge.span, { id: f.textId, ...l, ref: b }),
      f.isSelected && u.valueNode && !u.valueNodeHasChildren && !vl(u.value) ? Fs.createPortal(l.children, u.valueNode) : null
    ] });
  }, "SelectItemText")
), u8 = "SelectItemIndicator", d8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function(t, r) {
    const { __scopeSelect: i, ...s } = t;
    return OS(u8, i).isSelected ? /* @__PURE__ */ h.jsx(Ge.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), f8 = "SelectBubbleInput", p8 = /* @__PURE__ */ w.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ et(function({ __scopeSelect: t, ...r }, i) {
    const s = Fo(f8, t), { value: a, onValueChange: l, required: u, disabled: p, name: f, autoComplete: m, form: g, userSelection: y } = s, { nativeOptions: v, nativeSelectKey: b } = s, _ = w.useRef(null), k = Ye(i, _), C = a ?? "", N = w.useRef(C), E = w.useRef(y), M = w.useRef(!1), D = Array.from(v).some(
      (P) => (P.props.value ?? "") === ""
    );
    return w.useEffect(() => {
      const P = _.current;
      if (!P) return;
      const z = window.HTMLSelectElement.prototype, F = Object.getOwnPropertyDescriptor(
        z,
        "value"
      ).set, J = y !== null && y !== E.current;
      E.current = y;
      const Y = N.current !== C;
      N.current = C;
      const te = J && Y;
      if (J && !Y && y.value !== C && !y.hasConsumerStoppedPropagation && F) {
        M.current = !0;
        try {
          F.call(P, y.value), P.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          M.current = !1, F.call(P, C);
        }
        return;
      }
      const W = te && !y.hasConsumerStoppedPropagation;
      if (Y && F) {
        const R = new Event("change", { bubbles: W });
        F.call(P, C), P.dispatchEvent(R);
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
          M.current || l(P.target.value);
        },
        ...r,
        style: { ...DS, ...r.style },
        ref: k,
        defaultValue: C,
        children: [
          vl(a) && !D ? /* @__PURE__ */ h.jsx("option", { value: "" }) : null,
          Array.from(v)
        ]
      },
      b
    );
  }, "SelectBubbleInput")
);
function $S(e) {
  return typeof e == "function";
}
et($S, "isFunction");
function vl(e) {
  return e === "" || e === void 0;
}
et(vl, "shouldShowPlaceholder");
function Vm(e) {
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
et(Vm, "useTypeaheadSearch");
function Bm(e, t, r) {
  const s = t.length > 1 && Array.from(t).every((f) => f === t[0]) ? t[0] : t, a = r ? e.indexOf(r) : -1;
  let l = LS(e, Math.max(a, 0));
  s.length === 1 && (l = l.filter((f) => f !== r));
  const p = l.find(
    (f) => f.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return p !== r ? p : void 0;
}
et(Bm, "findNextItem");
function LS(e, t) {
  return e.map((r, i) => e[(t + i) % e.length]);
}
et(LS, "wrapArray");
var h8 = Object.defineProperty, To = (e, t) => h8(e, "name", { value: t, configurable: !0 }), Um = "Switch", [m8, BL] = /* @__PURE__ */ Fn(Um), [g8, Wm] = m8(Um);
function FS(e) {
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
    caller: Um
  }), [b, _] = w.useState(null), [k, C] = w.useState(null), [N, E] = w.useState(null), M = b ? !!l || !!b.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !0
  ), D = {
    checked: y,
    setChecked: v,
    disabled: a,
    control: b,
    setControl: _,
    name: u,
    form: l,
    value: m,
    userClick: N,
    onUserClick: E,
    required: f,
    defaultChecked: s,
    isFormControl: M,
    bubbleInput: k,
    setBubbleInput: C
  };
  return /* @__PURE__ */ h.jsx(g8, { scope: t, ...D, children: HS(g) ? g(D) : i });
}
To(FS, "SwitchProvider");
var y8 = "SwitchTrigger", v8 = /* @__PURE__ */ w.forwardRef(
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
      isFormControl: b,
      bubbleInput: _
    } = Wm(y8, t), k = Ye(s, g), C = w.useRef(f);
    return w.useEffect(() => {
      const N = l ? a == null ? void 0 : a.ownerDocument.getElementById(l) : a == null ? void 0 : a.form;
      if (N instanceof HTMLFormElement) {
        const E = /* @__PURE__ */ To(() => y(C.current), "reset");
        return N.addEventListener("reset", E), () => N.removeEventListener("reset", E);
      }
    }, [a, l, y]), /* @__PURE__ */ h.jsx(
      Ge.button,
      {
        type: "button",
        role: "switch",
        "aria-checked": f,
        "aria-required": m,
        "data-state": Ym(f),
        "data-disabled": p ? "" : void 0,
        disabled: p,
        value: u,
        ...i,
        ref: k,
        onClick: De(r, (N) => {
          const E = N.isPropagationStopped();
          v({ requestedChecked: !f, hasConsumerStoppedPropagation: E }), y((M) => !M), _ && b && (E || N.stopPropagation());
        })
      }
    );
  }, "SwitchTrigger")
), x8 = /* @__PURE__ */ w.forwardRef(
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
      FS,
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
            v8,
            {
              ...y,
              ref: r,
              __scopeSwitch: i
            }
          ),
          v && /* @__PURE__ */ h.jsx(
            _8,
            {
              __scopeSwitch: i
            }
          )
        ] })
      }
    );
  }, "Switch")
), w8 = "SwitchThumb", b8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ To(function(t, r) {
    const { __scopeSwitch: i, ...s } = t, a = Wm(w8, i);
    return /* @__PURE__ */ h.jsx(
      Ge.span,
      {
        "data-state": Ym(a.checked),
        "data-disabled": a.disabled ? "" : void 0,
        ...s,
        ref: r
      }
    );
  }, "SwitchThumb")
), k8 = "SwitchBubbleInput", _8 = /* @__PURE__ */ w.forwardRef(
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
      bubbleInput: b,
      setBubbleInput: _
    } = Wm(k8, t), k = Ye(s, _), C = Rm(a), N = w.useRef(!1), E = w.useRef(u), M = w.useRef(l), D = w.useRef(null);
    w.useEffect(() => {
      const z = b;
      if (!z) return;
      const $ = window.HTMLInputElement.prototype, J = Object.getOwnPropertyDescriptor(
        $,
        "checked"
      ).set;
      if (!J)
        return;
      const Y = E.current !== u;
      E.current = u;
      const te = l !== null && l !== M.current;
      if (M.current = l, te)
        D.current = Y ? null : l, Y && J.call(z, u), z.dispatchEvent(
          new Event("click", { bubbles: !l.hasConsumerStoppedPropagation })
        );
      else if (Y) {
        const W = D.current;
        D.current = null;
        const R = (W == null ? void 0 : W.requestedChecked) === u;
        N.current = !0, J.call(z, u), z.dispatchEvent(
          new Event("click", {
            bubbles: !(R && W.hasConsumerStoppedPropagation)
          })
        ), N.current = !1;
      }
    }, [b, u, l]);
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
        ref: k,
        onClick: De(r, (z) => {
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
function HS(e) {
  return typeof e == "function";
}
To(HS, "isFunction");
function Ym(e) {
  return e ? "checked" : "unchecked";
}
To(Ym, "getState");
var S8 = Object.defineProperty, Rt = (e, t) => S8(e, "name", { value: t, configurable: !0 }), [Gm, UL] = /* @__PURE__ */ Fn("Tooltip", [
  Lo
]), Xm = Lo(), C8 = "TooltipProvider", E8 = 700, Ch = "tooltip.open", [M8, qm] = Gm(C8), N8 = /* @__PURE__ */ Rt((e) => {
  const {
    __scopeTooltip: t,
    delayDuration: r = E8,
    skipDelayDuration: i = 300,
    disableHoverableContent: s = !1,
    children: a
  } = e, l = w.useRef(!0), u = w.useRef(!1), p = w.useRef(0);
  return w.useEffect(() => {
    const f = p.current;
    return () => window.clearTimeout(f);
  }, []), /* @__PURE__ */ h.jsx(
    M8,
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
}, "TooltipProvider"), Eh = "Tooltip", [P8, xl] = Gm(Eh), j8 = /* @__PURE__ */ Rt((e) => {
  const {
    __scopeTooltip: t,
    children: r,
    open: i,
    defaultOpen: s,
    onOpenChange: a,
    disableHoverableContent: l,
    delayDuration: u
  } = e, p = qm(Eh, e.__scopeTooltip), f = Xm(t), [m, g] = w.useState(null), [y, v] = w.useState(void 0), b = It(), _ = w.useRef(0), k = l ?? p.disableHoverableContent, C = u ?? p.delayDuration, N = w.useRef(!1), [E, M] = Gr({
    prop: i,
    defaultProp: s ?? !1,
    onChange: /* @__PURE__ */ Rt((J) => {
      J ? (p.onOpen(), document.dispatchEvent(new CustomEvent(Ch))) : p.onClose(), a == null || a(J);
    }, "onChange"),
    caller: Eh
  }), D = w.useMemo(() => E ? N.current ? "delayed-open" : "instant-open" : "closed", [E]), P = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, N.current = !1, M(!0);
  }, [M]), z = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = 0, M(!1);
  }, [M]), $ = w.useCallback(() => {
    window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      N.current = !0, M(!0), _.current = 0;
    }, C);
  }, [C, M]);
  w.useEffect(() => () => {
    _.current && (window.clearTimeout(_.current), _.current = 0);
  }, []);
  const F = y ?? b;
  return /* @__PURE__ */ h.jsx(sd, { ...f, children: /* @__PURE__ */ h.jsx(
    P8,
    {
      scope: t,
      contentId: F,
      setContentId: v,
      open: E,
      stateAttribute: D,
      trigger: m,
      onTriggerChange: g,
      onTriggerEnter: w.useCallback(() => {
        p.isOpenDelayedRef.current ? $() : P();
      }, [p.isOpenDelayedRef, $, P]),
      onTriggerLeave: w.useCallback(() => {
        k ? z() : (window.clearTimeout(_.current), _.current = 0);
      }, [z, k]),
      onOpen: P,
      onClose: z,
      disableHoverableContent: k,
      children: r
    }
  ) });
}, "Tooltip"), Dx = "TooltipTrigger", R8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Rt(function(t, r) {
    const { __scopeTooltip: i, "aria-describedby": s, ...a } = t, l = xl(Dx, i), u = qm(Dx, i), p = Xm(i), f = w.useRef(null), m = Ye(r, f, l.onTriggerChange), g = w.useRef(!1), y = w.useRef(!1), v = w.useCallback(() => g.current = !1, []);
    return w.useEffect(() => () => document.removeEventListener("pointerup", v), [v]), /* @__PURE__ */ h.jsx(ad, { asChild: !0, ...p, children: /* @__PURE__ */ h.jsx(
      Ge.button,
      {
        "aria-describedby": l.open ? KS(s, l.contentId) : s,
        "data-state": l.stateAttribute,
        ...a,
        ref: m,
        onPointerMove: De(t.onPointerMove, (b) => {
          b.pointerType !== "touch" && !y.current && !u.isPointerInTransitRef.current && (l.onTriggerEnter(), y.current = !0);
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
), VS = "TooltipPortal", [I8, T8] = Gm(VS, {
  forceMount: void 0
}), D8 = /* @__PURE__ */ Rt((e) => {
  const { __scopeTooltip: t, forceMount: r, children: i, container: s } = e, a = xl(VS, t);
  return /* @__PURE__ */ h.jsx(I8, { scope: t, forceMount: r, children: /* @__PURE__ */ h.jsx(Sr, { present: r || a.open, children: /* @__PURE__ */ h.jsx(pl, { asChild: !0, container: s, children: i }) }) });
}, "TooltipPortal"), nl = "TooltipContent", z8 = /* @__PURE__ */ w.forwardRef(
  /* @__PURE__ */ Rt(function(t, r) {
    const i = T8(nl, t.__scopeTooltip), { forceMount: s = i.forceMount, side: a = "top", ...l } = t, u = xl(nl, t.__scopeTooltip);
    return /* @__PURE__ */ h.jsx(Sr, { present: s || u.open, children: u.disableHoverableContent ? /* @__PURE__ */ h.jsx(BS, { side: a, ...l, ref: r }) : /* @__PURE__ */ h.jsx(A8, { side: a, ...l, ref: r }) });
  }, "TooltipContent")
), A8 = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ Rt(function(t, r) {
  const i = xl(nl, t.__scopeTooltip), s = qm(nl, t.__scopeTooltip), a = w.useRef(null), l = Ye(r, a), [u, p] = w.useState(null), { trigger: f, onClose: m } = i, g = a.current, { onPointerInTransitChange: y } = s, v = w.useCallback(() => {
    p(null), y(!1);
  }, [y]), b = w.useCallback(
    (_, k) => {
      const C = _.currentTarget, N = { x: _.clientX, y: _.clientY }, E = US(N, C.getBoundingClientRect()), M = WS(N, E), D = YS(k.getBoundingClientRect()), P = XS([...M, ...D]);
      p(P), y(!0);
    },
    [y]
  );
  return w.useEffect(() => () => v(), [v]), w.useEffect(() => {
    if (f && g) {
      const _ = /* @__PURE__ */ Rt((C) => b(C, g), "handleTriggerLeave"), k = /* @__PURE__ */ Rt((C) => b(C, f), "handleContentLeave");
      return f.addEventListener("pointerleave", _), g.addEventListener("pointerleave", k), () => {
        f.removeEventListener("pointerleave", _), g.removeEventListener("pointerleave", k);
      };
    }
  }, [f, g, b, v]), w.useEffect(() => {
    if (u) {
      const _ = /* @__PURE__ */ Rt((k) => {
        const C = k.target, N = { x: k.clientX, y: k.clientY }, E = (f == null ? void 0 : f.contains(C)) || (g == null ? void 0 : g.contains(C)), M = !GS(N, u);
        E ? v() : M && (v(), m());
      }, "handleTrackPointerGrace");
      return document.addEventListener("pointermove", _), () => document.removeEventListener("pointermove", _);
    }
  }, [f, g, u, m, v]), /* @__PURE__ */ h.jsx(BS, { ...t, ref: l });
}, "TooltipContentHoverable")), O8 = /* @__PURE__ */ t_("TooltipContent"), BS = /* @__PURE__ */ w.forwardRef(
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
    } = t, m = xl(nl, i), g = Xm(i), { onClose: y } = m, [v, b] = w.useState(null), _ = Ye(r, b);
    Ku(v), w.useEffect(() => (document.addEventListener(Ch, y), () => document.removeEventListener(Ch, y)), [y]), w.useEffect(() => {
      if (m.trigger) {
        const C = /* @__PURE__ */ Rt((N) => {
          N.target instanceof Node && N.target.contains(m.trigger) && y();
        }, "handleScroll");
        return window.addEventListener("scroll", C, { capture: !0 }), () => window.removeEventListener("scroll", C, { capture: !0 });
      }
    }, [m.trigger, y]);
    const { setContentId: k } = m;
    return wt(() => (k(l), () => {
      k(void 0);
    }), [l, k]), /* @__PURE__ */ h.jsx(
      fl,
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
              /* @__PURE__ */ h.jsx(O8, { children: s }),
              a ? /* @__PURE__ */ h.jsx(D6, { id: m.contentId, role: "tooltip", children: a }) : null
            ]
          }
        )
      }
    );
  }, "TooltipContentImpl")
);
function US(e, t) {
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
Rt(US, "getExitSideFromRect");
function WS(e, t, r = 5) {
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
Rt(WS, "getPaddedExitPoints");
function YS(e) {
  const { top: t, right: r, bottom: i, left: s } = e;
  return [
    { x: s, y: t },
    { x: r, y: t },
    { x: r, y: i },
    { x: s, y: i }
  ];
}
Rt(YS, "getPointsFromRect");
function GS(e, t) {
  const { x: r, y: i } = e;
  let s = !1;
  for (let a = 0, l = t.length - 1; a < t.length; l = a++) {
    const u = t[a], p = t[l], f = u.x, m = u.y, g = p.x, y = p.y;
    m > i != y > i && r < (g - f) * (i - m) / (y - m) + f && (s = !s);
  }
  return s;
}
Rt(GS, "isPointInPolygon");
function XS(e) {
  const t = e.slice();
  return t.sort((r, i) => r.x < i.x ? -1 : r.x > i.x ? 1 : r.y < i.y ? -1 : r.y > i.y ? 1 : 0), qS(t);
}
Rt(XS, "getHull");
function qS(e) {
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
Rt(qS, "getHullPresorted");
function KS(...e) {
  const t = /* @__PURE__ */ new Set();
  for (const r of e)
    if (typeof r == "string")
      for (const i of String(r).trim().split(/\s+/))
        i && t.add(i);
  return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
Rt(KS, "concatAriaDescribedby");
const zx = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, Ax = Ck, $8 = (e, t) => (r) => {
  var i;
  if ((t == null ? void 0 : t.variants) == null) return Ax(e, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
  const { variants: s, defaultVariants: a } = t, l = Object.keys(s).map((f) => {
    const m = r == null ? void 0 : r[f], g = a == null ? void 0 : a[f];
    if (m === null) return null;
    const y = zx(m) || zx(g);
    return s[f][y];
  }), u = r && Object.entries(r).reduce((f, m) => {
    let [g, y] = m;
    return y === void 0 || (f[g] = y), f;
  }, {}), p = t == null || (i = t.compoundVariants) === null || i === void 0 ? void 0 : i.reduce((f, m) => {
    let { class: g, className: y, ...v } = m;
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
  return Ax(e, l, p, r == null ? void 0 : r.class, r == null ? void 0 : r.className);
};
var Ox = 1, L8 = 0.9, F8 = 0.8, H8 = 0.17, Ap = 0.1, Op = 0.999, V8 = 0.9999, B8 = 0.99, U8 = /[\\\/_+.#"@\[\(\{&]/, W8 = /[\\\/_+.#"@\[\(\{&]/g, Y8 = /[\s-]/, QS = /[\s-]/g;
function Mh(e, t, r, i, s, a, l) {
  if (a === t.length) return s === e.length ? Ox : B8;
  var u = `${s},${a}`;
  if (l[u] !== void 0) return l[u];
  for (var p = i.charAt(a), f = r.indexOf(p, s), m = 0, g, y, v, b; f >= 0; ) g = Mh(e, t, r, i, f + 1, a + 1, l), g > m && (f === s ? g *= Ox : U8.test(e.charAt(f - 1)) ? (g *= F8, v = e.slice(s, f - 1).match(W8), v && s > 0 && (g *= Math.pow(Op, v.length))) : Y8.test(e.charAt(f - 1)) ? (g *= L8, b = e.slice(s, f - 1).match(QS), b && s > 0 && (g *= Math.pow(Op, b.length))) : (g *= H8, s > 0 && (g *= Math.pow(Op, f - s))), e.charAt(f) !== t.charAt(a) && (g *= V8)), (g < Ap && r.charAt(f - 1) === i.charAt(a + 1) || i.charAt(a + 1) === i.charAt(a) && r.charAt(f - 1) !== i.charAt(a)) && (y = Mh(e, t, r, i, f + 1, a + 2, l), y * Ap > g && (g = y * Ap)), g > m && (m = g), f = r.indexOf(p, f + 1);
  return l[u] = m, m;
}
function $x(e) {
  return e.toLowerCase().replace(QS, " ");
}
function G8(e, t, r) {
  return e = r && r.length > 0 ? `${e + " " + r.join(" ")}` : e, Mh(e, t, $x(e), $x(t), 0, 0, {});
}
var Ra = '[cmdk-group=""]', $p = '[cmdk-group-items=""]', X8 = '[cmdk-group-heading=""]', ZS = '[cmdk-item=""]', Lx = `${ZS}:not([aria-disabled="true"])`, Nh = "cmdk-item-select", gs = "data-value", q8 = (e, t, r) => G8(e, t, r), JS = w.createContext(void 0), wl = () => w.useContext(JS), eC = w.createContext(void 0), Km = () => w.useContext(eC), tC = w.createContext(void 0), nC = w.forwardRef((e, t) => {
  let r = ys(() => {
    var A, ne;
    return { search: "", value: (ne = (A = e.value) != null ? A : e.defaultValue) != null ? ne : "", selectedItemId: void 0, filtered: { count: 0, items: /* @__PURE__ */ new Map(), groups: /* @__PURE__ */ new Set() } };
  }), i = ys(() => /* @__PURE__ */ new Set()), s = ys(() => /* @__PURE__ */ new Map()), a = ys(() => /* @__PURE__ */ new Map()), l = ys(() => /* @__PURE__ */ new Set()), u = rC(e), { label: p, children: f, value: m, onValueChange: g, filter: y, shouldFilter: v, loop: b, disablePointerSelection: _ = !1, vimBindings: k = !0, ...C } = e, N = It(), E = It(), M = It(), D = w.useRef(null), P = s$();
  Ei(() => {
    if (m !== void 0) {
      let A = m.trim();
      r.current.value = A, z.emit();
    }
  }, [m]), Ei(() => {
    P(6, W);
  }, []);
  let z = w.useMemo(() => ({ subscribe: (A) => (l.current.add(A), () => l.current.delete(A)), snapshot: () => r.current, setState: (A, ne, q) => {
    var X, Q, ae, K;
    if (!Object.is(r.current[A], ne)) {
      if (r.current[A] = ne, A === "search") te(), J(), P(1, Y);
      else if (A === "value") {
        if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
          let ie = document.getElementById(M);
          ie ? ie.focus() : (X = document.getElementById(N)) == null || X.focus();
        }
        if (P(7, () => {
          var ie;
          r.current.selectedItemId = (ie = R()) == null ? void 0 : ie.id, z.emit();
        }), q || P(5, W), ((Q = u.current) == null ? void 0 : Q.value) !== void 0) {
          let ie = ne ?? "";
          (K = (ae = u.current).onValueChange) == null || K.call(ae, ie);
          return;
        }
      }
      z.emit();
    }
  }, emit: () => {
    l.current.forEach((A) => A());
  } }), []), $ = w.useMemo(() => ({ value: (A, ne, q) => {
    var X;
    ne !== ((X = a.current.get(A)) == null ? void 0 : X.value) && (a.current.set(A, { value: ne, keywords: q }), r.current.filtered.items.set(A, F(ne, q)), P(2, () => {
      J(), z.emit();
    }));
  }, item: (A, ne) => (i.current.add(A), ne && (s.current.has(ne) ? s.current.get(ne).add(A) : s.current.set(ne, /* @__PURE__ */ new Set([A]))), P(3, () => {
    te(), J(), r.current.value || Y(), z.emit();
  }), () => {
    a.current.delete(A), i.current.delete(A), r.current.filtered.items.delete(A);
    let q = R();
    P(4, () => {
      te(), (q == null ? void 0 : q.getAttribute("id")) === A && Y(), z.emit();
    });
  }), group: (A) => (s.current.has(A) || s.current.set(A, /* @__PURE__ */ new Set()), () => {
    a.current.delete(A), s.current.delete(A);
  }), filter: () => u.current.shouldFilter, label: p || e["aria-label"], getDisablePointerSelection: () => u.current.disablePointerSelection, listId: N, inputId: M, labelId: E, listInnerRef: D }), []);
  function F(A, ne) {
    var q, X;
    let Q = (X = (q = u.current) == null ? void 0 : q.filter) != null ? X : q8;
    return A ? Q(A, r.current.search, ne) : 0;
  }
  function J() {
    if (!r.current.search || u.current.shouldFilter === !1) return;
    let A = r.current.filtered.items, ne = [];
    r.current.filtered.groups.forEach((X) => {
      let Q = s.current.get(X), ae = 0;
      Q.forEach((K) => {
        let ie = A.get(K);
        ae = Math.max(ie, ae);
      }), ne.push([X, ae]);
    });
    let q = D.current;
    V().sort((X, Q) => {
      var ae, K;
      let ie = X.getAttribute("id"), Z = Q.getAttribute("id");
      return ((ae = A.get(Z)) != null ? ae : 0) - ((K = A.get(ie)) != null ? K : 0);
    }).forEach((X) => {
      let Q = X.closest($p);
      Q ? Q.appendChild(X.parentElement === Q ? X : X.closest(`${$p} > *`)) : q.appendChild(X.parentElement === q ? X : X.closest(`${$p} > *`));
    }), ne.sort((X, Q) => Q[1] - X[1]).forEach((X) => {
      var Q;
      let ae = (Q = D.current) == null ? void 0 : Q.querySelector(`${Ra}[${gs}="${encodeURIComponent(X[0])}"]`);
      ae == null || ae.parentElement.appendChild(ae);
    });
  }
  function Y() {
    let A = V().find((q) => q.getAttribute("aria-disabled") !== "true"), ne = A == null ? void 0 : A.getAttribute(gs);
    z.setState("value", ne || void 0);
  }
  function te() {
    var A, ne, q, X;
    if (!r.current.search || u.current.shouldFilter === !1) {
      r.current.filtered.count = i.current.size;
      return;
    }
    r.current.filtered.groups = /* @__PURE__ */ new Set();
    let Q = 0;
    for (let ae of i.current) {
      let K = (ne = (A = a.current.get(ae)) == null ? void 0 : A.value) != null ? ne : "", ie = (X = (q = a.current.get(ae)) == null ? void 0 : q.keywords) != null ? X : [], Z = F(K, ie);
      r.current.filtered.items.set(ae, Z), Z > 0 && Q++;
    }
    for (let [ae, K] of s.current) for (let ie of K) if (r.current.filtered.items.get(ie) > 0) {
      r.current.filtered.groups.add(ae);
      break;
    }
    r.current.filtered.count = Q;
  }
  function W() {
    var A, ne, q;
    let X = R();
    X && (((A = X.parentElement) == null ? void 0 : A.firstChild) === X && ((q = (ne = X.closest(Ra)) == null ? void 0 : ne.querySelector(X8)) == null || q.scrollIntoView({ block: "nearest" })), X.scrollIntoView({ block: "nearest" }));
  }
  function R() {
    var A;
    return (A = D.current) == null ? void 0 : A.querySelector(`${ZS}[aria-selected="true"]`);
  }
  function V() {
    var A;
    return Array.from(((A = D.current) == null ? void 0 : A.querySelectorAll(Lx)) || []);
  }
  function H(A) {
    let ne = V()[A];
    ne && z.setState("value", ne.getAttribute(gs));
  }
  function U(A) {
    var ne;
    let q = R(), X = V(), Q = X.findIndex((K) => K === q), ae = X[Q + A];
    (ne = u.current) != null && ne.loop && (ae = Q + A < 0 ? X[X.length - 1] : Q + A === X.length ? X[0] : X[Q + A]), ae && z.setState("value", ae.getAttribute(gs));
  }
  function T(A) {
    let ne = R(), q = ne == null ? void 0 : ne.closest(Ra), X;
    for (; q && !X; ) q = A > 0 ? o$(q, Ra) : i$(q, Ra), X = q == null ? void 0 : q.querySelector(Lx);
    X ? z.setState("value", X.getAttribute(gs)) : U(A);
  }
  let L = () => H(V().length - 1), O = (A) => {
    A.preventDefault(), A.metaKey ? L() : A.altKey ? T(1) : U(1);
  }, I = (A) => {
    A.preventDefault(), A.metaKey ? H(0) : A.altKey ? T(-1) : U(-1);
  };
  return w.createElement(Ge.div, { ref: t, tabIndex: -1, ...C, "cmdk-root": "", onKeyDown: (A) => {
    var ne;
    (ne = C.onKeyDown) == null || ne.call(C, A);
    let q = A.nativeEvent.isComposing || A.keyCode === 229;
    if (!(A.defaultPrevented || q)) switch (A.key) {
      case "n":
      case "j": {
        k && A.ctrlKey && O(A);
        break;
      }
      case "ArrowDown": {
        O(A);
        break;
      }
      case "p":
      case "k": {
        k && A.ctrlKey && I(A);
        break;
      }
      case "ArrowUp": {
        I(A);
        break;
      }
      case "Home": {
        A.preventDefault(), H(0);
        break;
      }
      case "End": {
        A.preventDefault(), L();
        break;
      }
      case "Enter": {
        A.preventDefault();
        let X = R();
        if (X) {
          let Q = new Event(Nh);
          X.dispatchEvent(Q);
        }
      }
    }
  } }, w.createElement("label", { "cmdk-label": "", htmlFor: $.inputId, id: $.labelId, style: l$ }, p), hd(e, (A) => w.createElement(eC.Provider, { value: z }, w.createElement(JS.Provider, { value: $ }, A))));
}), K8 = w.forwardRef((e, t) => {
  var r, i;
  let s = It(), a = w.useRef(null), l = w.useContext(tC), u = wl(), p = rC(e), f = (i = (r = p.current) == null ? void 0 : r.forceMount) != null ? i : l == null ? void 0 : l.forceMount;
  Ei(() => {
    if (!f) return u.item(s, l == null ? void 0 : l.id);
  }, [f]);
  let m = oC(s, a, [e.value, e.children, a], e.keywords), g = Km(), y = Do((P) => P.value && P.value === m.current), v = Do((P) => f || u.filter() === !1 ? !0 : P.search ? P.filtered.items.get(s) > 0 : !0);
  w.useEffect(() => {
    let P = a.current;
    if (!(!P || e.disabled)) return P.addEventListener(Nh, b), () => P.removeEventListener(Nh, b);
  }, [v, e.onSelect, e.disabled]);
  function b() {
    var P, z;
    _(), (z = (P = p.current).onSelect) == null || z.call(P, m.current);
  }
  function _() {
    g.setState("value", m.current, !0);
  }
  if (!v) return null;
  let { disabled: k, value: C, onSelect: N, forceMount: E, keywords: M, ...D } = e;
  return w.createElement(Ge.div, { ref: ki(a, t), ...D, id: s, "cmdk-item": "", role: "option", "aria-disabled": !!k, "aria-selected": !!y, "data-disabled": !!k, "data-selected": !!y, onPointerMove: k || u.getDisablePointerSelection() ? void 0 : _, onClick: k ? void 0 : b }, e.children);
}), Q8 = w.forwardRef((e, t) => {
  let { heading: r, children: i, forceMount: s, ...a } = e, l = It(), u = w.useRef(null), p = w.useRef(null), f = It(), m = wl(), g = Do((v) => s || m.filter() === !1 ? !0 : v.search ? v.filtered.groups.has(l) : !0);
  Ei(() => m.group(l), []), oC(l, u, [e.value, e.heading, p]);
  let y = w.useMemo(() => ({ id: l, forceMount: s }), [s]);
  return w.createElement(Ge.div, { ref: ki(u, t), ...a, "cmdk-group": "", role: "presentation", hidden: g ? void 0 : !0 }, r && w.createElement("div", { ref: p, "cmdk-group-heading": "", "aria-hidden": !0, id: f }, r), hd(e, (v) => w.createElement("div", { "cmdk-group-items": "", role: "group", "aria-labelledby": r ? f : void 0 }, w.createElement(tC.Provider, { value: y }, v))));
}), Z8 = w.forwardRef((e, t) => {
  let { alwaysRender: r, ...i } = e, s = w.useRef(null), a = Do((l) => !l.search);
  return !r && !a ? null : w.createElement(Ge.div, { ref: ki(s, t), ...i, "cmdk-separator": "", role: "separator" });
}), J8 = w.forwardRef((e, t) => {
  let { onValueChange: r, ...i } = e, s = e.value != null, a = Km(), l = Do((f) => f.search), u = Do((f) => f.selectedItemId), p = wl();
  return w.useEffect(() => {
    e.value != null && a.setState("search", e.value);
  }, [e.value]), w.createElement(Ge.input, { ref: t, ...i, "cmdk-input": "", autoComplete: "off", autoCorrect: "off", spellCheck: !1, "aria-autocomplete": "list", role: "combobox", "aria-expanded": !0, "aria-controls": p.listId, "aria-labelledby": p.labelId, "aria-activedescendant": u, id: p.inputId, type: "text", value: s ? e.value : l, onChange: (f) => {
    s || a.setState("search", f.target.value), r == null || r(f.target.value);
  } });
}), e$ = w.forwardRef((e, t) => {
  let { children: r, label: i = "Suggestions", ...s } = e, a = w.useRef(null), l = w.useRef(null), u = Do((f) => f.selectedItemId), p = wl();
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
}), t$ = w.forwardRef((e, t) => {
  let { open: r, onOpenChange: i, overlayClassName: s, contentClassName: a, container: l, ...u } = e;
  return w.createElement(I_, { open: r, onOpenChange: i }, w.createElement(z_, { container: l }, w.createElement(A_, { "cmdk-overlay": "", className: s }), w.createElement(O_, { "aria-label": e.label, "cmdk-dialog": "", className: a }, w.createElement(nC, { ref: t, ...u }))));
}), n$ = w.forwardRef((e, t) => Do((r) => r.filtered.count === 0) ? w.createElement(Ge.div, { ref: t, ...e, "cmdk-empty": "", role: "presentation" }) : null), r$ = w.forwardRef((e, t) => {
  let { progress: r, children: i, label: s = "Loading...", ...a } = e;
  return w.createElement(Ge.div, { ref: t, ...a, "cmdk-loading": "", role: "progressbar", "aria-valuenow": r, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": s }, hd(e, (l) => w.createElement("div", { "aria-hidden": !0 }, l)));
}), Ys = Object.assign(nC, { List: e$, Item: K8, Input: J8, Group: Q8, Separator: Z8, Dialog: t$, Empty: n$, Loading: r$ });
function o$(e, t) {
  let r = e.nextElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.nextElementSibling;
  }
}
function i$(e, t) {
  let r = e.previousElementSibling;
  for (; r; ) {
    if (r.matches(t)) return r;
    r = r.previousElementSibling;
  }
}
function rC(e) {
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
  let t = Km(), r = () => e(t.snapshot());
  return w.useSyncExternalStore(t.subscribe, r, r);
}
function oC(e, t, r, i = []) {
  let s = w.useRef(), a = wl();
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
var s$ = () => {
  let [e, t] = w.useState(), r = ys(() => /* @__PURE__ */ new Map());
  return Ei(() => {
    r.current.forEach((i) => i()), r.current = /* @__PURE__ */ new Map();
  }, [e]), (i, s) => {
    r.current.set(i, s), t({});
  };
};
function a$(e) {
  let t = e.type;
  return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function hd({ asChild: e, children: t }, r) {
  return e && w.isValidElement(t) ? w.cloneElement(a$(t), { ref: t.ref }, r(t.props.children)) : r(t);
}
var l$ = { position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px", overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0" };
const c$ = $8(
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
  const l = i ? UD : "button";
  return /* @__PURE__ */ h.jsx(l, { ref: a, type: "button", className: Ve(c$({ variant: t, size: r }), e), ...s });
}), Qm = "w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";
function Zm(e, t, r) {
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
    const l = Zm(t, r, i);
    return /* @__PURE__ */ h.jsx(
      "input",
      {
        ref: a,
        className: Ve(Qm, "h-9", e),
        ...s,
        ...t === void 0 ? { onChange: r, onBlur: i } : l
      }
    );
  }
), iC = w.forwardRef(
  ({ value: e, onChange: t, onBlur: r, ...i }, s) => {
    const a = Zm(e, t, r);
    return /* @__PURE__ */ h.jsx("textarea", { ref: s, ...i, ...e === void 0 ? { onChange: t, onBlur: r } : a });
  }
), sC = w.forwardRef(
  ({ className: e, value: t, onChange: r, onBlur: i, ...s }, a) => {
    const l = Zm(t, r, i);
    return /* @__PURE__ */ h.jsx(
      "textarea",
      {
        ref: a,
        className: Ve(Qm, "min-h-16 py-2", e),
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
function Fa({ className: e, ...t }) {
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
function aC(e) {
  return /* @__PURE__ */ h.jsx(
    x8,
    {
      className: "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
      ...e,
      children: /* @__PURE__ */ h.jsx(b8, { className: "pointer-events-none block size-4 rounded-full bg-background shadow-lg transition-transform data-[state=checked]:translate-x-4" })
    }
  );
}
const Jm = "z-50 rounded-md border bg-popover text-popover-foreground shadow-lg focus:outline-none", Yc = "__none__";
function Vr({
  value: e,
  onChange: t,
  options: r,
  className: i,
  placeholder: s
}) {
  return /* @__PURE__ */ h.jsxs(B6, { value: e || Yc, onValueChange: (a) => t(a === Yc ? "" : a), children: [
    /* @__PURE__ */ h.jsxs(
      W6,
      {
        className: Ve(Qm, "flex h-9 items-center justify-between gap-2 [&>span]:truncate", i),
        children: [
          /* @__PURE__ */ h.jsx(G6, { placeholder: s }),
          /* @__PURE__ */ h.jsx(R1, { className: "size-4 shrink-0 opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ h.jsx(Q6, { children: /* @__PURE__ */ h.jsx(
      Z6,
      {
        position: "popper",
        sideOffset: 4,
        className: Ve(Jm, "max-h-72 min-w-[var(--radix-select-trigger-width)] overflow-hidden"),
        children: /* @__PURE__ */ h.jsx(i8, { className: "p-1", children: r.map((a) => /* @__PURE__ */ h.jsxs(
          l8,
          {
            value: a.value || Yc,
            className: "relative flex cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none data-[highlighted]:bg-accent",
            children: [
              /* @__PURE__ */ h.jsx(c8, { children: a.label }),
              /* @__PURE__ */ h.jsx(d8, { className: "absolute right-2", children: /* @__PURE__ */ h.jsx(P1, { className: "size-4" }) })
            ]
          },
          a.value || Yc
        )) })
      }
    ) })
  ] });
}
const u$ = w6, d$ = k6;
function f$({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(C6, { children: /* @__PURE__ */ h.jsx(
    E6,
    {
      sideOffset: 4,
      align: "start",
      collisionPadding: 8,
      className: Ve(Jm, "w-80 overflow-hidden", e),
      ...t
    }
  ) });
}
function lC({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(Ys, { className: Ve("flex flex-col overflow-hidden", e), ...t });
}
function cC(e) {
  return /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-2 border-b px-3", children: [
    /* @__PURE__ */ h.jsx(Oh, { className: "size-4 shrink-0 opacity-50" }),
    /* @__PURE__ */ h.jsx(
      Ys.Input,
      {
        className: "h-10 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
        ...e
      }
    )
  ] });
}
function uC({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(Ys.List, { className: Ve("max-h-72 overflow-y-auto p-1", e), ...t });
}
function dC(e) {
  return /* @__PURE__ */ h.jsx(Ys.Empty, { className: "py-6 text-center text-sm text-muted-foreground", ...e });
}
function p$(e) {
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
function bl({
  open: e,
  onOpenChange: t,
  title: r,
  description: i,
  children: s,
  side: a,
  className: l
}) {
  return /* @__PURE__ */ h.jsx(I_, { open: e, onOpenChange: t, children: /* @__PURE__ */ h.jsxs(z_, { children: [
    /* @__PURE__ */ h.jsx(A_, { className: "fixed inset-0 z-50 bg-black/60" }),
    /* @__PURE__ */ h.jsxs(
      O_,
      {
        "aria-describedby": void 0,
        className: Ve(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border bg-background p-6 shadow-xl focus:outline-none",
          a ? "inset-y-0 right-0 w-full max-w-md" : "left-1/2 top-1/2 max-h-[90vh] w-[calc(100%-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg",
          l
        ),
        children: [
          /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1.5 pr-8", children: [
            /* @__PURE__ */ h.jsx(nA, { className: "text-lg font-semibold leading-none", children: r }),
            i && /* @__PURE__ */ h.jsx(rA, { className: "text-sm text-muted-foreground", children: i })
          ] }),
          s,
          /* @__PURE__ */ h.jsxs(iA, { className: "absolute right-4 top-4 rounded-sm opacity-70 hover:opacity-100", children: [
            /* @__PURE__ */ h.jsx(kr, { className: "size-4" }),
            /* @__PURE__ */ h.jsx("span", { className: "sr-only", children: "Fermer" })
          ] })
        ]
      }
    )
  ] }) });
}
const h$ = d6, m$ = p6;
function g$(e) {
  return /* @__PURE__ */ h.jsx(h6, { children: /* @__PURE__ */ h.jsx(g6, { sideOffset: 4, align: "end", className: Ve(Jm, "min-w-48 p-1"), ...e }) });
}
function Ia({ className: e, ...t }) {
  return /* @__PURE__ */ h.jsx(
    y6,
    {
      className: Ve(
        "flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[highlighted]:bg-accent data-[disabled]:opacity-50 [&_svg]:size-4",
        e
      ),
      ...t
    }
  );
}
const y$ = N8;
function hi({ label: e, children: t }) {
  return /* @__PURE__ */ h.jsxs(j8, { children: [
    /* @__PURE__ */ h.jsx(R8, { asChild: !0, children: t }),
    /* @__PURE__ */ h.jsx(D8, { children: /* @__PURE__ */ h.jsx(
      z8,
      {
        sideOffset: 6,
        className: "z-50 max-w-64 rounded-md bg-primary px-2.5 py-1.5 text-xs text-primary-foreground shadow-md",
        children: e
      }
    ) })
  ] });
}
const v$ = { nodes: [], edges: [] }, $s = (e) => e.config.graph ?? v$;
function fC(e) {
  const t = (r, i) => ((e == null ? void 0 : e.nodes) ?? []).filter((s) => s.type === r).map((s) => ({ id: s.id, label: s.config.name || i }));
  return { inputs: t("sub_input", "Entrée"), outputs: t("sub_output", "Sortie") };
}
function Gc(e, t) {
  let r = e;
  for (const i of t) {
    const s = r.nodes.find((a) => a.id === i && a.type === "subflow");
    if (!s) return null;
    r = $s(s);
  }
  return r;
}
function pC(e, t, r) {
  if (!t.length) return r;
  const [i, ...s] = t;
  return {
    ...e,
    nodes: e.nodes.map(
      (a) => a.id === i && a.type === "subflow" ? { ...a, config: { ...a.config, graph: pC($s(a), s, r) } } : a
    )
  };
}
function hC(e) {
  const t = e.nodes.map(
    (a) => a.type === "subflow" ? { ...a, config: { ...a.config, graph: hC($s(a)) } } : a
  ), r = new Map(t.filter((a) => a.type === "subflow").map((a) => [a.id, fC($s(a))])), i = (a, l) => a.some((u) => u.id === l), s = e.edges.filter((a) => {
    const l = r.get(a.target), u = r.get(a.source);
    return (!l || i(l.inputs, a.targetHandle)) && (!u || i(u.outputs, a.sourceHandle));
  });
  return { nodes: t, edges: s };
}
const ju = (e) => e.nodes.flatMap((t) => t.type === "subflow" ? [t, ...ju($s(t))] : [t]);
function mC(e) {
  const { note: t, width: r, height: i, collapsed: s, ...a } = e.config;
  return [e.type, e.type === "subflow" ? { ...a, graph: gC($s(e)) } : a];
}
function gC(e) {
  return [e.nodes.filter((t) => t.type !== "comment").map((t) => [t.id, mC(t)]), e.edges];
}
const Fx = ["W", "kW", "Wh", "kWh", "V", "A", "°C", "°F", "%", "lx", "ppm", "hPa", "m", "km", "km/h", "L", "m³", "€", "ms", "s", "min", "h", "d"], Xc = "__custom";
function yC({
  value: e,
  onChange: t,
  compact: r
}) {
  const i = e ?? "", [s, a] = w.useState(i !== "" && !Fx.includes(i));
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
          ...Fx.map((l) => ({ value: l, label: l })),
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
const x$ = {
  entity: Tu,
  entities: UM,
  entity_info: xN,
  number_constant: cu,
  text_constant: Ha,
  bool_constant: n4,
  clock: oN,
  current_value: Aw,
  add: Ni,
  multiply: kr,
  subtract: NN,
  divide: lN,
  modulo: ON,
  power: XN,
  percentage: jN,
  function: YN,
  round: QN,
  noise_gate: hN,
  clamp: $M,
  map_range: LN,
  agg_sum: Gw,
  agg_mean: KM,
  agg_median: zh,
  agg_min: IM,
  agg_max: AM,
  agg_spread: OM,
  agg_stdev: ZM,
  count_true: _N,
  count_available: SN,
  integral: qM,
  window: QM,
  derivative: o4,
  low_pass: c4,
  delta: i4,
  counter: KN,
  running_total: RN,
  on_time: t4,
  on_delay: jM,
  off_delay: e4,
  hysteresis: zM,
  latch: IN,
  sample_hold: GM,
  time_range: b1,
  tempo: dN,
  compare: tN,
  between: HM,
  and: RM,
  or: yN,
  xor: aN,
  not: LM,
  if: WN,
  lookup: qN,
  default: bN,
  is_available: L1,
  to_number: VM,
  to_bool: uu,
  format: WM,
  text_transform: XM,
  text_contains: ZN,
  jinja: iN,
  trigger_on: DN,
  trigger_off: TN,
  trigger_press: kw,
  trigger_set: UN,
  when_state: u1,
  when_number: mN,
  when_time: PM,
  when_true: FM,
  call_service: Wp,
  branch: gN,
  wait: vN,
  output: yw,
  comment: $h,
  subflow: h1,
  sub_input: MN,
  sub_output: DM,
  sub_entity: VN
}, w$ = {
  input: Tu,
  math: YM,
  stats: Gw,
  time: Iu,
  schedule: b1,
  logic: BN,
  text: Ha,
  event: Wp,
  action: Wp,
  output: yw
};
function Ru({ type: e, category: t, className: r }) {
  const i = x$[e] ?? w$[t] ?? Tu, s = pm[t];
  return /* @__PURE__ */ h.jsx(
    "span",
    {
      className: Ve("flex size-6 shrink-0 items-center justify-center rounded-sm", r),
      style: { background: `${s}26`, color: s },
      children: /* @__PURE__ */ h.jsx(i, { "aria-hidden": !0, style: { width: 14, height: 14 } })
    }
  );
}
const b$ = {
  light: kN,
  switch: uu,
  input_boolean: uu,
  binary_sensor: zh,
  sensor: Iu,
  number: cu,
  input_number: cu,
  climate: JN,
  fan: pN,
  lock: EN,
  person: $y,
  device_tracker: $y,
  select: Up,
  input_select: Up,
  text: Ha,
  input_text: Ha,
  notify: u1
}, Lp = 80, Hx = (e) => e.toLowerCase().normalize("NFD").replace(new RegExp("\\p{Diacritic}", "gu"), "");
function k$(e, t, r) {
  const i = Hx(t).split(/\s+/).filter(Boolean);
  return i.length ? e.filter((s) => {
    const a = Hx(r(s));
    return i.every((l) => a.includes(l));
  }) : e;
}
const md = (e) => String(e.attributes.friendly_name ?? e.entity_id), vC = (e) => As(e.state, e.attributes.unit_of_measurement), xC = w.createContext(null);
function wC() {
  const e = w.useContext(xC);
  return (t, r) => {
    if (!e) return r ? vC(r) : "?";
    const i = e[t];
    return i ? As(i.state, i.unit ?? void 0) : "sans historique";
  };
}
function eg({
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
  const [f, m] = w.useState(!1), [g, y] = w.useState(""), v = w.useMemo(() => f ? r() : [], [f]), b = w.useMemo(() => k$(v, g, l), [v, g]), _ = p && g.trim() && !v.includes(g.trim()) ? g.trim() : null, k = (C) => {
    i(C), u || m(!1);
  };
  return /* @__PURE__ */ h.jsxs(
    u$,
    {
      open: f,
      onOpenChange: (C) => {
        m(C), y("");
      },
      children: [
        /* @__PURE__ */ h.jsx(d$, { asChild: !0, children: e }),
        /* @__PURE__ */ h.jsx(f$, { className: "w-96 max-w-[calc(100vw-16px)]", children: /* @__PURE__ */ h.jsxs(lC, { shouldFilter: !1, children: [
          /* @__PURE__ */ h.jsx(cC, { value: g, onValueChange: y, placeholder: t }),
          /* @__PURE__ */ h.jsxs(uC, { className: "nowheel", children: [
            /* @__PURE__ */ h.jsx(dC, { children: "Aucun résultat" }),
            _ && /* @__PURE__ */ h.jsxs(Ph, { value: `custom:${_}`, onSelect: () => k(_), children: [
              "Utiliser « ",
              _,
              " »"
            ] }),
            b.slice(0, Lp).map((C) => /* @__PURE__ */ h.jsxs(Ph, { value: C, onSelect: () => k(C), children: [
              a(C),
              /* @__PURE__ */ h.jsx(P1, { className: Ve("ml-auto", s(C) ? "opacity-100" : "opacity-0") })
            ] }, C)),
            b.length > Lp && /* @__PURE__ */ h.jsxs("div", { className: "px-2 py-1.5 text-xs text-muted-foreground", children: [
              b.length - Lp,
              " autres résultats : précisez la recherche"
            ] })
          ] })
        ] }) })
      ]
    }
  );
}
function bC({ entityId: e }) {
  const t = $n((i) => i.states[e]), r = b$[e.split(".")[0]] ?? Iu;
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsx(r, { className: "text-muted-foreground" }),
    /* @__PURE__ */ h.jsxs("span", { className: "flex min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ h.jsx("span", { className: "truncate", children: t ? md(t) : e }),
      /* @__PURE__ */ h.jsx("span", { className: "truncate text-xs text-muted-foreground", children: e })
    ] }),
    t && /* @__PURE__ */ h.jsx("span", { className: "max-w-24 truncate text-xs text-muted-foreground", children: vC(t) })
  ] });
}
function kC() {
  const e = $n((t) => t);
  return {
    items: () => Object.keys(e.states).sort(),
    text: (t) => `${t} ${e.states[t] ? md(e.states[t]) : ""}`
  };
}
const tg = "nodrag h-auto min-h-9 w-full justify-between px-2 py-1 font-normal";
function _$({ value: e, onChange: t }) {
  const r = $n((a) => a.states[e]), i = kC(), s = wC();
  return /* @__PURE__ */ h.jsx(
    eg,
    {
      ...i,
      placeholder: "Rechercher une entité…",
      onPick: t,
      isSelected: (a) => a === e,
      render: (a) => /* @__PURE__ */ h.jsx(bC, { entityId: a }),
      trigger: /* @__PURE__ */ h.jsxs(He, { variant: "outline", className: tg, children: [
        e ? /* @__PURE__ */ h.jsxs("span", { className: "flex min-w-0 flex-col items-start", children: [
          /* @__PURE__ */ h.jsx("span", { className: "max-w-full truncate", children: r ? md(r) : e }),
          /* @__PURE__ */ h.jsx("span", { className: Ve("max-w-full truncate text-xs", r ? "text-muted-foreground" : "text-destructive"), children: r ? `${e} · ${s(e, r)}` : "entité introuvable" })
        ] }) : /* @__PURE__ */ h.jsx("span", { className: "text-muted-foreground", children: "Choisir une entité…" }),
        /* @__PURE__ */ h.jsx(Dh, { className: "opacity-50" })
      ] })
    }
  );
}
function S$({ value: e, onChange: t }) {
  const r = kC(), i = $n((l) => l.states), s = wC(), a = (l) => t(e.includes(l) ? e.filter((u) => u !== l) : [...e, l]);
  return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
    e.map((l) => /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-secondary/50 py-1 pl-2 pr-1", children: [
      /* @__PURE__ */ h.jsx("span", { className: "min-w-0 flex-1 truncate text-xs", title: l, children: i[l] ? md(i[l]) : l }),
      /* @__PURE__ */ h.jsx("span", { className: "max-w-20 truncate text-xs text-muted-foreground", children: s(l, i[l]) }),
      /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-5", onClick: () => a(l), children: /* @__PURE__ */ h.jsx(kr, {}) })
    ] }, l)),
    /* @__PURE__ */ h.jsx(
      eg,
      {
        ...r,
        keepOpen: !0,
        placeholder: "Ajouter des entités…",
        onPick: a,
        isSelected: (l) => e.includes(l),
        render: (l) => /* @__PURE__ */ h.jsx(bC, { entityId: l }),
        trigger: /* @__PURE__ */ h.jsxs(He, { variant: "outline", className: tg, children: [
          /* @__PURE__ */ h.jsx("span", { className: "text-muted-foreground", children: "Ajouter des entités…" }),
          /* @__PURE__ */ h.jsx(Dh, { className: "opacity-50" })
        ] })
      }
    )
  ] });
}
function C$({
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
function E$({ value: e, onChange: t }) {
  const r = $n((s) => s.services), i = (s) => {
    var u, p;
    const [a, l] = s.split(".");
    return ((p = (u = r[a]) == null ? void 0 : u[l]) == null ? void 0 : p.name) ?? "";
  };
  return /* @__PURE__ */ h.jsx(
    eg,
    {
      allowCustom: !0,
      placeholder: "Rechercher une action…",
      items: () => Object.entries(r).flatMap(([s, a]) => Object.keys(a).map((l) => `${s}.${l}`)).sort(),
      text: (s) => `${s} ${i(s)}`,
      onPick: t,
      isSelected: (s) => s === e,
      render: (s) => /* @__PURE__ */ h.jsxs("span", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        /* @__PURE__ */ h.jsx(Nw, { className: "text-muted-foreground" }),
        /* @__PURE__ */ h.jsxs("span", { className: "flex min-w-0 flex-col", children: [
          /* @__PURE__ */ h.jsx("span", { className: "truncate", children: i(s) || s }),
          /* @__PURE__ */ h.jsx("span", { className: "truncate text-xs text-muted-foreground", children: s })
        ] })
      ] }),
      trigger: /* @__PURE__ */ h.jsxs(He, { variant: "outline", className: tg, children: [
        /* @__PURE__ */ h.jsx("span", { className: Ve("truncate", !e && "text-muted-foreground"), children: e || "Choisir une action…" }),
        /* @__PURE__ */ h.jsx(Dh, { className: "opacity-50" })
      ] })
    }
  );
}
const ng = w.createContext({ defs: {}, preview: null, duplicate: () => {
}, shared: {}, setShared: () => {
} }), _C = (e) => ({
  ...Object.fromEntries(e.params.map((t) => [t.id, structuredClone(t.default)])),
  ...Object.fromEntries(e.inputs.filter((t) => t.default !== null).map((t) => [t.id, t.default]))
});
function gd({ id: e, type: t, side: r }) {
  return /* @__PURE__ */ h.jsx(
    Qa,
    {
      id: e,
      type: r === "in" ? "target" : "source",
      position: r === "in" ? ze.Left : ze.Right,
      className: Ve(t === "exec" && "exec"),
      style: { background: Bk[t] }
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
function M$({ port: e, value: t, hasPreview: r }) {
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
function SC(e) {
  const { setEdges: t } = Ao();
  return (r, i) => t(
    (s) => s.flatMap((a) => a.target !== e || a.targetHandle !== r ? [a] : i ? [{ ...a, targetHandle: i }] : [])
  );
}
function N$({ value: e, onCommit: t }) {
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
function P$({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.attributes ?? [], a = SC(e);
  return /* @__PURE__ */ h.jsxs("div", { className: "-mx-3 flex flex-col gap-1", children: [
    s.map((l, u) => /* @__PURE__ */ h.jsxs("div", { className: "relative flex items-center gap-1 px-3", children: [
      /* @__PURE__ */ h.jsx(gd, { id: `attr:${l}`, type: "any", side: "in" }),
      /* @__PURE__ */ h.jsx(
        N$,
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
function j$({ config: e, set: t, param: r }) {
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
function R$({ nodeId: e, config: t, set: r, connected: i }) {
  const s = t.data ?? [], a = t.service ?? "", l = $n((m) => {
    var v, b;
    const [g, y] = a.split(".");
    return (b = (v = m.services[g]) == null ? void 0 : v[y]) == null ? void 0 : b.fields;
  }), u = SC(e), p = `fields-${e}`, f = (m, g) => r("data", s.map((y, v) => v === m ? { ...y, ...g } : y));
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
function I$({ value: e, onChange: t }) {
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
function T$({ value: e, onChange: t }) {
  return /* @__PURE__ */ h.jsxs("div", { className: "flex items-start gap-1 border-b bg-amber-500/10 px-3 py-1.5", children: [
    /* @__PURE__ */ h.jsx(
      iC,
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
function D$(e) {
  const { param: t, config: r, set: i } = e, s = r[t.id], a = (l) => i(t.id, l);
  switch (t.kind) {
    case "entity":
      return /* @__PURE__ */ h.jsx(
        _$,
        {
          value: s ?? "",
          onChange: (l) => {
            a(l), "attribute" in r && i("attribute", "");
          }
        }
      );
    case "entities":
      return /* @__PURE__ */ h.jsx(S$, { value: s ?? [], onChange: a });
    case "attribute":
      return /* @__PURE__ */ h.jsx(C$, { entityId: r.entity_id, value: s ?? "", onChange: a });
    case "service":
      return /* @__PURE__ */ h.jsx(E$, { value: s ?? "", onChange: a });
    case "unit":
      return /* @__PURE__ */ h.jsx(yC, { compact: !0, value: s, onChange: a });
    case "select":
      return /* @__PURE__ */ h.jsx(Vr, { className: "nodrag h-8 text-xs", value: s, onChange: a, options: t.options ?? [] });
    case "number":
      return /* @__PURE__ */ h.jsx(Lr, { className: nr, value: s, onChange: a });
    case "time":
      return /* @__PURE__ */ h.jsx(Lt, { type: "time", className: nr, value: s ?? "", onChange: (l) => a(l.target.value) });
    case "time_seconds":
      return /* @__PURE__ */ h.jsx(Lt, { type: "time", step: 1, className: nr, value: s ?? "", onChange: (l) => a(l.target.value) });
    case "days":
      return /* @__PURE__ */ h.jsx(I$, { value: s ?? [], onChange: a });
    case "boolean":
      return /* @__PURE__ */ h.jsx("div", { className: "nodrag flex", children: /* @__PURE__ */ h.jsx(aC, { checked: !!s, onCheckedChange: a }) });
    case "textarea":
      return /* @__PURE__ */ h.jsx(
        sC,
        {
          className: "nodrag nowheel min-h-20 resize font-mono text-xs",
          spellCheck: !1,
          value: s ?? "",
          onChange: (l) => a(l.target.value)
        }
      );
    case "mapping":
      return /* @__PURE__ */ h.jsx(j$, { ...e });
    case "ports":
      return /* @__PURE__ */ h.jsx(P$, { ...e });
    case "service_data":
      return /* @__PURE__ */ h.jsx(R$, { ...e });
    default:
      return /* @__PURE__ */ h.jsx(Lt, { className: nr, value: s ?? "", onChange: (l) => a(l.target.value) });
  }
}
const z$ = (e) => e < 26 ? String.fromCharCode(65 + e) : `${e + 1}`;
function A$({ id: e, data: t, selected: r }) {
  var O, I, A, ne;
  const { defs: i, preview: s, duplicate: a, unit: l, shared: u, setShared: p, run: f, open: m } = w.useContext(ng), { updateNodeData: g, deleteElements: y } = Ao(), v = QI(), b = We(
    (q) => q.edges.filter((X) => X.target === e).map((X) => X.targetHandle).sort().join(`
`)
  ), _ = new Set(b ? b.split(`
`) : []), k = We(
    (q) => q.edges.filter((X) => X.target === e).map((X) => `${X.targetHandle}|${X.source}|${X.sourceHandle}`).sort().join(`
`)
  ), C = (q) => {
    const X = k.split(`
`).find((K) => K.startsWith(`${q}|`));
    if (!X || !s) return;
    const [, Q, ae] = X.split("|");
    return s.outputs[Q] ? { value: s.outputs[Q][ae] } : void 0;
  }, N = i[t.type], E = N ? { ..._C(N), ...t.config } : t.config, M = Object.keys(E).filter((q) => E[q] !== void 0 && E[q] !== ""), D = [..._, ...M].map((q) => {
    var X;
    return (X = /^in(\d+)$/.exec(q)) == null ? void 0 : X[1];
  }).filter(Boolean).map(Number), P = N != null && N.variadic ? Math.max(2, (D.length ? Math.max(...D) + 1 : 0) + 1) : 0, z = t.type === "subflow" ? fC(E.graph) : null, $ = (q) => ({ id: q.id, label: q.label, type: "any", kind: "value", default: null, optional: !1 }), F = !!E.collapsed && !!N && N.params.length > 0, J = `${F}|${JSON.stringify(z)}|${P}|${JSON.stringify(E.attributes)}|${JSON.stringify((I = (O = E.data) == null ? void 0 : O.map) == null ? void 0 : I.call(O, (q) => q.key))}`, Y = w.useRef(J);
  if (w.useEffect(() => {
    Y.current !== J && (Y.current = J, v(e));
  }, [J]), !N)
    return /* @__PURE__ */ h.jsxs("div", { className: "rounded-lg border border-destructive bg-card p-3 text-sm", children: [
      "Nœud inconnu : ",
      t.type
    ] });
  const te = (q, X) => g(e, (Q) => ({ config: { ...Q.data.config, [q]: X } })), W = pm[N.category], R = (s == null ? void 0 : s.errors[e]) ?? ((A = s == null ? void 0 : s.runtime_errors) == null ? void 0 : A[e]), V = s == null ? void 0 : s.outputs[e], H = N.inputs.filter((q) => q.kind === "exec"), U = z ? z.inputs.map($) : N.inputs.filter((q) => q.kind === "value"), T = z ? z.outputs.map($) : N.outputs, L = t.type === "output" && ((ne = s == null ? void 0 : s.result) != null && ne.has_value) ? s.result : null;
  return /* @__PURE__ */ h.jsxs(
    "div",
    {
      className: Ve(
        "w-64 rounded-lg border bg-card text-card-foreground shadow-md transition-shadow",
        r && "border-ring ring-2 ring-ring/40",
        R && "border-destructive",
        t.type === "output" && "w-72"
      ),
      onDoubleClick: z ? () => m == null ? void 0 : m(e) : void 0,
      children: [
        /* @__PURE__ */ h.jsxs("div", { className: "group relative flex items-center gap-2 rounded-t-lg border-b px-3 py-2", style: { background: `${W}14` }, children: [
          /* @__PURE__ */ h.jsx(Ru, { type: N.type, category: N.category }),
          /* @__PURE__ */ h.jsx(hi, { label: N.description, children: /* @__PURE__ */ h.jsx("span", { className: "min-w-0 flex-1 text-sm font-semibold leading-tight [overflow-wrap:anywhere]", children: z && E.name || N.label }) }),
          R && /* @__PURE__ */ h.jsx(hi, { label: R, children: /* @__PURE__ */ h.jsx("span", { className: "text-destructive", children: /* @__PURE__ */ h.jsx(fb, { className: "size-4" }) }) }),
          f && N.type.startsWith("when_") && /* @__PURE__ */ h.jsx(
            He,
            {
              variant: "ghost",
              size: "icon-sm",
              className: "nodrag size-6",
              disabled: !f.available,
              title: f.available ? "Lancer les actions de ce déclencheur maintenant" : "Enregistrez d'abord l'automatisation",
              onClick: () => f.trigger(e),
              children: /* @__PURE__ */ h.jsx(Nw, {})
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
                N.params.length > 0 && !z && /* @__PURE__ */ h.jsx(
                  He,
                  {
                    variant: "ghost",
                    size: "icon-sm",
                    className: "nodrag size-6",
                    title: F ? "Afficher les réglages" : "Replier les réglages",
                    onClick: () => te("collapsed", F ? void 0 : !0),
                    children: F ? /* @__PURE__ */ h.jsx(R1, {}) : /* @__PURE__ */ h.jsx(eN, {})
                  }
                ),
                t.config.note === void 0 && /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Ajouter une note", onClick: () => te("note", ""), children: /* @__PURE__ */ h.jsx($h, {}) }),
                t.type !== "output" && /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => a(e), children: /* @__PURE__ */ h.jsx(Ah, {}) }),
                /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => y({ nodes: [{ id: e }] }), children: /* @__PURE__ */ h.jsx(kr, {}) })
              ] })
            }
          )
        ] }),
        typeof t.config.note == "string" && /* @__PURE__ */ h.jsx(T$, { value: t.config.note, onChange: (q) => te("note", q) }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1 py-2", children: [
          H.map((q) => /* @__PURE__ */ h.jsx(Fp, { port: q, connected: !0, label: q.label || "Exécuter", value: null }, q.id)),
          U.map((q) => /* @__PURE__ */ h.jsx(
            Fp,
            {
              port: q,
              connected: _.has(q.id),
              label: q.label,
              live: C(q.id),
              value: E[q.id],
              onChange: (X) => te(q.id, X)
            },
            q.id
          )),
          Array.from({ length: P }, (q, X) => /* @__PURE__ */ h.jsx(
            Fp,
            {
              port: { id: `in${X}`, type: N.variadic, default: null, optional: !_.has(`in${X}`) },
              connected: _.has(`in${X}`),
              label: z$(X),
              live: C(`in${X}`),
              literal: !0,
              value: E[`in${X}`],
              onChange: (Q) => te(`in${X}`, Q)
            },
            `in${X}`
          )),
          F && /* @__PURE__ */ h.jsx(
            "button",
            {
              type: "button",
              className: "nodrag mx-3 rounded-md bg-muted px-2 py-1 text-left text-[11px] text-muted-foreground hover:bg-accent",
              onClick: () => te("collapsed", void 0),
              children: "Réglages masqués · afficher"
            }
          ),
          N.params.length > 0 && !F && /* @__PURE__ */ h.jsx("div", { className: "flex flex-col gap-2 px-3 py-1", children: N.params.map((q, X) => {
            const Q = q.shared, ae = Q ? u[Q] : void 0;
            return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1", children: [
              Q && N.params.findIndex((K) => K.shared === Q) === X && /* @__PURE__ */ h.jsxs("span", { className: "rounded-sm bg-muted px-2 py-1 text-[11px] text-muted-foreground", children: [
                "Réglages communs à toutes les cartes « ",
                N.label,
                " », enregistrés immédiatement."
              ] }),
              /* @__PURE__ */ h.jsx("span", { className: "text-[11px] font-medium text-muted-foreground", children: q.label }),
              /* @__PURE__ */ h.jsx(
                D$,
                {
                  nodeId: e,
                  param: q,
                  config: ae && q.id in ae ? { ...E, [q.id]: ae[q.id] } : E,
                  set: Q ? (K, ie) => p(Q, K, ie) : te,
                  connected: _
                }
              ),
              q.help && /* @__PURE__ */ h.jsx("span", { className: "text-[11px] text-muted-foreground", children: q.help })
            ] }, q.id);
          }) }),
          z && /* @__PURE__ */ h.jsx("div", { className: "px-3 pb-1", children: /* @__PURE__ */ h.jsx(He, { variant: "outline", size: "sm", className: "nodrag w-full", onClick: () => m == null ? void 0 : m(e), children: "Ouvrir le sous-bloc" }) }),
          T.length > 0 && t.type !== "output" && /* @__PURE__ */ h.jsx("div", { className: Ve("flex flex-col gap-1", (N.params.length > 0 || U.length > 0 || P > 0) && "mt-1 border-t pt-2"), children: T.map((q) => /* @__PURE__ */ h.jsx(M$, { port: q, value: V == null ? void 0 : V[q.id], hasPreview: !!V }, q.id)) }),
          L && /* @__PURE__ */ h.jsxs("div", { className: "mx-3 mt-1 rounded-md bg-muted px-3 py-2", children: [
            /* @__PURE__ */ h.jsx("div", { className: "text-[11px] text-muted-foreground", children: "Résultat" }),
            /* @__PURE__ */ h.jsx("div", { className: "truncate font-mono text-lg font-semibold", title: hn(L.value), children: L.available === !1 ? "indisponible" : Yk(L.value, l) }),
            hm(l) && L.available !== !1 && typeof L.value == "number" && /* @__PURE__ */ h.jsxs("div", { className: "font-mono text-[11px] text-muted-foreground", children: [
              hn(L.value),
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
const O$ = w.memo(A$);
function $$(e) {
  return Object.fromEntries(
    e.nodes.filter((t) => t.type !== "comment").map((t) => {
      const r = e.edges.filter((i) => i.target === t.id).map((i) => `${i.targetHandle}<${i.source}.${i.sourceHandle}`).sort();
      return [t.id, JSON.stringify([mC(t), r])];
    })
  );
}
function L$(e, t, r) {
  var a;
  const i = Object.keys(r).filter((l) => r[l] !== t[l]), s = /* @__PURE__ */ new Set();
  for (; i.length; ) {
    const l = i.pop();
    s.has(l) || (s.add(l), e.edges.filter((u) => u.source === l).forEach((u) => i.push(u.target)), ((a = e.nodes.find((u) => u.id === l)) == null ? void 0 : a.type) === "output" && e.nodes.filter((u) => ju({ nodes: [u] }).some((p) => p.type === "current_value")).forEach((u) => i.push(u.id)));
  }
  return [...s];
}
const Ta = (e, t) => Object.fromEntries(Object.entries(e).filter(([r]) => !t(r)));
function Vx(e, t, r) {
  var v;
  if (t && (t.frames.length !== e.frames.length || t.frames.some((b, _) => Math.abs(b.t - e.frames[_].t) > 0.01)))
    return null;
  const i = new Set(r.nodes.map((b) => b.id)), s = new Set((t == null ? void 0 : t.nodes) ?? []), a = (v = r.nodes.find((b) => b.type === "output")) == null ? void 0 : v.id, l = (b) => b.split("/")[0], u = (b) => !i.has(l(b)) || s.has(l(b)), p = !a || s.has(a), f = new Set(
    ju(r).flatMap((b) => [b.config.entity_id, ...b.config.entity_ids ?? []]).filter(Boolean)
  ), m = e.frames.map((b, _) => {
    const k = t == null ? void 0 : t.frames[_], C = Ta(b.ranges, (E) => E === "result" ? p : u(E.slice(0, E.lastIndexOf(".")))), N = k ? Ta(k.ranges, (E) => E === "result" && !p) : {};
    return {
      t: b.t,
      outputs: { ...Ta(b.outputs, u), ...k == null ? void 0 : k.outputs },
      errors: { ...Ta(b.errors, u), ...k == null ? void 0 : k.errors },
      result: p ? a ? (k == null ? void 0 : k.result) ?? null : null : b.result,
      ranges: { ...C, ...N },
      states: Ta({ ...b.states, ...k == null ? void 0 : k.states }, (E) => !f.has(E))
    };
  }), g = ju(r).some((b) => b.type === "jinja"), y = [...e.warnings, ...(t == null ? void 0 : t.warnings) ?? []].filter(
    (b) => b.startsWith("Les templates") ? g : [...f].some((_) => b.endsWith(` ${_}`))
  );
  return { ...e, frames: m, warnings: [...new Set(y)] };
}
const qc = "#3b82f6", Pt = { left: 52, right: 14, top: 18, bottom: 24 }, Hp = [60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 14400, 21600, 43200, 86400, 172800], jh = (e) => e.toLocaleString("fr-FR", { maximumFractionDigits: 2 }), CC = (e, t) => hm(t) ? Wk(e, t) : t ? `${jh(e)} ${t}` : jh(e), Da = (e, t) => typeof e == "number" ? CC(e, t) : hn(e);
function F$(e, t, r) {
  e === t && (e -= 1, t += 1), e >= 0 && e <= t - e && (e = 0);
  const i = (t - e) / r, s = 10 ** Math.floor(Math.log10(i)), a = s * ([1, 2, 2.5, 5, 10].find((p) => p * s >= i) ?? 10), l = Math.floor(e / a), u = Math.ceil(t / a);
  return Array.from({ length: u - l + 1 }, (p, f) => Number(((l + f) * a).toPrecision(12)));
}
function H$(e, t, r, i = 72) {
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
function V$() {
  const e = w.useRef(null), [t, r] = w.useState(0);
  return w.useLayoutEffect(() => {
    const i = e.current, s = new ResizeObserver(() => r(i.clientWidth));
    return s.observe(i), r(i.clientWidth), () => s.disconnect();
  }, []), [e, t];
}
function B$({
  points: e,
  index: t,
  onSeek: r,
  unit: i,
  label: s,
  formatTime: a
}) {
  var H, U;
  const [l, u] = V$(), [p, f] = w.useState(null), m = u < 500 ? 140 : 190, g = Math.max(1, u - Pt.left - Pt.right), y = m - Pt.top - Pt.bottom, v = Pt.top + y, b = ((H = e[0]) == null ? void 0 : H.t) ?? 0, _ = ((U = e[e.length - 1]) == null ? void 0 : U.t) ?? 1, k = (T) => Pt.left + (T - b) / Math.max(1, _ - b) * g, C = e.filter((T) => T.value !== null && T.value !== void 0), N = e.some((T) => T.range || typeof T.value == "number") && C.every((T) => typeof T.value == "number"), E = e.map(
    (T) => T.range ?? (typeof T.value == "number" ? [T.value, T.value, T.value] : null)
  ), M = E.filter((T) => T !== null), D = N && M.length ? F$(Math.min(...M.map((T) => T[1])), Math.max(...M.map((T) => T[2])), m < 160 ? 3 : 5) : [], P = D[0] ?? 0, z = D[D.length - 1] ?? 1, $ = (T) => v - (T - P) / (z - P || 1) * y;
  let F = "", J = "";
  if (N) {
    let T = [];
    const L = () => {
      if (T.length) {
        const O = (I, A) => `${k(e[I].t).toFixed(1)},${$(E[I][A]).toFixed(1)}`;
        F += `M${T.map((I) => O(I, 0)).join("L")}`, J += `M${T.map((I) => O(I, 2)).join("L")}L${[...T].reverse().map((I) => O(I, 1)).join("L")}Z`;
      }
      T = [];
    };
    E.forEach((O, I) => O ? T.push(I) : L()), L();
  }
  const Y = [];
  N || e.forEach((T, L) => {
    const O = Y[Y.length - 1];
    O && hn(O.value) === hn(T.value) ? O.to = L : Y.push({ from: L, to: L, value: T.value });
  });
  const te = (T) => {
    const L = T.currentTarget.getBoundingClientRect(), O = b + (T.clientX - L.left - Pt.left) / g * (_ - b);
    let I = 0;
    return e.forEach((A, ne) => {
      Math.abs(A.t - O) < Math.abs(e[I].t - O) && (I = ne);
    }), I;
  }, W = (T) => {
    const L = T.shiftKey ? 10 : 1, O = {
      ArrowLeft: t - L,
      ArrowRight: t + L,
      Home: 0,
      End: e.length - 1
    }[T.key];
    O !== void 0 && (T.preventDefault(), r(Math.max(0, Math.min(e.length - 1, O))));
  }, R = e[t], V = p === null ? null : e[p];
  return /* @__PURE__ */ h.jsxs("div", { ref: l, className: "relative w-full select-none", style: { height: m }, children: [
    u > 0 && e.length > 0 && /* @__PURE__ */ h.jsxs(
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
        "aria-valuetext": R && `${a(R.t)} : ${Da(R.value, i)}`,
        className: "cursor-crosshair touch-none rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onKeyDown: W,
        onPointerDown: (T) => {
          T.currentTarget.focus(), T.currentTarget.setPointerCapture(T.pointerId), r(te(T));
        },
        onPointerMove: (T) => {
          const L = te(T);
          f(L), T.buttons === 1 && r(L);
        },
        onPointerLeave: () => f(null),
        children: [
          i && /* @__PURE__ */ h.jsx("text", { x: Pt.left - 8, y: 10, textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: i }),
          D.map((T) => /* @__PURE__ */ h.jsxs("g", { children: [
            /* @__PURE__ */ h.jsx("line", { x1: Pt.left, x2: u - Pt.right, y1: $(T), y2: $(T), stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ h.jsx("text", { x: Pt.left - 8, y: $(T), dy: "0.32em", textAnchor: "end", className: "fill-muted-foreground text-[11px]", children: jh(T) })
          ] }, T)),
          H$(b, _, g).map((T) => /* @__PURE__ */ h.jsxs("g", { children: [
            /* @__PURE__ */ h.jsx("line", { x1: k(T.t), x2: k(T.t), y1: Pt.top, y2: v, stroke: "hsl(var(--border))" }),
            /* @__PURE__ */ h.jsx(
              "text",
              {
                x: k(T.t),
                y: v + 16,
                textAnchor: "middle",
                className: T.day ? "fill-foreground text-[11px] font-semibold" : "fill-muted-foreground text-[11px]",
                children: T.label
              }
            )
          ] }, T.t)),
          /* @__PURE__ */ h.jsx("line", { x1: Pt.left, x2: u - Pt.right, y1: v, y2: v, stroke: "hsl(var(--muted-foreground) / 0.5)" }),
          N ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsx("path", { d: J, fill: qc, opacity: 0.18 }),
            /* @__PURE__ */ h.jsx("path", { d: F, fill: "none", stroke: qc, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" })
          ] }) : Y.map((T, L) => {
            if (T.value === null || T.value === void 0) return null;
            const O = k(e[T.from].t), I = k(e[Math.min(T.to + 1, e.length - 1)].t), A = Math.max(1, I - O - 2), ne = T.value === !1;
            return /* @__PURE__ */ h.jsxs("g", { children: [
              /* @__PURE__ */ h.jsx(
                "rect",
                {
                  x: O,
                  y: Pt.top + y * 0.2,
                  width: A,
                  height: y * 0.6,
                  rx: Math.min(4, A / 2),
                  fill: ne ? "hsl(var(--muted-foreground))" : qc,
                  opacity: ne ? 0.25 : T.value === !0 || L % 2 === 0 ? 0.85 : 0.55
                }
              ),
              A > 48 && /* @__PURE__ */ h.jsx("text", { x: O + A / 2, y: Pt.top + y / 2, dy: "0.32em", textAnchor: "middle", className: "fill-foreground text-[11px] font-medium", children: hn(T.value).slice(0, Math.floor(A / 7)) })
            ] }, T.from);
          }),
          V && /* @__PURE__ */ h.jsx("line", { x1: k(V.t), x2: k(V.t), y1: Pt.top, y2: v, stroke: "hsl(var(--muted-foreground))", strokeDasharray: "3 3" }),
          R && /* @__PURE__ */ h.jsxs("g", { children: [
            /* @__PURE__ */ h.jsx("line", { x1: k(R.t), x2: k(R.t), y1: Pt.top - 4, y2: v, stroke: "hsl(var(--foreground))", strokeWidth: 1.5 }),
            /* @__PURE__ */ h.jsx("path", { d: `M${k(R.t) - 5},${Pt.top - 10}h10l-5,7z`, fill: "hsl(var(--foreground))" })
          ] })
        ]
      }
    ),
    V && /* @__PURE__ */ h.jsxs(
      "div",
      {
        className: "pointer-events-none absolute top-1 whitespace-nowrap rounded-md border bg-popover px-2.5 py-1.5 text-xs shadow-lg",
        style: k(V.t) > u / 2 ? { right: u - k(V.t) + 10 } : { left: k(V.t) + 10 },
        children: [
          /* @__PURE__ */ h.jsx("div", { className: "text-muted-foreground", children: a(V.t) }),
          /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1.5 font-semibold", children: [
            /* @__PURE__ */ h.jsx("span", { className: "size-2 rounded-full", style: { background: qc } }),
            Da(V.value, i)
          ] }),
          V.range && V.range[1] !== V.range[2] && /* @__PURE__ */ h.jsxs("div", { className: "text-muted-foreground", children: [
            "min ",
            Da(V.range[1], i),
            " · moy. ",
            Da(V.range[0], i),
            " · max ",
            Da(V.range[2], i)
          ] })
        ]
      }
    )
  ] });
}
const U$ = [
  { hours: 1, label: "1 h" },
  { hours: 6, label: "6 h" },
  { hours: 24, label: "24 h" },
  { hours: 72, label: "3 j" },
  { hours: 168, label: "7 j" }
], xs = () => Date.now() / 1e3;
function W$(e, t, r = 0) {
  const [i, s] = w.useState(null), [a, l] = w.useState(null), [u, p] = w.useState(0), [f, m] = w.useState(!1), [g, y] = w.useState(null), v = w.useRef(null);
  w.useEffect(() => {
    if (!i) return;
    let _ = !1;
    const k = setTimeout(async () => {
      const { id: C, platform: N, options: E, graph: M } = e(), D = $$(M), P = JSON.stringify([E, r]), z = v.current, $ = z && z.query === i && z.options === P ? z : null, F = $ ? L$(M, $.nodes, D) : null, J = (W) => {
        v.current = { query: i, options: P, nodes: D, data: W }, l(W), y(null);
      }, Y = (W, R) => Cn({
        type: "hanode/history",
        flow: { id: C ?? null, platform: N, options: E, graph: M },
        ...R,
        ...i.at ? { at: i.at } : {},
        ...W ? { only: W } : {}
      }), te = { start: i.end - i.hours * 3600, end: i.end };
      if ($ && F && !F.length) {
        J(Vx($.data, null, M)), m(!1);
        return;
      }
      m(!0);
      try {
        let W = null;
        if ($ && F) {
          const R = await Y(F, { start: $.data.start, end: $.data.end });
          W = Vx($.data, R, M);
        }
        if (W ?? (W = await Y(null, te)), _) return;
        J(W);
      } catch (W) {
        _ || y(Qn(W));
      }
      _ || m(!1);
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
      v.current = null, s(null), l(null), y(null);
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
const Kc = (e) => String(e).padStart(2, "0"), Bx = (e) => {
  const t = new Date(e * 1e3);
  return `${t.getFullYear()}-${Kc(t.getMonth() + 1)}-${Kc(t.getDate())}T${Kc(t.getHours())}:${Kc(t.getMinutes())}`;
}, EC = (e) => new Date(e * 1e3).toLocaleString("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit"
});
function Y$({
  timeline: e,
  series: t
}) {
  const { data: r, index: i, frame: s, cursor: a, hours: l } = e, u = $n((b) => b.states), [p, f] = w.useState(null), m = ((r == null ? void 0 : r.frames) ?? []).map((b) => ({
    t: b.t,
    value: t.pick(b) ?? null,
    range: b.ranges[t.key]
  })), g = (s == null ? void 0 : s.t) ?? a, y = s ? t.pick(s) : void 0, v = t.unit || void 0;
  return /* @__PURE__ */ h.jsxs("section", { className: "flex shrink-0 flex-col gap-2 border-t bg-card px-3 py-2", "aria-label": "Historique", children: [
    /* @__PURE__ */ h.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ h.jsx("div", { className: "flex rounded-md border p-0.5", role: "group", "aria-label": "Période", children: U$.map((b) => /* @__PURE__ */ h.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": b.hours === l,
          onClick: () => e.setRange(b.hours),
          className: Ve("rounded-sm px-2 py-0.5 text-xs", b.hours === l ? "bg-accent font-medium" : "text-muted-foreground"),
          children: b.label
        },
        b.hours
      )) }),
      /* @__PURE__ */ h.jsx(He, { variant: "outline", size: "icon-sm", title: "Instant précédent", onClick: () => e.seek(i - 1), children: /* @__PURE__ */ h.jsx(JM, {}) }),
      /* @__PURE__ */ h.jsx(
        Lt,
        {
          type: "datetime-local",
          "aria-label": "Aller à la date et l'heure",
          className: "h-7 w-48 px-2 text-xs",
          value: p ?? Bx(g),
          max: Bx(xs()),
          onChange: (b) => {
            f(b.target.value);
            const _ = new Date(b.target.value).getTime() / 1e3;
            _ > xs() - 400 * 86400 && e.goTo(_);
          },
          onBlur: () => f(null)
        }
      ),
      /* @__PURE__ */ h.jsx(He, { variant: "outline", size: "icon-sm", title: "Instant suivant", onClick: () => e.seek(i + 1), children: /* @__PURE__ */ h.jsx(D1, {}) }),
      /* @__PURE__ */ h.jsxs("span", { className: "min-w-0 truncate text-xs", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-muted-foreground", children: [
          t.label,
          " : "
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono font-semibold", children: s ? typeof y == "number" ? CC(y, v) : hn(y) : "…" })
      ] }),
      e.loading && /* @__PURE__ */ h.jsx("span", { className: "text-xs text-muted-foreground", children: "Calcul…" }),
      !!(r != null && r.warnings.length) && /* @__PURE__ */ h.jsx(hi, { label: r.warnings.map((b) => /* @__PURE__ */ h.jsx("div", { children: b }, b)), children: /* @__PURE__ */ h.jsx("span", { className: "text-amber-500", "aria-label": r.warnings.join(". "), children: /* @__PURE__ */ h.jsx(fb, { className: "size-4" }) }) }),
      /* @__PURE__ */ h.jsxs(He, { size: "sm", className: "ml-auto h-7", onClick: e.close, children: [
        /* @__PURE__ */ h.jsx(zN, {}),
        " Retour au direct"
      ] })
    ] }),
    e.error ? /* @__PURE__ */ h.jsx("p", { className: "text-xs text-destructive", children: e.error }) : /* @__PURE__ */ h.jsx(B$, { points: m, index: i, onSeek: e.seek, unit: v, label: t.label, formatTime: EC }),
    s && Object.keys(s.states).length > 0 && /* @__PURE__ */ h.jsx("div", { className: "flex max-h-14 flex-wrap gap-1 overflow-y-auto", children: Object.entries(s.states).map(([b, _]) => {
      var k;
      return /* @__PURE__ */ h.jsxs("span", { title: b, className: "rounded-sm border px-1.5 py-0.5 text-xs", children: [
        /* @__PURE__ */ h.jsxs("span", { className: "text-muted-foreground", children: [
          ((k = u[b]) == null ? void 0 : k.attributes.friendly_name) ?? b,
          " "
        ] }),
        /* @__PURE__ */ h.jsx("span", { className: "font-mono font-medium", children: As(_.state, _.unit ?? void 0) })
      ] }, b);
    }) })
  ] });
}
const G$ = 5;
function X$(e) {
  const [t, r] = w.useState(null), i = w.useRef(!1), s = w.useRef();
  return w.useEffect(() => () => {
    var u;
    return (u = s.current) == null ? void 0 : u.call(s);
  }, []), { ghost: t, start: (u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = s.current) == null || y.call(s), i.current = !1, p.pointerType === "mouse" && p.preventDefault();
    const f = (v) => {
      !i.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < G$ || (i.current = !0, r({ def: u, x: v.clientX, y: v.clientY }));
    }, m = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", m), r(null);
    }, g = (v) => {
      m(), i.current && e(u.type, v.clientX, v.clientY);
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", m), s.current = m;
  }, wasDragged: (u) => u > 0 && i.current };
}
const q$ = (e, t) => `${e.label} ${e.description} ${e.type}`.toLowerCase().includes(t.toLowerCase());
function K$({
  info: e,
  nodes: t,
  onAdd: r,
  onDrop: i,
  className: s
}) {
  const [a, l] = w.useState(""), u = X$(i);
  return /* @__PURE__ */ h.jsxs("aside", { className: Ve("flex w-52 shrink-0 flex-col border-r bg-background", s), children: [
    /* @__PURE__ */ h.jsxs("div", { className: "relative border-b p-2", children: [
      /* @__PURE__ */ h.jsx(Oh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ h.jsx(Lt, { className: "h-8 pl-8 text-xs", placeholder: "Chercher un nœud…", value: a, onChange: (p) => l(p.target.value) })
    ] }),
    /* @__PURE__ */ h.jsx("div", { className: "flex-1 overflow-y-auto p-2", children: e.catalog.categories.map((p) => {
      const f = t.filter((m) => m.category === p.id && q$(m, a));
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
function Q$({
  open: e,
  onClose: t,
  info: r,
  nodes: i,
  onAdd: s
}) {
  return /* @__PURE__ */ h.jsx(bl, { open: e, onOpenChange: (a) => !a && t(), title: "Ajouter un nœud", children: /* @__PURE__ */ h.jsxs(
    lC,
    {
      className: "-mx-2 rounded-md border",
      filter: (a, l, u) => `${a} ${u == null ? void 0 : u.join(" ")}`.toLowerCase().includes(l.toLowerCase()) ? 1 : 0,
      children: [
        /* @__PURE__ */ h.jsx(cC, { autoFocus: !0, placeholder: "Addition, intégrale, comparer…" }),
        /* @__PURE__ */ h.jsxs(uC, { className: "max-h-[50vh]", children: [
          /* @__PURE__ */ h.jsx(dC, { children: "Aucun nœud" }),
          r.catalog.categories.map((a) => {
            const l = i.filter((u) => u.category === a.id);
            return l.length ? /* @__PURE__ */ h.jsx(p$, { heading: a.label, children: l.map((u) => /* @__PURE__ */ h.jsxs(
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
function Z$(e) {
  const [t, r, i] = nm(e), { deleteElements: s } = Ao(), [a, l] = w.useState(!1), u = w.useRef();
  w.useEffect(() => () => clearTimeout(u.current), []);
  const p = () => {
    clearTimeout(u.current), l(!0);
  }, f = () => {
    u.current = setTimeout(() => l(!1), 400);
  };
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsx("g", { onMouseEnter: p, onMouseLeave: f, children: /* @__PURE__ */ h.jsx(
      ul,
      {
        id: e.id,
        path: t,
        interactionWidth: 24,
        style: { ...e.style, ...(a || e.selected) && { strokeWidth: 3.5 } }
      }
    ) }),
    (a || e.selected) && /* @__PURE__ */ h.jsx(KI, { children: /* @__PURE__ */ h.jsx(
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
const Rh = "hanode:drop-entity", J$ = 5;
function eL() {
  const [e, t] = w.useState(null), r = w.useRef(!1), i = w.useRef();
  return w.useEffect(() => () => {
    var l;
    return (l = i.current) == null ? void 0 : l.call(i);
  }, []), { ghost: e, start: (l, u, p) => {
    var y;
    if (p.button !== 0) return;
    (y = i.current) == null || y.call(i), r.current = !1;
    const f = (v) => {
      !r.current && Math.hypot(v.clientX - p.clientX, v.clientY - p.clientY) < J$ || (r.current = !0, t({ label: u, x: v.clientX, y: v.clientY }));
    }, m = () => {
      window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", m), t(null);
    }, g = (v) => {
      m(), r.current && window.dispatchEvent(new CustomEvent(Rh, { detail: { entityId: l, x: v.clientX, y: v.clientY } }));
    };
    window.addEventListener("pointermove", f), window.addEventListener("pointerup", g), window.addEventListener("pointercancel", m), i.current = m;
  }, wasDragged: () => r.current };
}
const tL = 80, nL = 24, rL = 64;
function oL(e, t) {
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
      for (const b of [...i.get(v).map((_) => _.source), ...s.get(v).map((_) => _.target)])
        a.has(b) || (a.add(b), y.push(b));
    }
    l.push(g);
  }
  l.sort((m, g) => +(m.length === 1) - +(g.length === 1));
  const u = Math.min(...e.map((m) => m.x));
  let p = Math.min(...e.map((m) => m.y));
  const f = {};
  for (const m of l) {
    const g = /* @__PURE__ */ new Map(), y = (N) => (g.has(N) || g.set(N, Math.max(0, ...i.get(N).map((E) => y(E.source) + 1))), g.get(N));
    m.forEach((N) => y(N.id));
    for (const N of [...m].sort((E, M) => g.get(M.id) - g.get(E.id))) {
      const E = s.get(N.id).map((M) => g.get(M.target));
      E.length && g.set(N.id, Math.min(...E) - 1);
    }
    const v = Array.from({ length: Math.max(...g.values()) + 1 }, () => []);
    m.forEach((N) => v[g.get(N.id)].push(N));
    const b = /* @__PURE__ */ new Map();
    for (let N = v.length - 1; N >= 0; N--) {
      const E = (M) => {
        const D = s.get(M.id).map((P) => b.get(P.target) * 1e4 + (r.get(P.target).ports[P.targetHandle] ?? 0));
        return D.length ? Math.min(...D) : 1e9 + M.y;
      };
      v[N].sort((M, D) => E(M) - E(D)), v[N].forEach((M, D) => b.set(M.id, D));
    }
    let _ = u, k = p;
    const C = {};
    for (const N of v) {
      let E = p;
      for (const M of N) {
        const D = i.get(M.id).map((z) => C[z.source] + (r.get(z.source).ports[z.sourceHandle] ?? 0) - (M.ports[z.targetHandle] ?? 0)), P = Math.max(E, D.length ? D.reduce((z, $) => z + $) / D.length : E);
        C[M.id] = P, f[M.id] = { x: Math.round(_), y: Math.round(P) }, E = P + M.height + nL, k = Math.max(k, P + M.height);
      }
      _ += Math.max(0, ...N.map((M) => M.width)) + tL;
    }
    p = k + rL;
  }
  return f;
}
const Ux = { width: 260, height: 140 };
function iL({ id: e, data: t, selected: r }) {
  const { duplicate: i } = w.useContext(ng), { updateNodeData: s, deleteElements: a } = Ao();
  return /* @__PURE__ */ h.jsxs(
    "div",
    {
      className: Ve(
        "group flex h-full w-full flex-col rounded-lg border border-amber-500/50 bg-amber-500/10 text-foreground shadow-sm",
        r && "border-amber-500 ring-2 ring-amber-500/30"
      ),
      children: [
        /* @__PURE__ */ h.jsx(PT, { isVisible: r, minWidth: 160, minHeight: 80, color: "#f59e0b" }),
        /* @__PURE__ */ h.jsxs("div", { className: "flex h-7 shrink-0 items-center gap-1.5 pl-2 pr-1 text-[11px] font-medium text-muted-foreground", children: [
          /* @__PURE__ */ h.jsx($h, { className: "size-3.5 text-amber-500" }),
          /* @__PURE__ */ h.jsx("span", { className: "flex-1", children: "Commentaire" }),
          /* @__PURE__ */ h.jsxs("span", { className: Ve("flex opacity-0 transition-opacity group-hover:opacity-100", r && "opacity-100"), children: [
            /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Dupliquer", onClick: () => i(e), children: /* @__PURE__ */ h.jsx(Ah, {}) }),
            /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon-sm", className: "nodrag size-6", title: "Supprimer", onClick: () => a({ nodes: [{ id: e }] }), children: /* @__PURE__ */ h.jsx(kr, {}) })
          ] })
        ] }),
        /* @__PURE__ */ h.jsx(
          iC,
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
const sL = w.memo(iL), aL = {
  running: { label: "En cours", icon: CN, color: "text-sky-500", spin: !0 },
  ok: { label: "Terminée", icon: L1, color: "text-emerald-500" },
  error: { label: "Échec", icon: nN, color: "text-destructive" },
  skipped: { label: "Ignorée", icon: rN, color: "text-muted-foreground" },
  interrupted: { label: "Interrompue", icon: GN, color: "text-amber-500" }
};
function lL({ open: e, onClose: t, automationId: r, name: i }) {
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
  }, [e, p]), /* @__PURE__ */ h.jsx(bl, { side: !0, open: e, onOpenChange: (f) => !f && t(), title: "Journal", description: `${i} · les 20 dernières exécutions, perdues au redémarrage.`, children: /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-2", children: [
    l && /* @__PURE__ */ h.jsx("p", { className: "text-sm text-destructive", children: l }),
    s && !s.length && /* @__PURE__ */ h.jsx("p", { className: "rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground", children: "Aucune exécution pour l'instant. Le bouton ▶ d'un déclencheur permet d'en lancer une pour tester." }),
    s == null ? void 0 : s.map((f, m) => {
      const { label: g, icon: y, color: v, spin: b } = aL[f.status];
      return /* @__PURE__ */ h.jsxs("div", { className: "flex flex-col gap-1.5 rounded-md border p-3", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ h.jsx(y, { className: Ve("mt-0.5 size-4 shrink-0", v, b && "animate-spin") }),
          /* @__PURE__ */ h.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ h.jsx("div", { className: "text-sm font-medium", children: f.trigger }),
            /* @__PURE__ */ h.jsxs("div", { className: "text-xs text-muted-foreground", title: rx(f.t), children: [
              g,
              " · ",
              mm(f.t),
              " · ",
              rx(f.t)
            ] })
          ] })
        ] }),
        f.steps.length > 0 && /* @__PURE__ */ h.jsx("ol", { className: "ml-6 list-decimal text-xs text-muted-foreground", children: f.steps.map((_, k) => /* @__PURE__ */ h.jsx("li", { children: _ }, k)) }),
        f.steps.length === 0 && f.status === "ok" && /* @__PURE__ */ h.jsx("p", { className: "ml-6 text-xs text-muted-foreground", children: "Aucune action n'est reliée à ce déclencheur." }),
        f.error && /* @__PURE__ */ h.jsx("p", { className: "ml-6 text-xs text-destructive", children: f.error })
      ] }, `${f.t}-${m}`);
    }),
    /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", className: "self-start", onClick: p, children: [
      /* @__PURE__ */ h.jsx($w, {}),
      " Actualiser"
    ] })
  ] }) });
}
function cL({ value: e, onChange: t }) {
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
const Wx = [
  { value: "single", label: "Une seule exécution à la fois", help: "Un déclenchement qui arrive pendant une exécution est ignoré." },
  { value: "restart", label: "Relancer", help: "Un nouveau déclenchement interrompt l'exécution en cours et repart de zéro." },
  { value: "parallel", label: "En parallèle", help: "Les exécutions se chevauchent sans s'attendre." }
];
function uL({
  open: e,
  onClose: t,
  flow: r,
  info: i,
  onChange: s
}) {
  const { platform: a, options: l } = r, u = a === "automation", p = Wx.find((v) => v.value === (r.mode ?? "single")), f = (v) => s({ options: { ...l, ...v } }), m = i.device_classes[a], g = (v) => [{ value: "", label: "Aucune" }, ...v.map((b) => ({ value: b, label: b }))], y = a === "sensor" || a === "number";
  return /* @__PURE__ */ h.jsxs(
    bl,
    {
      side: !0,
      open: e,
      onOpenChange: (v) => !v && t(),
      title: u ? "Réglages de l'automatisation" : "Réglages de l'entité",
      description: `${fm(a).label} · enregistrez pour appliquer.`,
      children: [
        /* @__PURE__ */ h.jsx(Ut, { label: "Nom", children: /* @__PURE__ */ h.jsx(Lt, { value: r.name, onChange: (v) => s({ name: v.target.value }) }) }),
        u && /* @__PURE__ */ h.jsx(Ut, { label: "Si elle se déclenche pendant qu'elle s'exécute", help: p.help, children: /* @__PURE__ */ h.jsx(Vr, { value: p.value, onChange: (v) => s({ mode: v }), options: Wx }) }),
        !u && /* @__PURE__ */ h.jsx(Ut, { label: "Icône", help: "Nom Material Design, ex. mdi:flash", children: /* @__PURE__ */ h.jsx(Lt, { value: l.icon ?? "", placeholder: "mdi:…", onChange: (v) => f({ icon: v.target.value }) }) }),
        !u && /* @__PURE__ */ h.jsx(Ut, { label: "Appareil", help: "Affiche l'entité, et ses sous-entités, sur la page de cet appareil dans Home Assistant.", children: /* @__PURE__ */ h.jsx(cL, { value: l.device_id, onChange: (v) => f({ device_id: v || null }) }) }),
        m && /* @__PURE__ */ h.jsx(Ut, { label: "Classe d'appareil", children: /* @__PURE__ */ h.jsx(Vr, { value: l.device_class ?? "", onChange: (v) => f({ device_class: v || null }), options: g(m) }) }),
        y && /* @__PURE__ */ h.jsx(Ut, { label: "Unité", children: /* @__PURE__ */ h.jsx(yC, { value: l.unit_of_measurement, onChange: (v) => f({ unit_of_measurement: v }) }) }),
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
          sC,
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
const dL = { hanode: O$, comment: sL }, lu = (e, t = {}) => e === "comment" ? { type: "comment", width: t.width ?? Ux.width, height: t.height ?? Ux.height } : { type: "hanode" }, fL = { removable: Z$ }, Qc = (e) => e.nodes.map((t) => ({
  id: t.id,
  ...lu(t.type, t.config),
  position: t.position,
  data: { type: t.type, config: t.config }
})), Yx = (e, t) => ({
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
}), rg = (e) => JSON.stringify([e.name, e.options, e.graph, e.mode ?? null]);
function pL(e) {
  const t = new Set(Object.values(e ?? {}).map((r) => r.unit));
  return t.size === 1 ? [...t][0] ?? void 0 : void 0;
}
function MC(e) {
  return e.type === "sub_entity" ? { ...e, config: { ...e.config, uid: ut() } } : e.type === "subflow" && e.config.graph ? { ...e, config: { ...e.config, graph: { ...e.config.graph, nodes: e.config.graph.nodes.map(MC) } } } : e;
}
function hL(e, t) {
  if (!e || !t) return e;
  const r = (i) => Object.fromEntries(Object.entries(i ?? {}).filter(([s]) => s.startsWith(t)).map(([s, a]) => [s.slice(t.length), a]));
  return { ...e, outputs: r(e.outputs), errors: r(e.errors), runtime_errors: r(e.runtime_errors ?? {}), result: null };
}
let Vp = null;
function mL(e, t, r, i) {
  var a, l;
  const s = t.find((u) => u.id === r);
  return ((l = (a = e[(s == null ? void 0 : s.data.type) ?? ""]) == null ? void 0 : a.outputs.find((u) => u.id === i)) == null ? void 0 : l.type) ?? "any";
}
function gL(e) {
  var lr, Ai;
  const { info: t, flow: r, dirty: i, saving: s, onChange: a, onSave: l, narrow: u } = e, p = w.useMemo(() => Object.fromEntries(t.catalog.nodes.map((oe) => [oe.type, oe])), [t]), [f, m] = w.useState([]), g = f.length > 0, y = w.useMemo(
    () => t.catalog.nodes.filter(
      (oe) => (!oe.platforms || oe.platforms.includes(r.platform)) && // Dans un sous-bloc : que des valeurs, avec entrées et sorties ; à la racine, pas de prises.
      (g ? oe.type !== "output" && ![...oe.inputs, ...oe.outputs].some((he) => he.kind === "exec") : oe.type !== "sub_input" && oe.type !== "sub_output")
    ),
    [t, r.platform, g]
  ), [v, b, _] = ZI(Qc(r.graph)), [k, C, N] = JI(r.graph.edges), { screenToFlowPosition: E, getInternalNode: M, fitView: D } = Ao(), P = w.useRef(null), [z, $] = w.useState(!1), [F, J] = w.useState(!1), [Y, te] = w.useState(!1), W = r.platform === "automation", [R, V] = w.useState(null), [H, U] = w.useState(null), [T, L] = w.useState(null), O = w.useMemo(() => Yx(v, k), [v, k]), I = w.useMemo(() => hC(pC(r.graph, f, O)), [r.graph, f, O]), A = JSON.stringify(I), ne = w.useRef(I);
  ne.current = I;
  const q = w.useRef(f);
  q.current = f, w.useEffect(() => {
    A !== JSON.stringify(r.graph) && a({ ...r, graph: I });
  }, [A]);
  const X = (oe, he) => {
    const xe = Gc(oe, he) ?? { nodes: [], edges: [] };
    m(he), b(Qc(xe)), C(xe.edges), setTimeout(() => D({ maxZoom: 1, padding: 0.2 }), 50);
  }, Q = w.useCallback((oe) => X(ne.current, [...q.current, oe]), []), ae = f.map((oe, he) => {
    var xe, be;
    return ((be = (xe = Gc(I, f.slice(0, he))) == null ? void 0 : xe.nodes.find((Ie) => Ie.id === oe)) == null ? void 0 : be.config.name) || "Sous-bloc";
  }), K = w.useRef(r);
  K.current = { ...r, graph: I };
  const ie = w.useCallback(async () => {
    const { id: oe, platform: he, options: xe, graph: be } = K.current;
    try {
      U(await Cn({ type: "hanode/preview", flow: { id: oe ?? null, platform: he, options: xe, graph: be } })), L(null);
    } catch (Ie) {
      U(null), L(Qn(Ie));
    }
  }, []), Z = JSON.stringify([gC(I), r.options, e.sharedVersion]);
  w.useEffect(() => {
    const oe = setTimeout(ie, 200);
    return () => clearTimeout(oe);
  }, [Z]), w.useEffect(() => {
    const oe = setInterval(() => document.visibilityState === "visible" && ie(), 2e3);
    return () => clearInterval(oe);
  }, []);
  const ue = W$(() => K.current, Z, e.sharedVersion), le = ue.frame, fe = f.map((oe) => `${oe}/`).join(""), ce = w.useMemo(
    () => hL(ue.active ? le && { ...le, action_error: null } : H, fe),
    [ue.active, le, H, fe]
  ), ye = v.find((oe) => oe.selected && oe.data.type !== "output"), Re = (lr = p[(ye == null ? void 0 : ye.data.type) ?? ""]) == null ? void 0 : lr.outputs.find((oe) => oe.kind === "value"), Ae = ye && Re ? {
    label: `${p[ye.data.type].label} (${Re.label.toLowerCase()})`,
    key: `${fe}${ye.id}.${Re.id}`,
    // Seule la lecture d'une entité a une unité connue.
    unit: ye.data.type === "entity" ? ((Ai = le == null ? void 0 : le.states[ye.data.config.entity_id]) == null ? void 0 : Ai.unit) ?? void 0 : void 0,
    pick: (oe) => {
      var he;
      return (he = oe.outputs[fe + ye.id]) == null ? void 0 : he[Re.id];
    }
  } : {
    label: "Résultat",
    key: "result",
    // À défaut d'unité réglée, celle commune à toutes les entrées.
    unit: r.options.unit_of_measurement || pL(le == null ? void 0 : le.states),
    pick: (oe) => {
      var he;
      return (he = oe.result) == null ? void 0 : he.value;
    }
  }, Je = w.useRef({ past: [], future: [], current: A }), [, Qe] = w.useState(0);
  w.useEffect(() => {
    const oe = setTimeout(() => {
      const he = Je.current;
      he.current !== A && (he.past = [...he.past.slice(-99), he.current], he.future = [], he.current = A, Qe((xe) => xe + 1));
    }, 350);
    return () => clearTimeout(oe);
  }, [A]);
  const ot = w.useCallback((oe) => {
    const he = Je.current, be = (oe === "undo" ? he.past : he.future).pop();
    if (be === void 0) return;
    (oe === "undo" ? he.future : he.past).push(he.current), he.current = be;
    const Ie = JSON.parse(be);
    let Fe = q.current;
    for (; Fe.length && !Gc(Ie, Fe); ) Fe = Fe.slice(0, -1);
    const lt = Gc(Ie, Fe);
    m(Fe), b(Qc(lt)), C(lt.edges), Qe((Xe) => Xe + 1);
  }, []), tt = () => {
    const oe = P.current.getBoundingClientRect();
    return E({ x: oe.x + oe.width / 2, y: oe.y + oe.height / 2 });
  }, mt = (oe, he, xe, be) => {
    var gt, Ft, Gt, en;
    const Ie = p[oe];
    if (oe === "output" && v.some((Me) => Me.data.type === "output")) return;
    oe === "sub_entity" && (be = { ...be, uid: ut() }), oe === "subflow" && !(be != null && be.graph) && (be = {
      ...be,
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
      data: { type: oe, config: { ..._C(Ie), ...be } },
      selected: !0
    };
    if (b((Me) => [...Me.map((Te) => ({ ...Te, selected: !1 })), Xe]), !xe) return;
    const Tt = v.find((Me) => Me.id === xe.node), Ct = xe.handle === "exec" || ((Ft = (gt = p[(Tt == null ? void 0 : Tt.data.type) ?? ""]) == null ? void 0 : gt.outputs.find((Me) => Me.id === xe.handle)) == null ? void 0 : Ft.kind) === "exec", Yt = xe.side === "source" ? ((Gt = Ie.inputs.find((Me) => Me.kind === "exec" === Ct)) == null ? void 0 : Gt.id) ?? (!Ct && Ie.variadic ? "in0" : void 0) : (en = Ie.outputs.find((Me) => Me.kind === "exec" === Ct)) == null ? void 0 : en.id;
    Yt && on(
      xe.side === "source" ? { source: xe.node, sourceHandle: xe.handle, target: Xe.id, targetHandle: Yt } : { source: Xe.id, sourceHandle: Yt, target: xe.node, targetHandle: xe.handle },
      Ct
    );
  }, gn = (oe, he) => {
    var xe, be, Ie;
    return ((Ie = (be = p[((xe = v.find((Fe) => Fe.id === oe)) == null ? void 0 : xe.data.type) ?? ""]) == null ? void 0 : be.outputs.find((Fe) => Fe.id === he)) == null ? void 0 : Ie.kind) === "exec";
  }, on = (oe, he = gn(oe.source, oe.sourceHandle)) => C(
    (xe) => G2(
      { ...oe, id: ut() },
      // Une entrée de valeur n'accepte qu'un lien : le nouveau remplace l'ancien.
      he ? xe : xe.filter((be) => !(be.target === oe.target && be.targetHandle === oe.targetHandle))
    )
  ), Wt = (oe) => {
    var Ct, Yt;
    const { source: he, target: xe, sourceHandle: be, targetHandle: Ie } = oe;
    if (!he || !xe || !be || !Ie || he === xe) return !1;
    const Fe = p[((Ct = v.find((gt) => gt.id === xe)) == null ? void 0 : Ct.data.type) ?? ""], lt = ((Yt = Fe == null ? void 0 : Fe.inputs.find((gt) => gt.id === Ie)) == null ? void 0 : Yt.kind) === "exec";
    if (!!gn(he, be) !== lt) return !1;
    const Xe = [xe], Tt = /* @__PURE__ */ new Set();
    for (; Xe.length; ) {
      const gt = Xe.pop();
      if (gt === he) return !1;
      Tt.has(gt) || (Tt.add(gt), k.filter((Ft) => Ft.source === gt).forEach((Ft) => Xe.push(Ft.target)));
    }
    return !0;
  }, bt = w.useRef(null), Zt = (oe, he) => {
    bt.current && (bt.current.done = !0), C((xe) => xe.filter((be) => be.id !== oe.id)), on(he);
  }, sn = (oe, he) => {
    bt.current && !bt.current.done && C((xe) => xe.filter((be) => be.id !== he.id)), bt.current = null;
  }, Jr = (oe, he) => {
    if (bt.current || he.isValid || he.toNode || !he.fromNode || !he.fromHandle) return;
    const xe = "changedTouches" in oe ? oe.changedTouches[0] : oe;
    V({
      position: E({ x: xe.clientX, y: xe.clientY }),
      from: { node: he.fromNode.id, handle: he.fromHandle.id, side: he.fromHandle.type }
    });
  }, yn = (oe) => {
    const he = O.nodes.filter((be) => oe.includes(be.id) && be.type !== "output"), xe = new Set(he.map((be) => be.id));
    return structuredClone({ nodes: he, edges: O.edges.filter((be) => xe.has(be.source) && xe.has(be.target)) });
  }, Hn = (oe) => {
    const he = oe.nodes.filter((Ie) => y.some((Fe) => Fe.type === Ie.type)), xe = new Map(he.map((Ie) => [Ie.id, ut()])), be = he.map((Ie) => ({
      ...MC(structuredClone(Ie)),
      id: xe.get(Ie.id),
      position: { x: Ie.position.x + 32, y: Ie.position.y + 32 }
    }));
    b((Ie) => [
      ...Ie.map((Fe) => ({ ...Fe, selected: !1 })),
      ...Qc({ nodes: be }).map((Fe) => ({ ...Fe, selected: !0 }))
    ]), C((Ie) => [
      ...Ie,
      ...oe.edges.filter((Fe) => xe.has(Fe.source) && xe.has(Fe.target)).map((Fe) => ({ ...Fe, id: ut(), source: xe.get(Fe.source), target: xe.get(Fe.target) }))
    ]);
  }, Gs = () => {
    const oe = v.filter((xe) => xe.data.type !== "comment").map((xe) => {
      const be = M(xe.id), Ie = be == null ? void 0 : be.internals.handleBounds, Fe = [...(Ie == null ? void 0 : Ie.source) ?? [], ...(Ie == null ? void 0 : Ie.target) ?? []];
      return {
        id: xe.id,
        ...xe.position,
        width: (be == null ? void 0 : be.measured.width) ?? 256,
        height: (be == null ? void 0 : be.measured.height) ?? 150,
        ports: Object.fromEntries(Fe.map((lt) => [lt.id, lt.y]))
      };
    }), he = oL(oe, O.edges);
    b((xe) => xe.map((be) => ({ ...be, position: he[be.id] ?? be.position }))), setTimeout(() => D({ maxZoom: 1, padding: 0.2, duration: 300 }), 50);
  }, Ho = () => v.filter((oe) => oe.selected).map((oe) => oe.id), Vo = w.useRef(() => {
  });
  Vo.current = (oe) => {
    const he = oe.ctrlKey || oe.metaKey, xe = oe.key.toLowerCase();
    if (he && xe === "s") {
      oe.preventDefault(), i && l();
      return;
    }
    const be = oe.target;
    if (!be.closest("input, textarea, select, [role=dialog], [role=menu], [role=listbox]")) {
      if (he && xe === "z") ot(oe.shiftKey ? "redo" : "undo");
      else if (he && xe === "y") ot("redo");
      else if (he && xe === "c") Vp = yn(Ho());
      else if (he && xe === "v" && Vp) Hn(Vp);
      else if (he && xe === "d") Hn(yn(Ho()));
      else if (oe.key === "Tab" && be === document.body) V({});
      else return;
      oe.preventDefault();
    }
  }, w.useEffect(() => {
    const oe = (he) => Vo.current(he);
    return window.addEventListener("keydown", oe), () => window.removeEventListener("keydown", oe);
  }, []);
  const Xs = (oe, he, xe) => {
    var Ie;
    if (!((Ie = P.current) != null && Ie.contains(document.elementFromPoint(he, xe)))) return;
    const be = E({ x: he, y: xe });
    mt(oe, { x: be.x - 128, y: be.y - 20 });
  };
  w.useEffect(() => {
    const oe = (he) => {
      var lt;
      const { entityId: xe, x: be, y: Ie } = he.detail;
      if (xe === r.entity_id || !((lt = P.current) != null && lt.contains(document.elementFromPoint(be, Ie)))) return;
      const Fe = E({ x: be, y: Ie });
      mt("entity", { x: Fe.x - 128, y: Fe.y - 20 }, void 0, { entity_id: xe });
    };
    return window.addEventListener(Rh, oe), () => window.removeEventListener(Rh, oe);
  });
  const Jt = v.filter((oe) => oe.selected), Bo = Jt.length > 0 && Jt.every(
    (oe) => {
      var he, xe;
      return oe.data.type !== "output" && oe.data.type !== "sub_input" && oe.data.type !== "sub_output" && !(((he = p[oe.data.type]) == null ? void 0 : he.inputs) ?? []).concat(((xe = p[oe.data.type]) == null ? void 0 : xe.outputs) ?? []).some((be) => be.kind === "exec");
    }
  ), Uo = () => {
    var Me;
    const oe = new Set(Jt.map((Te) => Te.id)), he = Yx(Jt, []), xe = Math.min(...Jt.map((Te) => Te.position.x)), be = Math.max(...Jt.map((Te) => Te.position.x + (Te.width ?? 256))), Ie = Math.min(...Jt.map((Te) => Te.position.y)), Fe = (Te) => {
      var Ne;
      return ((Ne = v.find((tn) => tn.id === Te)) == null ? void 0 : Ne.data.type) ?? "";
    }, lt = (Te, Ne) => {
      var an, yt, Er;
      const tn = (an = /^in(\d+)$/.exec(Ne)) == null ? void 0 : an[1];
      return ((Er = (yt = p[Fe(Te)]) == null ? void 0 : yt.inputs.find((qs) => qs.id === Ne)) == null ? void 0 : Er.label) || (tn ? String.fromCharCode(65 + Number(tn)) : Ne);
    }, Xe = [], Tt = k.filter((Te) => oe.has(Te.source) && oe.has(Te.target)), Ct = /* @__PURE__ */ new Map(), Yt = /* @__PURE__ */ new Map(), gt = [], Ft = [];
    for (const Te of k) {
      const Ne = oe.has(Te.source), tn = oe.has(Te.target);
      if (!Ne && tn) {
        const an = `${Te.source}|${Te.sourceHandle}`;
        let yt = Ct.get(an);
        yt || (yt = ut(), Ct.set(an, yt), Xe.push({ id: yt, type: "sub_input", position: { x: xe - 320, y: Ie + (Ct.size - 1) * 100 }, config: { name: lt(Te.target, Te.targetHandle) } }), gt.push({ id: yt, source: Te.source, sourceHandle: Te.sourceHandle })), Tt.push({ id: ut(), source: yt, sourceHandle: "value", target: Te.target, targetHandle: Te.targetHandle });
      } else if (Ne && !tn) {
        const an = `${Te.source}|${Te.sourceHandle}`;
        let yt = Yt.get(an);
        yt || (yt = ut(), Yt.set(an, yt), Xe.push({ id: yt, type: "sub_output", position: { x: be + 120, y: Ie + (Yt.size - 1) * 100 }, config: { name: ((Me = p[Fe(Te.source)]) == null ? void 0 : Me.label) ?? "Sortie" } }), Tt.push({ id: ut(), source: Te.source, sourceHandle: Te.sourceHandle, target: yt, targetHandle: "value" })), Ft.push({ id: yt, target: Te.target, targetHandle: Te.targetHandle });
      }
    }
    const Gt = ut(), en = {
      id: Gt,
      ...lu("subflow"),
      position: { x: Math.round(xe), y: Math.round(Ie) },
      data: { type: "subflow", config: { name: "Sous-bloc", graph: { nodes: [...he.nodes, ...Xe], edges: Tt } } },
      selected: !0
    };
    b((Te) => [...Te.filter((Ne) => !oe.has(Ne.id)).map((Ne) => ({ ...Ne, selected: !1 })), en]), C((Te) => [
      ...Te.filter((Ne) => !oe.has(Ne.source) && !oe.has(Ne.target)),
      ...gt.map((Ne) => ({ id: ut(), source: Ne.source, sourceHandle: Ne.sourceHandle, target: Gt, targetHandle: Ne.id })),
      ...Ft.map((Ne) => ({ id: ut(), source: Gt, sourceHandle: Ne.id, target: Ne.target, targetHandle: Ne.targetHandle }))
    ]);
  }, Wo = () => {
    const oe = Jt.filter((be) => be.data.type === "subflow");
    let he = v.filter((be) => !oe.some((Ie) => Ie.id === be.id)).map((be) => ({ ...be, selected: !1 })), xe = [...k];
    for (const be of oe) {
      const Ie = be.data.config.graph ?? { nodes: [], edges: [] }, Fe = (Me) => {
        var Te;
        return (Te = Ie.nodes.find((Ne) => Ne.id === Me)) == null ? void 0 : Te.type;
      }, lt = Ie.nodes.filter((Me) => Me.type !== "sub_input" && Me.type !== "sub_output"), Xe = new Map(lt.map((Me) => [Me.id, ut()])), Tt = Math.min(...lt.map((Me) => Me.position.x)), Ct = Math.min(...lt.map((Me) => Me.position.y)), Yt = lt.map((Me) => ({
        id: Xe.get(Me.id),
        ...lu(Me.type, Me.config),
        position: { x: Math.round(be.position.x + Me.position.x - Tt), y: Math.round(be.position.y + Me.position.y - Ct) },
        data: { type: Me.type, config: structuredClone(Me.config) },
        selected: !0
      })), gt = xe.filter((Me) => Me.target === be.id), Ft = xe.filter((Me) => Me.source === be.id);
      xe = xe.filter((Me) => Me.target !== be.id && Me.source !== be.id);
      const Gt = (Me, Te, Ne, tn) => ({ id: ut(), source: Me, sourceHandle: Te, target: Ne, targetHandle: tn }), en = [];
      for (const Me of Ie.edges)
        Xe.has(Me.source) && Xe.has(Me.target) && en.push(Gt(Xe.get(Me.source), Me.sourceHandle, Xe.get(Me.target), Me.targetHandle));
      for (const Me of gt)
        for (const Te of Ie.edges.filter((Ne) => Ne.source === Me.targetHandle && Fe(Ne.source) === "sub_input"))
          if (Xe.has(Te.target)) en.push(Gt(Me.source, Me.sourceHandle, Xe.get(Te.target), Te.targetHandle));
          else if (Fe(Te.target) === "sub_output")
            for (const Ne of Ft.filter((tn) => tn.sourceHandle === Te.target)) en.push(Gt(Me.source, Me.sourceHandle, Ne.target, Ne.targetHandle));
      for (const Me of Ft)
        for (const Te of Ie.edges.filter((Ne) => Ne.target === Me.sourceHandle && Fe(Ne.target) === "sub_output" && Xe.has(Ne.source)))
          en.push(Gt(Xe.get(Te.source), Te.sourceHandle, Me.target, Me.targetHandle));
      he = [...he, ...Yt], xe = [...xe, ...en];
    }
    b(he), C(xe);
  }, eo = w.useCallback((oe) => Hn(yn([oe])), [A]), Vn = r.platform === "sensor" || r.platform === "number" ? r.options.unit_of_measurement : null, Bn = W && !!r.id && !i, Ii = w.useMemo(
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
    () => k.map((oe) => {
      const he = mL(p, v, oe.source, oe.sourceHandle);
      return { ...oe, type: "removable", animated: he === "exec", style: { stroke: Bk[he] } };
    }),
    [k, p, v.map((oe) => oe.id).join()]
  ), Di = $n((oe) => {
    var he;
    return !!((he = oe.themes) != null && he.darkMode);
  }), to = $n((oe) => r.entity_id ? oe.states[r.entity_id] : void 0), zi = fm(r.platform).icon, no = w.useRef(null), [ar, vn] = w.useState(null), ro = T ?? (H == null ? void 0 : H.action_error);
  return /* @__PURE__ */ h.jsx(ng.Provider, { value: Ii, children: /* @__PURE__ */ h.jsxs(xC.Provider, { value: ue.active ? (le == null ? void 0 : le.states) ?? {} : null, children: [
    /* @__PURE__ */ h.jsxs("div", { className: "flex h-full min-w-0 flex-1 flex-col", children: [
      /* @__PURE__ */ h.jsxs("header", { className: "flex h-14 shrink-0 items-center gap-2 border-b px-2 sm:px-3", children: [
        u && /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", onClick: e.onMenu, title: "Menu Home Assistant", children: /* @__PURE__ */ h.jsx(xw, {}) }),
        /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", onClick: e.onToggleList, title: W ? "Liste des automatisations" : "Liste des entités", children: /* @__PURE__ */ h.jsx(PN, {}) }),
        /* @__PURE__ */ h.jsx(zi, { className: "hidden size-4 shrink-0 text-muted-foreground sm:block" }),
        /* @__PURE__ */ h.jsx(
          Lt,
          {
            className: "h-8 w-32 min-w-0 shrink border-transparent px-2 text-base font-semibold shadow-none hover:border-input sm:w-64",
            value: r.name,
            onChange: (oe) => a({ ...r, name: oe.target.value })
          }
        ),
        /* @__PURE__ */ h.jsx("div", { className: "hidden min-w-0 items-center gap-2 lg:flex", children: W ? r.id ? /* @__PURE__ */ h.jsx("span", { className: "truncate text-sm text-muted-foreground", children: r.enabled === !1 ? "Désactivée" : r.last_triggered ? `Dernière exécution ${mm(r.last_triggered)}` : "Aucune exécution" }) : /* @__PURE__ */ h.jsx(Fa, { children: "brouillon" }) : r.entity_id ? /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
          /* @__PURE__ */ h.jsx(Fa, { className: "truncate font-mono", children: r.entity_id }),
          /* @__PURE__ */ h.jsx("span", { className: "truncate text-sm text-muted-foreground", children: to ? As(to.state, to.attributes.unit_of_measurement) : "désactivée" })
        ] }) : /* @__PURE__ */ h.jsx(Fa, { children: "brouillon" }) }),
        /* @__PURE__ */ h.jsxs("div", { className: "ml-auto flex items-center gap-1", children: [
          /* @__PURE__ */ h.jsx(hi, { label: "Annuler (Ctrl+Z)", children: /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !Je.current.past.length, onClick: () => ot("undo"), children: /* @__PURE__ */ h.jsx(s4, {}) }) }),
          /* @__PURE__ */ h.jsx(hi, { label: "Rétablir (Ctrl+Y)", children: /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", className: "hidden sm:inline-flex", disabled: !Je.current.future.length, onClick: () => ot("redo"), children: /* @__PURE__ */ h.jsx(AN, {}) }) }),
          W && r.id && /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsx(hi, { label: r.enabled === !1 ? "Activer l'automatisation" : "Désactiver l'automatisation", children: /* @__PURE__ */ h.jsx("span", { className: "mr-1 flex items-center", children: /* @__PURE__ */ h.jsx(aC, { "aria-label": "Activée", checked: r.enabled !== !1, onCheckedChange: e.onEnable }) }) }),
            /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", onClick: () => J(!0), children: [
              /* @__PURE__ */ h.jsx(FN, {}),
              /* @__PURE__ */ h.jsx("span", { className: "hidden md:inline", children: "Journal" })
            ] })
          ] }),
          /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", onClick: () => $(!0), children: [
            /* @__PURE__ */ h.jsx(HN, {}),
            /* @__PURE__ */ h.jsx("span", { className: "hidden md:inline", children: "Réglages" })
          ] }),
          /* @__PURE__ */ h.jsxs(h$, { children: [
            /* @__PURE__ */ h.jsx(m$, { asChild: !0, children: /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", children: /* @__PURE__ */ h.jsx(uN, {}) }) }),
            /* @__PURE__ */ h.jsxs(g$, { children: [
              /* @__PURE__ */ h.jsxs(Ia, { onSelect: e.onDuplicate, children: [
                /* @__PURE__ */ h.jsx(Ah, {}),
                " ",
                W ? "Dupliquer l'automatisation" : "Dupliquer l'entité"
              ] }),
              /* @__PURE__ */ h.jsxs(Ia, { onSelect: () => ND(r.name, { name: r.name, platform: r.platform, options: r.options, mode: r.mode, graph: I }), children: [
                /* @__PURE__ */ h.jsx(cN, {}),
                " Exporter en JSON"
              ] }),
              /* @__PURE__ */ h.jsxs(Ia, { onSelect: () => {
                var oe;
                return (oe = no.current) == null ? void 0 : oe.click();
              }, children: [
                /* @__PURE__ */ h.jsx(l4, {}),
                " Importer un JSON"
              ] }),
              !W && /* @__PURE__ */ h.jsxs(Ia, { disabled: !r.id, onSelect: () => vn("reset"), children: [
                /* @__PURE__ */ h.jsx($w, {}),
                " Vider la mémoire"
              ] }),
              /* @__PURE__ */ h.jsxs(Ia, { className: "text-destructive", onSelect: () => vn("delete"), children: [
                /* @__PURE__ */ h.jsx(r4, {}),
                " Supprimer"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ h.jsxs(He, { size: "sm", disabled: !i || s, onClick: l, title: "Ctrl+S", children: [
            /* @__PURE__ */ h.jsx($N, {}),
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
              var xe;
              const he = (xe = oe.target.files) == null ? void 0 : xe[0];
              oe.target.value = "", he && e.onImport(await he.text());
            }
          }
        )
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "flex min-h-0 flex-1", children: [
        /* @__PURE__ */ h.jsx(K$, { info: t, nodes: y, onAdd: (oe) => mt(oe), onDrop: Xs, className: Ve("hidden md:flex", Y && "flex") }),
        /* @__PURE__ */ h.jsxs("div", { ref: P, className: "relative min-w-0 flex-1", children: [
          /* @__PURE__ */ h.jsxs(
            XI,
            {
              nodes: v,
              edges: Ti,
              nodeTypes: dL,
              onNodesChange: _,
              onEdgesChange: N,
              onConnect: (oe) => on(oe),
              onConnectEnd: Jr,
              edgeTypes: fL,
              onReconnect: Zt,
              reconnectRadius: 22,
              onReconnectStart: () => bt.current = { done: !1 },
              onReconnectEnd: sn,
              isValidConnection: Wt,
              fitView: !0,
              fitViewOptions: { maxZoom: 1, padding: 0.2 },
              deleteKeyCode: ["Backspace", "Delete"],
              colorMode: Di ? "dark" : "light",
              minZoom: 0.2,
              maxZoom: 1.75,
              children: [
                /* @__PURE__ */ h.jsx(oT, { variant: Br.Dots, gap: 20, size: 1.5, color: "hsl(var(--dot))" }),
                /* @__PURE__ */ h.jsx(dT, { showInteractive: !1 }),
                !u && !ue.active && /* @__PURE__ */ h.jsx(CT, { pannable: !0, zoomable: !0, nodeColor: (oe) => {
                  var he;
                  return pm[(he = p[oe.data.type]) == null ? void 0 : he.category] ?? "#888";
                } })
              ]
            }
          ),
          /* @__PURE__ */ h.jsxs("div", { className: "absolute left-3 top-3 flex flex-wrap gap-2", children: [
            g && /* @__PURE__ */ h.jsxs("div", { className: "flex items-center gap-1 rounded-md border bg-card px-1 text-sm shadow-sm", children: [
              /* @__PURE__ */ h.jsxs(He, { variant: "ghost", size: "sm", title: "Remonter d'un niveau", onClick: () => X(I, f.slice(0, -1)), children: [
                /* @__PURE__ */ h.jsx(TM, {}),
                " Retour"
              ] }),
              /* @__PURE__ */ h.jsx("button", { type: "button", className: "rounded px-1 text-muted-foreground hover:text-foreground", onClick: () => X(I, []), children: W ? "Automatisation" : "Entité" }),
              ae.map((oe, he) => /* @__PURE__ */ h.jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ h.jsx(D1, { className: "size-3.5 text-muted-foreground" }),
                /* @__PURE__ */ h.jsx(
                  "button",
                  {
                    type: "button",
                    className: Ve("max-w-40 truncate rounded px-1", he === ae.length - 1 ? "font-medium" : "text-muted-foreground hover:text-foreground"),
                    onClick: () => X(I, f.slice(0, he + 1)),
                    children: oe
                  }
                )
              ] }, he))
            ] }),
            /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", onClick: () => V({}), children: [
              /* @__PURE__ */ h.jsx(Ni, {}),
              " Nœud"
            ] }),
            /* @__PURE__ */ h.jsx(He, { variant: "outline", size: "sm", className: "md:hidden", onClick: () => te((oe) => !oe), children: "Palette" }),
            /* @__PURE__ */ h.jsxs(
              He,
              {
                variant: ue.active ? "default" : "outline",
                size: "sm",
                "aria-pressed": ue.active,
                onClick: ue.active ? ue.close : ue.open,
                children: [
                  /* @__PURE__ */ h.jsx(Aw, {}),
                  " ",
                  /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: "Historique" })
                ]
              }
            ),
            /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", title: "Ranger les nœuds automatiquement", onClick: Gs, children: [
              /* @__PURE__ */ h.jsx(wN, {}),
              " ",
              /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: "Ranger" })
            ] }),
            /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", disabled: !Bo, title: "Regrouper les nœuds sélectionnés en un sous-bloc", onClick: Uo, children: [
              /* @__PURE__ */ h.jsx(h1, {}),
              " ",
              /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: "Regrouper" })
            ] }),
            Jt.some((oe) => oe.data.type === "subflow") && /* @__PURE__ */ h.jsxs(He, { variant: "outline", size: "sm", title: "Sortir les nœuds du sous-bloc sélectionné", onClick: Wo, children: [
              /* @__PURE__ */ h.jsx(a4, {}),
              " ",
              /* @__PURE__ */ h.jsx("span", { className: "hidden sm:inline", children: "Dégrouper" })
            ] })
          ] }),
          ue.active && /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ h.jsx("div", { className: "pointer-events-none absolute inset-0 border-2 border-amber-500" }),
            /* @__PURE__ */ h.jsxs("div", { className: "pointer-events-none absolute right-3 top-14 rounded-md sm:top-3 bg-amber-500 px-2 py-1 text-xs font-medium text-black", children: [
              "Passé · ",
              EC((le == null ? void 0 : le.t) ?? ue.cursor)
            ] })
          ] }),
          ro && /* @__PURE__ */ h.jsx("div", { className: "absolute bottom-3 left-1/2 max-w-[80%] -translate-x-1/2 rounded-md border border-destructive bg-card px-3 py-2 text-xs text-destructive shadow-md", children: ro })
        ] })
      ] }),
      ue.active && /* @__PURE__ */ h.jsx(Y$, { timeline: ue, series: Ae })
    ] }),
    /* @__PURE__ */ h.jsx(
      Q$,
      {
        open: R !== null,
        onClose: () => V(null),
        info: t,
        nodes: y,
        onAdd: (oe) => {
          mt(oe, R == null ? void 0 : R.position, R == null ? void 0 : R.from), V(null);
        }
      }
    ),
    /* @__PURE__ */ h.jsx(lL, { open: F, onClose: () => J(!1), automationId: r.id, name: r.name }),
    /* @__PURE__ */ h.jsx(uL, { open: z, onClose: () => $(!1), flow: r, info: t, onChange: (oe) => a({ ...r, graph: I, ...oe }) }),
    /* @__PURE__ */ h.jsx(
      bl,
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
function yL(e) {
  return /* @__PURE__ */ h.jsx(wk, { children: /* @__PURE__ */ h.jsx(gL, { ...e }) });
}
const ws = (e, t, r, i) => ({ id: e, type: t, position: { x: r, y: i }, config: {} }), Ih = (e, t, r, i) => ({
  id: ut(),
  source: e,
  sourceHandle: t,
  target: r,
  targetHandle: i
});
function vL(e) {
  const t = ws("output", "output", 420, 80), r = (a, l) => {
    const u = ws(ut(), a, 40, l), p = ws(ut(), "call_service", 420, l);
    return { nodes: [u, p], edges: [Ih(u.id, "exec", p.id, "exec")] };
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
      return { nodes: [a, t], edges: [Ih(a.id, "value", "output", "value")] };
    }
  }
}
function xL() {
  const e = ws(ut(), "when_state", 40, 80), t = ws(ut(), "call_service", 460, 80);
  return { nodes: [e, t], edges: [Ih(e.id, "exec", t.id, "exec")] };
}
const wL = [
  { id: "entities", label: "Entités" },
  { id: "automations", label: "Automatisations" }
], NC = (e) => e.platform === "automation", bs = (e) => NC(e) ? "automations" : "entities", bL = (e) => ({ key: e.id, flow: e, saved: rg(e) }), Th = (e) => e.saved !== rg(e.flow);
function kL({
  tab: e,
  open: t,
  onClose: r,
  onCreate: i
}) {
  return /* @__PURE__ */ h.jsx(
    bl,
    {
      open: t,
      onOpenChange: (s) => !s && r(),
      title: e === "automations" ? "Nouvelle automatisation" : "Nouvelle entité",
      description: e === "automations" ? "Des déclencheurs, des conditions et des actions, dans un graphe." : "Chaque entité possède son propre graphe.",
      children: /* @__PURE__ */ h.jsx(_L, { automation: e === "automations", onCreate: i })
    }
  );
}
function _L({ automation: e, onCreate: t }) {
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
function SL({ tab: e, onTab: t, drafts: r }) {
  return /* @__PURE__ */ h.jsx("div", { role: "tablist", className: "grid grid-cols-2 gap-1 border-b p-2", children: wL.map(({ id: i, label: s }) => {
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
function CL({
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
  const [f, m] = w.useState(""), g = eL(), y = $n((_) => _.states), v = r.filter((_) => bs(_.flow) === e).filter((_) => `${_.flow.name} ${_.flow.entity_id ?? ""}`.toLowerCase().includes(f.toLowerCase())).sort((_, k) => _.flow.name.localeCompare(k.flow.name)), b = (_, k, C) => {
    const N = k;
    return /* @__PURE__ */ h.jsxs(
      "button",
      {
        type: "button",
        onPointerDown: (E) => _.flow.entity_id && g.start(_.flow.entity_id, _.flow.name, E),
        onClick: () => !g.wasDragged() && s(_.key),
        className: Ve(
          "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-accent",
          _.key === i && "bg-accent font-medium"
        ),
        children: [
          /* @__PURE__ */ h.jsx(N, { className: "size-4 shrink-0 text-muted-foreground" }),
          /* @__PURE__ */ h.jsx("span", { className: "min-w-0 flex-1 truncate", children: _.flow.name }),
          _.flow.id ? Th(_) ? /* @__PURE__ */ h.jsx("span", { className: "size-2 shrink-0 rounded-full bg-amber-500", title: "Modifications non enregistrées" }) : C : /* @__PURE__ */ h.jsx(Fa, { children: "brouillon" })
        ]
      },
      _.key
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
      u && /* @__PURE__ */ h.jsx(He, { variant: "ghost", size: "icon", onClick: p, title: "Menu Home Assistant", children: /* @__PURE__ */ h.jsx(xw, {}) }),
      /* @__PURE__ */ h.jsx(bb, { className: "size-5" }),
      /* @__PURE__ */ h.jsx("span", { className: "font-semibold", children: "HANode" }),
      /* @__PURE__ */ h.jsxs(He, { size: "sm", className: "ml-auto", onClick: a, children: [
        /* @__PURE__ */ h.jsx(Ni, {}),
        " ",
        e === "automations" ? "Automatisation" : "Entité"
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(SL, { tab: e, onTab: t, drafts: r }),
    /* @__PURE__ */ h.jsxs("div", { className: "relative p-2", children: [
      /* @__PURE__ */ h.jsx(Oh, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
      /* @__PURE__ */ h.jsx(Lt, { className: "h-8 pl-8 text-xs", placeholder: "Filtrer…", value: f, onChange: (_) => m(_.target.value) })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "flex-1 overflow-y-auto px-2 pb-2", children: [
      e === "automations" ? v.map(
        (_) => b(
          _,
          Vk.icon,
          _.flow.enabled === !1 ? /* @__PURE__ */ h.jsx(Fa, { children: "désactivée" }) : _.flow.last_triggered && /* @__PURE__ */ h.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: mm(_.flow.last_triggered) })
        )
      ) : Object.keys(zs).map((_) => {
        const k = v.filter((E) => E.flow.platform === _);
        if (!k.length) return null;
        const { label: C, icon: N } = zs[_];
        return /* @__PURE__ */ h.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ h.jsx("div", { className: "px-2 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground", children: C }),
          k.map((E) => {
            const M = E.flow.entity_id ? y[E.flow.entity_id] : void 0;
            return /* @__PURE__ */ h.jsxs("div", { children: [
              b(
                E,
                N,
                _ !== "button" && /* @__PURE__ */ h.jsx("span", { className: "max-w-28 truncate text-xs text-muted-foreground", children: M ? As(M.state, M.attributes.unit_of_measurement) : "" })
              ),
              (E.flow.sub_entities ?? []).filter((D) => D.entity_id).map((D) => {
                const P = y[D.entity_id];
                return /* @__PURE__ */ h.jsxs(
                  "button",
                  {
                    type: "button",
                    title: D.entity_id,
                    onPointerDown: (z) => g.start(D.entity_id, `${E.flow.name} › ${D.name}`, z),
                    onClick: () => !g.wasDragged() && s(E.key),
                    className: "ml-4 flex w-[calc(100%-1rem)] items-center gap-2 rounded-md border-l py-1 pl-3 pr-2 text-left text-[13px] text-muted-foreground hover:bg-accent hover:text-foreground",
                    children: [
                      /* @__PURE__ */ h.jsx(sN, { className: "size-3.5 shrink-0" }),
                      /* @__PURE__ */ h.jsx("span", { className: "min-w-0 flex-1 truncate", children: D.name }),
                      !D.expose && /* @__PURE__ */ h.jsx(fN, { className: "size-3 shrink-0", "aria-label": "Masquée dans Home Assistant" }),
                      /* @__PURE__ */ h.jsx("span", { className: "max-w-20 truncate text-xs", children: P ? As(P.state, P.attributes.unit_of_measurement) : "" })
                    ]
                  },
                  D.key
                );
              })
            ] }, E.key);
          })
        ] }, _);
      }),
      !v.length && /* @__PURE__ */ h.jsx("p", { className: "px-2 py-4 text-center text-xs text-muted-foreground", children: e === "automations" ? "Aucune automatisation pour l'instant." : "Aucune entité pour l'instant." })
    ] })
  ] });
}
function EL({ narrow: e, onMenu: t }) {
  const [r, i] = w.useState(null), [s, a] = w.useState({}), [l, u] = w.useState(0), p = w.useRef({}), [f, m] = w.useState([]), [g, y] = w.useState("entities"), [v, b] = w.useState({ entities: null, automations: null }), _ = v[g], [k, C] = w.useState(!1), [N, E] = w.useState(!1), [M, D] = w.useState(!0), [P, z] = w.useState(null), [$, F] = w.useState(null), [J, Y] = w.useState(0), te = w.useRef(), W = $n((Z) => {
    var ue;
    return !!((ue = Z.themes) != null && ue.darkMode);
  }), R = (Z, ue = !1) => {
    F({ text: Z, error: ue }), clearTimeout(te.current), te.current = setTimeout(() => F(null), ue ? 7e3 : 3e3);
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
        i(le), a(le.shared), m([...fe, ...ce].map(bL)), b({ entities: ((Z = fe[0]) == null ? void 0 : Z.id) ?? null, automations: ((ue = ce[0]) == null ? void 0 : ue.id) ?? null }), !fe.length && ce.length && y("automations");
      } catch (le) {
        z(Qn(le));
      }
    })();
  }, []);
  const V = f.some(Th);
  w.useEffect(() => {
    if (!V) return;
    const Z = (ue) => ue.preventDefault();
    return window.addEventListener("beforeunload", Z), () => window.removeEventListener("beforeunload", Z);
  }, [V]);
  const H = (Z, ue, le) => {
    var ce;
    a((ye) => ({ ...ye, [Z]: { ...ye[Z], [ue]: le } }));
    const fe = (ce = p.current)[Z] ?? (ce[Z] = { values: {} });
    fe.values[ue] = le, clearTimeout(fe.timer), fe.timer = setTimeout(async () => {
      const ye = fe.values;
      fe.values = {};
      try {
        await Cn({ type: "hanode/settings/save", group: Z, values: ye }), u((Re) => Re + 1);
      } catch (Re) {
        R(Qn(Re), !0);
      }
    }, 400);
  }, U = (Z, ue = g) => b((le) => ({ ...le, [ue]: Z })), T = f.find((Z) => Z.key === _ && bs(Z.flow) === g) ?? null, L = (Z) => {
    const ue = `draft-${ut()}`;
    m((le) => [...le, { key: ue, flow: Z, saved: null }]), y(bs(Z)), U(ue, bs(Z)), e && D(!1);
  }, O = (Z, ue) => {
    L(ue === "automation" ? { name: Z, platform: ue, options: {}, mode: "single", graph: xL() } : { name: Z, platform: ue, options: ue === "select" ? { options: ["Option 1", "Option 2"] } : {}, graph: vL(ue) }), C(!1);
  }, I = (Z, ue) => m((le) => le.map((fe) => fe.key === Z ? { ...fe, flow: ue } : fe)), A = async (Z) => {
    E(!0);
    const { id: ue, name: le, platform: fe, options: ce, graph: ye, mode: Re } = Z.flow, Ae = fe === "automation", Je = ce.options ? { ...ce, options: ce.options.map((Qe) => Qe.trim()).filter(Boolean) } : ce;
    try {
      const Qe = await Cn(
        Ae ? { type: "hanode/automations/save", automation: { id: ue ?? null, name: le, mode: Re, graph: ye } } : { type: "hanode/flows/save", flow: { id: ue ?? null, name: le, platform: fe, options: Je, graph: ye } }
      );
      m(
        (ot) => ot.map((tt) => {
          if (tt.key !== Z.key) return tt;
          const mt = { ...tt.flow, id: Qe.id, entity_id: Qe.entity_id, sub_entities: Qe.sub_entities, enabled: Qe.enabled, name: tt.flow.name.trim() };
          return { key: tt.key, flow: mt, saved: rg({ ...Z.flow, name: Z.flow.name.trim() }) };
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
    const ue = NC(Z.flow);
    try {
      Z.flow.id && await Cn(
        ue ? { type: "hanode/automations/delete", automation_id: Z.flow.id } : { type: "hanode/flows/delete", flow_id: Z.flow.id }
      );
      const fe = f.filter((ce) => ce.key !== Z.key);
      m(fe), U(((le = fe.find((ce) => bs(ce.flow) === g)) == null ? void 0 : le.key) ?? null), R(ue ? "Automatisation supprimée" : "Entité supprimée");
    } catch (fe) {
      R(Qn(fe), !0);
    }
  }, q = async (Z, ue) => {
    try {
      const le = await Cn({ type: "hanode/automations/enable", automation_id: Z.flow.id, enabled: ue });
      m((fe) => fe.map((ce) => ce.key === Z.key ? { ...ce, flow: { ...ce.flow, enabled: le.enabled } } : ce)), R(le.enabled ? "Automatisation activée" : "Automatisation désactivée");
    } catch (le) {
      R(Qn(le), !0);
    }
  }, X = async (Z, ue) => {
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
      ce.platform !== Z.flow.platform ? L({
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
  const ae = M || !T, K = g === "automations", ie = K ? fm("automation").icon : bb;
  return /* @__PURE__ */ h.jsxs(y$, { delayDuration: 400, children: [
    /* @__PURE__ */ h.jsxs("div", { className: "flex h-full", children: [
      ae && /* @__PURE__ */ h.jsx(
        CL,
        {
          className: Ve(e && "w-full"),
          tab: g,
          onTab: y,
          drafts: f,
          selected: _,
          narrow: e,
          onMenu: t,
          onSelect: (Z) => {
            U(Z), e && D(!1);
          },
          onCreate: () => C(!0)
        }
      ),
      e && ae ? null : T ? /* @__PURE__ */ h.jsx(
        yL,
        {
          info: r,
          shared: s,
          sharedVersion: l,
          onShared: H,
          flow: T.flow,
          dirty: Th(T),
          saving: N,
          narrow: e,
          onMenu: t,
          onToggleList: () => D((Z) => !Z),
          onChange: (Z) => I(T.key, Z),
          onSave: () => A(T),
          onDelete: () => ne(T),
          onEnable: (Z) => q(T, Z),
          onRun: (Z) => X(T, Z),
          onDuplicate: () => {
            const { name: Z, platform: ue, options: le, graph: fe, mode: ce } = T.flow;
            L(structuredClone({ name: `${Z} (copie)`, platform: ue, options: le, graph: fe, mode: ce }));
          },
          onImport: (Z) => Q(T, Z),
          onReset: async () => {
            try {
              await Cn({ type: "hanode/flows/reset", flow_id: T.flow.id }), R("Mémoire vidée");
            } catch (Z) {
              R(Qn(Z), !0);
            }
          }
        },
        `${T.key}-${J}`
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
    /* @__PURE__ */ h.jsx(kL, { tab: g, open: k, onClose: () => C(!1), onCreate: O }),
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
const ML = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji";font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}:root{--background: 0 0% 100%;--foreground: 240 10% 3.9%;--card: 0 0% 100%;--card-foreground: 240 10% 3.9%;--popover: 0 0% 100%;--popover-foreground: 240 10% 3.9%;--primary: 240 5.9% 10%;--primary-foreground: 0 0% 98%;--secondary: 240 4.8% 95.9%;--secondary-foreground: 240 5.9% 10%;--muted: 240 4.8% 95.9%;--muted-foreground: 240 3.8% 46.1%;--accent: 240 4.8% 95.9%;--accent-foreground: 240 5.9% 10%;--destructive: 0 72% 51%;--destructive-foreground: 0 0% 98%;--border: 240 5.9% 90%;--input: 240 5.9% 90%;--ring: 240 5% 64.9%;--canvas: 240 5% 97.5%;--dot: 240 5% 82%;color-scheme:light}.dark{--background: 240 10% 3.9%;--foreground: 0 0% 98%;--card: 240 8% 7.5%;--card-foreground: 0 0% 98%;--popover: 240 8% 7.5%;--popover-foreground: 0 0% 98%;--primary: 0 0% 98%;--primary-foreground: 240 5.9% 10%;--secondary: 240 3.7% 15.9%;--secondary-foreground: 0 0% 98%;--muted: 240 3.7% 15.9%;--muted-foreground: 240 5% 64.9%;--accent: 240 3.7% 15.9%;--accent-foreground: 0 0% 98%;--destructive: 0 70% 55%;--destructive-foreground: 0 0% 98%;--border: 240 3.7% 17%;--input: 240 3.7% 19%;--ring: 240 4.9% 50%;--canvas: 240 10% 3.9%;--dot: 240 4% 22%;color-scheme:dark}*{--tw-border-opacity: 1;border-color:hsl(var(--border) / var(--tw-border-opacity, 1))}html,body{margin:0;height:100%;overflow:hidden}body{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1));--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:14px}hanode-panel{display:block;height:100vh;height:100dvh}input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}::-webkit-scrollbar{width:10px;height:10px}::-webkit-scrollbar-thumb{background:hsl(var(--border));border-radius:8px;border:2px solid transparent;background-clip:content-box}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.fixed{position:fixed}.absolute{position:absolute}.relative{position:relative}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-3{bottom:12px}.bottom-4{bottom:16px}.bottom-full{bottom:100%}.left-1\\/2{left:50%}.left-3{left:12px}.left-4{left:16px}.right-0{right:0}.right-2{right:8px}.right-3{right:12px}.right-4{right:16px}.top-1{top:4px}.top-1\\/2{top:50%}.top-14{top:56px}.top-3{top:12px}.top-4{top:16px}.z-50{z-index:50}.-mx-2{margin-left:-8px;margin-right:-8px}.-mx-3{margin-left:-12px;margin-right:-12px}.mx-3{margin-left:12px;margin-right:12px}.mb-3{margin-bottom:12px}.ml-4{margin-left:16px}.ml-6{margin-left:24px}.ml-auto{margin-left:auto}.mr-1{margin-right:4px}.mr-auto{margin-right:auto}.mt-0\\.5{margin-top:2px}.mt-1{margin-top:4px}.mt-auto{margin-top:auto}.\\!block{display:block!important}.block{display:block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.grid{display:grid}.hidden{display:none}.size-1\\.5{width:6px;height:6px}.size-10{width:40px;height:40px}.size-2{width:8px;height:8px}.size-3{width:12px;height:12px}.size-3\\.5{width:14px;height:14px}.size-4{width:16px;height:16px}.size-5{width:20px;height:20px}.size-6{width:24px;height:24px}.size-7{width:28px;height:28px}.size-9{width:36px;height:36px}.h-10{height:40px}.h-14{height:56px}.h-5{height:20px}.h-7{height:28px}.h-8{height:32px}.h-9{height:36px}.h-auto{height:auto}.h-full{height:100%}.max-h-14{max-height:56px}.max-h-72{max-height:288px}.max-h-\\[50vh\\]{max-height:50vh}.max-h-\\[90vh\\]{max-height:90vh}.min-h-0{min-height:0px}.min-h-16{min-height:64px}.min-h-20{min-height:80px}.min-h-32{min-height:128px}.min-h-5{min-height:20px}.min-h-7{min-height:28px}.min-h-9{min-height:36px}.w-24{width:96px}.w-28{width:112px}.w-32{width:128px}.w-48{width:192px}.w-52{width:208px}.w-64{width:256px}.w-72{width:288px}.w-80{width:320px}.w-9{width:36px}.w-96{width:384px}.w-\\[calc\\(100\\%-1rem\\)\\]{width:calc(100% - 16px)}.w-\\[calc\\(100\\%-32px\\)\\]{width:calc(100% - 32px)}.w-full{width:100%}.min-w-0{min-width:0px}.min-w-48{min-width:192px}.min-w-\\[var\\(--radix-select-trigger-width\\)\\]{min-width:var(--radix-select-trigger-width)}.max-w-20{max-width:80px}.max-w-24{max-width:96px}.max-w-28{max-width:112px}.max-w-32{max-width:128px}.max-w-40{max-width:160px}.max-w-64{max-width:256px}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[calc\\(100vw-16px\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.max-w-lg{max-width:512px}.max-w-md{max-width:448px}.max-w-sm{max-width:384px}.flex-1{flex:1 1 0%}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}@keyframes spin{to{transform:rotate(360deg)}}.animate-spin{animation:spin 1s linear infinite}.cursor-crosshair{cursor:crosshair}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.touch-pan-y{--tw-pan-y: pan-y;touch-action:var(--tw-pan-x) var(--tw-pan-y) var(--tw-pinch-zoom)}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.resize-none{resize:none}.resize{resize:both}.list-decimal{list-style-type:decimal}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-end{justify-content:flex-end}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:2px}.gap-1{gap:4px}.gap-1\\.5{gap:6px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}.self-start{align-self:flex-start}.overflow-hidden{overflow:hidden}.overflow-y-auto{overflow-y:auto}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.rounded{border-radius:4px}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:10px}.rounded-md{border-radius:8px}.rounded-sm{border-radius:6px}.rounded-t-lg{border-top-left-radius:10px;border-top-right-radius:10px}.border{border-width:1px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-l{border-left-width:1px}.border-r{border-right-width:1px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/50{border-color:#f59e0b80}.border-destructive{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.border-input{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.border-primary{--tw-border-opacity: 1;border-color:hsl(var(--primary) / var(--tw-border-opacity, 1))}.border-ring{--tw-border-opacity: 1;border-color:hsl(var(--ring) / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.bg-accent{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/10{background-color:#f59e0b1a}.bg-background{--tw-bg-opacity: 1;background-color:hsl(var(--background) / var(--tw-bg-opacity, 1))}.bg-black\\/60{background-color:#0009}.bg-card{--tw-bg-opacity: 1;background-color:hsl(var(--card) / var(--tw-bg-opacity, 1))}.bg-destructive{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.bg-muted{--tw-bg-opacity: 1;background-color:hsl(var(--muted) / var(--tw-bg-opacity, 1))}.bg-popover{--tw-bg-opacity: 1;background-color:hsl(var(--popover) / var(--tw-bg-opacity, 1))}.bg-primary{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.bg-secondary{--tw-bg-opacity: 1;background-color:hsl(var(--secondary) / var(--tw-bg-opacity, 1))}.bg-secondary\\/50{background-color:hsl(var(--secondary) / .5)}.bg-transparent{background-color:transparent}.fill-foreground{fill:hsl(var(--foreground) / 1)}.fill-muted-foreground{fill:hsl(var(--muted-foreground) / 1)}.p-0\\.5{padding:2px}.p-1{padding:4px}.p-2{padding:8px}.p-3{padding:12px}.p-4{padding:16px}.p-6{padding:24px}.px-1{padding-left:4px;padding-right:4px}.px-1\\.5{padding-left:6px;padding-right:6px}.px-2{padding-left:8px;padding-right:8px}.px-2\\.5{padding-left:10px;padding-right:10px}.px-3{padding-left:12px;padding-right:12px}.px-4{padding-left:16px;padding-right:16px}.py-0\\.5{padding-top:2px;padding-bottom:2px}.py-1{padding-top:4px;padding-bottom:4px}.py-1\\.5{padding-top:6px;padding-bottom:6px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:12px;padding-bottom:12px}.py-4{padding-top:16px;padding-bottom:16px}.py-6{padding-top:24px;padding-bottom:24px}.pb-1{padding-bottom:4px}.pb-2{padding-bottom:8px}.pl-2{padding-left:8px}.pl-3{padding-left:12px}.pl-8{padding-left:32px}.pr-1{padding-right:4px}.pr-2{padding-right:8px}.pr-8{padding-right:32px}.pt-2{padding-top:8px}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace}.text-\\[11px\\]{font-size:11px}.text-\\[13px\\]{font-size:13px}.text-base{font-size:16px;line-height:24px}.text-lg{font-size:18px;line-height:28px}.text-sm{font-size:14px;line-height:20px}.text-xs{font-size:12px;line-height:16px}.font-medium{font-weight:500}.font-normal{font-weight:400}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-none{line-height:1}.leading-tight{line-height:1.25}.tracking-wide{letter-spacing:.025em}.text-accent-foreground{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-black{--tw-text-opacity: 1;color:rgb(0 0 0 / var(--tw-text-opacity, 1))}.text-card-foreground{--tw-text-opacity: 1;color:hsl(var(--card-foreground) / var(--tw-text-opacity, 1))}.text-destructive{--tw-text-opacity: 1;color:hsl(var(--destructive) / var(--tw-text-opacity, 1))}.text-destructive-foreground{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-foreground{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.text-muted-foreground{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.text-popover-foreground{--tw-text-opacity: 1;color:hsl(var(--popover-foreground) / var(--tw-text-opacity, 1))}.text-primary-foreground{--tw-text-opacity: 1;color:hsl(var(--primary-foreground) / var(--tw-text-opacity, 1))}.text-secondary-foreground{--tw-text-opacity: 1;color:hsl(var(--secondary-foreground) / var(--tw-text-opacity, 1))}.text-sky-500{--tw-text-opacity: 1;color:rgb(14 165 233 / var(--tw-text-opacity, 1))}.opacity-0{opacity:0}.opacity-100{opacity:1}.opacity-50{opacity:.5}.opacity-70{opacity:.7}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-none{--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.outline-none{outline:2px solid transparent;outline-offset:2px}.outline{outline-style:solid}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-amber-500\\/30{--tw-ring-color: rgb(245 158 11 / .3)}.ring-border{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--border) / var(--tw-ring-opacity, 1))}.ring-primary{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--primary) / var(--tw-ring-opacity, 1))}.ring-ring\\/40{--tw-ring-color: hsl(var(--ring) / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-shadow{transition-property:box-shadow;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-transform{transition-property:transform;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.\\[field-sizing\\:content\\]{field-sizing:content}.\\[overflow-wrap\\:anywhere\\]{overflow-wrap:anywhere}.react-flow{background:hsl(var(--canvas));--xy-edge-stroke-width: 2;--xy-selection-background-color: hsl(var(--ring) / .1)}.react-flow .react-flow__handle{width:11px;height:11px;min-width:0;min-height:0;border:2px solid hsl(var(--card))}.react-flow .react-flow__handle.exec{border-radius:2px;width:10px;height:10px}.react-flow .react-flow__handle:after{content:"";position:absolute;top:-7px;right:-7px;bottom:-7px;left:-7px}.react-flow__edge.selected .react-flow__edge-path{stroke-width:3.5}.react-flow__controls{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.react-flow__controls-button{background:hsl(var(--card));border-bottom-color:hsl(var(--border));color:hsl(var(--foreground));fill:currentColor}.react-flow__controls-button:hover{background:hsl(var(--accent))}.react-flow__minimap{overflow:hidden;border-radius:8px;border-width:1px;--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow);background:hsl(var(--card))}.react-flow__attribution{background:transparent}.react-flow__attribution a{color:hsl(var(--muted-foreground))}.placeholder\\:text-muted-foreground::-moz-placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.placeholder\\:text-muted-foreground::placeholder{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.hover\\:border-destructive:hover{--tw-border-opacity: 1;border-color:hsl(var(--destructive) / var(--tw-border-opacity, 1))}.hover\\:border-input:hover{--tw-border-opacity: 1;border-color:hsl(var(--input) / var(--tw-border-opacity, 1))}.hover\\:bg-accent:hover{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.hover\\:bg-accent\\/50:hover{background-color:hsl(var(--accent) / .5)}.hover\\:bg-destructive:hover{--tw-bg-opacity: 1;background-color:hsl(var(--destructive) / var(--tw-bg-opacity, 1))}.hover\\:bg-destructive\\/90:hover{background-color:hsl(var(--destructive) / .9)}.hover\\:bg-primary\\/90:hover{background-color:hsl(var(--primary) / .9)}.hover\\:bg-secondary\\/80:hover{background-color:hsl(var(--secondary) / .8)}.hover\\:text-accent-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--accent-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-destructive-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--destructive-foreground) / var(--tw-text-opacity, 1))}.hover\\:text-foreground:hover{--tw-text-opacity: 1;color:hsl(var(--foreground) / var(--tw-text-opacity, 1))}.hover\\:opacity-100:hover{opacity:1}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-ring:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: hsl(var(--ring) / var(--tw-ring-opacity, 1))}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:pointer-events-auto{pointer-events:auto}.group:hover .group-hover\\:opacity-100{opacity:1}.data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}.data-\\[state\\=checked\\]\\:translate-x-4[data-state=checked]{--tw-translate-x: 16px;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.data-\\[highlighted\\]\\:bg-accent[data-highlighted],.data-\\[selected\\=true\\]\\:bg-accent[data-selected=true]{--tw-bg-opacity: 1;background-color:hsl(var(--accent) / var(--tw-bg-opacity, 1))}.data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{--tw-bg-opacity: 1;background-color:hsl(var(--primary) / var(--tw-bg-opacity, 1))}.data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{--tw-bg-opacity: 1;background-color:hsl(var(--input) / var(--tw-bg-opacity, 1))}.data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}@media(min-width:640px){.sm\\:top-3{top:12px}.sm\\:block{display:block}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-64{width:256px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:px-3{padding-left:12px;padding-right:12px}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}}@media(min-width:1024px){.lg\\:flex{display:flex}}.\\[\\&\\>span\\]\\:truncate>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:px-2 [cmdk-group-heading]{padding-left:8px;padding-right:8px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:py-1\\.5 [cmdk-group-heading]{padding-top:6px;padding-bottom:6px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-xs [cmdk-group-heading]{font-size:12px;line-height:16px}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:font-medium [cmdk-group-heading]{font-weight:500}.\\[\\&_\\[cmdk-group-heading\\]\\]\\:text-muted-foreground [cmdk-group-heading]{--tw-text-opacity: 1;color:hsl(var(--muted-foreground) / var(--tw-text-opacity, 1))}.\\[\\&_svg\\]\\:size-4 svg{width:16px;height:16px}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}';
class NL extends HTMLElement {
  constructor() {
    super(...arguments);
    Cc(this, "root", null);
    Cc(this, "ready", !1);
    Cc(this, "isNarrow", !1);
  }
  set hass(r) {
    ED(r), this.ready || (this.ready = !0, this.render());
  }
  set narrow(r) {
    r !== this.isNarrow && (this.isNarrow = r, this.render());
  }
  connectedCallback() {
    if (!document.getElementById("hanode-styles")) {
      const r = document.createElement("style");
      r.id = "hanode-styles", r.textContent = pM + ML, document.head.appendChild(r);
    }
    this.root ?? (this.root = vM.createRoot(this)), this.render();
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
        EL,
        {
          narrow: this.isNarrow,
          onMenu: () => this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }))
        }
      )
    );
  }
}
customElements.get("hanode-panel") || customElements.define("hanode-panel", NL);
